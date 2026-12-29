import { AppError } from "../../app/errors/AppError.js";
import { config } from "../../app/config/env.js";
import { v2 as cloudinary } from "cloudinary";
import DOMPurify from "isomorphic-dompurify";
import { ERROR_CODES } from "../../app/errors/error-codes.js";
import { sendSuccess } from "../../shared/utils/api-response.js";
import { Project } from "../projects/models/Project.model.js";
import { JournalPost } from "../journal/models/JournalPost.model.js";
import { Comment } from "../journal/models/Comment.model.js";
import { Category } from "../journal/models/Category.model.js";
import { Book } from "../books/models/Book.model.js";
import { Note } from "../notes/models/Note.model.js";
import { Enquiry } from "../enquiries/models/Enquiry.model.js";
import { IssueReport } from "../issue-reports/models/IssueReport.model.js";
import { User } from "../users/models/User.model.js";
import { AnalyticsEvent } from "../analytics/AnalyticsEvent.model.js";
import { Resend } from "resend";

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parsePagination(query = {}) {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const sort = ["createdAt", "updatedAt", "publishedAt"].includes(query.sort)
    ? query.sort
    : "createdAt";
  const order = query.order === "asc" ? 1 : -1;

  return { page, limit, sort, order };
}

async function paginate(model, filter, { page, limit, sort, order, populate = [], select } = {}) {
  const skip = (page - 1) * limit;
  const query = model.find(filter).sort({ [sort]: order }).skip(skip).limit(limit);
  if (select) {
    query.select(select);
  }
  if (populate.length > 0) {
    query.populate(populate);
  }

  const [items, total] = await Promise.all([query.lean(), model.countDocuments(filter)]);
  const totalPages = Math.ceil(total / limit);

  return {
    items,
    meta: { page, limit, total, totalPages, hasMore: page < totalPages }
  };
}

function formatAdminComment(comment) {
  if (!comment) {
    return comment;
  }

  const author = comment.userId;
  const isDeletedAuthor =
    !author || author.isDeleted || author.status === "deleted" || !author.name;

  return {
    ...comment,
    userId: isDeletedAuthor
      ? {
          _id: author?._id ?? null,
          name: "Deleted User",
          email: "",
          profileImage: null,
          isDeleted: true
        }
      : {
          _id: author._id ?? null,
          name: author.name,
          email: author.email || "",
          profileImage: author.profileImage || null
        }
  };
}

function searchFilter(fields, search) {
  if (!search) {
    return {};
  }

  const regex = new RegExp(escapeRegExp(search), "i");
  return { $or: fields.map((field) => ({ [field]: { $regex: regex } })) };
}

function applyPublication(doc, status) {
  if (status === "published") {
    if (!doc.publishedAt) {
      doc.publishedAt = new Date();
    }
    return;
  }

  doc.publishedAt = null;
}

async function createResource(model, body, { authorId } = {}) {
  const slug = body.slug || slugify(body.title);
  const status = body.status || "draft";
  const safeBody = { ...body };
  if (status === "scheduled" && (!body.scheduledFor || new Date(body.scheduledFor) <= new Date())) {
    throw new AppError("Choose a future publication date and time.", 400, ERROR_CODES.VALIDATION_ERROR);
  }
  for (const field of ["content", "contentHtml"]) {
    if (typeof safeBody[field] === "string") safeBody[field] = DOMPurify.sanitize(safeBody[field]);
  }
  const doc = await model.create({
    ...safeBody,
    slug,
    ...(authorId ? { authorId } : {}),
    publishedAt: status === "published" ? new Date() : null
  });

  return doc;
}

async function updateResource(model, id, body) {
  const doc = await model.findOne({ _id: id, isDeleted: false });
  if (!doc) {
    throw new AppError("Resource not found", 404, ERROR_CODES.NOT_FOUND);
  }

  const safeBody = { ...body };
  const effectiveSchedule = body.scheduledFor !== undefined ? body.scheduledFor : doc.scheduledFor;
  if ((body.status || doc.status) === "scheduled" && (!effectiveSchedule || new Date(effectiveSchedule) <= new Date())) {
    throw new AppError("Choose a future publication date and time.", 400, ERROR_CODES.VALIDATION_ERROR);
  }
  for (const field of ["content", "contentHtml"]) {
    if (typeof safeBody[field] === "string") safeBody[field] = DOMPurify.sanitize(safeBody[field]);
  }
  Object.assign(doc, safeBody);
  if (body.status) {
    applyPublication(doc, body.status);
  }
  if (body.slug) {
    doc.slug = body.slug;
  }

  await doc.save();
  return doc;
}

async function softDeleteResource(model, id) {
  const doc = await model.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { $set: { isDeleted: true, deletedAt: new Date(), status: "archived" } },
    { new: true }
  ).lean();

  if (!doc) {
    throw new AppError("Resource not found", 404, ERROR_CODES.NOT_FOUND);
  }

  return doc;
}

function notFound(message = "Resource not found") {
  throw new AppError(message, 404, ERROR_CODES.NOT_FOUND);
}

async function statusCounts(model, filter) {
  const rows = await model.aggregate([
    { $match: filter },
    { $group: { _id: "$status", count: { $sum: 1 } } }
  ]);

  return rows.reduce((acc, row) => {
    acc[row._id] = row.count;
    return acc;
  }, {});
}

async function periodCounts(model, since7, since30, filter = { isDeleted: false }) {
  const [total, last7, last30] = await Promise.all([
    model.countDocuments(filter),
    model.countDocuments({ ...filter, createdAt: { $gte: since7 } }),
    model.countDocuments({ ...filter, createdAt: { $gte: since30 } })
  ]);

  return { total, last7, last30 };
}

export function createAdminController() {
  return {
    async createMediaUploadSignature(req, res) {
      const { cloudName, apiKey, apiSecret } = config.cloudinary;
      if (!cloudName || !apiKey || !apiSecret) {
        throw new AppError("Cloudinary uploads are not configured.", 503, ERROR_CODES.SERVICE_UNAVAILABLE);
      }
      const timestamp = Math.floor(Date.now() / 1000);
      const folder = "myportfolio/admin";
      const signature = cloudinary.utils.api_sign_request({ timestamp, folder }, apiSecret);
      return sendSuccess(res, {
        data: { cloudName, apiKey, timestamp, folder, signature, resourceType: req.body.resourceType }
      });
    },
    async dashboard(_req, res) {
      const [
        projectCounts,
        journalCounts,
        commentCounts,
        enquiryCounts,
        issueCounts,
        userCount,
        projectTotal,
        journalTotal,
        commentTotal,
        enquiryTotal,
        issueTotal
      ] = await Promise.all([
        statusCounts(Project, { isDeleted: false }),
        statusCounts(JournalPost, { isDeleted: false }),
        statusCounts(Comment, { isDeleted: false }),
        statusCounts(Enquiry, { isDeleted: false }),
        statusCounts(IssueReport, { isDeleted: false }),
        User.countDocuments({ isDeleted: false }),
        Project.countDocuments({ isDeleted: false }),
        JournalPost.countDocuments({ isDeleted: false }),
        Comment.countDocuments({ isDeleted: false }),
        Enquiry.countDocuments({ isDeleted: false }),
        IssueReport.countDocuments({ isDeleted: false })
      ]);

      const [recentProjects, recentJournals, recentComments, recentEnquiries, recentIssues] =
        await Promise.all([
          Project.find({ isDeleted: false }).sort({ updatedAt: -1 }).limit(4).select("title slug status updatedAt").lean(),
          JournalPost.find({ isDeleted: false }).sort({ updatedAt: -1 }).limit(4).select("title slug status updatedAt").lean(),
          Comment.find({ isDeleted: false }).sort({ updatedAt: -1 }).limit(4).select("content status postId userId updatedAt").lean(),
          Enquiry.find({ isDeleted: false }).sort({ updatedAt: -1 }).limit(4).select("subject status source pageUrl updatedAt").lean(),
          IssueReport.find({ isDeleted: false }).sort({ updatedAt: -1 }).limit(4).select("title status issueType affectedUrl updatedAt").lean()
        ]);

      const activity = [
        ...recentProjects.map((doc) => ({
          id: doc._id,
          kind: "project",
          title: doc.title,
          action: doc.status === "published" ? "published" : "updated",
          at: doc.updatedAt
        })),
        ...recentJournals.map((doc) => ({
          id: doc._id,
          kind: "journal",
          title: doc.title,
          action: doc.status === "published" ? "published" : "updated",
          at: doc.updatedAt
        })),
        ...recentComments.map((doc) => ({
          id: doc._id,
          kind: "comment",
          title: doc.content.slice(0, 120),
          action: doc.status === "visible" ? "updated" : "moderated",
          at: doc.updatedAt
        })),
        ...recentEnquiries.map((doc) => ({
          id: doc._id,
          kind: "enquiry",
          title: doc.subject,
          action: doc.status === "new" ? "new" : "updated",
          at: doc.updatedAt
        })),
        ...recentIssues.map((doc) => ({
          id: doc._id,
          kind: "issue",
          title: doc.title,
          action: doc.status === "new" ? "new" : "updated",
          at: doc.updatedAt
        }))
      ]
        .sort((left, right) => new Date(right.at) - new Date(left.at))
        .slice(0, 15);

      return sendSuccess(res, {
        data: {
          metrics: {
            projects: projectTotal,
            publishedProjects: projectCounts.published || 0,
            draftProjects: projectCounts.draft || 0,
            journalPosts: journalTotal,
            publishedJournalPosts: journalCounts.published || 0,
            comments: commentTotal,
            hiddenComments: commentCounts.hidden || 0,
            enquiries: enquiryTotal,
            newEnquiries: enquiryCounts.new || 0,
            issueReports: issueTotal,
            newIssueReports: issueCounts.new || 0,
            users: userCount
          },
          recentActivity: activity
        }
      });
    },

    async analytics(_req, res) {
      const since7 = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      const since30 = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

      const [comments, enquiries, issues, users, projects, journalPosts, pageViews, sectionViews, clicks, topPages, topSections, topClicks] = await Promise.all([
        periodCounts(Comment, since7, since30),
        periodCounts(Enquiry, since7, since30),
        periodCounts(IssueReport, since7, since30),
        periodCounts(User, since7, since30),
        periodCounts(Project, since7, since30),
        periodCounts(JournalPost, since7, since30),
        periodCounts(AnalyticsEvent, since7, since30, { type: "page_view" }),
        periodCounts(AnalyticsEvent, since7, since30, { type: "section_view" }),
        periodCounts(AnalyticsEvent, since7, since30, { type: "click" }),
        AnalyticsEvent.aggregate([
          { $match: { type: "page_view", createdAt: { $gte: since30 } } },
          { $group: { _id: "$path", views: { $sum: 1 } } },
          { $sort: { views: -1 } },
          { $limit: 8 }
        ]),
        AnalyticsEvent.aggregate([
          { $match: { type: "section_view", createdAt: { $gte: since30 } } },
          { $group: { _id: "$target", views: { $sum: 1 } } }, { $sort: { views: -1 } }, { $limit: 8 }
        ]),
        AnalyticsEvent.aggregate([
          { $match: { type: "click", createdAt: { $gte: since30 } } },
          { $group: { _id: "$target", clicks: { $sum: 1 } } }, { $sort: { clicks: -1 } }, { $limit: 8 }
        ])
      ]);

      return sendSuccess(res, {
        data: {
          summary: {
            comments: comments.total,
            enquiries: enquiries.total,
            issueReports: issues.total,
            users: users.total,
            projects: projects.total,
            journalPosts: journalPosts.total,
            pageViews: pageViews.total,
            sectionViews: sectionViews.total,
            clicks: clicks.total
          },
          periods: { comments, enquiries, issues, users, projects, journalPosts, pageViews },
          topPages: topPages.map(({ _id, views }) => ({ path: _id, views })),
          topSections: topSections.map(({ _id, views }) => ({ target: _id, views })),
          topClicks: topClicks.map(({ _id, clicks: count }) => ({ target: _id, clicks: count })),
          note: "First-party aggregate page, section, and click events. No cookies, fingerprinting, IP storage, or third-party tracking."
        }
      });
    },

    async history(_req, res) {
      const sources = [
        { model: Project, kind: "project", title: (doc) => doc.title },
        { model: JournalPost, kind: "journal", title: (doc) => doc.title },
        { model: Comment, kind: "comment", title: (doc) => doc.content.slice(0, 160) },
        { model: Enquiry, kind: "enquiry", title: (doc) => doc.subject },
        { model: IssueReport, kind: "issue", title: (doc) => doc.title },
        { model: Book, kind: "book", title: (doc) => doc.title },
        { model: Note, kind: "note", title: (doc) => doc.title }
      ];

      const results = await Promise.all(
        sources.map((source) =>
          source.model
            .find({ isDeleted: false })
            .sort({ updatedAt: -1 })
            .limit(4)
            .select("title slug status content subject createdAt updatedAt")
            .lean()
        )
      );

      const activity = results
        .map((docs, index) =>
          docs.map((doc) => ({
            id: doc._id,
            kind: sources[index].kind,
            title: sources[index].title(doc),
            action:
              doc.createdAt && doc.updatedAt && new Date(doc.updatedAt) > new Date(doc.createdAt)
                ? "updated"
                : "created",
            at: doc.updatedAt || doc.createdAt
          }))
        )
        .flat()
        .sort((left, right) => new Date(right.at) - new Date(left.at))
        .slice(0, 30);

      return sendSuccess(res, { data: { items: activity, meta: { total: activity.length } } });
    },

    async listUsers(req, res) {
      const { page, limit, sort, order } = parsePagination(req.query);
      const filter = { isDeleted: false };
      if (req.query.status) {
        filter.status = req.query.status;
      }

      const result = await paginate(User, filter, {
        page,
        limit,
        sort,
        order,
        select: "name email profileImage role status lastLoginAt createdAt"
      });

      return sendSuccess(res, { data: result });
    },

    async getUser(req, res) {
      const user = await User.findOne({
        _id: req.params.id,
        isDeleted: false
      }).select("name email profileImage role status lastLoginAt createdAt");

      if (!user) {
        notFound("User not found");
      }

      return sendSuccess(res, { data: user });
    },

    async listCategories(_req, res) {
      const categories = await Category.find({ isDeleted: false })
        .sort({ sortOrder: 1, name: 1 })
        .lean();

      return sendSuccess(res, { data: { items: categories, meta: { total: categories.length } } });
    },

    async listMedia(_req, res) {
      const [projects, journals, books, notes] = await Promise.all([
        Project.find({ isDeleted: false }).select("title coverImage gallery").limit(100).lean(),
        JournalPost.find({ isDeleted: false }).select("title coverImage").limit(100).lean(),
        Book.find({ isDeleted: false }).select("title coverImage pdfUrl").limit(100).lean(),
        Note.find({ isDeleted: false }).select("title coverImage pdfUrl").limit(100).lean()
      ]);

      const items = [];

      for (const project of projects) {
        if (project.coverImage?.url) {
          items.push({
            id: `${project._id}-cover`,
            source: "project",
            type: "cover",
            title: project.title,
            url: project.coverImage.url,
            publicId: project.coverImage.publicId || "",
            alt: project.coverImage.alt || ""
          });
        }
        for (const [index, image] of project.gallery || []) {
          if (!image.url) {
            continue;
          }
          items.push({
            id: `${project._id}-gallery-${index}`,
            source: "project",
            type: "gallery",
            title: project.title,
            url: image.url,
            publicId: image.publicId || "",
            alt: image.alt || ""
          });
        }
      }

      for (const post of journals) {
        if (post.coverImage?.url) {
          items.push({
            id: `${post._id}-cover`,
            source: "journal",
            type: "cover",
            title: post.title,
            url: post.coverImage.url,
            publicId: post.coverImage.publicId || "",
            alt: post.coverImage.alt || ""
          });
        }
      }

      for (const book of books) {
        if (book.coverImage?.url) {
          items.push({
            id: `${book._id}-cover`,
            source: "book",
            type: "cover",
            title: book.title,
            url: book.coverImage.url,
            publicId: book.coverImage.publicId || "",
            alt: book.coverImage.alt || ""
          });
        }
        if (book.pdfUrl) {
          items.push({
            id: `${book._id}-pdf`,
            source: "book",
            type: "pdf",
            title: book.title,
            url: book.pdfUrl,
            publicId: "",
            alt: ""
          });
        }
      }

      for (const note of notes) {
        if (note.coverImage?.url) {
          items.push({
            id: `${note._id}-cover`,
            source: "note",
            type: "cover",
            title: note.title,
            url: note.coverImage.url,
            publicId: note.coverImage.publicId || "",
            alt: note.coverImage.alt || ""
          });
        }
        if (note.pdfUrl) {
          items.push({
            id: `${note._id}-pdf`,
            source: "note",
            type: "pdf",
            title: note.title,
            url: note.pdfUrl,
            publicId: "",
            alt: ""
          });
        }
      }

      return sendSuccess(res, {
        data: { items, meta: { total: items.length } }
      });
    },

    async listProjects(req, res) {
      const { page, limit, sort, order } = parsePagination(req.query);
      const filter = { isDeleted: false };
      if (req.query.status) {
        filter.status = req.query.status;
      }
      Object.assign(filter, searchFilter(["title", "shortDescription", "overview"], req.query.search));

      const result = await paginate(Project, filter, {
        page,
        limit,
        sort,
        order,
        populate: ["category", "relatedProjects"]
      });

      return sendSuccess(res, { data: result });
    },

    async getProject(req, res) {
      const project = await Project.findOne({ _id: req.params.id, isDeleted: false })
        .populate("category")
        .populate("relatedProjects")
        .lean();

      if (!project) {
        notFound("Project not found");
      }

      return sendSuccess(res, { data: project });
    },

    async createProject(req, res) {
      const project = await createResource(Project, req.body);
      return sendSuccess(res, {
        statusCode: 201,
        message: "Project created successfully",
        data: project
      });
    },

    async updateProject(req, res) {
      const project = await updateResource(Project, req.params.id, req.body);
      return sendSuccess(res, {
        message: "Project updated successfully",
        data: project
      });
    },

    async updateProjectStatus(req, res) {
      const project = await Project.findOne({ _id: req.params.id, isDeleted: false });
      if (!project) {
        notFound("Project not found");
      }

      project.status = req.body.status;
      applyPublication(project, req.body.status);
      await project.save();

      return sendSuccess(res, {
        message: "Project status updated successfully",
        data: project
      });
    },

    async deleteProject(req, res) {
      const project = await softDeleteResource(Project, req.params.id);
      return sendSuccess(res, {
        message: "Project archived successfully",
        data: project
      });
    },

    async listJournal(req, res) {
      const { page, limit, sort, order } = parsePagination(req.query);
      const filter = { isDeleted: false };
      if (req.query.status) {
        filter.status = req.query.status;
      }
      if (req.query.postType) {
        filter.postType = req.query.postType;
      }
      Object.assign(filter, searchFilter(["title", "excerpt"], req.query.search));

      const result = await paginate(JournalPost, filter, {
        page,
        limit,
        sort,
        order,
        populate: ["categoryId", "authorId"]
      });

      return sendSuccess(res, { data: result });
    },

    async getJournal(req, res) {
      const post = await JournalPost.findOne({ _id: req.params.id, isDeleted: false })
        .populate("categoryId")
        .populate("authorId")
        .lean();

      if (!post) {
        notFound("Journal post not found");
      }

      return sendSuccess(res, { data: post });
    },

    async createJournal(req, res) {
      const post = await createResource(JournalPost, req.body, {
        authorId: req.body.authorId || req.admin.id
      });
      return sendSuccess(res, {
        statusCode: 201,
        message: "Journal post created successfully",
        data: post
      });
    },

    async updateJournal(req, res) {
      const post = await updateResource(JournalPost, req.params.id, req.body);
      return sendSuccess(res, {
        message: "Journal post updated successfully",
        data: post
      });
    },

    async updateJournalStatus(req, res) {
      const post = await JournalPost.findOne({ _id: req.params.id, isDeleted: false });
      if (!post) {
        notFound("Journal post not found");
      }

      post.status = req.body.status;
      if (req.body.status === "scheduled" && (!post.scheduledFor || post.scheduledFor <= new Date())) {
        throw new AppError("Choose a future publication date and time before scheduling.", 400, ERROR_CODES.VALIDATION_ERROR);
      }
      applyPublication(post, req.body.status);
      await post.save();

      return sendSuccess(res, {
        message: "Journal status updated successfully",
        data: post
      });
    },

    async deleteJournal(req, res) {
      const post = await softDeleteResource(JournalPost, req.params.id);
      return sendSuccess(res, {
        message: "Journal post archived successfully",
        data: post
      });
    },

    async listBooks(req, res) {
      const { page, limit, sort, order } = parsePagination(req.query);
      const filter = { isDeleted: false };
      if (req.query.status) {
        filter.status = req.query.status;
      }
      if (req.query.accessType) {
        filter.accessType = req.query.accessType;
      }
      Object.assign(filter, searchFilter(["title", "author", "category", "description"], req.query.search));

      const result = await paginate(Book, filter, { page, limit, sort, order });
      return sendSuccess(res, { data: result });
    },

    async getBook(req, res) {
      const book = await Book.findOne({ _id: req.params.id, isDeleted: false }).lean();
      if (!book) {
        notFound("Book not found");
      }
      return sendSuccess(res, { data: book });
    },

    async createBook(req, res) {
      const book = await createResource(Book, req.body);
      return sendSuccess(res, {
        statusCode: 201,
        message: "Book created successfully",
        data: book
      });
    },

    async updateBook(req, res) {
      const book = await updateResource(Book, req.params.id, req.body);
      return sendSuccess(res, {
        message: "Book updated successfully",
        data: book
      });
    },

    async updateBookStatus(req, res) {
      const book = await Book.findOne({ _id: req.params.id, isDeleted: false });
      if (!book) {
        notFound("Book not found");
      }
      book.status = req.body.status;
      applyPublication(book, req.body.status);
      await book.save();
      return sendSuccess(res, {
        message: "Book status updated successfully",
        data: book
      });
    },

    async deleteBook(req, res) {
      const book = await softDeleteResource(Book, req.params.id);
      return sendSuccess(res, {
        message: "Book archived successfully",
        data: book
      });
    },

    async listNotes(req, res) {
      const { page, limit, sort, order } = parsePagination(req.query);
      const filter = { isDeleted: false };
      if (req.query.status) {
        filter.status = req.query.status;
      }
      if (req.query.accessType) {
        filter.accessType = req.query.accessType;
      }
      Object.assign(filter, searchFilter(["title", "subject", "category", "description"], req.query.search));

      const result = await paginate(Note, filter, { page, limit, sort, order });
      return sendSuccess(res, { data: result });
    },

    async getNote(req, res) {
      const note = await Note.findOne({ _id: req.params.id, isDeleted: false }).lean();
      if (!note) {
        notFound("Note not found");
      }
      return sendSuccess(res, { data: note });
    },

    async createNote(req, res) {
      const note = await createResource(Note, req.body);
      return sendSuccess(res, {
        statusCode: 201,
        message: "Note created successfully",
        data: note
      });
    },

    async updateNote(req, res) {
      const note = await updateResource(Note, req.params.id, req.body);
      return sendSuccess(res, {
        message: "Note updated successfully",
        data: note
      });
    },

    async updateNoteStatus(req, res) {
      const note = await Note.findOne({ _id: req.params.id, isDeleted: false });
      if (!note) {
        notFound("Note not found");
      }
      note.status = req.body.status;
      applyPublication(note, req.body.status);
      await note.save();
      return sendSuccess(res, {
        message: "Note status updated successfully",
        data: note
      });
    },

    async deleteNote(req, res) {
      const note = await softDeleteResource(Note, req.params.id);
      return sendSuccess(res, {
        message: "Note archived successfully",
        data: note
      });
    },

    async listComments(req, res) {
      const { page, limit, sort, order } = parsePagination(req.query);
      const filter = { isDeleted: false };
      if (req.query.status) {
        filter.status = req.query.status;
      }
      if (req.query.postId) {
        filter.postId = req.query.postId;
      }
      if (req.query.userId) {
        filter.userId = req.query.userId;
      }
      Object.assign(filter, searchFilter(["content"], req.query.search));

      const result = await paginate(Comment, filter, {
        page,
        limit,
        sort,
        order,
        populate: [
          { path: "userId", select: "name email profileImage status isDeleted" },
          { path: "postId", select: "title slug" }
        ]
      });

      result.items = result.items.map(formatAdminComment);
      return sendSuccess(res, { data: result });
    },

    async getComment(req, res) {
      const comment = await Comment.findOne({ _id: req.params.id, isDeleted: false })
        .populate("userId", "name email profileImage status isDeleted")
        .populate("postId", "title slug")
        .lean();

      if (!comment) {
        notFound("Comment not found");
      }

      return sendSuccess(res, { data: formatAdminComment(comment) });
    },

    async moderateComment(req, res) {
      const comment = await Comment.findOne({ _id: req.params.id, isDeleted: false });
      if (!comment) {
        notFound("Comment not found");
      }

      if (req.body.status) {
        comment.status = req.body.status;
      }
      if (req.body.moderation) {
        comment.moderation = {
          ...comment.moderation.toObject(),
          ...req.body.moderation,
          moderatedBy: req.body.moderation.moderatedBy || req.admin.id,
          moderatedAt: new Date()
        };
      }

      await comment.save();
      if (req.body.status === "hidden" && config.email.resendApiKey && config.email.from) {
        const user = await User.findById(comment.userId).select("email name isDeleted status").lean();
        if (user?.email && !user.isDeleted && user.status === "active") {
          try {
            await new Resend(config.email.resendApiKey).emails.send({
              from: config.email.from,
              to: user.email,
              subject: "An update about your comment",
              text: `Your comment was hidden for: ${req.body.moderation?.reason || "community guidelines"}. ${req.body.moderation?.explanation || "You can submit an appeal from your account."}`
            });
          } catch (error) { console.error("Comment notice email failed", error); }
        }
      }
      return sendSuccess(res, {
        message: "Comment moderation updated successfully",
        data: comment
      });
    },

    async updateCommentAppeal(req, res) {
      const comment = await Comment.findOne({ _id: req.params.id, isDeleted: false });
      if (!comment) {
        notFound("Comment not found");
      }

      if (req.body.appeal) {
        comment.appeal = {
          ...comment.appeal.toObject(),
          ...req.body.appeal,
          reviewedAt: req.body.appeal.status && req.body.appeal.status !== "none" && req.body.appeal.status !== "submitted"
            ? new Date()
            : comment.appeal.reviewedAt || null
        };
      }

      await comment.save();
      if (["accepted", "rejected"].includes(req.body.appeal?.status) && config.email.resendApiKey && config.email.from) {
        const user = await User.findById(comment.userId).select("email isDeleted status").lean();
        if (user?.email && !user.isDeleted && user.status === "active") {
          try {
            await new Resend(config.email.resendApiKey).emails.send({ from: config.email.from, to: user.email, subject: "Your comment appeal was reviewed", text: `Your appeal was ${req.body.appeal.status}.${req.body.appeal.adminExplanation ? ` ${req.body.appeal.adminExplanation}` : ""}` });
          } catch (error) { console.error("Appeal notice email failed", error); }
        }
      }
      return sendSuccess(res, {
        message: "Comment appeal updated successfully",
        data: comment
      });
    },

    async listEnquiries(req, res) {
      const { page, limit, sort, order } = parsePagination(req.query);
      const filter = { isDeleted: false };
      if (req.query.status) {
        filter.status = req.query.status;
      }
      Object.assign(filter, searchFilter(["name", "email", "subject", "message"], req.query.search));

      const result = await paginate(Enquiry, filter, { page, limit, sort, order });
      return sendSuccess(res, { data: result });
    },

    async getEnquiry(req, res) {
      const enquiry = await Enquiry.findOne({ _id: req.params.id, isDeleted: false }).lean();
      if (!enquiry) {
        notFound("Enquiry not found");
      }
      return sendSuccess(res, { data: enquiry });
    },

    async updateEnquiry(req, res) {
      const enquiry = await Enquiry.findOneAndUpdate(
        { _id: req.params.id, isDeleted: false },
        { $set: req.body },
        { new: true }
      ).lean();

      if (!enquiry) {
        notFound("Enquiry not found");
      }

      return sendSuccess(res, {
        message: "Enquiry updated successfully",
        data: enquiry
      });
    },

    async listIssueReports(req, res) {
      const { page, limit, sort, order } = parsePagination(req.query);
      const filter = { isDeleted: false };
      if (req.query.status) {
        filter.status = req.query.status;
      }
      Object.assign(filter, searchFilter(["title", "description", "issueType"], req.query.search));

      const result = await paginate(IssueReport, filter, {
        page,
        limit,
        sort,
        order,
        select: "+adminNotes"
      });

      return sendSuccess(res, { data: result });
    },

    async getIssueReport(req, res) {
      const report = await IssueReport.findOne({ _id: req.params.id, isDeleted: false })
        .select("+adminNotes")
        .lean();

      if (!report) {
        notFound("Issue report not found");
      }

      return sendSuccess(res, { data: report });
    },

    async updateIssueReport(req, res) {
      const report = await IssueReport.findOneAndUpdate(
        { _id: req.params.id, isDeleted: false },
        { $set: req.body },
        { new: true }
      ).select("+adminNotes");

      if (!report) {
        notFound("Issue report not found");
      }

      if (req.body.status === "resolved" && !report.resolvedAt) {
        report.resolvedAt = new Date();
        await report.save();
      }

      return sendSuccess(res, {
        message: "Issue report updated successfully",
        data: report
      });
    }
  };
}

export default createAdminController;

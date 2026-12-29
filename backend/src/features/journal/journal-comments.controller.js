import { Comment } from "./models/Comment.model.js";
import { JournalPost } from "./models/JournalPost.model.js";
import { AppError } from "../../app/errors/AppError.js";
import { ERROR_CODES } from "../../app/errors/error-codes.js";
import { sendSuccess } from "../../shared/utils/api-response.js";

async function getPublishedPost(postId) {
  return JournalPost.findOne({ _id: postId, status: "published", isDeleted: false })
    .select("_id title postType")
    .lean();
}

/**
 * Presents deleted or missing comment authors as Deleted User without exposing
 * the original identity, while keeping the comment and moderation records intact.
 */
export function formatPublicComment(comment) {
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
          profileImage: null
        }
      : {
          _id: author._id ?? null,
          name: author.name,
          profileImage: author.profileImage || null
        }
  };
}

async function incrementCommentCount(postId) {
  const result = await JournalPost.updateOne(
    { _id: postId, status: "published", isDeleted: false },
    { $inc: { commentsCount: 1 } }
  );
  if (!result.matchedCount) {
    throw new AppError("Journal post not found", 404, ERROR_CODES.NOT_FOUND);
  }
  const post = await JournalPost.findById(postId).select("commentsCount").lean();
  return post?.commentsCount ?? null;
}

export function createCommentController() {
  async function list(req, res) {
    const { postId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const post = await getPublishedPost(postId);
    if (!post) {
      throw new AppError("Journal post not found", 404, ERROR_CODES.NOT_FOUND);
    }

    const filter = { postId, status: "visible", isDeleted: false };
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      Comment.find(filter)
        .populate("userId", "name profileImage status isDeleted")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Comment.countDocuments(filter)
    ]);

    const totalPages = Math.ceil(total / limit);

    return sendSuccess(res, {
      data: {
        items: items.map(formatPublicComment),
        meta: { page, limit, total, totalPages, hasMore: page < totalPages }
      }
    });
  }

  async function create(req, res) {
    const { postId } = req.params;
    const { content, parentId = null } = req.body;

    const post = await getPublishedPost(postId);
    if (!post) {
      throw new AppError("Journal post not found", 404, ERROR_CODES.NOT_FOUND);
    }

    if (parentId) {
      const parent = await Comment.findOne({
        _id: parentId,
        postId,
        status: "visible",
        isDeleted: false
      })
        .select("_id")
        .lean();
      if (!parent) {
        throw new AppError("Parent comment not found", 404, ERROR_CODES.NOT_FOUND);
      }
    }

    const comment = await Comment.create({
      postId,
      userId: req.user.id,
      content,
      parentId
    });
    const commentsCount = await incrementCommentCount(postId);

    return sendSuccess(res, {
      statusCode: 201,
      message: "Comment added successfully",
      data: { comment, commentsCount }
    });
  }

  async function reply(req, res) {
    const { postId, commentId } = req.params;
    const { content } = req.body;

    const post = await getPublishedPost(postId);
    if (!post) {
      throw new AppError("Journal post not found", 404, ERROR_CODES.NOT_FOUND);
    }

    const parent = await Comment.findOne({
      _id: commentId,
      postId,
      status: "visible",
      isDeleted: false
    })
      .select("_id")
      .lean();
    if (!parent) {
      throw new AppError("Parent comment not found", 404, ERROR_CODES.NOT_FOUND);
    }

    const reply = await Comment.create({
      postId,
      userId: req.user.id,
      content,
      parentId: commentId
    });
    const commentsCount = await incrementCommentCount(postId);

    return sendSuccess(res, {
      statusCode: 201,
      message: "Reply added successfully",
      data: { comment: reply, commentsCount }
    });
  }

  return { list, create, reply };
}

export default createCommentController;
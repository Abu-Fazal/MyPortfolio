import { Project } from "./models/Project.model.js";
import { Category } from "../journal/models/Category.model.js";
import { AppError } from "../../app/errors/AppError.js";
import { ERROR_CODES } from "../../app/errors/error-codes.js";
import { sendSuccess } from "../../shared/utils/api-response.js";

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildListFilter({ q, featured }) {
  const filter = { status: "published", isDeleted: false };

    if (featured === "true") {
    filter.isFeatured = true;
  }

  if (q) {
    const regex = new RegExp(escapeRegExp(q), "i");
    filter.$or = [
      { title: { $regex: regex } },
      { shortDescription: { $regex: regex } },
      { overview: { $regex: regex } }
    ];
  }

  return filter;
}

export function createPublicProjectController() {
  async function list(req, res) {
    const { page = 1, limit = 9, category, q, featured } = req.query;

    let categoryFilter = {};
    if (category) {
      const categoryDoc = await Category.findOne({
        slug: category,
        isActive: true,
        isDeleted: false
      }).select("_id");
      if (!categoryDoc) {
        return sendSuccess(res, {
          data: {
            items: [],
            meta: { page, limit, total: 0, totalPages: 0, hasMore: false }
          }
        });
      }
      categoryFilter = { category: categoryDoc._id };
    }

    const filter = { ...buildListFilter({ q, featured }), ...categoryFilter };
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      Project.find(filter)
        .sort({ isFeatured: -1, displayOrder: 1, publishedAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("category", "name slug description")
        .lean(),
      Project.countDocuments(filter)
    ]);

    const totalPages = Math.ceil(total / limit);

    return sendSuccess(res, {
      data: {
        items,
        meta: { page, limit, total, totalPages, hasMore: page < totalPages }
      }
    });
  }

  async function getBySlug(req, res) {
    const { slug } = req.params;

    const project = await Project.findOne({ slug, status: "published", isDeleted: false })
      .populate("category", "name slug description")
      .populate("relatedProjects", "title slug shortDescription coverImage")
      .lean();

    if (!project) {
      throw new AppError("Project not found", 404, ERROR_CODES.NOT_FOUND);
    }

    return sendSuccess(res, { data: project });
  }

  return { list, getBySlug };
}

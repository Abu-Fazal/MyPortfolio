import { JournalPost } from "./models/JournalPost.model.js";
import { Category } from "./models/Category.model.js";
import { AppError } from "../../app/errors/AppError.js";
import { ERROR_CODES } from "../../app/errors/error-codes.js";
import { sendSuccess } from "../../shared/utils/api-response.js";

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function createPublicJournalController() {
  async function list(req, res) {
    const { page = 1, limit = 9, category, q, type, featured } = req.query;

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
      categoryFilter = { categoryId: categoryDoc._id };
    }

    const filter = { status: "published", isDeleted: false, ...categoryFilter };

    if (featured === "true") filter.isFeatured = true;
    if (type) filter.postType = type;

    if (q) {
      const regex = new RegExp(escapeRegExp(q), "i");
      filter.$or = [{ title: { $regex: regex } }, { excerpt: { $regex: regex } }];
    }

    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      JournalPost.find(filter)
        .sort({ isFeatured: -1, publishedAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("categoryId", "name slug description")
        .populate("authorId", "name username")
        .lean(),
      JournalPost.countDocuments(filter)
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

    const post = await JournalPost.findOne({ slug, status: "published", isDeleted: false })
      .populate("categoryId", "name slug description")
      .populate("authorId", "name username")
      .lean();

    if (!post) {
      throw new AppError("Journal post not found", 404, ERROR_CODES.NOT_FOUND);
    }

    return sendSuccess(res, { data: post });
  }

  return { list, getBySlug };
}

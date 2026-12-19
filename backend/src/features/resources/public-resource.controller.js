import { AppError } from "../../app/errors/AppError.js";
import { ERROR_CODES } from "../../app/errors/error-codes.js";
import { sendSuccess } from "../../shared/utils/api-response.js";

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function createPublicResourceController({ model, contentField = "contentHtml" }) {
  function sanitize(resource) {
    if (!resource) return resource;
    const copy = { ...resource };
    if (copy.accessType !== "free") {
      delete copy.pdfUrl;
      delete copy[contentField];
    }
    return copy;
  }

  async function getPublishedResource(slug) {
    return model.findOne({ slug, status: "published", isDeleted: false }).lean();
  }

  async function list(req, res) {
    const { page = 1, limit = 9, category, q, accessType, featured } = req.query;
    const filter = { status: "published", isDeleted: false };

    if (category) filter.category = category;
    if (accessType) filter.accessType = accessType;
    if (featured === "true") filter.isFeatured = true;

    if (q) {
      const regex = new RegExp(escapeRegExp(q), "i");
      filter.$or = [
        { title: { $regex: regex } },
        { description: { $regex: regex } },
        { author: { $regex: regex } },
        { subject: { $regex: regex } },
        { topic: { $regex: regex } }
      ];
    }

    const skip = (page - 1) * limit;
    const optionFilter = { status: "published", isDeleted: false, ...(accessType ? { accessType } : {}) };
    const [items, total, categories] = await Promise.all([
      model.find(filter)
        .sort({ isFeatured: -1, publishedAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      model.countDocuments(filter),
      model.distinct("category", optionFilter).sort({ 1: 1 })
    ]);

    const totalPages = Math.ceil(total / limit);

    return sendSuccess(res, {
      data: {
        items: items.map(sanitize),
        meta: { page, limit, total, totalPages, hasMore: page < totalPages, categories }
      }
    });
  }

  async function getBySlug(req, res) {
    const resource = await getPublishedResource(req.params.slug);
    if (!resource) {
      throw new AppError("Resource not found", 404, ERROR_CODES.NOT_FOUND);
    }
    return sendSuccess(res, { data: sanitize(resource) });
  }

  async function read(req, res) {
    const resource = await getPublishedResource(req.params.slug);
    if (!resource) {
      throw new AppError("Resource not found", 404, ERROR_CODES.NOT_FOUND);
    }
    if (resource.accessType !== "free") {
      throw new AppError("This resource is paid. Reading and downloading are unavailable.", 403, ERROR_CODES.FORBIDDEN);
    }
    if (resource.pdfUrl) {
      return sendSuccess(res, {
        data: {
          url: resource.pdfUrl,
          fileName: `${resource.title}.pdf`,
          contentType: "application/pdf"
        }
      });
    }
    if (resource[contentField]) {
      return sendSuccess(res, {
        data: {
          content: resource[contentField],
          contentType: "text/html"
        }
      });
    }
    throw new AppError("No read content is available for this resource.", 404, ERROR_CODES.NOT_FOUND);
  }

  async function download(req, res) {
    const resource = await getPublishedResource(req.params.slug);
    if (!resource) {
      throw new AppError("Resource not found", 404, ERROR_CODES.NOT_FOUND);
    }
    if (resource.accessType !== "free") {
      throw new AppError("This resource is paid. Reading and downloading are unavailable.", 403, ERROR_CODES.FORBIDDEN);
    }
    if (!resource.pdfUrl) {
      throw new AppError("This resource does not have a downloadable PDF.", 404, ERROR_CODES.NOT_FOUND);
    }
    return sendSuccess(res, {
      data: {
        url: resource.pdfUrl,
        fileName: `${resource.title}.pdf`,
        contentType: "application/pdf"
      }
    });
  }

  return { list, getBySlug, read, download };
}

export default createPublicResourceController;
import { Like } from "./models/Like.model.js";
import { JournalPost } from "./models/JournalPost.model.js";
import { AppError } from "../../app/errors/AppError.js";
import { ERROR_CODES } from "../../app/errors/error-codes.js";
import { sendSuccess } from "../../shared/utils/api-response.js";

const CONTENT_TYPE = "journal";

async function getPublishedPost(postId) {
  return JournalPost.findOne({ _id: postId, status: "published", isDeleted: false })
    .select("_id title")
    .lean();
}

function likeFilter(postId, userId) {
  return { contentId: postId, contentType: CONTENT_TYPE, userId };
}

async function decrementLikes(postId) {
  const result = await JournalPost.updateOne(
    { _id: postId, status: "published", isDeleted: false },
    { $inc: { likesCount: -1 } }
  );
  if (!result.matchedCount) {
    throw new AppError("Journal post not found", 404, ERROR_CODES.NOT_FOUND);
  }
  const post = await JournalPost.findById(postId).select("likesCount").lean();
  return post?.likesCount ?? 0;
}

async function incrementLikes(postId) {
  const result = await JournalPost.updateOne(
    { _id: postId, status: "published", isDeleted: false },
    { $inc: { likesCount: 1 } }
  );
  if (!result.matchedCount) {
    throw new AppError("Journal post not found", 404, ERROR_CODES.NOT_FOUND);
  }
  const post = await JournalPost.findById(postId).select("likesCount").lean();
  return post?.likesCount ?? 0;
}

export function createLikeController() {
  async function list(req, res) {
    const { postId } = req.params;

    const post = await getPublishedPost(postId);
    if (!post) {
      throw new AppError("Journal post not found", 404, ERROR_CODES.NOT_FOUND);
    }

    const contentFilter = { contentId: postId, contentType: CONTENT_TYPE };
    const [likesCount, userLike] = await Promise.all([
      Like.countDocuments(contentFilter),
      req.user ? Like.findOne(likeFilter(postId, req.user.id)).select("_id").lean() : Promise.resolve(null)
    ]);

    return sendSuccess(res, {
      data: {
        postId,
        likesCount,
        liked: Boolean(userLike),
        viewerAuthenticated: Boolean(req.user)
      }
    });
  }

  async function toggle(req, res) {
    const { postId } = req.params;

    const post = await getPublishedPost(postId);
    if (!post) {
      throw new AppError("Journal post not found", 404, ERROR_CODES.NOT_FOUND);
    }

    const filter = likeFilter(postId, req.user.id);
    const existing = await Like.findOne(filter).select("_id").lean();

    if (existing) {
      await Like.deleteOne({ _id: existing._id });
      const likesCount = await decrementLikes(postId);
      return sendSuccess(res, { data: { likesCount, liked: false } });
    }

    try {
      await Like.create(filter);
      const likesCount = await incrementLikes(postId);
      return sendSuccess(res, { data: { likesCount, liked: true } });
    } catch (error) {
      if (error?.code === 11000) {
        await Like.deleteOne(filter);
        const likesCount = await decrementLikes(postId);
        return sendSuccess(res, { data: { likesCount, liked: false } });
      }
      throw error;
    }
  }

  async function remove(req, res) {
    const { postId } = req.params;

    const post = await getPublishedPost(postId);
    if (!post) {
      throw new AppError("Journal post not found", 404, ERROR_CODES.NOT_FOUND);
    }

    const filter = likeFilter(postId, req.user.id);
    const existing = await Like.findOne(filter).select("_id").lean();

    if (!existing) {
      const likesCount = await Like.countDocuments({ contentId: postId, contentType: CONTENT_TYPE });
      return sendSuccess(res, { data: { likesCount, liked: false } });
    }

    await Like.deleteOne({ _id: existing._id });
    const likesCount = await decrementLikes(postId);
    return sendSuccess(res, { data: { likesCount, liked: false } });
  }

  return { list, toggle, remove };
}

export default createLikeController;
import { Router } from "express";
import { ensureDatabaseConnection } from "../../app/database/connection.js";
import { noStoreCacheMiddleware } from "../../app/middleware/security-headers.middleware.js";
import { commentLimiter, likeLimiter } from "../../app/middleware/rate-limit.middleware.js";
import { optionalVerifyUser, verifyUser } from "../auth/middleware/auth.middleware.js";
import { validate } from "../../app/middleware/validate.middleware.js";
import { createCommentController } from "./journal-comments.controller.js";
import {
  commentParamsSchema,
  createCommentSchema,
  listCommentsQuerySchema,
  replyParamsSchema,
  replyCommentSchema
} from "./journal-comments.validator.js";
import { createLikeController } from "./journal-likes.controller.js";
import { likeParamsSchema } from "./journal-likes.validator.js";

export function createJournalInteractionsRouter() {
  const router = Router();
  const comments = createCommentController();
  const likes = createLikeController();

  router.use(noStoreCacheMiddleware);

  router.get(
    "/:postId/comments",
    validate({ params: commentParamsSchema, query: listCommentsQuerySchema }),
    ensureDatabaseConnection,
    comments.list
  );

  router.post(
    "/:postId/comments",
    verifyUser,
    commentLimiter,
    validate({ params: commentParamsSchema, body: createCommentSchema }),
    ensureDatabaseConnection,
    comments.create
  );

  router.post(
    "/:postId/comments/:commentId/replies",
    verifyUser,
    commentLimiter,
    validate({ params: replyParamsSchema, body: replyCommentSchema }),
    ensureDatabaseConnection,
    comments.reply
  );

  router.get(
    "/:postId/likes",
    optionalVerifyUser,
    ensureDatabaseConnection,
    likes.list
  );

  router.put(
    "/:postId/likes/me",
    verifyUser,
    likeLimiter,
    validate({ params: likeParamsSchema }),
    ensureDatabaseConnection,
    likes.toggle
  );

  router.delete(
    "/:postId/likes/me",
    verifyUser,
    likeLimiter,
    validate({ params: likeParamsSchema }),
    ensureDatabaseConnection,
    likes.remove
  );

  return router;
}

export default createJournalInteractionsRouter;
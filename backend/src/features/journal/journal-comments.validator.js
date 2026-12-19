import { z } from "zod";
import { objectIdSchema } from "../../shared/validators/common.validator.js";

export const commentParamsSchema = z
  .object({
    postId: objectIdSchema
  })
  .strict();

export const replyParamsSchema = z
  .object({
    postId: objectIdSchema,
    commentId: objectIdSchema
  })
  .strict();

export const listCommentsQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10)
  })
  .strict();

export const createCommentSchema = z
  .object({
    content: z.string().trim().min(1, "Comment cannot be empty").max(2000, "Comment cannot exceed 2000 characters"),
    parentId: objectIdSchema.optional()
  })
  .strict();

export const replyCommentSchema = z
  .object({
    content: z.string().trim().min(1, "Reply cannot be empty").max(2000, "Reply cannot exceed 2000 characters")
  })
  .strict();
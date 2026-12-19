import { z } from "zod";
import { objectIdSchema } from "../../shared/validators/common.validator.js";

export const likeParamsSchema = z
  .object({
    postId: objectIdSchema
  })
  .strict();
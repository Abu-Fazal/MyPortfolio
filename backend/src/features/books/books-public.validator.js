import { z } from "zod";
import { slugParamSchema } from "../../shared/validators/common.validator.js";

export const listBooksQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(9),
    category: z.string().trim().max(120).optional(),
    q: z.string().trim().max(150).optional(),
    accessType: z.enum(["free", "paid"]).optional(),
    featured: z.enum(["true", "false"]).optional()
  })
  .strict();

export const bookSlugSchema = slugParamSchema;
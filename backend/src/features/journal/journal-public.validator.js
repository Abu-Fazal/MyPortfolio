import { z } from "zod";
import { slugParamSchema } from "../../shared/validators/common.validator.js";

export const listJournalQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(9),
    category: z.string().trim().max(100).optional(),
    q: z.string().trim().max(150).optional(),
    type: z.string().trim().max(40).optional(),
    featured: z.enum(["true", "false"]).optional()
  })
  .strict();

export const journalSlugSchema = slugParamSchema;

export const listCategoriesQuerySchema = z
  .object({
    scope: z.enum(["journal", "project", "both"]).optional(),
    active: z.enum(["true", "false"]).optional()
  })
  .strict();

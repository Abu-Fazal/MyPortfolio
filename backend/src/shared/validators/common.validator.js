import { z } from "zod";

export const OBJECT_ID_REGEX = /^[a-f\d]{24}$/i;
export const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const objectIdSchema = z
  .string({ required_error: "Identifier is required" })
  .trim()
  .regex(OBJECT_ID_REGEX, "Invalid MongoDB ObjectId format");

export const slugSchema = z
  .string({ required_error: "Slug is required" })
  .trim()
  .toLowerCase()
  .min(1, "Slug cannot be empty")
  .max(160, "Slug must not exceed 160 characters")
  .regex(SLUG_REGEX, "Slug must contain only lowercase letters, numbers, and hyphens");

export const idParamSchema = z
  .object({
    id: objectIdSchema
  })
  .strict();

export const slugParamSchema = z
  .object({
    slug: slugSchema
  })
  .strict();

/**
 * Builds a strict query validation schema enforcing TRD pagination, sorting, and filter rules.
 */
export function createPaginationQuerySchema(allowedSortFields = ["createdAt", "updatedAt"]) {
  const sortEnum = z.enum(allowedSortFields);

  return z
    .object({
      page: z.coerce.number().int().min(1).default(1),
      limit: z.coerce.number().int().min(1).max(100).default(10),
      sort: sortEnum.default(allowedSortFields[0]),
      order: z.enum(["asc", "desc"]).default("desc"),
      search: z.string().trim().max(150).optional(),
      category: z.string().trim().max(100).optional(),
      status: z.string().trim().max(40).optional()
    })
    .strict();
}

export const paginationQuerySchema = createPaginationQuerySchema();

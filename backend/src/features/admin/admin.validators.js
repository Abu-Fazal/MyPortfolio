import { z } from "zod";
import { objectIdSchema, slugSchema } from "../../shared/validators/common.validator.js";

const mediaAssetSchema = z
  .object({
    url: z.string().trim().max(2000).default(""),
    publicId: z.string().trim().max(200).default(""),
    alt: z.string().trim().max(200).default("")
  })
  .partial();

const galleryItemSchema = z
  .object({
    url: z.string().trim().max(2000),
    publicId: z.string().trim().max(200).default(""),
    alt: z.string().trim().max(200).default(""),
    caption: z.string().trim().max(300).default("")
  })
  .partial();

const projectFields = {
  title: z.string().trim().min(2).max(150),
  slug: slugSchema.optional(),
  shortDescription: z.string().trim().min(10).max(350),
  overview: z.string().trim().max(5000).optional(),
  challenge: z.string().trim().max(5000).optional(),
  solution: z.string().trim().max(5000).optional(),
  features: z.array(z.string().trim().min(1).max(200)).max(50).optional(),
  technologies: z.array(z.string().trim().min(1).max(80)).max(50).optional(),
  category: objectIdSchema.nullable().optional(),
  coverImage: mediaAssetSchema.nullable().optional(),
  gallery: z.array(galleryItemSchema).max(30).optional(),
  githubUrl: z.string().trim().url().nullable().optional(),
  liveUrl: z.string().trim().url().nullable().optional(),
  results: z.string().trim().max(2000).optional(),
  relatedProjects: z.array(objectIdSchema).max(20).optional(),
  isFeatured: z.boolean().optional(),
  displayOrder: z.coerce.number().int().min(-1000).max(1000).optional(),
  status: z.enum(["draft", "published", "archived"]).optional()
};

const journalFields = {
  title: z.string().trim().min(3).max(200),
  slug: slugSchema.optional(),
  excerpt: z.string().trim().min(10).max(500),
  content: z.string().trim().min(1),
  postType: z.enum(["article", "personal", "tutorial", "book", "note"]).optional(),
  categoryId: objectIdSchema.optional(),
  authorId: objectIdSchema.optional(),
  readingTime: z.coerce.number().int().min(1).max(600).optional(),
  coverImage: mediaAssetSchema.nullable().optional(),
  isFeatured: z.boolean().optional(),
  seo: z
    .object({
      metaTitle: z.string().trim().max(160).optional(),
      metaDescription: z.string().trim().max(320).optional()
    })
    .partial()
    .optional(),
  status: z.enum(["draft", "published", "archived", "scheduled"]).optional(),
  scheduledFor: z.coerce.date().nullable().optional()
};

const bookNoteFields = {
  title: z.string().trim().min(3).max(200),
  slug: slugSchema.optional(),
  author: z.string().trim().min(2).max(120).optional(),
  subject: z.string().trim().min(2).max(120).optional(),
  topic: z.string().trim().max(160).optional(),
  category: z.string().trim().min(2).max(120).optional(),
  description: z.string().trim().min(20).max(2000),
  contentHtml: z.string().trim().max(200000).optional(),
  accessType: z.enum(["free", "paid"]).optional(),
  tableOfContents: z.array(z.string().trim().min(1).max(300)).max(200).optional(),
  coverImage: mediaAssetSchema.nullable().optional(),
  pdfUrl: z.string().trim().max(2000).optional(),
  fileType: z.string().trim().max(40).optional(),
  fileSize: z.coerce.number().int().min(0).optional(),
  isFeatured: z.boolean().optional(),
  status: z.enum(["draft", "published", "archived"]).optional()
};

export const adminListQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    search: z.string().trim().max(150).optional(),
    status: z.string().trim().max(40).optional(),
    accessType: z.enum(["free", "paid"]).optional(),
    sort: z.enum(["createdAt", "updatedAt", "publishedAt"]).default("createdAt"),
    order: z.enum(["asc", "desc"]).default("desc")
  })
  .strict();

export const adminCommentsQuerySchema = adminListQuerySchema.extend({
  postId: objectIdSchema.optional(),
  userId: objectIdSchema.optional()
});

export const mediaUploadSignatureSchema = z.object({
  resourceType: z.enum(["image", "raw"])
}).strict();

export const createProjectBodySchema = z.object(projectFields).strict();
export const updateProjectBodySchema = z.object(projectFields).partial();

export const createJournalBodySchema = z.object(journalFields).strict();
export const updateJournalBodySchema = z.object(journalFields).partial();
export const journalStatusBodySchema = z.object({ status: z.enum(["draft", "published", "archived", "scheduled"]) });

export const createBookBodySchema = z.object(bookNoteFields).strict();
export const updateBookBodySchema = z.object(bookNoteFields).partial();

export const createNoteBodySchema = z.object(bookNoteFields).strict();
export const updateNoteBodySchema = z.object(bookNoteFields).partial();

const commentModerationBodySchema = z
  .object({
    status: z.enum(["visible", "hidden", "deleted"]).optional(),
    moderation: z
      .object({
        reason: z
          .enum(["spam", "abusive", "privacy", "misleading", "off_topic", "copyright", "other", null])
          .nullable()
          .optional(),
        explanation: z.string().trim().max(1000).optional(),
        moderatedBy: objectIdSchema.optional()
      })
      .partial()
      .optional()
  })
  .partial();

const commentAppealBodySchema = z
  .object({
    appeal: z
      .object({
        status: z
          .enum(["none", "submitted", "under_review", "accepted", "rejected", "withdrawn"])
          .optional(),
        explanation: z.string().trim().max(2000).optional(),
        evidenceUrl: z.string().trim().url().nullable().optional(),
        adminExplanation: z.string().trim().max(1000).optional()
      })
      .partial()
      .optional()
  })
  .partial();

const statusBodySchema = z
  .object({
    status: z.enum(["new", "in_progress", "resolved", "rejected"]).optional(),
    adminNotes: z.string().trim().max(2000).optional()
  })
  .partial();

const contentStatusBodySchema = z
  .object({
    status: z.enum(["draft", "published", "archived"]).optional()
  })
  .partial();

const enquiryStatusBodySchema = z
  .object({
    status: z.enum(["new", "in_progress", "resolved", "rejected"]).optional()
  })
  .partial();

export {
  commentModerationBodySchema,
  commentAppealBodySchema,
  statusBodySchema,
  contentStatusBodySchema,
  enquiryStatusBodySchema
};

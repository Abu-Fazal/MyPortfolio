import { z } from "zod";

export const createIssueReportSchema = z
  .object({
    reporterEmail: z.string().trim().email("Please provide a valid email address").max(254).optional().nullable(),
    issueType: z.enum(["bug", "ui", "broken_link", "performance", "security", "content", "other"]).default("bug"),
    title: z.string().trim().min(3, "Issue title must be at least 3 characters").max(200, "Issue title cannot exceed 200 characters"),
    description: z.string().trim().min(10, "Issue description must be at least 10 characters").max(4000, "Issue description cannot exceed 4000 characters"),
    affectedUrl: z.string().trim().max(500, "Affected URL cannot exceed 500 characters").optional().default(""),
    screenshotUrl: z.string().trim().url("Screenshot URL must be a valid HTTP or HTTPS URL").max(2000).optional().nullable()
  })
  .strict();
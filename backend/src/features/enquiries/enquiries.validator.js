import { z } from "zod";

export const createEnquirySchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
    email: z.string().trim().toLowerCase().email("Valid email is required").max(254),
    subject: z.string().trim().min(2, "Subject must be at least 2 characters").max(150),
    message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
    source: z.enum(["home", "contact", "project"]).default("contact"),
    pageUrl: z.string().trim().max(300).optional()
  })
  .strict();

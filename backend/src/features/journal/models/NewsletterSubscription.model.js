import mongoose from "mongoose";
import { createModel } from "../../../shared/schemas/common.schema.js";

const newsletterSubscriptionSchema = new mongoose.Schema({
  email: { type: String, required: true, lowercase: true, trim: true, unique: true, index: true },
  tokenHash: { type: String, default: "", select: false },
  confirmedAt: { type: Date, default: null },
  tokenExpiresAt: { type: Date, default: null }
}, { timestamps: true });

export const NewsletterSubscription = createModel("NewsletterSubscription", newsletterSubscriptionSchema);

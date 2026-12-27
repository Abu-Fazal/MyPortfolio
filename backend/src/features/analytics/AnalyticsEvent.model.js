import mongoose from "mongoose";
import { createModel } from "../../shared/schemas/common.schema.js";

const analyticsEventSchema = new mongoose.Schema({
  type: { type: String, enum: ["page_view", "section_view", "click"], required: true, index: true },
  path: { type: String, required: true, maxlength: 200, index: true },
  target: { type: String, maxlength: 100, default: "" }
}, { timestamps: true });

analyticsEventSchema.index({ createdAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 400 });
export const AnalyticsEvent = createModel("AnalyticsEvent", analyticsEventSchema);

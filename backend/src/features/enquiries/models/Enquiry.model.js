import mongoose from "mongoose";
import { createModel, softDeleteFields } from "../../../shared/schemas/common.schema.js";

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [100, "Name cannot exceed 100 characters"]
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      maxlength: [254, "Email cannot exceed 254 characters"],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Valid email is required"]
    },
    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
      minlength: [2, "Subject must be at least 2 characters"],
      maxlength: [150, "Subject cannot exceed 150 characters"]
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
      minlength: [10, "Message must be at least 10 characters"],
      maxlength: [5000, "Message cannot exceed 5000 characters"]
    },
    source: {
      type: String,
      enum: ["home", "contact", "project"],
      default: "contact"
    },
    pageUrl: {
      type: String,
      trim: true,
      default: "",
      maxlength: [300, "Page URL cannot exceed 300 characters"]
    },
    status: {
      type: String,
      enum: ["new", "in_progress", "resolved", "rejected"],
      default: "new",
      index: true
    },
    ...softDeleteFields
  },
  { timestamps: true }
);

enquirySchema.index({ status: 1, createdAt: -1 });

export const Enquiry = createModel("Enquiry", enquirySchema);
export default Enquiry;

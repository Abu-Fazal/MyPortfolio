import mongoose from "mongoose";
import {
  SLUG_FORMAT_REGEX,
  createModel,
  mediaAssetSchema,
  softDeleteFields
} from "../../../shared/schemas/common.schema.js";

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Note title is required"],
      trim: true,
      minlength: [3, "Note title must be at least 3 characters"],
      maxlength: [200, "Note title cannot exceed 200 characters"]
    },
    slug: {
      type: String,
      required: [true, "Note slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [SLUG_FORMAT_REGEX, "Slug must contain only lowercase letters, numbers, and hyphens"]
    },
    subject: {
      type: String,
      required: [true, "Note subject is required"],
      trim: true,
      minlength: [2, "Note subject must be at least 2 characters"],
      maxlength: [120, "Note subject cannot exceed 120 characters"]
    },
    topic: {
      type: String,
      trim: true,
      default: "",
      maxlength: [160, "Note topic cannot exceed 160 characters"]
    },
    category: {
      type: String,
      required: [true, "Note category is required"],
      trim: true,
      minlength: [2, "Note category must be at least 2 characters"],
      maxlength: [120, "Note category cannot exceed 120 characters"]
    },
    description: {
      type: String,
      required: [true, "Note description is required"],
      trim: true,
      minlength: [20, "Note description must be at least 20 characters"],
      maxlength: [2000, "Note description cannot exceed 2000 characters"]
    },
    contentHtml: {
      type: String,
      trim: true,
      default: ""
    },
    accessType: {
      type: String,
      enum: ["free", "paid"],
      default: "free",
      index: true
    },
    tableOfContents: {
      type: [String],
      default: []
    },
    coverImage: {
      type: mediaAssetSchema,
      default: () => ({})
    },
    pdfUrl: {
      type: String,
      trim: true,
      default: ""
    },
    fileType: {
      type: String,
      trim: true,
      default: "pdf"
    },
    fileSize: {
      type: Number,
      min: 0,
      default: 0
    },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
      index: true
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true
    },
    publishedAt: {
      type: Date,
      default: null
    },
    ...softDeleteFields
  },
  {
    timestamps: true
  }
);

noteSchema.index({ status: 1, isDeleted: 1, publishedAt: -1 });
noteSchema.index({ accessType: 1, status: 1, isDeleted: 1 });
noteSchema.index({ category: 1, status: 1, isDeleted: 1 });

export const Note = createModel("Note", noteSchema);
export default Note;
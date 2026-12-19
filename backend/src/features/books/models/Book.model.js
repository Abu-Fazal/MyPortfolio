import mongoose from "mongoose";
import {
  SLUG_FORMAT_REGEX,
  createModel,
  mediaAssetSchema,
  softDeleteFields
} from "../../../shared/schemas/common.schema.js";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required"],
      trim: true,
      minlength: [3, "Book title must be at least 3 characters"],
      maxlength: [200, "Book title cannot exceed 200 characters"]
    },
    slug: {
      type: String,
      required: [true, "Book slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [SLUG_FORMAT_REGEX, "Slug must contain only lowercase letters, numbers, and hyphens"]
    },
    author: {
      type: String,
      required: [true, "Book author is required"],
      trim: true,
      minlength: [2, "Book author must be at least 2 characters"],
      maxlength: [120, "Book author cannot exceed 120 characters"]
    },
    description: {
      type: String,
      required: [true, "Book description is required"],
      trim: true,
      minlength: [20, "Book description must be at least 20 characters"],
      maxlength: [2000, "Book description cannot exceed 2000 characters"]
    },
    category: {
      type: String,
      required: [true, "Book category is required"],
      trim: true,
      minlength: [2, "Book category must be at least 2 characters"],
      maxlength: [120, "Book category cannot exceed 120 characters"]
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

bookSchema.index({ status: 1, isDeleted: 1, publishedAt: -1 });
bookSchema.index({ accessType: 1, status: 1, isDeleted: 1 });
bookSchema.index({ category: 1, status: 1, isDeleted: 1 });

export const Book = createModel("Book", bookSchema);
export default Book;
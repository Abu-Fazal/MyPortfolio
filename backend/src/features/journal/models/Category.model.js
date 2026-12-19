import mongoose from "mongoose";
import {
  SLUG_FORMAT_REGEX,
  createModel,
  softDeleteFields
} from "../../../shared/schemas/common.schema.js";

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      trim: true,
      minlength: [2, "Category name must be at least 2 characters"],
      maxlength: [80, "Category name cannot exceed 80 characters"]
    },
    slug: {
      type: String,
      required: [true, "Category slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [SLUG_FORMAT_REGEX, "Slug must contain only lowercase letters, numbers, and hyphens"]
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters"],
      default: ""
    },
    scope: {
      type: String,
      enum: ["journal", "project", "both"],
      default: "journal",
      index: true
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true
    },
    sortOrder: {
      type: Number,
      default: 0
    },
    ...softDeleteFields
  },
  {
    timestamps: true
  }
);

categorySchema.index({ scope: 1, isActive: 1, isDeleted: 1 });

export const Category = createModel("Category", categorySchema);
export default Category;

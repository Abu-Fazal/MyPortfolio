import mongoose from "mongoose";
import {
  SLUG_FORMAT_REGEX,
  createModel,
  mediaAssetSchema,
  softDeleteFields
} from "../../../shared/schemas/common.schema.js";

const journalPostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Article title is required"],
      trim: true,
      minlength: [3, "Article title must be at least 3 characters"],
      maxlength: [200, "Article title cannot exceed 200 characters"]
    },
    slug: {
      type: String,
      required: [true, "Article slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [SLUG_FORMAT_REGEX, "Slug must contain only lowercase letters, numbers, and hyphens"]
    },
    excerpt: {
      type: String,
      required: [true, "Article excerpt is required"],
      trim: true,
      maxlength: [500, "Excerpt cannot exceed 500 characters"]
    },
    coverImage: {
      type: mediaAssetSchema,
      default: () => ({})
    },
    content: {
      type: String,
      required: [true, "Article content is required"]
    },
    postType: {
      type: String,
      enum: ["article", "personal", "tutorial", "book", "note"],
      default: "article",
      index: true
    },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
      index: true
    },
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      required: [true, "Author is required"],
      index: true
    },
    readingTime: {
      type: Number,
      min: [1, "Reading time must be at least 1 minute"],
      default: 1
    },
    likesCount: {
      type: Number,
      min: 0,
      default: 0
    },
    commentsCount: {
      type: Number,
      min: 0,
      default: 0
    },
    seo: {
      metaTitle: {
        type: String,
        trim: true,
        maxlength: [160, "Meta title cannot exceed 160 characters"],
        default: ""
      },
      metaDescription: {
        type: String,
        trim: true,
        maxlength: [320, "Meta description cannot exceed 320 characters"],
        default: ""
      }
    },
    status: {
      type: String,
      enum: ["draft", "published", "archived", "scheduled"],
      default: "draft",
      index: true
    },
    publishedAt: {
      type: Date,
      default: null
    },
    scheduledFor: {
      type: Date,
      default: null
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true
    },
    ...softDeleteFields
  },
  {
    timestamps: true
  }
);

journalPostSchema.index({ status: 1, isDeleted: 1, publishedAt: -1 });
journalPostSchema.index({ categoryId: 1, status: 1, isDeleted: 1 });

export const JournalPost = createModel("JournalPost", journalPostSchema);
export default JournalPost;

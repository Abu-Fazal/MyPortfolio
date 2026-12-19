import mongoose from "mongoose";
import {
  SLUG_FORMAT_REGEX,
  createModel,
  isOptionalHttpUrl,
  mediaAssetSchema,
  softDeleteFields
} from "../../../shared/schemas/common.schema.js";

const galleryItemSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: [true, "Gallery image URL is required"],
      trim: true
    },
    publicId: {
      type: String,
      trim: true,
      default: ""
    },
    alt: {
      type: String,
      trim: true,
      maxlength: 200,
      default: ""
    },
    caption: {
      type: String,
      trim: true,
      maxlength: 300,
      default: ""
    }
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      minlength: [2, "Project title must be at least 2 characters"],
      maxlength: [150, "Project title cannot exceed 150 characters"]
    },
    slug: {
      type: String,
      required: [true, "Project slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [SLUG_FORMAT_REGEX, "Slug must contain only lowercase letters, numbers, and hyphens"]
    },
    shortDescription: {
      type: String,
      required: [true, "Short description is required"],
      trim: true,
      maxlength: [350, "Short description cannot exceed 350 characters"]
    },
    overview: {
      type: String,
      trim: true,
      default: ""
    },
    challenge: {
      type: String,
      trim: true,
      default: ""
    },
    solution: {
      type: String,
      trim: true,
      default: ""
    },
    features: {
      type: [String],
      default: []
    },
    technologies: {
      type: [String],
      default: []
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      default: null,
      index: true
    },
    coverImage: {
      type: mediaAssetSchema,
      default: () => ({})
    },
    gallery: {
      type: [galleryItemSchema],
      default: []
    },
    githubUrl: {
      type: String,
      trim: true,
      default: null,
      validate: {
        validator: isOptionalHttpUrl,
        message: "GitHub URL must be a valid HTTP or HTTPS URL"
      }
    },
    liveUrl: {
      type: String,
      trim: true,
      default: null,
      validate: {
        validator: isOptionalHttpUrl,
        message: "Live URL must be a valid HTTP or HTTPS URL"
      }
    },
    results: {
      type: String,
      trim: true,
      default: ""
    },
    relatedProjects: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project"
      }
    ],
    isFeatured: {
      type: Boolean,
      default: false,
      index: true
    },
    displayOrder: {
      type: Number,
      default: 0
    },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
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

projectSchema.index({ status: 1, isDeleted: 1, isFeatured: -1, displayOrder: 1 });

export const Project = createModel("Project", projectSchema);
export default Project;

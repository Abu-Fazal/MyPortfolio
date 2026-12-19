import mongoose from "mongoose";
import {
  createModel,
  isOptionalEmail,
  isOptionalHttpUrl,
  softDeleteFields
} from "../../../shared/schemas/common.schema.js";

const issueReportSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true
    },
    reporterEmail: {
      type: String,
      lowercase: true,
      trim: true,
      default: null,
      validate: {
        validator: isOptionalEmail,
        message: "Please provide a valid reporter email address"
      }
    },
    issueType: {
      type: String,
      enum: ["bug", "ui", "broken_link", "performance", "security", "content", "other"],
      default: "bug"
    },
    title: {
      type: String,
      required: [true, "Issue title is required"],
      trim: true,
      minlength: [3, "Issue title must be at least 3 characters"],
      maxlength: [200, "Issue title cannot exceed 200 characters"]
    },
    description: {
      type: String,
      required: [true, "Issue description is required"],
      trim: true,
      minlength: [10, "Issue description must be at least 10 characters"],
      maxlength: [4000, "Issue description cannot exceed 4000 characters"]
    },
    affectedUrl: {
      type: String,
      trim: true,
      maxlength: [500, "Affected URL cannot exceed 500 characters"],
      default: ""
    },
    screenshotUrl: {
      type: String,
      trim: true,
      default: null,
      validate: {
        validator: isOptionalHttpUrl,
        message: "Screenshot URL must be a valid HTTP or HTTPS URL"
      }
    },
    status: {
      type: String,
      enum: ["new", "in_progress", "resolved", "rejected"],
      default: "new",
      index: true
    },
    adminNotes: {
      type: String,
      trim: true,
      maxlength: [2000, "Admin notes cannot exceed 2000 characters"],
      default: "",
      select: false
    },
    resolvedAt: {
      type: Date,
      default: null
    },
    ...softDeleteFields
  },
  {
    timestamps: true
  }
);

issueReportSchema.index({ status: 1, createdAt: -1 });
issueReportSchema.index({ isDeleted: 1, createdAt: -1 });

export const IssueReport = createModel("IssueReport", issueReportSchema);
export default IssueReport;

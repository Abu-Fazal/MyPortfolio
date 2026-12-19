import mongoose from "mongoose";
import { createModel, softDeleteFields } from "../../../shared/schemas/common.schema.js";

const moderationSchema = new mongoose.Schema(
  {
    reason: {
      type: String,
      enum: ["spam", "abusive", "privacy", "misleading", "off_topic", "copyright", "other", null],
      default: null
    },
    explanation: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: ""
    },
    moderatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null
    },
    moderatedAt: {
      type: Date,
      default: null
    }
  },
  { _id: false }
);

const appealSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ["none", "submitted", "under_review", "accepted", "rejected", "withdrawn"],
      default: "none"
    },
    explanation: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: ""
    },
    evidenceUrl: {
      type: String,
      trim: true,
      default: null
    },
    adminExplanation: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: ""
    },
    submittedAt: {
      type: Date,
      default: null
    },
    reviewedAt: {
      type: Date,
      default: null
    }
  },
  { _id: false }
);

/**
 * Single-level nested comment schema aligned with ADR-004 (parentId reference).
 */
const commentSchema = new mongoose.Schema(
  {
    postId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "JournalPost",
      required: [true, "Journal post reference is required"],
      index: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User reference is required"],
      index: true
    },
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comment",
      default: null,
      index: true
    },
    content: {
      type: String,
      required: [true, "Comment content is required"],
      trim: true,
      minlength: [1, "Comment cannot be empty"],
      maxlength: [2000, "Comment cannot exceed 2000 characters"]
    },
    status: {
      type: String,
      enum: ["visible", "hidden", "deleted"],
      default: "visible",
      index: true
    },
    isEdited: {
      type: Boolean,
      default: false
    },
    editedAt: {
      type: Date,
      default: null
    },
    moderation: {
      type: moderationSchema,
      default: () => ({})
    },
    appeal: {
      type: appealSchema,
      default: () => ({})
    },
    ...softDeleteFields
  },
  {
    timestamps: true
  }
);

commentSchema.pre("validate", function ensureNotSelfReply() {
  if (this.parentId && this._id && this.parentId.equals(this._id)) {
    this.invalidate("parentId", "A comment cannot reference itself as parentId");
  }
});

commentSchema.index({ postId: 1, parentId: 1, createdAt: -1 });
commentSchema.index({ userId: 1, isDeleted: 1 });
commentSchema.index({ status: 1, "appeal.status": 1 });

export const Comment = createModel("Comment", commentSchema);
export default Comment;

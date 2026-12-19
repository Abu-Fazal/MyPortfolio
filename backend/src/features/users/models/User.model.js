import mongoose from "mongoose";
import {
  EMAIL_FORMAT_REGEX,
  createModel,
  softDeleteFields
} from "../../../shared/schemas/common.schema.js";

const userSchema = new mongoose.Schema(
  {
    googleId: {
      type: String,
      required: [true, "Google ID is required"],
      unique: true,
      trim: true
    },
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [1, "Name cannot be empty"],
      maxlength: [120, "Name cannot exceed 120 characters"]
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [EMAIL_FORMAT_REGEX, "Please provide a valid email address"]
    },
    profileImage: {
      type: String,
      trim: true,
      default: null
    },
    role: {
      type: String,
      enum: ["user"],
      default: "user",
      immutable: true
    },
    status: {
      type: String,
      enum: ["active", "blocked", "deleted"],
      default: "active",
      index: true
    },
    lastLoginAt: {
      type: Date,
      default: null
    },
    ...softDeleteFields
  },
  {
    timestamps: true
  }
);

userSchema.index({ status: 1, isDeleted: 1 });

export const User = createModel("User", userSchema);
export default User;

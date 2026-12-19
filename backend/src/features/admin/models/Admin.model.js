import mongoose from "mongoose";
import {
  EMAIL_FORMAT_REGEX,
  createModel,
  softDeleteFields
} from "../../../shared/schemas/common.schema.js";

const adminSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Admin username is required"],
      unique: true,
      lowercase: true,
      trim: true,
      minlength: [3, "Username must be at least 3 characters"],
      maxlength: [50, "Username cannot exceed 50 characters"]
    },
    email: {
      type: String,
      required: [true, "Admin email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [EMAIL_FORMAT_REGEX, "Please provide a valid email address"]
    },
    name: {
      type: String,
      required: [true, "Admin name is required"],
      trim: true,
      maxlength: [120, "Name cannot exceed 120 characters"],
      default: "Abu Fazal"
    },
    passwordHash: {
      type: String,
      required: [true, "Password hash is required"],
      select: false
    },
    role: {
      type: String,
      enum: ["admin"],
      default: "admin",
      immutable: true
    },
    permissions: {
      type: [String],
      default: ["*"]
    },
    status: {
      type: String,
      enum: ["active", "disabled"],
      default: "active",
      index: true
    },
    passwordResetTokenHash: {
      type: String,
      default: null,
      select: false
    },
    passwordResetExpiresAt: {
      type: Date,
      default: null,
      select: false
    },
    lastLoginAt: {
      type: Date,
      default: null
    },
    ...softDeleteFields
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.passwordHash;
        delete ret.passwordResetTokenHash;
        delete ret.passwordResetExpiresAt;
        return ret;
      }
    }
  }
);

export const Admin = createModel("Admin", adminSchema);
export default Admin;

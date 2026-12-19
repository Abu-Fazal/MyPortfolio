import mongoose from "mongoose";
import { createModel } from "../../../shared/schemas/common.schema.js";

/**
 * Server-side refresh token session record enabling stateless Vercel rotation,
 * logout revocation, and refresh-token reuse detection.
 */
const authSessionSchema = new mongoose.Schema(
  {
    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "Session subject ID is required"],
      index: true
    },
    subjectType: {
      type: String,
      enum: ["user", "admin"],
      required: [true, "Session subject type is required"],
      index: true
    },
    refreshTokenHash: {
      type: String,
      required: [true, "Refresh token hash is required"],
      select: false
    },
    isRevoked: {
      type: Boolean,
      default: false,
      index: true
    },
    revokedAt: {
      type: Date,
      default: null
    },
    revokedReason: {
      type: String,
      trim: true,
      maxlength: 120,
      default: null
    },
    lastRefreshedAt: {
      type: Date,
      default: null
    },
    ipAddress: {
      type: String,
      trim: true,
      maxlength: 64,
      default: ""
    },
    userAgent: {
      type: String,
      trim: true,
      maxlength: 300,
      default: ""
    },
    expiresAt: {
      type: Date,
      required: [true, "Session expiry date is required"]
    }
  },
  {
    timestamps: true
  }
);

authSessionSchema.index({ subjectId: 1, subjectType: 1, isRevoked: 1 });
authSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const AuthSession = createModel("AuthSession", authSessionSchema);
export default AuthSession;

import mongoose from "mongoose";

export const SLUG_FORMAT_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const EMAIL_FORMAT_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const HTTP_URL_REGEX = /^https?:\/\/.+/i;

/**
 * Shared soft-delete field definitions aligned with TRD Section 7.9.
 */
export const softDeleteFields = {
  isDeleted: {
    type: Boolean,
    default: false,
    index: true
  },
  deletedAt: {
    type: Date,
    default: null
  }
};

/**
 * Reusable Cloudinary media reference sub-schema.
 */
export const mediaAssetSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      trim: true,
      default: ""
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
    }
  },
  { _id: false }
);

/**
 * Validates an optional HTTP/HTTPS URL when present and non-empty.
 */
export function isOptionalHttpUrl(value) {
  if (value === null || value === undefined || value === "") {
    return true;
  }
  return HTTP_URL_REGEX.test(value);
}

/**
 * Validates an optional email address when present and non-empty.
 */
export function isOptionalEmail(value) {
  if (value === null || value === undefined || value === "") {
    return true;
  }
  return EMAIL_FORMAT_REGEX.test(value);
}

/**
 * Safely registers or returns an existing Mongoose model across serverless warm invocations.
 */
export function createModel(name, schema) {
  return mongoose.models[name] || mongoose.model(name, schema);
}

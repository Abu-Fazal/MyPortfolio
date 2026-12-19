import { DEFAULT_CODE_BY_STATUS, ERROR_CODES } from "./error-codes.js";

/**
 * Centralized operational application error class.
 * Carries HTTP status code, semantic status ("fail" | "error"), machine error code, and field details.
 */
export class AppError extends Error {
  constructor(message, statusCode = 500, code = undefined, errors = []) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
    this.code =
      code ||
      DEFAULT_CODE_BY_STATUS[statusCode] ||
      (statusCode >= 500 ? ERROR_CODES.INTERNAL_ERROR : ERROR_CODES.BAD_REQUEST);
    this.errors = Array.isArray(errors) ? errors : [];
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

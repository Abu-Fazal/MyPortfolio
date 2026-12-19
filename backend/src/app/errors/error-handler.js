import { config } from "../config/env.js";
import { formatZodIssues } from "../../shared/utils/api-response.js";
import { AppError } from "./AppError.js";
import { ERROR_CODES } from "./error-codes.js";

/**
 * Normalizes known framework, validation, and database errors into AppError instances.
 */
export function normalizeError(err) {
  if (err instanceof AppError) {
    return err;
  }

  if (err?.name === "ZodError") {
    const issues = err.issues || err.errors || [];
    return new AppError(
      "Validation failed",
      400,
      ERROR_CODES.VALIDATION_ERROR,
      formatZodIssues(issues)
    );
  }

  if (err?.name === "ValidationError" && err.errors) {
    const details = Object.values(err.errors).map((item) => ({
      field: item.path || "field",
      message: item.message || "Invalid value"
    }));
    return new AppError("Validation failed", 400, ERROR_CODES.VALIDATION_ERROR, details);
  }

  if (err?.name === "CastError") {
    const field = err.path || "id";
    return new AppError(`Invalid value for ${field}`, 400, ERROR_CODES.BAD_REQUEST, [
      { field, message: `Invalid ${err.kind || "identifier"}` }
    ]);
  }

  if (err?.code === 11000) {
    const duplicateFields = Object.keys(err.keyPattern || err.keyValue || {});
    const details = duplicateFields.map((field) => ({
      field,
      message: `${field} already exists`
    }));
    return new AppError("Resource already exists", 409, ERROR_CODES.CONFLICT, details);
  }

  if ((err instanceof SyntaxError && err.status === 400) || err?.type === "entity.parse.failed") {
    return new AppError("Invalid JSON request payload", 400, ERROR_CODES.BAD_REQUEST);
  }

  if (err?.type === "entity.too.large" || err?.status === 413) {
    return new AppError("Request payload exceeds allowed limit", 413, ERROR_CODES.PAYLOAD_TOO_LARGE);
  }

  if (err?.name === "TokenExpiredError") {
    return new AppError("Authentication token has expired", 401, ERROR_CODES.UNAUTHORIZED);
  }

  if (err?.name === "JsonWebTokenError") {
    return new AppError("Invalid authentication token", 401, ERROR_CODES.UNAUTHORIZED);
  }

  if (err?.name === "MongooseServerSelectionError" || err?.name === "MongoNetworkError") {
    return new AppError(
      "Database service is temporarily unavailable",
      503,
      ERROR_CODES.SERVICE_UNAVAILABLE
    );
  }

  const unexpected = new AppError("Internal server error", 500, ERROR_CODES.INTERNAL_ERROR);
  unexpected.isOperational = false;
  return unexpected;
}

/**
 * Fallback middleware for unmatched API routes.
 */
export function notFoundHandler(req, _res, next) {
  next(new AppError(`Route ${req.method} ${req.originalUrl} not found`, 404, ERROR_CODES.NOT_FOUND));
}

/**
 * Centralized Express error-handling middleware returning standardized API error JSON.
 * Never leaks stack traces or sensitive infrastructure details in responses.
 */
export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const normalized = normalizeError(err);

  if (!config.isTest && (!normalized.isOperational || normalized.statusCode >= 500)) {
    const safeRoute = typeof req?.originalUrl === "string" ? req.originalUrl.split("?")[0] : null;
    console.error(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        level: "ERROR",
        requestId: req?.id || null,
        method: req?.method || null,
        route: safeRoute,
        statusCode: normalized.statusCode,
        code: normalized.code,
        message: err?.message || normalized.message
      })
    );
  }

  return res.status(normalized.statusCode).json({
    success: false,
    message: normalized.message,
    code: normalized.code,
    errors: normalized.errors
  });
}

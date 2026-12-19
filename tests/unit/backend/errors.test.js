import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { z } from "zod";
import { AppError } from "../../../backend/src/app/errors/AppError.js";
import { ERROR_CODES } from "../../../backend/src/app/errors/error-codes.js";
import {
  errorHandler,
  normalizeError,
  notFoundHandler
} from "../../../backend/src/app/errors/error-handler.js";

function createMockRes() {
  const res = {
    headersSent: false,
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    }
  };
  return res;
}

describe("Centralized Error Handling & AppError Tests", () => {
  test("AppError sets status 'error' for 5xx and 'fail' for 4xx", () => {
    const clientErr = new AppError("Bad input", 422, ERROR_CODES.UNPROCESSABLE_ENTITY, [
      { field: "slug", message: "Invalid slug" }
    ]);
    assert.strictEqual(clientErr.status, "fail");
    assert.strictEqual(clientErr.code, "UNPROCESSABLE_ENTITY");
    assert.strictEqual(clientErr.errors.length, 1);

    const serverErr = new AppError("Service down", 503);
    assert.strictEqual(serverErr.status, "error");
    assert.strictEqual(serverErr.code, "SERVICE_UNAVAILABLE");
  });

  test("normalizeError maps ZodError, Mongoose ValidationError, CastError, and duplicate key 11000", () => {
    const zodResult = z.object({ email: z.string().email() }).safeParse({ email: "bad" });
    const zodAppErr = normalizeError(zodResult.error);
    assert.strictEqual(zodAppErr.statusCode, 400);
    assert.strictEqual(zodAppErr.code, "VALIDATION_ERROR");
    assert.strictEqual(zodAppErr.errors[0].field, "email");

    const mongooseValErr = normalizeError({
      name: "ValidationError",
      errors: {
        title: { path: "title", message: "Title is required" }
      }
    });
    assert.strictEqual(mongooseValErr.statusCode, 400);
    assert.strictEqual(mongooseValErr.code, "VALIDATION_ERROR");
    assert.deepStrictEqual(mongooseValErr.errors, [{ field: "title", message: "Title is required" }]);

    const castErr = normalizeError({ name: "CastError", path: "id", kind: "ObjectId" });
    assert.strictEqual(castErr.statusCode, 400);
    assert.strictEqual(castErr.code, "BAD_REQUEST");

    const dupErr = normalizeError({ code: 11000, keyPattern: { slug: 1 } });
    assert.strictEqual(dupErr.statusCode, 409);
    assert.strictEqual(dupErr.code, "CONFLICT");
    assert.deepStrictEqual(dupErr.errors, [{ field: "slug", message: "slug already exists" }]);
  });

  test("normalizeError maps JWT, payload size, DB connectivity, and redacts unexpected errors", () => {
    assert.strictEqual(normalizeError({ name: "TokenExpiredError" }).statusCode, 401);
    assert.strictEqual(normalizeError({ name: "JsonWebTokenError" }).statusCode, 401);
    assert.strictEqual(normalizeError({ type: "entity.too.large" }).statusCode, 413);
    assert.strictEqual(normalizeError({ name: "MongooseServerSelectionError" }).statusCode, 503);

    const unexpected = normalizeError(new Error("mongodb+srv://secret:pass@cluster"));
    assert.strictEqual(unexpected.statusCode, 500);
    assert.strictEqual(unexpected.code, "INTERNAL_ERROR");
    assert.strictEqual(unexpected.isOperational, false);
    assert.strictEqual(unexpected.message, "Internal server error");
  });

  test("notFoundHandler forwards a 404 AppError", () => {
    let forwarded = null;
    notFoundHandler({ method: "GET", originalUrl: "/api/missing" }, {}, (err) => {
      forwarded = err;
    });

    assert.ok(forwarded instanceof AppError);
    assert.strictEqual(forwarded.statusCode, 404);
    assert.strictEqual(forwarded.code, "NOT_FOUND");
  });

  test("errorHandler writes standardized error response without stack traces", () => {
    const res = createMockRes();
    const err = new AppError("Validation failed", 400, ERROR_CODES.VALIDATION_ERROR, [
      { field: "email", message: "Invalid email" }
    ]);

    errorHandler(err, { id: "req-123" }, res, () => {});

    assert.strictEqual(res.statusCode, 400);
    assert.deepStrictEqual(res.body, {
      success: false,
      message: "Validation failed",
      code: "VALIDATION_ERROR",
      errors: [{ field: "email", message: "Invalid email" }]
    });
    assert.strictEqual("stack" in res.body, false);
  });
});

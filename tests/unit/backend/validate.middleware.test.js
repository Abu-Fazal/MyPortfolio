import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { z } from "zod";
import { validate } from "../../../backend/src/app/middleware/validate.middleware.js";
import { AppError } from "../../../backend/src/app/errors/AppError.js";
import {
  createPaginationQuerySchema,
  idParamSchema,
  slugParamSchema
} from "../../../backend/src/shared/validators/common.validator.js";

function createExpress5LikeReq({ body = {}, params = {}, query = {} } = {}) {
  const req = { body, params };
  Object.defineProperty(req, "query", {
    get() {
      return query;
    },
    configurable: true,
    enumerable: true
  });
  return req;
}

describe("Zod Request Validation Middleware Tests", () => {
  test("Throws TypeError if configured without any valid Zod schema", () => {
    assert.throws(() => validate(), TypeError);
    assert.throws(() => validate({}), TypeError);
  });

  test("Validates and coerces params, Express 5 read-only query getter, and strict body", () => {
    const middleware = validate({
      params: slugParamSchema,
      query: createPaginationQuerySchema(["createdAt", "title"]),
      body: z
        .object({
          name: z.string().trim().min(2),
          email: z.string().email()
        })
        .strict()
    });

    const req = createExpress5LikeReq({
      params: { slug: "Sabr-Studio" },
      query: { page: "2", limit: "25", order: "asc" },
      body: { name: "  Abu Fazal  ", email: "abu@example.com" }
    });

    let nextErr = "NOT_CALLED";
    middleware(req, {}, (err) => {
      nextErr = err;
    });

    assert.strictEqual(nextErr, undefined);
    assert.strictEqual(req.params.slug, "sabr-studio");
    assert.deepStrictEqual(req.query, {
      page: 2,
      limit: 25,
      sort: "createdAt",
      order: "asc"
    });
    assert.deepStrictEqual(req.body, {
      name: "Abu Fazal",
      email: "abu@example.com"
    });
    assert.deepStrictEqual(req.validated.query, req.query);
  });

  test("Forwards standardized 400 VALIDATION_ERROR on invalid input or unknown fields", () => {
    const middleware = validate({
      params: idParamSchema,
      body: z
        .object({
          profile: z.object({
            email: z.string().email("Invalid email format")
          })
        })
        .strict()
    });

    const req = createExpress5LikeReq({
      params: { id: "not-an-object-id" },
      body: {
        profile: { email: "bad-email" },
        unexpected: true
      }
    });

    let capturedError = null;
    middleware(req, {}, (err) => {
      capturedError = err;
    });

    assert.ok(capturedError instanceof AppError);
    assert.strictEqual(capturedError.statusCode, 400);
    assert.strictEqual(capturedError.code, "VALIDATION_ERROR");
    assert.ok(capturedError.errors.some((e) => e.field === "id"));
    assert.ok(capturedError.errors.some((e) => e.field === "profile.email"));
  });

  test("Supports combined Zod schema wrapping body/query/params", () => {
    const combined = z.object({
      body: z.object({
        title: z.string().min(3)
      })
    });

    const middleware = validate(combined);
    const req = createExpress5LikeReq({ body: { title: "No" } });

    let capturedError = null;
    middleware(req, {}, (err) => {
      capturedError = err;
    });

    assert.ok(capturedError instanceof AppError);
    assert.strictEqual(capturedError.code, "VALIDATION_ERROR");
    assert.strictEqual(capturedError.errors[0].field, "body.title");
  });
});

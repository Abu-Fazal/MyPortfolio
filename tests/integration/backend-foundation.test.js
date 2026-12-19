import { test, describe } from "node:test";
import assert from "node:assert/strict";
import express from "express";
import { z } from "zod";
import { createApp } from "../../backend/src/app/app.js";
import { errorHandler, notFoundHandler } from "../../backend/src/app/errors/error-handler.js";
import { requestIdMiddleware } from "../../backend/src/app/middleware/request-id.middleware.js";
import { validate } from "../../backend/src/app/middleware/validate.middleware.js";
import { sendSuccess } from "../../backend/src/shared/utils/api-response.js";
import {
  createPaginationQuerySchema,
  slugParamSchema
} from "../../backend/src/shared/validators/common.validator.js";
import { withTestServer } from "../helpers/http-test-client.js";

describe("Backend Foundation HTTP Integration Tests", () => {
  test("GET /api/health returns 200 with readiness status and X-Request-Id header", async () => {
    const app = createApp();

    await withTestServer(app, async (baseUrl) => {
      const res = await fetch(`${baseUrl}/api/health`);
      const body = await res.json();

      assert.strictEqual(res.status, 200);
      assert.ok(res.headers.get("x-request-id"), "Response must include X-Request-Id header");
      assert.strictEqual(body.status, "ok");
      assert.strictEqual(body.service, "MyPortfolio Backend API");
      assert.strictEqual(typeof body.database?.connected, "boolean");
      assert.strictEqual(typeof body.database?.state, "string");
    });
  });

  test("Unknown /api/* routes return standardized 404 NOT_FOUND response", async () => {
    const app = createApp();

    await withTestServer(app, async (baseUrl) => {
      const res = await fetch(`${baseUrl}/api/non-existent-endpoint`);
      const body = await res.json();

      assert.strictEqual(res.status, 404);
      assert.deepStrictEqual(body, {
        success: false,
        message: "Route GET /api/non-existent-endpoint not found",
        code: "NOT_FOUND",
        errors: []
      });
    });
  });

  test("Malformed JSON payload triggers centralized 400 BAD_REQUEST error response", async () => {
    const app = createApp();

    await withTestServer(app, async (baseUrl) => {
      const res = await fetch(`${baseUrl}/api/anything`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{ invalid-json"
      });
      const body = await res.json();

      assert.strictEqual(res.status, 400);
      assert.strictEqual(body.success, false);
      assert.strictEqual(body.code, "BAD_REQUEST");
    });
  });

  test("Disallowed CORS origin is rejected with 403 FORBIDDEN", async () => {
    const app = createApp();

    await withTestServer(app, async (baseUrl) => {
      const res = await fetch(`${baseUrl}/api/health`, {
        headers: { Origin: "https://untrusted-origin.example.com" }
      });
      const body = await res.json();

      assert.strictEqual(res.status, 403);
      assert.strictEqual(body.success, false);
      assert.strictEqual(body.code, "FORBIDDEN");
    });
  });

  test("Express 5 route with Zod validate() and sendSuccess() handles valid and invalid requests", async () => {
    const app = express();
    app.use(requestIdMiddleware);
    app.use(express.json());

    app.post(
      "/api/test-items/:slug",
      validate({
        params: slugParamSchema,
        query: createPaginationQuerySchema(["createdAt"]),
        body: z
          .object({
            name: z.string().trim().min(2),
            email: z.string().email()
          })
          .strict()
      }),
      (req, res) => {
        return sendSuccess(res, {
          statusCode: 201,
          message: "Created test item",
          data: {
            slug: req.params.slug,
            query: req.query,
            body: req.body
          }
        });
      }
    );

    app.use("/api", notFoundHandler);
    app.use(errorHandler);

    await withTestServer(app, async (baseUrl) => {
      const okRes = await fetch(`${baseUrl}/api/test-items/my-item?page=2&limit=15`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "  Sample  ", email: "sample@example.com" })
      });
      const okBody = await okRes.json();

      assert.strictEqual(okRes.status, 201);
      assert.strictEqual(okBody.success, true);
      assert.strictEqual(okBody.data.slug, "my-item");
      assert.strictEqual(okBody.data.query.page, 2);
      assert.strictEqual(okBody.data.query.limit, 15);
      assert.strictEqual(okBody.data.body.name, "Sample");

      const badRes = await fetch(`${baseUrl}/api/test-items/INVALID_SLUG?limit=999`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "A", email: "bad" })
      });
      const badBody = await badRes.json();

      assert.strictEqual(badRes.status, 400);
      assert.strictEqual(badBody.success, false);
      assert.strictEqual(badBody.code, "VALIDATION_ERROR");
      assert.ok(badBody.errors.length >= 3);
    });
  });
});

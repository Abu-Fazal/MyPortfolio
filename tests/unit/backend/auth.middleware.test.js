import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { AppError } from "../../../backend/src/app/errors/AppError.js";
import { createVerifyTurnstile } from "../../../backend/src/app/middleware/turnstile.middleware.js";
import {
  createOptionalVerifyUser,
  createVerifyAdmin,
  createVerifyUser,
  requireAdminPermissions
} from "../../../backend/src/features/auth/middleware/auth.middleware.js";
import { AUTH_COOKIE_NAMES } from "../../../backend/src/features/auth/services/cookie.service.js";
import {
  signAdminAccessToken,
  signUserAccessToken
} from "../../../backend/src/features/auth/services/jwt.service.js";

const TEST_AUTH_CONFIG = {
  userAccessSecret: "mw-user-access-secret-key",
  userRefreshSecret: "mw-user-refresh-secret-key",
  userAccessExpiresIn: "30m",
  userRefreshExpiresIn: "30d",
  adminAccessSecret: "mw-admin-access-secret-key",
  adminRefreshSecret: "mw-admin-refresh-secret-key",
  adminAccessExpiresIn: "30m",
  adminRefreshExpiresIn: "1d"
};

function runMiddleware(middleware, req) {
  return new Promise((resolve) => {
    middleware(req, {}, (err) => resolve(err || null));
  });
}

describe("Protected Route Middlewares & Cloudflare Turnstile Tests", () => {
  test("verifyUser accepts isolated user cookie or Bearer token and rejects admin tokens", async () => {
    const userToken = signUserAccessToken(
      { _id: "u1", email: "u1@example.com", name: "Reader" },
      TEST_AUTH_CONFIG
    );
    const adminToken = signAdminAccessToken(
      { _id: "a1", username: "admin", permissions: ["*"] },
      TEST_AUTH_CONFIG
    );

    const verifyUser = createVerifyUser({ authConfig: TEST_AUTH_CONFIG });

    // Valid cookie auth
    const reqCookie = { headers: { cookie: `${AUTH_COOKIE_NAMES.USER_ACCESS}=${userToken}` } };
    assert.strictEqual(await runMiddleware(verifyUser, reqCookie), null);
    assert.strictEqual(reqCookie.user.id, "u1");
    assert.strictEqual(reqCookie.user.role, "user");

    // Admin cookie does NOT satisfy verifyUser even if set
    const reqAdminCookie = { headers: { cookie: `${AUTH_COOKIE_NAMES.ADMIN_ACCESS}=${adminToken}` } };
    const errAdminCookie = await runMiddleware(verifyUser, reqAdminCookie);
    assert.ok(errAdminCookie instanceof AppError);
    assert.strictEqual(errAdminCookie.statusCode, 401);

    // Admin Bearer token is strictly rejected on verifyUser
    const reqAdminBearer = { headers: { authorization: `Bearer ${adminToken}` } };
    const errAdminBearer = await runMiddleware(verifyUser, reqAdminBearer);
    assert.ok(errAdminBearer instanceof AppError);
    assert.strictEqual(errAdminBearer.statusCode, 401);
  });

  test("verifyAdmin enforces admin JWT isolation, DB active status check, and permissions", async () => {
    const userToken = signUserAccessToken(
      { _id: "u1", email: "u1@example.com", name: "Reader" },
      TEST_AUTH_CONFIG
    );
    const adminToken = signAdminAccessToken(
      { _id: "a1", username: "abufazal", permissions: ["projects:read"] },
      TEST_AUTH_CONFIG
    );

    let adminStatus = "active";
    const verifyAdmin = createVerifyAdmin({
      authConfig: TEST_AUTH_CONFIG,
      enforceAccountLookup: true,
      findAdminById: async () => ({
        _id: "a1",
        username: "abufazal",
        email: "admin@abufazal.com",
        name: "Abu Fazal",
        permissions: ["projects:read"],
        status: adminStatus,
        isDeleted: false
      })
    });

    // User Bearer token must be rejected by verifyAdmin
    const reqUserBearer = { headers: { authorization: `Bearer ${userToken}` } };
    const errUser = await runMiddleware(verifyAdmin, reqUserBearer);
    assert.ok(errUser instanceof AppError);
    assert.strictEqual(errUser.statusCode, 401);

    // Valid admin cookie passes
    const reqAdmin = { headers: { cookie: `${AUTH_COOKIE_NAMES.ADMIN_ACCESS}=${adminToken}` } };
    assert.strictEqual(await runMiddleware(verifyAdmin, reqAdmin), null);
    assert.strictEqual(reqAdmin.admin.username, "abufazal");

    // Permission check enforces required permissions
    assert.strictEqual(await runMiddleware(requireAdminPermissions(["projects:read"]), reqAdmin), null);
    const errPerm = await runMiddleware(requireAdminPermissions(["projects:write"]), reqAdmin);
    assert.ok(errPerm instanceof AppError);
    assert.strictEqual(errPerm.statusCode, 403);

    // Disabled admin in DB is blocked even with a live JWT
    adminStatus = "disabled";
    const errDisabled = await runMiddleware(verifyAdmin, {
      headers: { authorization: `Bearer ${adminToken}` }
    });
    assert.ok(errDisabled instanceof AppError);
    assert.strictEqual(errDisabled.statusCode, 403);
  });

  test("optionalVerifyUser attaches user when valid and falls back to null for guests", async () => {
    const optionalVerifyUser = createOptionalVerifyUser({ authConfig: TEST_AUTH_CONFIG });
    const userToken = signUserAccessToken(
      { _id: "u1", email: "u1@example.com", name: "Reader" },
      TEST_AUTH_CONFIG
    );

    const guestReq = { headers: {} };
    assert.strictEqual(await runMiddleware(optionalVerifyUser, guestReq), null);
    assert.strictEqual(guestReq.user, null);

    const invalidReq = { headers: { authorization: "Bearer tampered-token" } };
    assert.strictEqual(await runMiddleware(optionalVerifyUser, invalidReq), null);
    assert.strictEqual(invalidReq.user, null);

    const authedReq = { headers: { authorization: `Bearer ${userToken}` } };
    assert.strictEqual(await runMiddleware(optionalVerifyUser, authedReq), null);
    assert.strictEqual(authedReq.user.id, "u1");
  });

  test("Cloudflare Turnstile middleware validates tokens, blocks bots, and handles outages", async () => {
    const verifyTurnstile = createVerifyTurnstile({
      secretKey: "test-turnstile-secret",
      expectedAction: "contact_form",
      fetchImpl: async (_url, init) => {
        const params = new URLSearchParams(init.body);
        const token = params.get("response");

        if (token === "network-down") {
          throw new Error("Connection timeout");
        }
        if (token === "bad-token") {
          return { ok: true, async json() { return { success: false }; } };
        }
        if (token === "wrong-action") {
          return { ok: true, async json() { return { success: true, action: "other" }; } };
        }
        return {
          ok: true,
          async json() {
            return {
              success: true,
              challenge_ts: "2026-12-19T12:00:00Z",
              hostname: "abufazal.com",
              action: "contact_form"
            };
          }
        };
      }
    });

    // Missing token -> 400
    const missingErr = await runMiddleware(verifyTurnstile, { headers: {}, body: {} });
    assert.strictEqual(missingErr.statusCode, 400);

    // Failed challenge -> 403
    const botErr = await runMiddleware(verifyTurnstile, {
      headers: {},
      body: { turnstileToken: "bad-token" }
    });
    assert.strictEqual(botErr.statusCode, 403);

    // Wrong action -> 403
    const actionErr = await runMiddleware(verifyTurnstile, {
      headers: { "x-turnstile-token": "wrong-action" },
      body: {}
    });
    assert.strictEqual(actionErr.statusCode, 403);

    // Network outage -> 503
    const netErr = await runMiddleware(verifyTurnstile, {
      headers: {},
      body: { "cf-turnstile-response": "network-down" }
    });
    assert.strictEqual(netErr.statusCode, 503);

    // Valid token -> passes and attaches req.turnstile
    const okReq = {
      ip: "127.0.0.1",
      headers: {},
      body: { turnstileToken: "valid-challenge-token" }
    };
    const okErr = await runMiddleware(verifyTurnstile, okReq);
    assert.strictEqual(okErr, null);
    assert.deepStrictEqual(okReq.turnstile, {
      verified: true,
      challengeTs: "2026-12-19T12:00:00Z",
      hostname: "abufazal.com",
      action: "contact_form"
    });
  });
});

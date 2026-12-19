import { test, describe } from "node:test";
import assert from "node:assert/strict";
import express from "express";
import mongoose from "mongoose";
import { createApp } from "../../backend/src/app/app.js";
import { errorHandler } from "../../backend/src/app/errors/error-handler.js";
import { createVerifyTurnstile } from "../../backend/src/app/middleware/turnstile.middleware.js";
import { hashAdminPassword } from "../../backend/src/features/auth/services/admin-auth.service.js";
import { AUTH_COOKIE_NAMES } from "../../backend/src/features/auth/services/cookie.service.js";
import { withTestServer } from "../helpers/http-test-client.js";

const TEST_AUTH_CONFIG = {
  userAccessSecret: "int-user-access-secret-key",
  userRefreshSecret: "int-user-refresh-secret-key",
  userAccessExpiresIn: "30m",
  userRefreshExpiresIn: "30d",
  adminAccessSecret: "int-admin-access-secret-key",
  adminRefreshSecret: "int-admin-refresh-secret-key",
  adminAccessExpiresIn: "30m",
  adminRefreshExpiresIn: "1d",
  googleClientId: "int-google-client.apps.googleusercontent.com"
};

async function createMockAuthContext() {
  const users = [];
  const adminHash = await hashAdminPassword("AdminSecret#2026", 10);
  const admins = [
    {
      _id: new mongoose.Types.ObjectId(),
      username: "abufazal",
      email: "admin@abufazal.com",
      name: "Abu Fazal",
      passwordHash: adminHash,
      permissions: ["*"],
      status: "active",
      isDeleted: false,
      lastLoginAt: null,
      async save() {
        return this;
      }
    }
  ];
  const sessions = new Map();

  const UserModel = {
    async findOne({ $or }) {
      return (
        users.find((u) =>
          $or.some((c) => (c.googleId && u.googleId === c.googleId) || (c.email && u.email === c.email))
        ) || null
      );
    },
    async findById(id) {
      return users.find((u) => String(u._id) === String(id)) || null;
    },
    async create(doc) {
      const created = {
        _id: new mongoose.Types.ObjectId(),
        isDeleted: false,
        ...doc,
        async save() {
          return this;
        }
      };
      users.push(created);
      return created;
    }
  };

  const AdminModel = {
    findOne({ username, isDeleted }) {
      return {
        async select() {
          return admins.find((a) => a.username === username && a.isDeleted === isDeleted) || null;
        }
      };
    },
    async findById(id) {
      return admins.find((a) => String(a._id) === String(id)) || null;
    }
  };

  function wrapSession(doc) {
    return {
      ...doc,
      async save() {
        sessions.set(String(this._id), { ...this });
        return this;
      }
    };
  }

  const AuthSessionModel = {
    async create(payload) {
      const doc = {
        isRevoked: false,
        revokedAt: null,
        revokedReason: null,
        lastRefreshedAt: null,
        ...payload
      };
      sessions.set(String(doc._id), doc);
      return wrapSession(doc);
    },
    findById(id) {
      return {
        async select() {
          const found = sessions.get(String(id));
          return found ? wrapSession(found) : null;
        }
      };
    },
    async findOneAndUpdate(filter, update) {
      const found = sessions.get(String(filter._id));
      if (!found || found.subjectType !== filter.subjectType || found.isRevoked !== filter.isRevoked) {
        return null;
      }
      const updated = { ...found, ...update.$set };
      sessions.set(String(filter._id), updated);
      return updated;
    }
  };

  return {
    authDeps: {
      authConfig: TEST_AUTH_CONFIG,
      UserModel,
      AdminModel,
      findUserById: UserModel.findById,
      findAdminById: AdminModel.findById,
      sessionDeps: { AuthSessionModel },
      ensureDbMiddleware: (_req, _res, next) => next(),
      verifyGoogle: async (token) => {
        if (token !== "valid-google-oauth-token") {
          const { AppError } = await import("../../backend/src/app/errors/AppError.js");
          throw new AppError("Invalid Google token", 401, "UNAUTHORIZED");
        }
        return {
          googleId: "google-uid-100",
          email: "student@example.com",
          name: "Student Reader",
          profileImage: "https://example.com/pic.png"
        };
      }
    }
  };
}

function extractCookiesFromHeaders(headers) {
  const rawList = typeof headers.getSetCookie === "function" ? headers.getSetCookie() : [];
  const jar = {};
  for (const headerLine of rawList) {
    const [pair] = headerLine.split(";");
    const eqIdx = pair.indexOf("=");
    if (eqIdx > 0) {
      jar[pair.slice(0, eqIdx).trim()] = pair.slice(eqIdx + 1).trim();
    }
  }
  return jar;
}

function toCookieHeader(jar) {
  return Object.entries(jar)
    .map(([k, v]) => `${k}=${v}`)
    .join("; ");
}

describe("Phase 2 Authentication & Security HTTP Integration Tests", () => {
  test("User Google OAuth login, /me, refresh rotation, replay blocking, and logout flow", async () => {
    const { authDeps } = await createMockAuthContext();
    const app = createApp({ authDeps });

    await withTestServer(app, async (baseUrl) => {
      // 1. Login via Google OAuth
      const loginRes = await fetch(`${baseUrl}/api/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken: "valid-google-oauth-token" })
      });
      const loginBody = await loginRes.json();
      assert.strictEqual(loginRes.status, 200);
      assert.strictEqual(loginBody.success, true);
      assert.strictEqual(loginBody.data.user.email, "student@example.com");
      assert.strictEqual(loginRes.headers.get("x-content-type-options"), "nosniff");
      assert.strictEqual(loginRes.headers.get("x-frame-options"), "DENY");
      assert.ok(loginRes.headers.get("cache-control")?.includes("no-store"));

      const userJar = extractCookiesFromHeaders(loginRes.headers);
      assert.ok(userJar[AUTH_COOKIE_NAMES.USER_ACCESS]);
      assert.ok(userJar[AUTH_COOKIE_NAMES.USER_REFRESH]);

      // 2. Access protected /api/auth/me with user cookie
      const meRes = await fetch(`${baseUrl}/api/auth/me`, {
        headers: { Cookie: toCookieHeader(userJar) }
      });
      const meBody = await meRes.json();
      assert.strictEqual(meRes.status, 200);
      assert.strictEqual(meBody.data.user.role, "user");

      // 3. Refresh rotates refresh token
      const oldRefreshCookie = `${AUTH_COOKIE_NAMES.USER_REFRESH}=${userJar[AUTH_COOKIE_NAMES.USER_REFRESH]}`;
      const refreshRes = await fetch(`${baseUrl}/api/auth/refresh`, {
        method: "POST",
        headers: { Cookie: oldRefreshCookie }
      });
      assert.strictEqual(refreshRes.status, 200);
      const rotatedJar = extractCookiesFromHeaders(refreshRes.headers);
      assert.ok(rotatedJar[AUTH_COOKIE_NAMES.USER_REFRESH]);
      assert.notStrictEqual(
        rotatedJar[AUTH_COOKIE_NAMES.USER_REFRESH],
        userJar[AUTH_COOKIE_NAMES.USER_REFRESH]
      );

      // 4. Replaying the old refresh token detects reuse and revokes the session
      const replayRes = await fetch(`${baseUrl}/api/auth/refresh`, {
        method: "POST",
        headers: { Cookie: oldRefreshCookie }
      });
      assert.strictEqual(replayRes.status, 401);

      // New token from the same revoked session is also rejected
      const afterRevokeRes = await fetch(`${baseUrl}/api/auth/refresh`, {
        method: "POST",
        headers: { Cookie: `${AUTH_COOKIE_NAMES.USER_REFRESH}=${rotatedJar[AUTH_COOKIE_NAMES.USER_REFRESH]}` }
      });
      assert.strictEqual(afterRevokeRes.status, 401);

      // 5. Logout clears user cookies
      const logoutRes = await fetch(`${baseUrl}/api/auth/logout`, {
        method: "POST",
        headers: { Cookie: toCookieHeader(rotatedJar) }
      });
      assert.strictEqual(logoutRes.status, 200);
      const cleared = extractCookiesFromHeaders(logoutRes.headers);
      assert.strictEqual(cleared[AUTH_COOKIE_NAMES.USER_ACCESS], "");
      assert.strictEqual(cleared[AUTH_COOKIE_NAMES.USER_REFRESH], "");
    });
  });

  test("Admin bcrypt login, /me, refresh rotation, logout, and strict cross-role isolation", async () => {
    const { authDeps } = await createMockAuthContext();
    const app = createApp({ authDeps });

    await withTestServer(app, async (baseUrl) => {
      // Login regular user & admin
      const userLoginRes = await fetch(`${baseUrl}/api/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken: "valid-google-oauth-token" })
      });
      const userLoginBody = await userLoginRes.json();
      const userJar = extractCookiesFromHeaders(userLoginRes.headers);

      const adminLoginRes = await fetch(`${baseUrl}/api/admin/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: "abufazal", password: "AdminSecret#2026" })
      });
      const adminLoginBody = await adminLoginRes.json();
      assert.strictEqual(adminLoginRes.status, 200);
      assert.strictEqual(adminLoginBody.data.admin.role, "admin");
      const adminJar = extractCookiesFromHeaders(adminLoginRes.headers);

      // Valid Admin /me
      const adminMeRes = await fetch(`${baseUrl}/api/admin/auth/me`, {
        headers: { Cookie: toCookieHeader(adminJar) }
      });
      assert.strictEqual(adminMeRes.status, 200);

      // Cross-role isolation: User token CANNOT access Admin route (cookie or Bearer)
      const userOnAdminCookie = await fetch(`${baseUrl}/api/admin/auth/me`, {
        headers: { Cookie: toCookieHeader(userJar) }
      });
      assert.strictEqual(userOnAdminCookie.status, 401);

      const userOnAdminBearer = await fetch(`${baseUrl}/api/admin/auth/me`, {
        headers: { Authorization: `Bearer ${userLoginBody.data.accessToken}` }
      });
      assert.strictEqual(userOnAdminBearer.status, 401);

      // Cross-role isolation: Admin token CANNOT access User route (cookie or Bearer)
      const adminOnUserCookie = await fetch(`${baseUrl}/api/auth/me`, {
        headers: { Cookie: toCookieHeader(adminJar) }
      });
      assert.strictEqual(adminOnUserCookie.status, 401);

      const adminOnUserBearer = await fetch(`${baseUrl}/api/auth/me`, {
        headers: { Authorization: `Bearer ${adminLoginBody.data.accessToken}` }
      });
      assert.strictEqual(adminOnUserBearer.status, 401);

      // Admin refresh + logout
      const adminRefreshRes = await fetch(`${baseUrl}/api/admin/auth/refresh`, {
        method: "POST",
        headers: { Cookie: toCookieHeader(adminJar) }
      });
      assert.strictEqual(adminRefreshRes.status, 200);
      const nextAdminJar = extractCookiesFromHeaders(adminRefreshRes.headers);

      const adminLogoutRes = await fetch(`${baseUrl}/api/admin/auth/logout`, {
        method: "POST",
        headers: { Cookie: toCookieHeader(nextAdminJar) }
      });
      assert.strictEqual(adminLogoutRes.status, 200);

      // Old refreshed token must now fail since logout revoked session
      const postLogoutRefresh = await fetch(`${baseUrl}/api/admin/auth/refresh`, {
        method: "POST",
        headers: { Cookie: toCookieHeader(nextAdminJar) }
      });
      assert.strictEqual(postLogoutRefresh.status, 401);
    });
  });

  test("Admin login endpoint enforces 5 attempts per 15 minutes rate limit (429)", async () => {
    const { authDeps } = await createMockAuthContext();
    const app = createApp({ authDeps });

    await withTestServer(app, async (baseUrl) => {
      for (let attempt = 1; attempt <= 5; attempt += 1) {
        const res = await fetch(`${baseUrl}/api/admin/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: "abufazal", password: "WrongPassword#123" })
        });
        assert.strictEqual(res.status, 401);
      }

      const sixthRes = await fetch(`${baseUrl}/api/admin/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: "abufazal", password: "AdminSecret#2026" })
      });
      const sixthBody = await sixthRes.json();

      assert.strictEqual(sixthRes.status, 429);
      assert.strictEqual(sixthBody.code, "RATE_LIMIT_EXCEEDED");
      assert.ok(sixthRes.headers.get("retry-after"));
    });
  });

  test("Turnstile middleware protects HTTP endpoints cleanly", async () => {
    const app = express();
    app.use(express.json());
    app.post(
      "/api/protected-form",
      createVerifyTurnstile({
        secretKey: "test-secret",
        fetchImpl: async (_url, init) => {
          const token = new URLSearchParams(init.body).get("response");
          return {
            ok: true,
            async json() {
              return { success: token === "human-pass" };
            }
          };
        }
      }),
      (req, res) => res.status(200).json({ success: true, turnstile: req.turnstile })
    );
    app.use(errorHandler);

    await withTestServer(app, async (baseUrl) => {
      const botRes = await fetch(`${baseUrl}/api/protected-form`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ turnstileToken: "bot-fail" })
      });
      assert.strictEqual(botRes.status, 403);

      const okRes = await fetch(`${baseUrl}/api/protected-form`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ turnstileToken: "human-pass" })
      });
      const okBody = await okRes.json();
      assert.strictEqual(okRes.status, 200);
      assert.strictEqual(okBody.turnstile.verified, true);
    });
  });
});

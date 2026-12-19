import { test, describe } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import { AppError } from "../../../backend/src/app/errors/AppError.js";
import {
  AUTH_COOKIE_NAMES,
  buildAuthCookieOptions,
  clearAdminAuthCookies,
  clearUserAuthCookies,
  parseCookies,
  parseDurationToMs,
  setAdminAuthCookies,
  setUserAuthCookies
} from "../../../backend/src/features/auth/services/cookie.service.js";
import {
  signAdminAccessToken,
  signAdminRefreshToken,
  signUserAccessToken,
  signUserRefreshToken,
  verifyAdminAccessToken,
  verifyAdminRefreshToken,
  verifyUserAccessToken,
  verifyUserRefreshToken
} from "../../../backend/src/features/auth/services/jwt.service.js";
import {
  createSessionRecord,
  hashToken,
  revokeAllSubjectSessions,
  revokeSessionRecord,
  rotateSessionRecord,
  timingSafeHashEquals
} from "../../../backend/src/features/auth/services/session.service.js";

const TEST_AUTH_CONFIG = {
  userAccessSecret: "test-user-access-secret-key-001",
  userRefreshSecret: "test-user-refresh-secret-key-001",
  userAccessExpiresIn: "30m",
  userRefreshExpiresIn: "30d",
  adminAccessSecret: "test-admin-access-secret-key-002",
  adminRefreshSecret: "test-admin-refresh-secret-key-002",
  adminAccessExpiresIn: "30m",
  adminRefreshExpiresIn: "1d"
};

function createInMemorySessionModel() {
  const store = new Map();

  function attachSave(doc) {
    return {
      ...doc,
      async save() {
        store.set(String(this._id), { ...this });
        return this;
      }
    };
  }

  return {
    store,
    async create(payload) {
      const record = {
        isRevoked: false,
        revokedAt: null,
        revokedReason: null,
        lastRefreshedAt: null,
        ...payload
      };
      store.set(String(record._id), { ...record });
      return attachSave(record);
    },
    findById(id) {
      return {
        async select() {
          const found = store.get(String(id));
          return found ? attachSave(found) : null;
        }
      };
    },
    async findOneAndUpdate(filter, update) {
      const found = store.get(String(filter._id));
      if (!found || found.subjectType !== filter.subjectType || found.isRevoked !== filter.isRevoked) {
        return null;
      }
      const next = { ...found, ...update.$set };
      store.set(String(filter._id), next);
      return next;
    },
    async updateMany(filter, update) {
      let modifiedCount = 0;
      for (const [key, item] of store.entries()) {
        if (
          String(item.subjectId) === String(filter.subjectId) &&
          item.subjectType === filter.subjectType &&
          item.isRevoked === filter.isRevoked
        ) {
          store.set(key, { ...item, ...update.$set });
          modifiedCount += 1;
        }
      }
      return { modifiedCount };
    }
  };
}

describe("JWT Role Isolation, Cookie Namespaces & Session Rotation Tests", () => {
  test("User and Admin JWTs enforce isolated secrets, claims, and token types", () => {
    const user = { _id: "65f000000000000000000001", email: "user@example.com", name: "User" };
    const admin = { _id: "65f000000000000000000002", username: "admin", permissions: ["*"] };
    const sessionId = "65f000000000000000000099";

    const userAccess = signUserAccessToken(user, TEST_AUTH_CONFIG);
    const userRefresh = signUserRefreshToken(user, sessionId, TEST_AUTH_CONFIG);
    const adminAccess = signAdminAccessToken(admin, TEST_AUTH_CONFIG);
    const adminRefresh = signAdminRefreshToken(admin, sessionId, TEST_AUTH_CONFIG);

    const decodedUser = verifyUserAccessToken(userAccess, TEST_AUTH_CONFIG);
    assert.strictEqual(decodedUser.role, "user");
    assert.strictEqual(decodedUser.tokenType, "access");
    assert.strictEqual(decodedUser.sub, user._id);

    const decodedAdmin = verifyAdminAccessToken(adminAccess, TEST_AUTH_CONFIG);
    assert.strictEqual(decodedAdmin.role, "admin");
    assert.strictEqual(decodedAdmin.tokenType, "access");
    assert.strictEqual(decodedAdmin.sub, admin._id);

    // Cross-role and cross-type verification must always fail with 401
    assert.throws(() => verifyAdminAccessToken(userAccess, TEST_AUTH_CONFIG), AppError);
    assert.throws(() => verifyUserAccessToken(adminAccess, TEST_AUTH_CONFIG), AppError);
    assert.throws(() => verifyUserAccessToken(userRefresh, TEST_AUTH_CONFIG), AppError);
    assert.throws(() => verifyAdminAccessToken(adminRefresh, TEST_AUTH_CONFIG), AppError);
    assert.throws(() => verifyAdminRefreshToken(userRefresh, TEST_AUTH_CONFIG), AppError);
    assert.throws(() => verifyUserRefreshToken(adminRefresh, TEST_AUTH_CONFIG), AppError);
  });

  test("Rejects configuration where user and admin JWT secrets collide", () => {
    const collidingConfig = {
      ...TEST_AUTH_CONFIG,
      adminAccessSecret: TEST_AUTH_CONFIG.userAccessSecret
    };
    assert.throws(
      () => signUserAccessToken({ _id: "1", email: "u@example.com", name: "U" }, collidingConfig),
      /must be distinct/
    );
  });

  test("Cookie service parses durations, parses headers, and isolates user/admin cookies", () => {
    assert.strictEqual(parseDurationToMs("30m"), 30 * 60 * 1000);
    assert.strictEqual(parseDurationToMs("7d"), 7 * 24 * 60 * 60 * 1000);
    assert.strictEqual(parseDurationToMs("60"), 60 * 1000);

    const parsed = parseCookies("mp_user_access=tok1; mp_admin_access=tok2; broken=%E0%A4%A");
    assert.strictEqual(parsed.mp_user_access, "tok1");
    assert.strictEqual(parsed.mp_admin_access, "tok2");
    assert.strictEqual(parsed.broken, "%E0%A4%A");

    const prodOpts = buildAuthCookieOptions({ isProduction: true, maxAge: 1000 });
    assert.strictEqual(prodOpts.httpOnly, true);
    assert.strictEqual(prodOpts.secure, true);
    assert.strictEqual(prodOpts.sameSite, "lax");

    const recordedCookies = [];
    const clearedCookies = [];
    const mockRes = {
      cookie(name, value, opts) {
        recordedCookies.push({ name, value, opts });
      },
      clearCookie(name, opts) {
        clearedCookies.push({ name, opts });
      }
    };

    setUserAuthCookies(mockRes, { accessToken: "ua", refreshToken: "ur" }, { authConfig: TEST_AUTH_CONFIG });
    setAdminAuthCookies(mockRes, { accessToken: "aa", refreshToken: "ar" }, { authConfig: TEST_AUTH_CONFIG });

    assert.deepStrictEqual(
      recordedCookies.map((c) => c.name),
      [
        AUTH_COOKIE_NAMES.USER_ACCESS,
        AUTH_COOKIE_NAMES.USER_REFRESH,
        AUTH_COOKIE_NAMES.ADMIN_ACCESS,
        AUTH_COOKIE_NAMES.ADMIN_REFRESH
      ]
    );

    clearUserAuthCookies(mockRes);
    clearAdminAuthCookies(mockRes);
    assert.strictEqual(clearedCookies.length, 4);
  });

  test("Session service hashes tokens, rotates sessions, detects token reuse, and revokes sessions", async () => {
    const AuthSessionModel = createInMemorySessionModel();
    const subjectId = new mongoose.Types.ObjectId();
    const sessionId = new mongoose.Types.ObjectId();
    const initialRefresh = "refresh-token-v1";

    assert.notStrictEqual(hashToken(initialRefresh), initialRefresh);
    assert.strictEqual(timingSafeHashEquals(hashToken("abc"), hashToken("abc")), true);
    assert.strictEqual(timingSafeHashEquals(hashToken("abc"), hashToken("abd")), false);

    await createSessionRecord(
      {
        sessionId,
        subjectId,
        subjectType: "user",
        refreshToken: initialRefresh,
        expiresAt: new Date(Date.now() + 60_000)
      },
      { AuthSessionModel }
    );

    // Legitimate rotation
    const rotated = await rotateSessionRecord(
      {
        sessionId,
        subjectId,
        subjectType: "user",
        rawRefreshToken: initialRefresh,
        nextExpiresAt: new Date(Date.now() + 120_000),
        issueTokens: () => ({
          accessToken: "access-token-v2",
          refreshToken: "refresh-token-v2"
        })
      },
      { AuthSessionModel }
    );
    assert.strictEqual(rotated.tokens.refreshToken, "refresh-token-v2");

    // Replaying old v1 token triggers reuse detection and revokes the session
    await assert.rejects(
      () =>
        rotateSessionRecord(
          {
            sessionId,
            subjectId,
            subjectType: "user",
            rawRefreshToken: initialRefresh,
            nextExpiresAt: new Date(Date.now() + 120_000),
            issueTokens: () => ({ accessToken: "x", refreshToken: "y" })
          },
          { AuthSessionModel }
        ),
      /reuse detected/i
    );

    const revokedRecord = AuthSessionModel.store.get(String(sessionId));
    assert.strictEqual(revokedRecord.isRevoked, true);
    assert.strictEqual(revokedRecord.revokedReason, "refresh_token_reuse_detected");

    // Bulk revocation test
    const s2 = new mongoose.Types.ObjectId();
    await createSessionRecord(
      {
        sessionId: s2,
        subjectId,
        subjectType: "admin",
        refreshToken: "admin-rt",
        expiresAt: new Date(Date.now() + 60_000)
      },
      { AuthSessionModel }
    );
    await revokeSessionRecord({ sessionId: s2, subjectType: "admin" }, { AuthSessionModel });
    assert.strictEqual(AuthSessionModel.store.get(String(s2)).isRevoked, true);

    const s3 = new mongoose.Types.ObjectId();
    await createSessionRecord(
      {
        sessionId: s3,
        subjectId,
        subjectType: "admin",
        refreshToken: "admin-rt-2",
        expiresAt: new Date(Date.now() + 60_000)
      },
      { AuthSessionModel }
    );
    const bulkResult = await revokeAllSubjectSessions(
      { subjectId, subjectType: "admin" },
      { AuthSessionModel }
    );
    assert.strictEqual(bulkResult.modifiedCount, 1);
  });
});

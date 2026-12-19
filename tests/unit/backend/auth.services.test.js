import { test, describe } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import { AppError } from "../../../backend/src/app/errors/AppError.js";
import { verifyGoogleIdToken } from "../../../backend/src/features/auth/services/google-auth.service.js";
import {
  hashAdminPassword,
  loginAdmin,
  verifyAdminPassword
} from "../../../backend/src/features/auth/services/admin-auth.service.js";
import { loginUserWithGoogle } from "../../../backend/src/features/auth/services/user-auth.service.js";

const TEST_AUTH_CONFIG = {
  userAccessSecret: "svc-user-access-secret-key",
  userRefreshSecret: "svc-user-refresh-secret-key",
  userAccessExpiresIn: "30m",
  userRefreshExpiresIn: "30d",
  adminAccessSecret: "svc-admin-access-secret-key",
  adminRefreshSecret: "svc-admin-refresh-secret-key",
  adminAccessExpiresIn: "30m",
  adminRefreshExpiresIn: "1d",
  googleClientId: "test-google-client.apps.googleusercontent.com"
};

function createSessionMock() {
  const sessions = [];
  return {
    sessions,
    AuthSessionModel: {
      async create(doc) {
        sessions.push(doc);
        return doc;
      }
    }
  };
}

describe("Google OAuth & Admin Bcrypt Authentication Service Tests", () => {
  test("verifyGoogleIdToken validates issuer, audience, verified email, and normalizes profile", async () => {
    const fakeClient = {
      async verifyIdToken({ idToken, audience }) {
        assert.strictEqual(idToken, "valid-google-id-token");
        assert.strictEqual(audience, TEST_AUTH_CONFIG.googleClientId);
        return {
          getPayload: () => ({
            sub: "google-sub-999",
            email: "Abu.Visitor@Example.com",
            email_verified: true,
            name: "Abu Visitor",
            picture: "https://lh3.googleusercontent.com/avatar.png",
            iss: "https://accounts.google.com",
            aud: TEST_AUTH_CONFIG.googleClientId
          })
        };
      }
    };

    const identity = await verifyGoogleIdToken("valid-google-id-token", {
      oauthClient: fakeClient,
      clientId: TEST_AUTH_CONFIG.googleClientId
    });

    assert.deepStrictEqual(identity, {
      googleId: "google-sub-999",
      email: "abu.visitor@example.com",
      name: "Abu Visitor",
      profileImage: "https://lh3.googleusercontent.com/avatar.png"
    });
  });

  test("verifyGoogleIdToken rejects unverified emails, bad issuers, and verification errors", async () => {
    await assert.rejects(
      () =>
        verifyGoogleIdToken("unverified-tok", {
          clientId: TEST_AUTH_CONFIG.googleClientId,
          oauthClient: {
            async verifyIdToken() {
              return {
                getPayload: () => ({
                  sub: "g1",
                  email: "u@example.com",
                  email_verified: false,
                  iss: "https://accounts.google.com"
                })
              };
            }
          }
        }),
      (err) => err instanceof AppError && err.statusCode === 401
    );

    await assert.rejects(
      () =>
        verifyGoogleIdToken("bad-iss-tok", {
          clientId: TEST_AUTH_CONFIG.googleClientId,
          oauthClient: {
            async verifyIdToken() {
              return {
                getPayload: () => ({
                  sub: "g1",
                  email: "u@example.com",
                  email_verified: true,
                  iss: "https://evil.example.com"
                })
              };
            }
          }
        }),
      /issuer/i
    );

    await assert.rejects(
      () =>
        verifyGoogleIdToken("expired-tok", {
          clientId: TEST_AUTH_CONFIG.googleClientId,
          oauthClient: {
            async verifyIdToken() {
              throw new Error("Token used too late");
            }
          }
        }),
      (err) => err instanceof AppError && err.statusCode === 401
    );
  });

  test("loginUserWithGoogle creates new user, preserves customized returning user photo, and blocks suspended users", async () => {
    const users = [];
    const UserModel = {
      async findOne({ $or }) {
        return (
          users.find((u) =>
            $or.some((cond) => (cond.googleId && u.googleId === cond.googleId) || (cond.email && u.email === cond.email))
          ) || null
        );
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

    const { sessions, AuthSessionModel } = createSessionMock();
    const verifyGoogle = async () => ({
      googleId: "g-user-1",
      email: "reader@example.com",
      name: "Reader",
      profileImage: "https://google.example/default.png"
    });

    const firstLogin = await loginUserWithGoogle(
      { idToken: "valid-token-12345" },
      { UserModel, verifyGoogle, authConfig: TEST_AUTH_CONFIG, sessionDeps: { AuthSessionModel } }
    );
    assert.strictEqual(firstLogin.user.email, "reader@example.com");
    assert.strictEqual(firstLogin.user.role, "user");
    assert.strictEqual(sessions.length, 1);

    // Customize profileImage on stored user and verify returning login preserves it
    users[0].profileImage = "https://cloudinary.example/custom-avatar.png";
    const secondLogin = await loginUserWithGoogle(
      { idToken: "valid-token-12345" },
      { UserModel, verifyGoogle, authConfig: TEST_AUTH_CONFIG, sessionDeps: { AuthSessionModel } }
    );
    assert.strictEqual(secondLogin.user.profileImage, "https://cloudinary.example/custom-avatar.png");

    // Suspended user is rejected with 403
    users[0].status = "blocked";
    await assert.rejects(
      () =>
        loginUserWithGoogle(
          { idToken: "valid-token-12345" },
          { UserModel, verifyGoogle, authConfig: TEST_AUTH_CONFIG, sessionDeps: { AuthSessionModel } }
        ),
      (err) => err instanceof AppError && err.statusCode === 403
    );
  });

  test("hashAdminPassword uses bcrypt cost 12 by default and loginAdmin authenticates valid credentials only", async () => {
    const hash = await hashAdminPassword("StrongAdminPass!2026");
    assert.ok(/^\$2[ab]\$12\$/.test(hash), "Admin password hash must use bcrypt cost factor 12");
    assert.strictEqual(await verifyAdminPassword("StrongAdminPass!2026", hash), true);
    assert.strictEqual(await verifyAdminPassword("WrongPass", hash), false);

    const adminRecord = {
      _id: new mongoose.Types.ObjectId(),
      username: "abufazal",
      email: "admin@abufazal.com",
      name: "Abu Fazal",
      passwordHash: hash,
      permissions: ["*"],
      status: "active",
      isDeleted: false,
      lastLoginAt: null,
      async save() {
        return this;
      }
    };

    const AdminModel = {
      findOne({ username }) {
        return {
          async select() {
            return username === adminRecord.username ? adminRecord : null;
          }
        };
      }
    };

    const { sessions, AuthSessionModel } = createSessionMock();

    const result = await loginAdmin(
      { username: "  AbuFazal ", password: "StrongAdminPass!2026" },
      { AdminModel, authConfig: TEST_AUTH_CONFIG, sessionDeps: { AuthSessionModel } }
    );

    assert.strictEqual(result.admin.username, "abufazal");
    assert.strictEqual(result.admin.role, "admin");
    assert.ok(result.accessToken);
    assert.ok(result.refreshToken);
    assert.strictEqual(sessions.length, 1);
    assert.strictEqual(sessions[0].subjectType, "admin");

    await assert.rejects(
      () =>
        loginAdmin(
          { username: "abufazal", password: "WrongPassword123" },
          { AdminModel, authConfig: TEST_AUTH_CONFIG, sessionDeps: { AuthSessionModel } }
        ),
      (err) => err instanceof AppError && err.statusCode === 401
    );

    adminRecord.status = "disabled";
    await assert.rejects(
      () =>
        loginAdmin(
          { username: "abufazal", password: "StrongAdminPass!2026" },
          { AdminModel, authConfig: TEST_AUTH_CONFIG, sessionDeps: { AuthSessionModel } }
        ),
      (err) => err instanceof AppError && err.statusCode === 403
    );
  });
});

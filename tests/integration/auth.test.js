import { test, describe } from "node:test";
import assert from "node:assert/strict";
import express from "express";
import mongoose from "mongoose";
import { createApp } from "../../backend/src/app/app.js";
import { errorHandler } from "../../backend/src/app/errors/error-handler.js";
import { createVerifyTurnstile } from "../../backend/src/app/middleware/turnstile.middleware.js";
import { hashAdminPassword } from "../../backend/src/features/auth/services/admin-auth.service.js";
import { AUTH_COOKIE_NAMES } from "../../backend/src/features/auth/services/cookie.service.js";
import { formatPublicComment } from "../../backend/src/features/journal/journal-comments.controller.js";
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
  const journalPosts = [];
  const likes = [];
  const comments = [];
  const newsletters = [];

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
        createdAt: new Date(),
        ...doc,
        async save() {
          return this;
        }
      };
      users.push(created);
      return created;
    },
    async updateOne(filter, update) {
      const user = users.find(
        (u) =>
          String(u._id) === String(filter._id) &&
          (filter.status === undefined || u.status === filter.status) &&
          (filter.isDeleted === undefined || u.isDeleted === filter.isDeleted)
      );
      if (!user) {
        return { matchedCount: 0, modifiedCount: 0 };
      }
      Object.assign(user, update.$set || {});
      return { matchedCount: 1, modifiedCount: 1 };
    }
  };

  const AdminModel = {
    findOne(filter) {
      return {
        async select() {
          return (
            admins.find((admin) => {
              if (filter.username !== undefined && admin.username !== filter.username) return false;
              if (filter.email !== undefined && admin.email !== filter.email) return false;
              if (filter.isDeleted !== undefined && admin.isDeleted !== filter.isDeleted) return false;
              if (Array.isArray(filter.$or)) {
                return filter.$or.some((condition) => {
                  if (condition.isDeleted === false) return admin.isDeleted === false;
                  if (condition.isDeleted?.$exists === false) return admin.isDeleted === undefined;
                  return false;
                });
              }
              return true;
            }) || null
          );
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
    },
    async updateMany(filter, update) {
      let modifiedCount = 0;
      for (const [id, session] of sessions.entries()) {
        if (
          String(session.subjectId) === String(filter.subjectId) &&
          session.subjectType === filter.subjectType &&
          session.isRevoked === filter.isRevoked
        ) {
          sessions.set(id, { ...session, ...update.$set });
          modifiedCount += 1;
        }
      }
      return { matchedCount: modifiedCount, modifiedCount };
    }
  };

  function listQuery(initialItems, onPopulate) {
    let items = initialItems.slice();
    const query = {
      sort(spec) {
        if (spec?.createdAt) {
          items.sort((first, second) => {
            const firstTime = new Date(first.createdAt || 0).getTime();
            const secondTime = new Date(second.createdAt || 0).getTime();
            return spec.createdAt < 0 ? secondTime - firstTime : firstTime - secondTime;
          });
        }
        return query;
      },
      populate(spec) {
        if (onPopulate) {
          items = onPopulate(items, spec);
        }
        return query;
      },
      lean() {
        return Promise.resolve(items);
      }
    };
    return query;
  }

  const LikeModel = {
    find(filter = {}) {
      const matches = likes.filter((like) => {
        if (filter.userId !== undefined && String(like.userId) !== String(filter.userId)) return false;
        if (filter.contentType !== undefined && like.contentType !== filter.contentType) return false;
        return true;
      });
      return listQuery(matches, (items, spec) => {
        if (spec?.path !== "contentId") return items;
        return items
          .map((like) => {
            const post = journalPosts.find((item) => String(item._id) === String(like.contentId));
            if (!post || post.status !== "published" || post.isDeleted) return null;
            return {
              ...like,
              contentId: {
                _id: post._id,
                title: post.title,
                slug: post.slug,
                excerpt: post.excerpt,
                coverImage: post.coverImage,
                publishedAt: post.publishedAt
              }
            };
          })
          .filter(Boolean);
      });
    },
    async deleteMany(filter) {
      let deletedCount = 0;
      for (let index = likes.length - 1; index >= 0; index -= 1) {
        if (String(likes[index].userId) === String(filter.userId)) {
          likes.splice(index, 1);
          deletedCount += 1;
        }
      }
      return { deletedCount };
    },
    async countDocuments(filter = {}) {
      return likes.filter((like) => {
        if (filter.contentId !== undefined && String(like.contentId) !== String(filter.contentId)) return false;
        if (filter.contentType !== undefined && like.contentType !== filter.contentType) return false;
        return true;
      }).length;
    }
  };

  const CommentModel = {
    find(filter = {}) {
      const matches = comments.filter((comment) => {
        if (filter.userId !== undefined && String(comment.userId) !== String(filter.userId)) return false;
        if (filter.status !== undefined && comment.status !== filter.status) return false;
        if (filter.isDeleted !== undefined && comment.isDeleted !== filter.isDeleted) return false;
        return true;
      });
      return listQuery(matches, (items, spec) => {
        if (spec?.path !== "postId") return items;
        return items
          .map((comment) => {
            const post = journalPosts.find((item) => String(item._id) === String(comment.postId));
            if (!post || post.status !== "published" || post.isDeleted) return null;
            return { ...comment, postId: { _id: post._id, title: post.title, slug: post.slug } };
          })
          .filter(Boolean);
      });
    }
  };

  const JournalPostModel = {
    async updateOne(filter, update) {
      const post = journalPosts.find((item) => String(item._id) === String(filter._id));
      if (!post) {
        return { matchedCount: 0, modifiedCount: 0 };
      }
      Object.assign(post, update.$set || {});
      return { matchedCount: 1, modifiedCount: 1 };
    }
  };

  const NewsletterSubscriptionModel = {
    async deleteOne(filter) {
      const index = newsletters.findIndex((item) => item.email === filter.email);
      if (index === -1) {
        return { deletedCount: 0 };
      }
      newsletters.splice(index, 1);
      return { deletedCount: 1 };
    }
  };

  return {
    users,
    sessions,
    journalPosts,
    likes,
    comments,
    newsletters,
    authDeps: {
      authConfig: TEST_AUTH_CONFIG,
      UserModel,
      AdminModel,
      LikeModel,
      CommentModel,
      JournalPostModel,
      NewsletterSubscriptionModel,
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

  test("User account activity and PRD account deletion side effects", async () => {
    const {
      authDeps,
      users,
      sessions,
      journalPosts,
      likes,
      comments,
      newsletters
    } = await createMockAuthContext();
    const app = createApp({ authDeps });

    await withTestServer(app, async (baseUrl) => {
      const loginRes = await fetch(`${baseUrl}/api/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken: "valid-google-oauth-token" })
      });
      assert.strictEqual(loginRes.status, 200);
      const userJar = extractCookiesFromHeaders(loginRes.headers);
      assert.ok(userJar[AUTH_COOKIE_NAMES.USER_ACCESS]);
      const user = users[0];
      assert.ok(user.createdAt instanceof Date);

      const publishedAt = new Date("2026-12-20T10:00:00.000Z");
      const postA = {
        _id: new mongoose.Types.ObjectId(),
        title: "First Journal Post",
        slug: "first-journal-post",
        excerpt: "Excerpt A",
        coverImage: { url: "/journal/a.jpg" },
        publishedAt,
        status: "published",
        isDeleted: false,
        likesCount: 2
      };
      const postB = {
        _id: new mongoose.Types.ObjectId(),
        title: "Second Journal Post",
        slug: "second-journal-post",
        excerpt: "Excerpt B",
        coverImage: { url: "/journal/b.jpg" },
        publishedAt,
        status: "published",
        isDeleted: false,
        likesCount: 1
      };
      journalPosts.push(postA, postB);

      const otherUserId = new mongoose.Types.ObjectId();
      likes.push(
        {
          _id: new mongoose.Types.ObjectId(),
          userId: user._id,
          contentId: postA._id,
          contentType: "journal",
          createdAt: new Date("2026-12-21T10:00:00.000Z")
        },
        {
          _id: new mongoose.Types.ObjectId(),
          userId: user._id,
          contentId: postB._id,
          contentType: "journal",
          createdAt: new Date("2026-12-22T10:00:00.000Z")
        },
        {
          _id: new mongoose.Types.ObjectId(),
          userId: otherUserId,
          contentId: postA._id,
          contentType: "journal",
          createdAt: new Date("2026-12-23T10:00:00.000Z")
        }
      );
      comments.push({
        _id: new mongoose.Types.ObjectId(),
        userId: user._id,
        postId: postA._id,
        content: "Helpful article",
        status: "visible",
        isDeleted: false,
        createdAt: new Date("2026-12-24T10:00:00.000Z")
      });
      newsletters.push({
        _id: new mongoose.Types.ObjectId(),
        email: user.email,
        confirmedAt: new Date()
      });

      const secondSessionId = new mongoose.Types.ObjectId();
      sessions.set(String(secondSessionId), {
        _id: secondSessionId,
        subjectId: user._id,
        subjectType: "user",
        isRevoked: false,
        revokedAt: null,
        revokedReason: null
      });

      // Authenticated activity returns liked articles and visible comments.
      const activityRes = await fetch(`${baseUrl}/api/auth/me/activity`, {
        headers: { Cookie: toCookieHeader(userJar) }
      });
      const activityBody = await activityRes.json();
      assert.strictEqual(activityRes.status, 200);
      assert.strictEqual(activityBody.data.likedArticles.length, 2);
      assert.strictEqual(activityBody.data.likedArticles[0].slug, "second-journal-post");
      assert.strictEqual(activityBody.data.comments.length, 1);
      assert.strictEqual(activityBody.data.comments[0].content, "Helpful article");
      assert.strictEqual(activityBody.data.comments[0].post.slug, "first-journal-post");

      // Account deletion starts immediately and clears all cookies.
      const deleteRes = await fetch(`${baseUrl}/api/auth/me`, {
        method: "DELETE",
        headers: { Cookie: toCookieHeader(userJar) }
      });
      const deleteBody = await deleteRes.json();
      assert.strictEqual(deleteRes.status, 200);
      assert.strictEqual(deleteBody.success, true);
      assert.strictEqual(deleteBody.data.deleted, true);
      assert.ok(deleteBody.data.deletedAt);
      const clearedCookies = extractCookiesFromHeaders(deleteRes.headers);
      assert.strictEqual(clearedCookies[AUTH_COOKIE_NAMES.USER_ACCESS], "");
      assert.strictEqual(clearedCookies[AUTH_COOKIE_NAMES.USER_REFRESH], "");

      // User is soft-deleted, likes removed, and like counts recalculated.
      assert.strictEqual(user.status, "deleted");
      assert.strictEqual(user.isDeleted, true);
      assert.ok(user.deletedAt instanceof Date);
      assert.strictEqual(likes.some((like) => String(like.userId) === String(user._id)), false);
      assert.strictEqual(likes.length, 1);
      assert.strictEqual(postA.likesCount, 1);
      assert.strictEqual(postB.likesCount, 0);

      // Newsletter subscription is cancelled.
      assert.strictEqual(newsletters.some((item) => item.email === user.email), false);

      // Every active session for the user is revoked.
      const userSessions = [...sessions.values()].filter(
        (session) => String(session.subjectId) === String(user._id) && session.subjectType === "user"
      );
      assert.ok(userSessions.length >= 2);
      for (const session of userSessions) {
        assert.strictEqual(session.isRevoked, true);
        assert.strictEqual(session.revokedReason, "account_deleted");
      }

      // Deleted user can no longer access /me or refresh sessions.
      const meAfterDelete = await fetch(`${baseUrl}/api/auth/me`, {
        headers: { Cookie: toCookieHeader(userJar) }
      });
      assert.strictEqual(meAfterDelete.status, 403);

      const refreshAfterDelete = await fetch(`${baseUrl}/api/auth/refresh`, {
        method: "POST",
        headers: {
          Cookie: `${AUTH_COOKIE_NAMES.USER_REFRESH}=${userJar[AUTH_COOKIE_NAMES.USER_REFRESH]}`
        }
      });
      assert.strictEqual(refreshAfterDelete.status, 403);
    });

    // Public comment serialization retains content but anonymizes deleted authors.
    const deletedComment = formatPublicComment({
      _id: "comment-1",
      content: "Still visible",
      status: "visible",
      moderation: { reason: "spam", explanation: "reviewed" },
      userId: {
        _id: "deleted-user-id",
        name: "Student Reader",
        profileImage: "https://example.com/pic.png",
        status: "deleted",
        isDeleted: true
      }
    });
    assert.strictEqual(deletedComment.content, "Still visible");
    assert.strictEqual(deletedComment.moderation.reason, "spam");
    assert.strictEqual(deletedComment.userId.name, "Deleted User");
    assert.strictEqual(deletedComment.userId.profileImage, null);

    const activeComment = formatPublicComment({
      _id: "comment-2",
      content: "Active author",
      userId: {
        _id: "active-user-id",
        name: "Active Reader",
        profileImage: "https://example.com/active.png",
        status: "active",
        isDeleted: false
      }
    });
    assert.strictEqual(activeComment.userId.name, "Active Reader");
    assert.strictEqual(activeComment.userId.profileImage, "https://example.com/active.png");

    const missingAuthorComment = formatPublicComment({
      _id: "comment-3",
      content: "Missing author",
      userId: null
    });
    assert.strictEqual(missingAuthorComment.userId.name, "Deleted User");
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

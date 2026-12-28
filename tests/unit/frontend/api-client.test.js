import { test, describe, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { createStore } from "zustand";
import {
  ApiClientError,
  createApiClient
} from "../../../frontend/src/services/api/client.js";
import { createAuthApi } from "../../../frontend/src/services/api/auth.api.js";

function createTestAuthStore() {
  return createStore((set) => ({
    user: null,
    role: null,
    isAuthenticated: false,
    accessToken: null,
    setSession: ({ user, role, accessToken = null }) =>
      set({ user, role, isAuthenticated: !!user, accessToken }),
    logout: () => set({ user: null, role: null, isAuthenticated: false, accessToken: null })
  }));
}

function buildAxiosResponse(config, status, data) {
  return {
    data,
    status,
    statusText: String(status),
    headers: {},
    config
  };
}

function rejectAxiosResponse(config, status, data) {
  const err = new Error(data?.message || `Request failed with status ${status}`);
  err.config = config;
  err.response = buildAxiosResponse(config, status, data);
  return Promise.reject(err);
}

describe("Frontend Axios Client Interceptors & Auth API Tests", () => {
  let authStore;

  beforeEach(() => {
    authStore = createTestAuthStore();
  });

  test("Request interceptor attaches Bearer token and normalizes API and network errors", async () => {
    authStore.getState().setSession({
      user: { name: "Reader" },
      role: "user",
      accessToken: "token-user-1"
    });

    const seenHeaders = [];
    const client = createApiClient({
      baseURL: "/api",
      authStore,
      adapter: async (reqConfig) => {
        seenHeaders.push(reqConfig.headers?.Authorization || reqConfig.headers?.authorization);
        if (reqConfig.url === "/fail-validation") {
          return rejectAxiosResponse(reqConfig, 400, {
            success: false,
            message: "Validation failed",
            code: "VALIDATION_ERROR",
            errors: [{ field: "email", message: "Invalid email" }]
          });
        }
        if (reqConfig.url === "/network-down") {
          const netErr = new Error("ECONNREFUSED");
          netErr.config = reqConfig;
          return Promise.reject(netErr);
        }
        return buildAxiosResponse(reqConfig, 200, { success: true, data: { ok: true } });
      }
    });

    const okRes = await client.get("/projects");
    assert.strictEqual(okRes.data.success, true);
    assert.strictEqual(seenHeaders[0], "Bearer token-user-1");

    await assert.rejects(
      () => client.post("/fail-validation", {}),
      (err) => {
        assert.ok(err instanceof ApiClientError);
        assert.strictEqual(err.statusCode, 400);
        assert.strictEqual(err.code, "VALIDATION_ERROR");
        assert.strictEqual(err.errors[0].field, "email");
        return true;
      }
    );

    await assert.rejects(
      () => client.get("/network-down"),
      (err) => {
        assert.ok(err instanceof ApiClientError);
        assert.strictEqual(err.isNetworkError, true);
        assert.strictEqual(err.code, "NETWORK_ERROR");
        return true;
      }
    );
  });

  test("401 interceptor triggers single-flight refresh and retries parallel requests", async () => {
    authStore.getState().setSession({
      user: { name: "Abu Fazal", username: "abufazal" },
      role: "admin",
      accessToken: "expired-admin-token"
    });

    let refreshCalls = 0;
    const client = createApiClient({
      baseURL: "/api",
      authStore,
      adapter: async (reqConfig) => {
        if (reqConfig.url === "/admin/auth/refresh") {
          refreshCalls += 1;
          await new Promise((resolve) => setTimeout(resolve, 15));
          return buildAxiosResponse(reqConfig, 200, {
            success: true,
            data: {
              admin: { name: "Abu Fazal", username: "abufazal", role: "admin" },
              accessToken: "fresh-admin-token"
            }
          });
        }

        const authHeader = reqConfig.headers?.Authorization || reqConfig.headers?.authorization;
        if (authHeader === "Bearer expired-admin-token") {
          return rejectAxiosResponse(reqConfig, 401, {
            success: false,
            message: "Authentication token has expired.",
            code: "UNAUTHORIZED",
            errors: []
          });
        }

        return buildAxiosResponse(reqConfig, 200, {
          success: true,
          data: { endpoint: reqConfig.url, authHeader }
        });
      }
    });

    const [resA, resB] = await Promise.all([
      client.get("/admin/dashboard"),
      client.get("/admin/projects")
    ]);

    assert.strictEqual(refreshCalls, 1, "Concurrent 401s must deduplicate to 1 refresh request");
    assert.strictEqual(resA.data.data.authHeader, "Bearer fresh-admin-token");
    assert.strictEqual(resB.data.data.authHeader, "Bearer fresh-admin-token");
    assert.strictEqual(authStore.getState().accessToken, "fresh-admin-token");
  });

  test("Logs out cleanly when session refresh returns 401", async () => {
    authStore.getState().setSession({
      user: { name: "Reader" },
      role: "user",
      accessToken: "expired-user-token"
    });

    const client = createApiClient({
      baseURL: "/api",
      authStore,
      adapter: async (reqConfig) =>
        rejectAxiosResponse(reqConfig, 401, {
          success: false,
          message: "Session revoked",
          code: "UNAUTHORIZED",
          errors: []
        })
    });

    await assert.rejects(() => client.get("/auth/me"), ApiClientError);
    assert.strictEqual(authStore.getState().isAuthenticated, false);
    assert.strictEqual(authStore.getState().role, null);
    assert.strictEqual(authStore.getState().accessToken, null);
  });

  test("authApi sends account activity, profile image, and deletion requests", async () => {
    const calls = [];
    const client = createApiClient({
      baseURL: "/api",
      authStore,
      adapter: async (reqConfig) => {
        calls.push({ method: reqConfig.method, url: reqConfig.url, data: reqConfig.data });
        if (reqConfig.url === "/auth/me/activity") {
          return buildAxiosResponse(reqConfig, 200, {
            success: true,
            data: { likedArticles: [{ slug: "sample-article" }], comments: [] }
          });
        }
        if (reqConfig.url === "/auth/profile-image/signature") {
          return buildAxiosResponse(reqConfig, 200, {
            success: true,
            data: { cloudName: "demo-cloud", signature: "signed-upload" }
          });
        }
        if (reqConfig.url === "/auth/me/profile-image") {
          return buildAxiosResponse(reqConfig, 200, {
            success: true,
            data: { user: { name: "Reader", profileImage: "https://res.cloudinary.com/demo/avatar.jpg" } }
          });
        }
        if (reqConfig.url === "/auth/me") {
          return buildAxiosResponse(reqConfig, 200, {
            success: true,
            data: { deleted: true, deletedAt: "2026-12-28T00:00:00.000Z" }
          });
        }
        return buildAxiosResponse(reqConfig, 200, { success: true, data: {} });
      }
    });

    const api = createAuthApi(client);
    const activity = await api.getCurrentUserActivity();
    const signature = await api.getProfileImageUploadSignature();
    const updatedUser = await api.updateProfileImage("myportfolio/users/user-1/profile-1");
    const deletion = await api.deleteCurrentUser();

    assert.strictEqual(activity.data.likedArticles[0].slug, "sample-article");
    assert.strictEqual(signature.signature, "signed-upload");
    assert.strictEqual(updatedUser.profileImage, "https://res.cloudinary.com/demo/avatar.jpg");
    assert.strictEqual(deletion.data.deleted, true);

    assert.deepStrictEqual(calls, [
      { method: "get", url: "/auth/me/activity", data: undefined },
      { method: "post", url: "/auth/profile-image/signature", data: undefined },
      {
        method: "put",
        url: "/auth/me/profile-image",
        data: JSON.stringify({ publicId: "myportfolio/users/user-1/profile-1" })
      },
      { method: "delete", url: "/auth/me", data: undefined }
    ]);
  });

  test("authApi sends requests to exact Phase 2 user and admin endpoints", async () => {
    const calls = [];
    const client = createApiClient({
      baseURL: "/api",
      authStore,
      adapter: async (reqConfig) => {
        calls.push({ method: reqConfig.method, url: reqConfig.url });
        return buildAxiosResponse(reqConfig, 200, { success: true, data: {} });
      }
    });

    const api = createAuthApi(client);
    await api.loginWithGoogle("google-token");
    await api.getCurrentUser();
    await api.refreshUser();
    await api.logoutUser();
    await api.loginAdmin({ username: "admin", password: "password123" });
    await api.getCurrentAdmin();
    await api.refreshAdmin();
    await api.logoutAdmin();

    assert.deepStrictEqual(calls, [
      { method: "post", url: "/auth/google" },
      { method: "get", url: "/auth/me" },
      { method: "post", url: "/auth/refresh" },
      { method: "post", url: "/auth/logout" },
      { method: "post", url: "/admin/auth/login" },
      { method: "get", url: "/admin/auth/me" },
      { method: "post", url: "/admin/auth/refresh" },
      { method: "post", url: "/admin/auth/logout" }
    ]);
  });
});

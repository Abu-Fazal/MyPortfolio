import apiClient from "./client.js";

/**
 * Authentication API service connecting frontend auth flows to Phase 2 backend endpoints.
 */
export function createAuthApi(client = apiClient) {
  return {
    async loginWithGoogle(idToken) {
      const response = await client.post("/auth/google", { idToken });
      return response.data;
    },

    async refreshUser() {
      const response = await client.post("/auth/refresh");
      return response.data;
    },

    async logoutUser() {
      const response = await client.post("/auth/logout");
      return response.data;
    },

    async getCurrentUser() {
      const response = await client.get("/auth/me");
      return response.data;
    },

    async getCurrentUserActivity() {
      const response = await client.get("/auth/me/activity");
      return response.data;
    },

    async getProfileImageUploadSignature() {
      const response = await client.post("/auth/profile-image/signature");
      return response.data.data;
    },

    async updateProfileImage(publicId) {
      const response = await client.put("/auth/me/profile-image", { publicId });
      return response.data.data.user;
    },

    async deleteCurrentUser() {
      const response = await client.delete("/auth/me");
      return response.data;
    },

    async loginAdmin({ username, password }) {
      const response = await client.post("/admin/auth/login", { username, password });
      return response.data;
    },

    async refreshAdmin() {
      const response = await client.post("/admin/auth/refresh");
      return response.data;
    },

    async logoutAdmin() {
      const response = await client.post("/admin/auth/logout");
      return response.data;
    },

    async getCurrentAdmin() {
      const response = await client.get("/admin/auth/me");
      return response.data;
    }
  };
}

export const authApi = createAuthApi();

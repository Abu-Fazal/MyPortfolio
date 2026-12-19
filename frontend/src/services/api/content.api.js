import apiClient from "./client.js";

/**
 * Public content API service for projects, journal, categories, and enquiries.
 */
export function createContentApi(client = apiClient) {
  return {
    async listProjects(params) {
      const response = await client.get("/projects", { params });
      return response.data;
    },

    async getProject(slug) {
      const response = await client.get(`/projects/${slug}`);
      return response.data;
    },

    async listJournal(params) {
      const response = await client.get("/journal", { params });
      return response.data;
    },

    async getJournal(slug) {
      const response = await client.get(`/journal/${slug}`);
      return response.data;
    },

    async listCategories(params) {
      const response = await client.get("/categories", { params });
      return response.data;
    },

    async createEnquiry(payload) {
      const response = await client.post("/enquiries", payload);
      return response.data;
    }
  };
}

export const contentApi = createContentApi();

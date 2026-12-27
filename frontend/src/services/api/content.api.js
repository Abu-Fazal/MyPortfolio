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

    async subscribeToJournal(email) {
      const response = await client.post("/journal/newsletter/subscribe", { email });
      return response.data;
    },

    async trackAnalyticsEvent(event) {
      const response = await client.post("/analytics/events", event);
      return response.data;
    },

    async listCategories(params) {
      const response = await client.get("/categories", { params });
      return response.data;
    },

    async createEnquiry(payload) {
      const response = await client.post("/enquiries", payload);
      return response.data;
    },

    async listBooks(params) {
      const response = await client.get("/books", { params });
      return response.data;
    },

    async getBook(slug) {
      const response = await client.get(`/books/${slug}`);
      return response.data;
    },

    async readBook(slug) {
      const response = await client.get(`/books/${slug}/read`);
      return response.data;
    },

    async downloadBook(slug) {
      const response = await client.get(`/books/${slug}/download`);
      return response.data;
    },

    async listNotes(params) {
      const response = await client.get("/notes", { params });
      return response.data;
    },

    async getNote(slug) {
      const response = await client.get(`/notes/${slug}`);
      return response.data;
    },

    async readNote(slug) {
      const response = await client.get(`/notes/${slug}/read`);
      return response.data;
    },

    async downloadNote(slug) {
      const response = await client.get(`/notes/${slug}/download`);
      return response.data;
    },

    async listJournalComments(postId, params) {
      const response = await client.get(`/journal/${postId}/comments`, { params });
      return response.data;
    },

    async addJournalComment(postId, content, parentId = null) {
      const response = await client.post(`/journal/${postId}/comments`, {
        content,
        ...(parentId ? { parentId } : {})
      });
      return response.data;
    },

    async replyJournalComment(postId, commentId, content) {
      const response = await client.post(`/journal/${postId}/comments/${commentId}/replies`, { content });
      return response.data;
    },

    async getJournalLikes(postId) {
      const response = await client.get(`/journal/${postId}/likes`);
      return response.data;
    },

    async setJournalLike(postId) {
      const response = await client.put(`/journal/${postId}/likes/me`);
      return response.data;
    },

    async removeJournalLike(postId) {
      const response = await client.delete(`/journal/${postId}/likes/me`);
      return response.data;
    },

    async createIssueReport(payload) {
      const response = await client.post("/issue-reports", payload);
      return response.data;
    }
  };
}

export const contentApi = createContentApi();

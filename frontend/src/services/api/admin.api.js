import apiClient from "./client.js";

function listData(response) {
  return response.data.data;
}

function singleData(response) {
  return response.data.data;
}

export function createAdminApi(client = apiClient) {
  return {
    dashboard: () => client.get("/admin/dashboard").then((response) => singleData(response)),
    analytics: () => client.get("/admin/analytics").then((response) => singleData(response)),
    history: (params = {}) =>
      client.get("/admin/history", { params }).then((response) => singleData(response)),
    categories: () => client.get("/admin/categories").then((response) => singleData(response)),
    media: () => client.get("/admin/media").then((response) => singleData(response)),
    mediaUploadSignature: (resourceType) =>
      client.post("/admin/media/upload-signature", { resourceType }).then((response) => singleData(response)),

    users: (params = {}) =>
      client.get("/admin/users", { params }).then((response) => listData(response)),
    user: (id) => client.get(`/admin/users/${id}`).then((response) => singleData(response)),

    projects: (params = {}) =>
      client.get("/admin/projects", { params }).then((response) => listData(response)),
    project: (id) => client.get(`/admin/projects/${id}`).then((response) => singleData(response)),
    createProject: (payload) =>
      client.post("/admin/projects", payload).then((response) => singleData(response)),
    updateProject: (id, payload) =>
      client.put(`/admin/projects/${id}`, payload).then((response) => singleData(response)),
    updateProjectStatus: (id, status) =>
      client
        .patch(`/admin/projects/${id}/status`, { status })
        .then((response) => singleData(response)),
    deleteProject: (id) =>
      client.delete(`/admin/projects/${id}`).then((response) => singleData(response)),

    journal: (params = {}) =>
      client.get("/admin/journal", { params }).then((response) => listData(response)),
    journalPost: (id) => client.get(`/admin/journal/${id}`).then((response) => singleData(response)),
    createJournal: (payload) =>
      client.post("/admin/journal", payload).then((response) => singleData(response)),
    updateJournal: (id, payload) =>
      client.put(`/admin/journal/${id}`, payload).then((response) => singleData(response)),
    updateJournalStatus: (id, status) =>
      client
        .patch(`/admin/journal/${id}/status`, { status })
        .then((response) => singleData(response)),
    deleteJournal: (id) =>
      client.delete(`/admin/journal/${id}`).then((response) => singleData(response)),

    books: (params = {}) =>
      client.get("/admin/books", { params }).then((response) => listData(response)),
    book: (id) => client.get(`/admin/books/${id}`).then((response) => singleData(response)),
    createBook: (payload) =>
      client.post("/admin/books", payload).then((response) => singleData(response)),
    updateBook: (id, payload) =>
      client.put(`/admin/books/${id}`, payload).then((response) => singleData(response)),
    updateBookStatus: (id, status) =>
      client
        .patch(`/admin/books/${id}/status`, { status })
        .then((response) => singleData(response)),
    deleteBook: (id) => client.delete(`/admin/books/${id}`).then((response) => singleData(response)),

    notes: (params = {}) =>
      client.get("/admin/notes", { params }).then((response) => listData(response)),
    note: (id) => client.get(`/admin/notes/${id}`).then((response) => singleData(response)),
    createNote: (payload) =>
      client.post("/admin/notes", payload).then((response) => singleData(response)),
    updateNote: (id, payload) =>
      client.put(`/admin/notes/${id}`, payload).then((response) => singleData(response)),
    updateNoteStatus: (id, status) =>
      client.patch(`/admin/notes/${id}/status`, { status }).then((response) => singleData(response)),
    deleteNote: (id) => client.delete(`/admin/notes/${id}`).then((response) => singleData(response)),

    comments: (params = {}) =>
      client.get("/admin/comments", { params }).then((response) => listData(response)),
    comment: (id) => client.get(`/admin/comments/${id}`).then((response) => singleData(response)),
    moderateComment: (id, payload) =>
      client.patch(`/admin/comments/${id}/moderation`, payload).then((response) => singleData(response)),
    updateCommentAppeal: (id, payload) =>
      client.patch(`/admin/comments/${id}/appeal`, payload).then((response) => singleData(response)),

    enquiries: (params = {}) =>
      client.get("/admin/enquiries", { params }).then((response) => listData(response)),
    enquiry: (id) => client.get(`/admin/enquiries/${id}`).then((response) => singleData(response)),
    updateEnquiry: (id, payload) =>
      client.patch(`/admin/enquiries/${id}`, payload).then((response) => singleData(response)),

    issueReports: (params = {}) =>
      client.get("/admin/issue-reports", { params }).then((response) => listData(response)),
    issueReport: (id) =>
      client.get(`/admin/issue-reports/${id}`).then((response) => singleData(response)),
    updateIssueReport: (id, payload) =>
      client.patch(`/admin/issue-reports/${id}`, payload).then((response) => singleData(response))
  };
}

export const adminApi = createAdminApi();

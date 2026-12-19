import React from "react";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { adminApi } from "../../../services/api/admin.api.js";
import { AdminResourcePage } from "../components/AdminResourcePage.jsx";

const fields = [
  { name: "title", label: "Title", required: true },
  { name: "slug", label: "Slug", helperText: "Leave blank to generate a slug from the title." },
  {
    name: "shortDescription",
    label: "Short description",
    type: "textarea",
    rows: 2,
    required: true
  },
  { name: "overview", label: "Overview", type: "textarea", rows: 3 },
  { name: "challenge", label: "Challenge", type: "textarea", rows: 3 },
  { name: "solution", label: "Solution", type: "textarea", rows: 3 },
  { name: "features", label: "Features (comma separated)", helperText: "Separate each feature with a comma." },
  { name: "technologies", label: "Technologies (comma separated)" },
  { name: "category", label: "Category", type: "select" },
  { name: "coverImage", label: "Cover image URL", type: "url" },
  { name: "githubUrl", label: "GitHub URL", type: "url" },
  { name: "liveUrl", label: "Live URL", type: "url" },
  { name: "results", label: "Results", type: "textarea", rows: 2 },
  { name: "isFeatured", label: "Featured project", type: "checkbox" },
  { name: "displayOrder", label: "Display order", type: "number" },
  { name: "status", label: "Status", type: "select", options: ["draft", "published", "archived"] }
];

const columns = [
  { key: "title", label: "Title" },
  { key: "slug", label: "Slug" },
  {
    key: "shortDescription",
    label: "Summary",
    render: (item) => item.shortDescription?.slice(0, 120)
  },
  {
    key: "category",
    label: "Category",
    render: (item) => item.category?.name || "-"
  },
  {
    key: "status",
    label: "Status",
    render: (item) => {
      const tone = item.status === "published" ? "success" : item.status === "draft" ? "warning" : "neutral";
      return <SushiTag tone={tone}>{item.status}</SushiTag>;
    }
  }
];

export default function AdminProjectsPage() {
  return (
    <AdminResourcePage
      resourceKey="admin-projects"
      title="Projects"
      badge="CMS"
      description="Create, edit, publish, and archive portfolio projects. Drafts stay private until published."
      list={(params) => adminApi.projects(params)}
      create={adminApi.createProject}
      update={({ id, payload }) => adminApi.updateProject(id, payload)}
      updateStatus={({ id, status }) => adminApi.updateProjectStatus(id, status)}
      remove={adminApi.deleteProject}
      fields={fields}
      columns={columns}
      loadCategories
    />
  );
}
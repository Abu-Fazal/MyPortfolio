import React, { useState } from "react";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { adminApi } from "../../../services/api/admin.api.js";
import { AdminPageHeader } from "../components/AdminPageHeader.jsx";
import { AdminResourcePage } from "../components/AdminResourcePage.jsx";

const journalFields = [
  { name: "title", label: "Title", required: true },
  { name: "slug", label: "Slug", helperText: "Leave blank to generate a slug from the title." },
  { name: "excerpt", label: "Excerpt", type: "textarea", rows: 2, required: true },
  { name: "content", label: "Content", type: "richtext", required: true },
  { name: "scheduledFor", label: "Schedule publication", type: "datetime-local", helperText: "Set a future date and time to publish this article automatically." },
  { name: "postType", label: "Type", type: "select", options: ["article", "personal", "tutorial", "book", "note"] },
  { name: "categoryId", label: "Category", type: "select" },
  { name: "readingTime", label: "Reading time (minutes)", type: "number" },
  { name: "coverImage", label: "Cover image", type: "upload" },
  { name: "isFeatured", label: "Featured", type: "checkbox" },
  { name: "status", label: "Status", type: "select", options: ["draft", "scheduled", "published", "archived"] }
];

const journalColumns = [
  { key: "title", label: "Title" },
  { key: "slug", label: "Slug" },
  {
    key: "excerpt",
    label: "Excerpt",
    render: (item) => item.excerpt?.slice(0, 120)
  },
  {
    key: "categoryId",
    label: "Category",
    render: (item) => item.categoryId?.name || "-"
  },
  {
    key: "status",
    label: "Status",
    render: (item) => <Text scale={200}>{item.status}</Text>
  }
];

const resourceFields = [
  { name: "title", label: "Title", required: true },
  { name: "slug", label: "Slug", helperText: "Leave blank to generate a slug from the title." },
  { name: "author", label: "Author" },
  { name: "subject", label: "Subject" },
  { name: "topic", label: "Topic" },
  { name: "category", label: "Category" },
  { name: "description", label: "Description", type: "textarea", rows: 4, required: true },
  { name: "contentHtml", label: "Content HTML", type: "richtext" },
  { name: "accessType", label: "Access", type: "select", options: ["free", "paid"] },
  { name: "tableOfContents", label: "Table of contents (comma separated)" },
  { name: "coverImage", label: "Cover image", type: "upload" },
  { name: "pdfUrl", label: "PDF file", type: "upload", resourceType: "raw" },
  { name: "fileType", label: "File type" },
  { name: "fileSize", label: "File size (bytes)", type: "number" },
  { name: "isFeatured", label: "Featured", type: "checkbox" },
  { name: "status", label: "Status", type: "select", options: ["draft", "published", "archived"] }
];

const resourceColumns = [
  { key: "title", label: "Title" },
  { key: "slug", label: "Slug" },
  { key: "category", label: "Category" },
  { key: "accessType", label: "Access" },
  { key: "status", label: "Status" }
];

const tabs = [
  { id: "journal", label: "Journal" },
  { id: "books", label: "Books" },
  { id: "notes", label: "Notes" }
];

export default function AdminJournalPage() {
  const [tab, setTab] = useState("journal");

  const content =
    tab === "journal" ? (
      <AdminResourcePage
        key="journal"
        resourceKey="admin-journal"
        title="Journal"
        badge="CMS"
        description="Manage articles, tutorials, and journal resources."
        list={(params) => adminApi.journal(params)}
        create={adminApi.createJournal}
        update={({ id, payload }) => adminApi.updateJournal(id, payload)}
        updateStatus={({ id, status }) => adminApi.updateJournalStatus(id, status)}
        remove={adminApi.deleteJournal}
        fields={journalFields}
        columns={journalColumns}
        loadCategories
        showHeader={false}
      />
    ) : (
      <AdminResourcePage
        key={tab}
        resourceKey={`admin-${tab}`}
        title={tab === "books" ? "Books" : "Notes"}
        badge="RESOURCES"
        description={
          tab === "books"
            ? "Manage books, access types, PDFs, and table of contents."
            : "Manage study notes, HTML content, access types, and PDFs."
        }
        list={(params) => (tab === "books" ? adminApi.books(params) : adminApi.notes(params))}
        create={tab === "books" ? adminApi.createBook : adminApi.createNote}
        update={({ id, payload }) =>
          tab === "books" ? adminApi.updateBook(id, payload) : adminApi.updateNote(id, payload)
        }
        updateStatus={({ id, status }) =>
          tab === "books" ? adminApi.updateBookStatus(id, status) : adminApi.updateNoteStatus(id, status)
        }
        remove={tab === "books" ? adminApi.deleteBook : adminApi.deleteNote}
        fields={resourceFields}
        columns={resourceColumns}
        showHeader={false}
      />
    );

  return (
    <section className="flex flex-col gap-space-6">
      <AdminPageHeader
        title="Journal & Resources"
        badge="CMS"
        description="Manage journal posts, books, and study notes from one workspace."
      />

      <div className="flex flex-wrap gap-space-2">
        {tabs.map((item) => (
          <Button
            key={item.id}
            variant={tab === item.id ? "solid" : "outline"}
            size="sm"
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
        Publishing makes the item publicly visible. Drafts and archived items stay private.
      </Text>

      {content}
    </section>
  );
}

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { adminApi } from "../../../services/api/admin.api.js";
import { AdminPageHeader } from "../components/AdminPageHeader.jsx";

const quickLinks = [
  { label: "Projects", to: "/admin/projects" },
  { label: "Journal & Resources", to: "/admin/journal" },
  { label: "Comments", to: "/admin/comments" },
  { label: "Enquiries", to: "/admin/enquiry" },
  { label: "Issue Reports", to: "/admin/issue-reports" },
  { label: "Users", to: "/admin/users" }
];

const metrics = [
  { key: "projects", label: "Projects" },
  { key: "journalPosts", label: "Journal posts" },
  { key: "comments", label: "Comments" },
  { key: "enquiries", label: "Enquiries" },
  { key: "issueReports", label: "Issue reports" },
  { key: "users", label: "Users" }
];

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleString();
}

export default function AdminDashboardPage() {
  const query = useQuery({
    queryKey: ["admin-dashboard"],
    queryFn: () => adminApi.dashboard()
  });

  if (query.isLoading) {
    return (
      <StateCard
        state="loading"
        title="Loading dashboard"
        description="Preparing your admin overview."
      />
    );
  }

  if (query.isError) {
    return (
      <StateCard
        state="error"
        title="Unable to load dashboard"
        description="Check your admin session and try again."
        actionLabel="Retry"
        onAction={() => query.refetch()}
      />
    );
  }

  const data = query.data || {};
  const values = data.metrics || {};
  const activity = data.recentActivity || [];

  return (
    <section className="flex flex-col gap-space-6">
      <AdminPageHeader
        title="Admin Dashboard"
        badge="OVERVIEW"
        description="Site metrics, recent activity, and quick shortcuts for content and moderation."
      />

      <div className="grid gap-space-3 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((item) => (
          <div
            key={item.key}
            className="flex flex-col gap-space-1 rounded-lg border border-mono-grey-200 bg-white p-space-6 shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600"
          >
            <Text scale={100} weight="medium" className="uppercase tracking-wider text-mono-grey-400 dark:text-mono-grey-300">
              {item.label}
            </Text>
            <Text as="p" scale={800} weight="semibold" className="text-mono-coal-500 dark:text-white">
              {values[item.key] ?? 0}
            </Text>
            <Text scale={200} className="text-mono-grey-400 dark:text-mono-grey-300">
              {item.key === "projects" ? `Published: ${values.publishedProjects ?? 0}` : null}
              {item.key === "journalPosts"
                ? `Published: ${values.publishedJournalPosts ?? 0}`
                : null}
              {item.key === "comments" ? `Hidden: ${values.hiddenComments ?? 0}` : null}
              {item.key === "enquiries" ? `New: ${values.newEnquiries ?? 0}` : null}
              {item.key === "issueReports" ? `New: ${values.newIssueReports ?? 0}` : null}
            </Text>
          </div>
        ))}
      </div>

      <div className="grid gap-space-3 xl:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-space-3 rounded-lg border border-mono-grey-200 bg-white p-space-6 shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600">
          <Text as="h2" scale={600} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Recent activity
          </Text>
          <div className="flex flex-col gap-space-2">
            {activity.length === 0 ? (
              <Text scale={200} className="text-mono-grey-400 dark:text-mono-grey-300">
                No activity recorded yet.
              </Text>
            ) : (
              activity.map((item) => (
                <div
                  key={`${item.kind}-${item.id}`}
                  className="flex flex-wrap items-center justify-between gap-space-2 border-b border-mono-grey-100 pb-space-2 last:border-0 dark:border-mono-grey-800"
                >
                  <div className="flex flex-wrap items-center gap-space-2">
                    <Tag tone="info">{item.kind}</Tag>
                    <Text scale={300} weight="medium" className="text-mono-coal-500 dark:text-white">
                      {item.title}
                    </Text>
                  </div>
                  <div className="flex flex-wrap items-center gap-space-2 text-mono-grey-400 dark:text-mono-grey-300">
                    <Text scale={100}>{item.action}</Text>
                    <Text scale={100}>{formatDate(item.at)}</Text>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="flex flex-col gap-space-3 rounded-lg border border-mono-grey-200 bg-white p-space-6 shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600">
          <Text as="h2" scale={600} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Quick actions
          </Text>
          <div className="flex flex-col gap-space-1">
            {quickLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                <Button variant="outline" className="w-full">
                  <Icon name="folderOpen" size={16} />
                  {link.label}
                </Button>
              </Link>
            ))}
          </div>
          <Link to="/admin/users">
            <Button variant="coalOutline" className="w-full">
              Manage users
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-space-2">
        <Tag tone="neutral">Built with Monochrome Design System</Tag>
        <Tag tone="info">Protected admin session</Tag>
      </div>
    </section>
  );
}

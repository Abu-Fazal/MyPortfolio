import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiIcon } from "../../../design-system/atoms/SushiIcon.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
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
      <SushiStateCard
        state="loading"
        title="Loading dashboard"
        description="Preparing your admin overview."
      />
    );
  }

  if (query.isError) {
    return (
      <SushiStateCard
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
    <section className="flex flex-col gap-sushi-loose">
      <AdminPageHeader
        title="Admin Dashboard"
        badge="OVERVIEW"
        description="Site metrics, recent activity, and quick shortcuts for content and moderation."
      />

      <div className="grid gap-sushi-base sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((item) => (
          <div
            key={item.key}
            className="flex flex-col gap-sushi-nano rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600"
          >
            <SushiText scale={100} weight="medium" className="uppercase tracking-wider text-sushi-grey-400 dark:text-sushi-grey-300">
              {item.label}
            </SushiText>
            <SushiText as="p" scale={800} weight="semibold" className="text-sushi-coal-500 dark:text-white">
              {values[item.key] ?? 0}
            </SushiText>
            <SushiText scale={200} className="text-sushi-grey-400 dark:text-sushi-grey-300">
              {item.key === "projects" ? `Published: ${values.publishedProjects ?? 0}` : null}
              {item.key === "journalPosts"
                ? `Published: ${values.publishedJournalPosts ?? 0}`
                : null}
              {item.key === "comments" ? `Hidden: ${values.hiddenComments ?? 0}` : null}
              {item.key === "enquiries" ? `New: ${values.newEnquiries ?? 0}` : null}
              {item.key === "issueReports" ? `New: ${values.newIssueReports ?? 0}` : null}
            </SushiText>
          </div>
        ))}
      </div>

      <div className="grid gap-sushi-base xl:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
          <SushiText as="h2" scale={600} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Recent activity
          </SushiText>
          <div className="flex flex-col gap-sushi-small">
            {activity.length === 0 ? (
              <SushiText scale={200} className="text-sushi-grey-400 dark:text-sushi-grey-300">
                No activity recorded yet.
              </SushiText>
            ) : (
              activity.map((item) => (
                <div
                  key={`${item.kind}-${item.id}`}
                  className="flex flex-wrap items-center justify-between gap-sushi-small border-b border-sushi-grey-100 pb-sushi-small last:border-0 dark:border-sushi-grey-800"
                >
                  <div className="flex flex-wrap items-center gap-sushi-small">
                    <SushiTag tone="info">{item.kind}</SushiTag>
                    <SushiText scale={300} weight="medium" className="text-sushi-coal-500 dark:text-white">
                      {item.title}
                    </SushiText>
                  </div>
                  <div className="flex flex-wrap items-center gap-sushi-small text-sushi-grey-400 dark:text-sushi-grey-300">
                    <SushiText scale={100}>{item.action}</SushiText>
                    <SushiText scale={100}>{formatDate(item.at)}</SushiText>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
          <SushiText as="h2" scale={600} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Quick actions
          </SushiText>
          <div className="flex flex-col gap-sushi-nano">
            {quickLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                <SushiButton variant="outline" className="w-full">
                  <SushiIcon name="folderOpen" size={16} />
                  {link.label}
                </SushiButton>
              </Link>
            ))}
          </div>
          <Link to="/admin/users">
            <SushiButton variant="coalOutline" className="w-full">
              Manage users
            </SushiButton>
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-sushi-small">
        <SushiTag tone="neutral">Built with Sushi Atomic Design</SushiTag>
        <SushiTag tone="info">Protected admin session</SushiTag>
      </div>
    </section>
  );
}
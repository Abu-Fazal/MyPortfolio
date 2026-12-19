import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { adminApi } from "../../../services/api/admin.api.js";
import { AdminPageHeader } from "../components/AdminPageHeader.jsx";

function Metric({ label, value }) {
  return (
    <div className="flex flex-col gap-mono-nano rounded-lg border border-mono-grey-200 bg-white p-mono-loose shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600">
      <Text scale={100} weight="medium" className="uppercase tracking-wider text-mono-grey-400 dark:text-mono-grey-300">
        {label}
      </Text>
      <Text as="p" scale={600} weight="semibold" className="text-mono-coal-500 dark:text-white">
        {value}
      </Text>
    </div>
  );
}

export default function AdminAnalyticsPage() {
  const query = useQuery({
    queryKey: ["admin-analytics"],
    queryFn: () => adminApi.analytics()
  });

  if (query.isLoading) {
    return (
      <StateCard state="loading" title="Loading analytics" description="Preparing privacy-first reports." />
    );
  }

  if (query.isError) {
    return (
      <StateCard
        state="error"
        title="Unable to load analytics"
        description="Check your admin session and try again."
        actionLabel="Retry"
        onAction={() => query.refetch()}
      />
    );
  }

  const data = query.data || {};
  const summary = data.summary || {};
  const periods = data.periods || {};

  return (
    <section className="flex flex-col gap-mono-loose">
      <AdminPageHeader
        title="Analytics Reports"
        badge="MONITORING"
        description="Privacy-first engagement summaries derived from approved portfolio records."
      />

      <div className="grid gap-mono-base sm:grid-cols-2 xl:grid-cols-3">
        <Metric label="Comments" value={summary.comments ?? 0} />
        <Metric label="Enquiries" value={summary.enquiries ?? 0} />
        <Metric label="Issue reports" value={summary.issueReports ?? 0} />
        <Metric label="Users" value={summary.users ?? 0} />
        <Metric label="Projects" value={summary.projects ?? 0} />
        <Metric label="Journal posts" value={summary.journalPosts ?? 0} />
      </div>

      <div className="flex flex-col gap-mono-base rounded-lg border border-mono-grey-200 bg-white p-mono-loose shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600">
        <Text as="h2" scale={600} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Activity periods
        </Text>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead>
              <tr className="border-b border-mono-grey-200 dark:border-mono-grey-700">
                {["Record", "Total", "Last 7 days", "Last 30 days"].map((heading) => (
                  <th
                    key={heading}
                    className="px-mono-base py-mono-small text-mono-100 font-mono-semibold uppercase tracking-wider text-mono-grey-500 dark:text-mono-grey-300"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(periods).map(([key, value]) => (
                <tr
                  key={key}
                  className="border-b border-mono-grey-100 dark:border-mono-grey-800"
                >
                  <td className="px-mono-base py-mono-small text-mono-coal-500 dark:text-white">
                    {key}
                  </td>
                  <td className="px-mono-base py-mono-small text-mono-coal-500 dark:text-white">
                    {value?.total ?? 0}
                  </td>
                  <td className="px-mono-base py-mono-small text-mono-coal-500 dark:text-white">
                    {value?.last7 ?? 0}
                  </td>
                  <td className="px-mono-base py-mono-small text-mono-coal-500 dark:text-white">
                    {value?.last30 ?? 0}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Text scale={200} className="text-mono-grey-400 dark:text-mono-grey-300">
          {data.note}
        </Text>
      </div>

      <div className="flex flex-wrap items-center gap-mono-small">
        <Tag tone="info">No third-party tracking</Tag>
        <Tag tone="neutral">Privacy-first</Tag>
      </div>
    </section>
  );
}

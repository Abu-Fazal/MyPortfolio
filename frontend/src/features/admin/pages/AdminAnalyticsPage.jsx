import React from "react";
import { useQuery } from "@tanstack/react-query";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { adminApi } from "../../../services/api/admin.api.js";
import { AdminPageHeader } from "../components/AdminPageHeader.jsx";

function Metric({ label, value }) {
  return (
    <div className="flex flex-col gap-sushi-nano rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
      <SushiText scale={100} weight="medium" className="uppercase tracking-wider text-sushi-grey-400 dark:text-sushi-grey-300">
        {label}
      </SushiText>
      <SushiText as="p" scale={600} weight="semibold" className="text-sushi-coal-500 dark:text-white">
        {value}
      </SushiText>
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
      <SushiStateCard state="loading" title="Loading analytics" description="Preparing privacy-first reports." />
    );
  }

  if (query.isError) {
    return (
      <SushiStateCard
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
    <section className="flex flex-col gap-sushi-loose">
      <AdminPageHeader
        title="Analytics Reports"
        badge="MONITORING"
        description="Privacy-first engagement summaries derived from approved portfolio records."
      />

      <div className="grid gap-sushi-base sm:grid-cols-2 xl:grid-cols-3">
        <Metric label="Comments" value={summary.comments ?? 0} />
        <Metric label="Enquiries" value={summary.enquiries ?? 0} />
        <Metric label="Issue reports" value={summary.issueReports ?? 0} />
        <Metric label="Users" value={summary.users ?? 0} />
        <Metric label="Projects" value={summary.projects ?? 0} />
        <Metric label="Journal posts" value={summary.journalPosts ?? 0} />
      </div>

      <div className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
        <SushiText as="h2" scale={600} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Activity periods
        </SushiText>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead>
              <tr className="border-b border-sushi-grey-200 dark:border-sushi-grey-700">
                {["Record", "Total", "Last 7 days", "Last 30 days"].map((heading) => (
                  <th
                    key={heading}
                    className="px-sushi-base py-sushi-small text-sushi-100 font-sushi-semibold uppercase tracking-wider text-sushi-grey-500 dark:text-sushi-grey-300"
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
                  className="border-b border-sushi-grey-100 dark:border-sushi-grey-800"
                >
                  <td className="px-sushi-base py-sushi-small text-sushi-coal-500 dark:text-white">
                    {key}
                  </td>
                  <td className="px-sushi-base py-sushi-small text-sushi-coal-500 dark:text-white">
                    {value?.total ?? 0}
                  </td>
                  <td className="px-sushi-base py-sushi-small text-sushi-coal-500 dark:text-white">
                    {value?.last7 ?? 0}
                  </td>
                  <td className="px-sushi-base py-sushi-small text-sushi-coal-500 dark:text-white">
                    {value?.last30 ?? 0}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <SushiText scale={200} className="text-sushi-grey-400 dark:text-sushi-grey-300">
          {data.note}
        </SushiText>
      </div>

      <div className="flex flex-wrap items-center gap-sushi-small">
        <SushiTag tone="info">No third-party tracking</SushiTag>
        <SushiTag tone="neutral">Privacy-first</SushiTag>
      </div>
    </section>
  );
}
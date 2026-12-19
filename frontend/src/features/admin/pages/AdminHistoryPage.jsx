import React from "react";
import { useQuery } from "@tanstack/react-query";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { adminApi } from "../../../services/api/admin.api.js";
import { AdminPageHeader } from "../components/AdminPageHeader.jsx";

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleString();
}

export default function AdminHistoryPage() {
  const query = useQuery({
    queryKey: ["admin-history"],
    queryFn: () => adminApi.history()
  });

  if (query.isLoading) {
    return (
      <SushiStateCard state="loading" title="Loading activity history" description="Fetching recent records." />
    );
  }

  if (query.isError) {
    return (
      <SushiStateCard
        state="error"
        title="Unable to load activity history"
        description="Check your admin session and try again."
        actionLabel="Retry"
        onAction={() => query.refetch()}
      />
    );
  }

  const items = query.data?.items ?? [];

  return (
    <section className="flex flex-col gap-sushi-loose">
      <AdminPageHeader
        title="Activity History"
        badge="AUDIT"
        description="Recent create and update activity across content, comments, enquiries, and issue reports."
      />

      <div className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
        {items.length === 0 ? (
          <SushiText scale={200} className="text-sushi-grey-400 dark:text-sushi-grey-300">
            No activity recorded yet.
          </SushiText>
        ) : (
          <ol className="flex flex-col gap-sushi-small">
            {items.map((item) => (
              <li
                key={`${item.kind}-${item.id}`}
                className="flex flex-wrap items-center justify-between gap-sushi-small border-b border-sushi-grey-100 pb-sushi-small last:border-0 dark:border-sushi-grey-800"
              >
                <div className="flex flex-wrap items-center gap-sushi-small">
                  <SushiTag tone="info">{item.kind}</SushiTag>
                  <SushiText scale={300} weight="medium" className="text-sushi-coal-500 dark:text-white">
                    {item.title}
                  </SushiText>
                  <SushiTag tone={item.action === "created" ? "success" : "neutral"}>{item.action}</SushiTag>
                </div>
                <SushiText scale={100} className="text-sushi-grey-400 dark:text-sushi-grey-300">
                  {formatDate(item.at)}
                </SushiText>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
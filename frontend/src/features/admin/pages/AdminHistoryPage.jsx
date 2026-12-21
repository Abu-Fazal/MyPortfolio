import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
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
      <StateCard state="loading" title="Loading activity history" description="Fetching recent records." />
    );
  }

  if (query.isError) {
    return (
      <StateCard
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
    <section className="flex flex-col gap-mono-loose">
      <AdminPageHeader
        title="Activity History"
        badge="AUDIT"
        description="Recent create and update activity across content, comments, enquiries, and issue reports."
      />

      <div className="flex flex-col gap-mono-base rounded-lg border border-mono-grey-200 bg-white p-mono-loose shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600">
        {items.length === 0 ? (
          <Text scale={200} className="text-mono-grey-400 dark:text-mono-grey-300">
            No activity recorded yet.
          </Text>
        ) : (
          <ol className="flex flex-col gap-mono-small">
            {items.map((item) => (
              <li
                key={`${item.kind}-${item.id}`}
                className="flex flex-wrap items-center justify-between gap-mono-small border-b border-mono-grey-100 pb-mono-small last:border-0 dark:border-mono-grey-800"
              >
                <div className="flex flex-wrap items-center gap-mono-small">
                  <Tag tone="info">{item.kind}</Tag>
                  <Text scale={300} weight="medium" className="text-mono-coal-500 dark:text-white">
                    {item.title}
                  </Text>
                  <Tag tone={item.action === "created" ? "success" : "neutral"}>{item.action}</Tag>
                </div>
                <Text scale={100} className="text-mono-grey-400 dark:text-mono-grey-300">
                  {formatDate(item.at)}
                </Text>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

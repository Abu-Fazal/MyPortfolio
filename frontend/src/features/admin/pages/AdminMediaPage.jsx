import React from "react";
import { useQuery } from "@tanstack/react-query";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { adminApi } from "../../../services/api/admin.api.js";
import { AdminPageHeader } from "../components/AdminPageHeader.jsx";

export default function AdminMediaPage() {
  const query = useQuery({
    queryKey: ["admin-media"],
    queryFn: () => adminApi.media()
  });

  if (query.isLoading) {
    return (
      <SushiStateCard state="loading" title="Loading media library" description="Collecting approved content assets." />
    );
  }

  if (query.isError) {
    return (
      <SushiStateCard
        state="error"
        title="Unable to load media library"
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
        title="Media Library"
        badge="CLOUDINARY"
        description="Approved media references from projects, journal posts, books, and notes. Uploads are managed through Cloudinary."
      />

      {items.length === 0 ? (
        <SushiStateCard
          state="empty"
          title="No media yet"
          description="Add cover images or PDFs to content to populate this library."
        />
      ) : (
        <div className="grid gap-sushi-base sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col gap-sushi-nano overflow-hidden rounded-lg border border-sushi-grey-200 bg-white shadow-sushi-1 transition-colors hover:border-sushi-red-500 dark:border-sushi-grey-700 dark:bg-sushi-coal-600"
            >
              {item.type === "pdf" ? (
                <div className="flex aspect-video items-center justify-center bg-sushi-grey-100 dark:bg-sushi-coal-700">
                  <SushiText scale={400} weight="semibold" className="text-sushi-grey-500 dark:text-sushi-grey-300">
                    PDF
                  </SushiText>
                </div>
              ) : (
                <img
                  src={item.url}
                  alt={item.alt || item.title}
                  className="aspect-video w-full object-cover"
                />
              )}
              <div className="flex flex-col gap-sushi-nano p-sushi-base">
                <div className="flex flex-wrap items-center gap-sushi-small">
                  <SushiTag tone="info">{item.source}</SushiTag>
                  <SushiTag tone="neutral">{item.type}</SushiTag>
                </div>
                <SushiText scale={300} weight="medium" className="text-sushi-coal-500 dark:text-white">
                  {item.title}
                </SushiText>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
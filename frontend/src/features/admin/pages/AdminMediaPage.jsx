import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { adminApi } from "../../../services/api/admin.api.js";
import { AdminPageHeader } from "../components/AdminPageHeader.jsx";
import { CloudinaryUploadField } from "../components/CloudinaryUploadField.jsx";

export default function AdminMediaPage() {
  const query = useQuery({
    queryKey: ["admin-media"],
    queryFn: () => adminApi.media()
  });

  if (query.isLoading) {
    return (
      <StateCard state="loading" title="Loading media library" description="Collecting approved content assets." />
    );
  }

  if (query.isError) {
    return (
      <StateCard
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
    <section className="flex flex-col gap-space-6">
      <AdminPageHeader
        title="Media Library"
        badge="CLOUDINARY"
        description="Approved media references from projects, journal posts, books, and notes. Uploads are managed through Cloudinary."
      />

      <div className="rounded-lg border border-mono-grey-200 bg-white p-space-4 dark:border-mono-grey-700 dark:bg-mono-coal-600">
        <CloudinaryUploadField id="admin-media-upload" label="Upload an asset" value="" onChange={() => query.refetch()} />
        <Text scale={100} className="mt-space-2 text-mono-grey-400 dark:text-mono-grey-300">Attach the uploaded URL to a content record to include it in this library.</Text>
      </div>

      {items.length === 0 ? (
        <StateCard
          state="empty"
          title="No media yet"
          description="Add cover images or PDFs to content to populate this library."
        />
      ) : (
        <div className="grid gap-space-3 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col gap-space-1 overflow-hidden rounded-lg border border-mono-grey-200 bg-white shadow-mono-1 transition-colors hover:border-mono-coal-500 dark:border-mono-grey-700 dark:bg-mono-coal-600"
            >
              {item.type === "pdf" ? (
                <div className="flex aspect-video items-center justify-center bg-mono-grey-100 dark:bg-mono-coal-700">
                  <Text scale={400} weight="semibold" className="text-mono-grey-500 dark:text-mono-grey-300">
                    PDF
                  </Text>
                </div>
              ) : (
                <img
                  src={item.url}
                  alt={item.alt || item.title}
                  className="aspect-video w-full object-cover"
                />
              )}
              <div className="flex flex-col gap-space-1 p-space-3">
                <div className="flex flex-wrap items-center gap-space-2">
                  <Tag tone="info">{item.source}</Tag>
                  <Tag tone="neutral">{item.type}</Tag>
                </div>
                <Text scale={300} weight="medium" className="text-mono-coal-500 dark:text-white">
                  {item.title}
                </Text>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

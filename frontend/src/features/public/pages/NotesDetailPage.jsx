import React from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { ImageFrame } from "../../../design-system/molecules/ImageFrame.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { contentApi } from "../../../services/api/content.api.js";
import { sanitizeHtml } from "../../../shared/utils/sanitize-html.js";
import { findInitialNoteBySlug } from "../data/initialResources.js";
import { PageSEO } from "../../../shared/components/PageSEO.jsx";

export default function NotesDetailPage() {
  const { slug } = useParams();

  const noteQuery = useQuery({
    queryKey: ["note", slug],
    queryFn: async () => (await contentApi.getNote(slug)).data.data,
    enabled: Boolean(slug),
    retry: false
  });

  const initialNote = findInitialNoteBySlug(slug);
  const usingInitialNote = Boolean(!noteQuery.data && noteQuery.isError && initialNote);
  const note = noteQuery.data || (usingInitialNote ? initialNote : null);
  const isFree = note?.accessType === "free";

  const readQuery = useQuery({
    queryKey: ["note-read", slug],
    queryFn: async () => (await contentApi.readNote(slug)).data.data,
    enabled: Boolean(slug && isFree && !usingInitialNote),
    retry: false
  });

  const readContent = readQuery.data?.content ?? (isFree ? note?.contentHtml : "");
  const readUrl = usingInitialNote
    ? isFree
      ? note?.pdfUrl ?? ""
      : ""
    : readQuery.data?.url ?? (isFree ? note?.pdfUrl : "");
  const readerLoading = !usingInitialNote && readQuery.isLoading;
  const readerError = !usingInitialNote && readQuery.isError;

  if (noteQuery.isLoading) {
    return (
      <StateCard
        state="loading"
        title="Loading note"
        description="Fetching note details and access information."
      />
    );
  }

  if (!note) {
    const isNotFound = noteQuery.error?.statusCode === 404;

    return (
      <StateCard
        state="error"
        title={isNotFound ? "Note not found" : "Unable to load note"}
        description={
          isNotFound
            ? "The note you are looking for may have been removed or the link may be incorrect."
            : "Please check your connection and try again."
        }
        actionLabel={isNotFound ? "Back to notes" : "Retry"}
        onAction={() => (isNotFound ? (window.location.href = "/notes") : noteQuery.refetch())}
      />
    );
  }

  return (
    <div className="flex flex-col gap-space-6 py-space-6">
      <PageSEO title={`${note.title} | Abu Fazal`} description={note.description || `Study notes about ${note.title}.`} path={`/notes/${encodeURIComponent(note.slug || slug)}`} image={note.coverImage?.url || undefined} />
      <div>
        <Link to="/notes">
          <Button variant="textOnly" size="sm">
            <Icon name="arrowLeft" size={16} />
            Back to notes
          </Button>
        </Link>
      </div>

      <div className="grid gap-space-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <ImageFrame
          src={note.coverImage?.url || ""}
          alt={note.coverImage?.alt || note.title}
          heading={note.title}
          subText={note.subject}
          aspectClass="aspect-video"
        />

        <div className="flex flex-col gap-space-3">
          <div className="flex flex-wrap items-center gap-space-2">
            <Tag tone={isFree ? "success" : "warning"}>{isFree ? "Free" : "Paid"}</Tag>
            {note.category ? <Tag tone="neutral">{note.category}</Tag> : null}
            {note.topic ? <Tag tone="info">{note.topic}</Tag> : null}
            <Tag tone="info">PDF</Tag>
          </div>

          <Text as="h1" scale={800} weight="semibold" className="text-mono-coal-500 dark:text-white">
            {note.title}
          </Text>

          <Text scale={300} className="text-mono-coal-500 dark:text-white">
            {note.description}
          </Text>

          <div className="flex flex-wrap items-center gap-space-2">
            {isFree ? (
              <>
                <a href={readUrl} target="_blank" rel="noreferrer">
                  <Button variant="solid">Read online</Button>
                </a>
                <a href={readUrl} download>
                  <Button variant="outline">Download PDF</Button>
                </a>
              </>
            ) : (
              <Text scale={300} weight="medium" className="text-mono-coal-500 dark:text-white">
                Paid resource: details and Table of Contents only. Reading and downloading are disabled.
              </Text>
            )}
          </div>
        </div>
      </div>

      <section className="flex flex-col gap-space-3 rounded-lg border border-mono-grey-200 bg-white p-space-6 shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600" aria-labelledby="note-toc">
        <Text as="h2" id="note-toc" scale={600} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Table of Contents
        </Text>
        {note.tableOfContents?.length ? (
          <ol className="flex list-decimal flex-col gap-space-2 pl-space-6 text-mono-coal-500 dark:text-white">
            {note.tableOfContents.map((item, index) => (
              <li key={`${note._id}-toc-${index}`}>
                <Text scale={300}>{item}</Text>
              </li>
            ))}
          </ol>
        ) : (
          <Text scale={300} className="text-mono-grey-500 dark:text-mono-grey-300">
            No table of contents is provided for this note.
          </Text>
        )}
      </section>

      {isFree && (readContent || readUrl) ? (
        <section className="flex flex-col gap-space-3 rounded-lg border border-mono-grey-200 bg-white p-space-6 shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600" aria-labelledby="note-reader">
          <div className="flex flex-wrap items-center justify-between gap-space-2">
            <Text as="h2" id="note-reader" scale={600} weight="semibold" className="text-mono-coal-500 dark:text-white">
              Read online
            </Text>
            <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
              Free public reading
            </Text>
          </div>

          {readerLoading ? (
            <StateCard state="loading" title="Preparing reader" description="Loading the note content." />
          ) : readerError ? (
            <StateCard
              state="error"
              title="Unable to load the reader"
              description="You can still use the download link above."
              actionLabel="Retry"
              onAction={() => readQuery.refetch()}
            />
          ) : (
            <>
              {readContent ? (
                <div
                  className="journal-content max-w-4xl"
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(readContent) }}
                />
              ) : null}
              {readUrl ? (
                <iframe
                  src={readUrl}
                  title={`${note.title} PDF`}
                  className="h-[600px] w-full rounded-lg border border-mono-grey-200 dark:border-mono-grey-700"
                />
              ) : null}
            </>
          )}
        </section>
      ) : null}
    </div>
  );
}

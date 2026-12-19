import React from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiIcon } from "../../../design-system/atoms/SushiIcon.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { SushiImageFrame } from "../../../design-system/molecules/SushiImageFrame.jsx";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { contentApi } from "../../../services/api/content.api.js";
import { sanitizeHtml } from "../../../shared/utils/sanitize-html.js";

export default function NotesDetailPage() {
  const { slug } = useParams();

  const noteQuery = useQuery({
    queryKey: ["note", slug],
    queryFn: async () => (await contentApi.getNote(slug)).data.data,
    enabled: Boolean(slug)
  });

  const note = noteQuery.data;
  const isFree = note?.accessType === "free";

  const readQuery = useQuery({
    queryKey: ["note-read", slug],
    queryFn: async () => (await contentApi.readNote(slug)).data.data,
    enabled: Boolean(slug && isFree),
    retry: false
  });

  const readContent = readQuery.data?.content ?? (isFree ? note?.contentHtml : "");
  const readUrl = readQuery.data?.url ?? (isFree ? note?.pdfUrl : "");

  if (noteQuery.isLoading) {
    return (
      <SushiStateCard
        state="loading"
        title="Loading note"
        description="Fetching note details and access information."
      />
    );
  }

  if (noteQuery.isError) {
    const isNotFound = noteQuery.error?.statusCode === 404;

    return (
      <SushiStateCard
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
    <div className="flex flex-col gap-sushi-loose py-sushi-loose">
      <div>
        <Link to="/notes">
          <SushiButton variant="textOnly" size="sm">
            <SushiIcon name="arrowLeft" size={16} />
            Back to notes
          </SushiButton>
        </Link>
      </div>

      <div className="grid gap-sushi-loose lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <SushiImageFrame
          src={note.coverImage?.url || ""}
          alt={note.coverImage?.alt || note.title}
          heading={note.title}
          subText={note.subject}
          aspectClass="aspect-video"
        />

        <div className="flex flex-col gap-sushi-base">
          <div className="flex flex-wrap items-center gap-sushi-small">
            <SushiTag tone={isFree ? "success" : "warning"}>{isFree ? "Free" : "Paid"}</SushiTag>
            {note.category ? <SushiTag tone="neutral">{note.category}</SushiTag> : null}
            {note.topic ? <SushiTag tone="info">{note.topic}</SushiTag> : null}
            <SushiTag tone="info">PDF</SushiTag>
          </div>

          <SushiText as="h1" scale={800} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            {note.title}
          </SushiText>

          <SushiText scale={300} className="text-sushi-coal-500 dark:text-white">
            {note.description}
          </SushiText>

          <div className="flex flex-wrap items-center gap-sushi-small">
            {isFree ? (
              <>
                <a href={readUrl} target="_blank" rel="noreferrer">
                  <SushiButton variant="solid">Read online</SushiButton>
                </a>
                <a href={readUrl} download>
                  <SushiButton variant="outline">Download PDF</SushiButton>
                </a>
              </>
            ) : (
              <SushiText scale={300} weight="medium" className="text-sushi-yellow-800 dark:text-sushi-yellow-200">
                Paid resource: details and Table of Contents only. Reading and downloading are disabled.
              </SushiText>
            )}
          </div>
        </div>
      </div>

      <section className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600" aria-labelledby="note-toc">
        <SushiText as="h2" id="note-toc" scale={600} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Table of Contents
        </SushiText>
        {note.tableOfContents?.length ? (
          <ol className="flex list-decimal flex-col gap-sushi-small pl-sushi-loose text-sushi-coal-500 dark:text-white">
            {note.tableOfContents.map((item, index) => (
              <li key={`${note._id}-toc-${index}`}>
                <SushiText scale={300}>{item}</SushiText>
              </li>
            ))}
          </ol>
        ) : (
          <SushiText scale={300} className="text-sushi-grey-500 dark:text-sushi-grey-300">
            No table of contents is provided for this note.
          </SushiText>
        )}
      </section>

      {isFree && (readContent || readUrl) ? (
        <section className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600" aria-labelledby="note-reader">
          <div className="flex flex-wrap items-center justify-between gap-sushi-small">
            <SushiText as="h2" id="note-reader" scale={600} weight="semibold" className="text-sushi-coal-500 dark:text-white">
              Read online
            </SushiText>
            <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
              Free public reading
            </SushiText>
          </div>

          {readQuery.isLoading ? (
            <SushiStateCard state="loading" title="Preparing reader" description="Loading the note content." />
          ) : readQuery.isError ? (
            <SushiStateCard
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
                  className="h-[600px] w-full rounded-lg border border-sushi-grey-200 dark:border-sushi-grey-700"
                />
              ) : null}
            </>
          )}
        </section>
      ) : null}
    </div>
  );
}
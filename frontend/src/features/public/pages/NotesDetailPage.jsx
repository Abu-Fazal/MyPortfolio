import React from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { ImageFrame } from "../../../design-system/molecules/ImageFrame.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { contentApi } from "../../../services/api/content.api.js";
import { findInitialNoteBySlug } from "../data/initialResources.js";
import { PageSEO } from "../../../shared/components/PageSEO.jsx";
import { ContentsPageTurnReader, HtmlPageTurnReader, PdfPageTurnReader } from "../components/PageTurnReader.jsx";

export default function NotesDetailPage() {
  const { slug } = useParams();
  const location = useLocation();
  const startAtContents = new URLSearchParams(location.search).get("view") === "contents";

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
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-space-6 px-6 pb-16 pt-24 sm:px-8">
      <PageSEO title={`${note.title} | Abu Fazal`} description={note.description || `Study notes about ${note.title}.`} path={`/notes/${encodeURIComponent(note.slug || slug)}`} image={note.coverImage?.url || undefined} />
      <div>
        <ThemeCtaButton
          as={Link}
          to="/notes"
          variant="transparent"
          size="sm"
          pulse={false}
          label="Back to notes"
          data-no-reveal
        />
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

          <Text as="h1" scale={800} weight="semibold" className="theme-gradient-text w-fit">
            {note.title}
          </Text>

          <Text scale={300} className="text-text-secondary">
            {note.description}
          </Text>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {isFree ? (
              <>
                <ThemeCtaButton
                  href={readUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="primary"
                  size="md"
                  label="Read online"
                  data-no-reveal
                />
                <ThemeCtaButton
                  href={readUrl}
                  download
                  variant="inverse"
                  size="md"
                  label="Download PDF"
                  data-no-reveal
                />
              </>
            ) : (
              <Text scale={300} weight="medium" className="text-text">
                Paid resource: details and Table of Contents only. Reading and downloading are disabled.
              </Text>
            )}
          </div>
        </div>
      </div>

      {(isFree && (readContent || readUrl)) || (!isFree && note.tableOfContents?.length) ? (
        <section className="theme-card flex flex-col gap-space-3 rounded-[16px] p-space-6" aria-labelledby="note-reader">
          <div className="relative z-[2] flex flex-wrap items-center justify-between gap-space-2">
            <Text as="h2" id="note-reader" scale={600} weight="semibold" className="text-text">
              Read online
            </Text>
            <Text scale={200} className="text-text-muted">
            {isFree ? "Free public reading" : "Contents preview"}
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
            isFree ? <>
              {readUrl ? (
                <PdfPageTurnReader sourceUrl={readUrl} title={note.title} coverUrl={note.coverImage?.url || ""} tableOfContents={note.tableOfContents || []} startAtContents={startAtContents} />
              ) : readContent ? (
                <HtmlPageTurnReader contentHtml={readContent} coverUrl={note.coverImage?.url || ""} title={note.title} tableOfContents={note.tableOfContents || []} startAtContents={startAtContents} />
              ) : null}
            </> : <ContentsPageTurnReader title={note.title} coverUrl={note.coverImage?.url || ""} tableOfContents={note.tableOfContents || []} startAtContents={startAtContents} />
          )}
        </section>
      ) : null}
    </div>
  );
}

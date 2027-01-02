import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
import { ElasticDivider } from "../../../design-system/atoms/Divider.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { contentApi } from "../../../services/api/content.api.js";
import { findInitialNoteBySlug } from "../data/initialResources.js";
import { PageSEO } from "../../../shared/components/PageSEO.jsx";
import { ContentsPageTurnReader, HtmlPageTurnReader, PdfPageTurnReader } from "../components/PageTurnReader.jsx";

function handleDetailSpotlightMove(event) {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

function formatPublishedDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export default function NotesDetailPage() {
  const { slug } = useParams();
  const location = useLocation();
  const startAtContents = new URLSearchParams(location.search).get("view") === "contents";
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  function markCopied() {
    setCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
  }

  async function copyLink() {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    if (!shareUrl) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        markCopied();
        return;
      }
    } catch {
      // Fall back to textarea copy below.
    }
    try {
      const helper = document.createElement("textarea");
      helper.value = shareUrl;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(helper);
      if (ok) markCopied();
    } catch {
      // Ignore if clipboard access is blocked.
    }
  }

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
      <div className="about-page-bg min-h-[70vh] w-full overflow-x-clip px-4 pb-16 pt-28 sm:px-6 md:px-8">
        <div className="mx-auto max-w-3xl">
          <StateCard
            state="loading"
            title="Loading note"
            description="Fetching note details and access information."
          />
        </div>
      </div>
    );
  }

  if (!note) {
    const isNotFound = noteQuery.error?.statusCode === 404;

    return (
      <div className="about-page-bg min-h-[70vh] w-full overflow-x-clip px-4 pb-16 pt-28 sm:px-6 md:px-8">
        <div className="mx-auto max-w-3xl">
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
        </div>
      </div>
    );
  }

  const toc = Array.isArray(note.tableOfContents) ? note.tableOfContents : [];
  const hasContents = toc.length > 0;
  const hasReader = Boolean((isFree && (readContent || readUrl)) || (!isFree && hasContents));
  const fileMeta = [note.fileType || "PDF", note.fileSize].filter(Boolean).join(" · ");
  const publishedLabel = formatPublishedDate(note.publishedAt || note.createdAt);

  return (
    <div className="about-page-bg w-full overflow-x-clip pt-16 text-text">
      <PageSEO
        title={`${note.title} | Abu Fazal`}
        description={note.description || `Study notes about ${note.title}.`}
        path={`/notes/${encodeURIComponent(note.slug || slug)}`}
        image={note.coverImage?.url || undefined}
      />

      <section className="relative py-8 sm:py-10 md:py-14 2xl:py-16">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-4 sm:px-6 md:gap-8 md:px-8 lg:px-10 2xl:max-w-[1840px] 2xl:px-14">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <ThemeCtaButton
                as={Link}
                to="/notes"
                variant="transparent"
                size="sm"
                pulse={false}
                label="Back to Notes"
                data-no-reveal
              />
              <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 font-code-sm text-[11px] uppercase tracking-wider text-text-muted sm:flex">
                <Link to="/notes" className="hover:text-accent">Library</Link>
                <span aria-hidden="true">/</span>
                <Link to="/notes" className="hover:text-accent">Study Notes</Link>
                <span aria-hidden="true">/</span>
                <span className="max-w-[260px] truncate text-text-secondary">{note.title}</span>
              </nav>
            </div>

            <button
              type="button"
              data-no-cursor-ring=""
              data-copied={copied ? "true" : "false"}
              onClick={copyLink}
              aria-live="polite"
              className="resource-share-btn"
            >
              <Icon name={copied ? "check" : "copy"} size={13} />
              <span>{copied ? "Link Copied" : "Share Link"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 2xl:gap-16">
            <div
              onPointerMove={handleDetailSpotlightMove}
              className="resource-detail-cover-stage lg:col-span-5"
            >
              <span className="resource-detail-cover-stage__grid" aria-hidden="true" />
              <span className="resource-detail-cover-stage__spot" aria-hidden="true" />

              <div className="absolute inset-x-4 top-4 z-20 flex items-center justify-between gap-2">
                <span
                  className={`book-showcase-card__badge ${
                    isFree ? "book-showcase-card__badge--free" : "book-showcase-card__badge--paid"
                  }`}
                >
                  <Icon name={isFree ? "unlock" : "lock"} size={11} />
                  <span>{isFree ? "Free PDF" : "Paid Preview"}</span>
                </span>
                <span className="book-showcase-card__badge">
                  <Icon name={hasContents ? "listOrdered" : "fileText"} size={11} />
                  <span>{hasContents ? `${toc.length} Topics` : fileMeta}</span>
                </span>
              </div>

              <div className="resource-detail-cover-wrap z-[2]">
                <div className="book-showcase-card__cover-3d">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-[2%] -right-[5%] w-[8%] rounded-r-sm border-y border-r border-border-subtle bg-surface-raised shadow-mono-1"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-[1%] -left-[3%] w-[5%] rounded-l-sm bg-border-strong shadow-mono-1"
                  />
                  <div
                    className="relative z-10 h-full w-full overflow-hidden rounded-[6px] border border-border-subtle bg-surface-raised shadow-mono-2"
                    style={{ transform: "translateZ(10px)" }}
                  >
                    {note.coverImage?.url ? (
                      <img
                        src={note.coverImage.url}
                        alt={note.coverImage.alt || note.title}
                        className="h-full w-full object-cover"
                        fetchPriority="high"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between p-5 text-text">
                        <span className="font-code-sm text-[11px] uppercase tracking-[0.18em] text-accent">
                          {note.subject || "Notes"}
                        </span>
                        <span className="font-serif text-xl font-bold leading-snug">{note.title}</span>
                        <span className="font-body-sm text-text-secondary">
                          {note.category || "Study notes"}
                        </span>
                      </div>
                    )}
                    <span className="book-showcase-card__shine" aria-hidden="true" />
                  </div>
                  <span className="book-showcase-card__floor-shadow" aria-hidden="true" />
                </div>
              </div>

              <div className="relative z-[2] grid w-full grid-cols-3 gap-2">
                <div className="resource-detail-spec">
                  <span className="font-code-sm text-[10px] uppercase tracking-wider text-text-muted">
                    Format
                  </span>
                  <span className="font-body-sm text-[12px] font-bold text-text">
                    {note.fileType || "PDF"}
                  </span>
                </div>
                <div className="resource-detail-spec">
                  <span className="font-code-sm text-[10px] uppercase tracking-wider text-text-muted">
                    Topics
                  </span>
                  <span className="font-body-sm text-[12px] font-bold text-text">
                    {hasContents ? toc.length : "—"}
                  </span>
                </div>
                <div className="resource-detail-spec">
                  <span className="font-code-sm text-[10px] uppercase tracking-wider text-text-muted">
                    Access
                  </span>
                  <span className={`font-body-sm text-[12px] font-bold ${isFree ? "text-success" : "text-warning"}`}>
                    {isFree ? "Free" : "Preview"}
                  </span>
                </div>
              </div>
            </div>

            <div className="about-hero-stage flex min-w-0 flex-col items-start lg:col-span-7">
              <div className="about-hero-eyebrow-row">
                <span className="about-hero-badge">
                  <span className="about-hero-badge__bar" aria-hidden="true" />
                  <span>Study Notes</span>
                </span>
                {note.category ? (
                  <span className="about-hero-loc-pill">
                    <Icon name="bookmark" size={12} />
                    <span>{note.category}</span>
                  </span>
                ) : null}
                {note.topic ? (
                  <span className="about-hero-loc-pill">
                    <Icon name="sparkles" size={12} />
                    <span>{note.topic}</span>
                  </span>
                ) : null}
                <span
                  className={`book-showcase-card__badge ${
                    isFree ? "book-showcase-card__badge--free" : "book-showcase-card__badge--paid"
                  }`}
                >
                  <Icon name={isFree ? "unlock" : "lock"} size={11} />
                  <span>{isFree ? "Free Access" : "Paid Resource"}</span>
                </span>
              </div>

              <div className="about-hero-heading-wrap w-full">
                <h1
                  data-no-split
                  className="theme-gradient-text about-sec-title pb-[0.1em] !text-[clamp(1.85rem,4vw,3.35rem)] !leading-[1.14]"
                >
                  {note.title}
                </h1>
                <span className="about-hero-heading-rail" aria-hidden="true" />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-code-sm text-[12px] text-text-secondary">
                {note.subject ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="bookmark" size={14} className="text-accent" />
                    <span>{note.subject}</span>
                  </span>
                ) : null}
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="user" size={14} className="text-accent" />
                  <span>By {note.author || "Abu Fazal"}</span>
                </span>
                {publishedLabel ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="calendar" size={14} className="text-accent" />
                    <span>{publishedLabel}</span>
                  </span>
                ) : null}
                {fileMeta ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="fileText" size={14} className="text-accent" />
                    <span>{fileMeta}</span>
                  </span>
                ) : null}
              </div>

              <div
                data-tone="0"
                onPointerMove={handleDetailSpotlightMove}
                className="about-sec-card mt-5 w-full max-w-3xl"
              >
                <span className="about-sec-card__grid" aria-hidden="true" />
                <span className="about-sec-card__spot" aria-hidden="true" />
                <div className="relative z-[2]">
                  <p className="about-sec-lead">{note.description}</p>
                  <div className="about-sec-card__divider" aria-hidden="true" />
                  <div className="about-sec-pills">
                    <span className="about-sec-pill" data-tone="0">Hinglish Guide</span>
                    <span className="about-sec-pill" data-tone="1">{fileMeta || "PDF Format"}</span>
                    {hasContents ? (
                      <span className="about-sec-pill" data-tone="2">{toc.length} Topics</span>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex w-full flex-wrap items-center gap-3">
                {isFree ? (
                  <>
                    {readUrl ? (
                      <>
                        <ThemeCtaButton
                          href={readUrl}
                          target="_blank"
                          rel="noreferrer"
                          variant="primary"
                          size="md"
                          label="Read Online"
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
                    ) : null}
                    {hasReader ? (
                      <ThemeCtaButton
                        href="#note-reader"
                        variant={readUrl ? "transparent" : "primary"}
                        size="md"
                        pulse={false}
                        label="Jump to Reader"
                        data-no-reveal
                      />
                    ) : null}
                  </>
                ) : (
                  <div className="books-stat-tile w-full max-w-xl" data-tone="2">
                    <span className="books-stat-tile__icon" aria-hidden="true">
                      <Icon name="lock" size={18} />
                    </span>
                    <Text scale={200} className="!leading-relaxed text-text-secondary">
                      Paid resource: details and Table of Contents only. Online reading and PDF downloading are disabled.
                    </Text>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      {hasContents ? (
        <section className="relative py-10 sm:py-12 md:py-16">
          <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-4 sm:px-6 md:gap-8 md:px-8 lg:px-10 2xl:max-w-[1840px] 2xl:px-14">
            <div className="home-sec-header flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div className="about-sec-head" data-tone="1">
                <span className="about-sec-eyebrow">
                  <span className="about-sec-eyebrow__bar" aria-hidden="true" />
                  <span>01 · Topics Covered</span>
                </span>
                <h2 data-no-split className="theme-gradient-text about-sec-title">
                  Table of Contents
                </h2>
                <span className="about-sec-rail" aria-hidden="true" />
                <p className="home-sec-subtitle">
                  Explore every topic covered in these notes or jump directly into the interactive page-turn reader.
                </p>
              </div>
              <span className="about-sec-meta" data-tone="1">
                <Icon name="listOrdered" size={13} />
                <span>{toc.length} {toc.length === 1 ? "Topic" : "Topics"}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {toc.map((topic, index) => (
                <a
                  key={`${note._id || note.slug}-topic-${index}`}
                  href="#note-reader"
                  data-tone={index % 3}
                  className="resource-toc-item"
                >
                  <span className="resource-toc-item__num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1 font-body-md text-[14.5px] font-semibold leading-snug text-text">
                    {String(topic).replace(/^\d+\.\s*/, "")}
                  </span>
                  <Icon name="chevronRight" size={16} className="resource-toc-item__arrow" />
                </a>
              ))}
            </div>
          </div>
          <ElasticDivider variant="border" position="bottom" />
        </section>
      ) : null}

      {hasReader ? (
        <section className="relative py-10 sm:py-12 md:py-16" aria-labelledby="note-reader">
          <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-10 2xl:max-w-[1840px] 2xl:px-14">
            <div
              onPointerMove={handleDetailSpotlightMove}
              className="resource-reader-stage flex flex-col gap-6"
            >
              <span className="resource-reader-stage__grid" aria-hidden="true" />
              <span className="resource-reader-stage__spot" aria-hidden="true" />

              <div className="home-sec-header relative z-[2] flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                <div className="about-sec-head" data-tone="0">
                  <span className="about-sec-eyebrow">
                    <span className="about-sec-eyebrow__bar" aria-hidden="true" />
                    <span>{hasContents ? "02" : "01"} · Interactive Reader</span>
                  </span>
                  <h2 id="note-reader" data-no-split className="theme-gradient-text about-sec-title">
                    Read Online
                  </h2>
                  <span className="about-sec-rail" aria-hidden="true" />
                  <p className="home-sec-subtitle">
                    {isFree
                      ? "Flip through pages directly in your browser or download the PDF for offline revision."
                      : "Preview the structured Table of Contents inside the interactive page-turn viewer."}
                  </p>
                </div>
                <span className="about-sec-meta" data-tone="0">
                  <Icon name={isFree ? "sparkles" : "lock"} size={13} />
                  <span>{isFree ? "Free Public Reading" : "Contents Preview"}</span>
                </span>
              </div>

              <div className="relative z-[2]">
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
                ) : isFree ? (
                  <>
                    {readUrl ? (
                      <PdfPageTurnReader
                        sourceUrl={readUrl}
                        title={note.title}
                        coverUrl={note.coverImage?.url || ""}
                        tableOfContents={note.tableOfContents || []}
                        startAtContents={startAtContents}
                      />
                    ) : readContent ? (
                      <HtmlPageTurnReader
                        contentHtml={readContent}
                        coverUrl={note.coverImage?.url || ""}
                        title={note.title}
                        tableOfContents={note.tableOfContents || []}
                        startAtContents={startAtContents}
                      />
                    ) : null}
                  </>
                ) : (
                  <ContentsPageTurnReader
                    title={note.title}
                    coverUrl={note.coverImage?.url || ""}
                    tableOfContents={note.tableOfContents || []}
                    startAtContents={startAtContents}
                  />
                )}
              </div>
            </div>
          </div>
          <ElasticDivider variant="border" position="bottom" />
        </section>
      ) : null}

      <section className="py-12 sm:py-16 md:py-20 2xl:py-24">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-10 2xl:max-w-[1840px] 2xl:px-14">
          <div
            onPointerMove={handleDetailSpotlightMove}
            className="about-cta-stage px-5 py-10 sm:px-10 md:px-14 md:py-14"
          >
            <span className="about-cta-stage__grid" aria-hidden="true" />
            <span className="about-cta-stage__spot" aria-hidden="true" />
            <div className="relative z-[2] grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center md:gap-10">
              <div className="min-w-0 md:col-span-8">
                <div className="about-sec-head" data-tone="2">
                  <span className="about-cta-stage__badge">
                    {hasContents ? "03" : "02"} · Continue Learning
                  </span>
                  <h2 data-no-split className="theme-gradient-text about-sec-title mt-4 pb-[0.14em]">
                    Explore More Study Notes &amp; Books.
                  </h2>
                  <span className="about-sec-rail" aria-hidden="true" />
                </div>
                <p className="about-sec-lead mt-4 max-w-2xl">
                  Keep building your fundamentals with{" "}
                  <span className="about-sec-mark about-sec-mark--a">Hinglish study notes</span>,{" "}
                  <span className="about-sec-mark about-sec-mark--b">programming books</span>, and{" "}
                  <span className="about-sec-mark about-sec-mark--c">practical projects</span>.
                </p>
              </div>
              <div className="flex flex-col gap-3 md:col-span-4">
                <ThemeCtaButton
                  as={Link}
                  to="/notes"
                  variant="primary"
                  size="lg"
                  label="All Study Notes"
                  className="w-full"
                  data-no-reveal
                />
                <ThemeCtaButton
                  as={Link}
                  to="/books"
                  variant="inverse"
                  size="lg"
                  label="Programming Books"
                  className="w-full"
                  data-no-reveal
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

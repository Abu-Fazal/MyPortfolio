import React, { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ThemeCtaButton } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Text } from "../atoms/Text.jsx";

function handleBookCardPointerMove(event) {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function BookCard({ book, index = 0 }) {
  const [tocOpen, setTocOpen] = useState(false);
  const tocPanelId = useId();

  const isFree = book.accessType === "free";
  const toc = Array.isArray(book.tableOfContents) ? book.tableOfContents : [];
  const hasContents = toc.length > 0;
  const previewChapters = toc.slice(0, 5);
  const remainingChapters = Math.max(0, toc.length - previewChapters.length);
  const fileMeta = [book.fileType || "PDF", book.fileSize].filter(Boolean).join(" · ");

  return (
    <article
      data-tone={index % 3}
      onPointerMove={handleBookCardPointerMove}
      className="book-showcase-card group min-w-0"
    >
      <span className="book-showcase-card__grid" aria-hidden="true" />
      <span className="book-showcase-card__spot" aria-hidden="true" />

      <div className="book-showcase-card__stage relative z-[2]">
        <div className="absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2">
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
            <span>{hasContents ? `${toc.length} Ch` : fileMeta}</span>
          </span>
        </div>

        <Link
          to={`/books/${book.slug}`}
          aria-label={`Open ${book.title}`}
          className="book-showcase-card__cover-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <div className="book-showcase-card__cover-3d">
            <div
              aria-hidden="true"
              className="absolute inset-y-[2%] -right-[5%] w-[8%] rounded-r-sm border-y border-r border-border-subtle bg-surface-raised shadow-mono-1"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-[1%] -left-[3%] w-[5%] rounded-l-sm bg-border-strong shadow-mono-1"
            />
            <div className="relative z-10 h-full w-full overflow-hidden rounded-[6px] border border-border-subtle bg-surface-raised shadow-mono-2" style={{ transform: "translateZ(10px)" }}>
              {book.coverImage?.url ? (
                <img
                  src={book.coverImage.url}
                  alt={book.coverImage.alt || book.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between p-4 text-text">
                  <span className="font-code-sm text-[11px] uppercase tracking-[0.18em] text-accent">
                    {book.category || "Book"}
                  </span>
                  <span className="font-serif text-lg font-bold leading-snug">{book.title}</span>
                  <span className="font-body-sm text-text-secondary">{book.author || "Abu Fazal"}</span>
                </div>
              )}
              <span className="book-showcase-card__shine" aria-hidden="true" />
            </div>
            <span className="book-showcase-card__floor-shadow" aria-hidden="true" />
          </div>
        </Link>
      </div>

      <div className="relative z-[2] flex flex-wrap items-center gap-2">
        {book.category ? (
          <span className="book-showcase-card__meta-pill">{book.category}</span>
        ) : null}
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-2.5 py-1 font-code-sm text-[11px] text-text-secondary">
          <Icon name="user" size={11} />
          <span>{book.author || "Abu Fazal"}</span>
        </span>
        {fileMeta ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface-raised px-2.5 py-1 font-code-sm text-[11px] text-text-muted">
            <Icon name="fileText" size={11} />
            <span>{fileMeta}</span>
          </span>
        ) : null}
      </div>

      <div className="relative z-[2] flex flex-col gap-2">
        <Text
          as="h3"
          scale={500}
          weight="semibold"
          className="!font-heading !text-[clamp(1.125rem,1.45vw,1.35rem)] !leading-snug text-text transition-colors duration-200 group-hover:text-accent"
        >
          <Link to={`/books/${book.slug}`} className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            {book.title}
          </Link>
        </Text>
        <Text
          as="p"
          scale={200}
          className="line-clamp-3 !leading-relaxed text-text-secondary"
        >
          {book.description}
        </Text>
      </div>

      {hasContents ? (
        <div className="relative z-[2]">
          <button
            type="button"
            data-no-cursor-ring=""
            aria-expanded={tocOpen}
            aria-controls={tocPanelId}
            data-open={tocOpen ? "true" : "false"}
            onClick={() => setTocOpen((prev) => !prev)}
            className="book-showcase-card__toc-btn"
          >
            <span className="inline-flex items-center gap-2">
              <Icon name="listOrdered" size={14} className="text-accent" />
              <span>{tocOpen ? "Hide Chapters" : `Preview ${toc.length} Chapters`}</span>
            </span>
            <Icon
              name="chevronDown"
              size={15}
              className={`transition-transform duration-300 ${tocOpen ? "rotate-180" : ""}`}
            />
          </button>
          {tocOpen ? (
            <div id={tocPanelId} className="book-showcase-card__toc-list">
              <ol className="flex flex-col gap-1.5 font-body-sm text-[12.5px] leading-snug text-text-secondary">
                {previewChapters.map((chapter, chIndex) => (
                  <li key={`${book._id || book.slug}-ch-${chIndex}`} className="flex items-start gap-2">
                    <span className="mt-0.5 font-code-sm text-[10.5px] font-bold text-accent">
                      {String(chIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">{String(chapter).replace(/^\d+\.\s*/, "")}</span>
                  </li>
                ))}
              </ol>
              {remainingChapters > 0 ? (
                <Link
                  to={`/books/${book.slug}?view=contents`}
                  className="mt-2 inline-flex items-center gap-1 font-code-sm text-[11px] font-semibold text-accent hover:underline"
                >
                  <span>+{remainingChapters} more chapters</span>
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="book-showcase-card__footer relative z-[2] flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <ThemeCtaButton
            as={Link}
            to={`/books/${book.slug}`}
            variant="primary"
            size="sm"
            pulse={false}
            label="Open Book"
            className="flex-1 sm:flex-none"
            data-no-reveal
          />
          {hasContents ? (
            <ThemeCtaButton
              as={Link}
              to={`/books/${book.slug}?view=contents`}
              variant="inverse"
              size="sm"
              pulse={false}
              label="Contents"
              className="flex-1 sm:flex-none"
              data-no-reveal
            />
          ) : null}
        </div>
        <Text
          scale={100}
          className="inline-flex items-center gap-1.5 !text-[11.5px] text-text-muted"
        >
          <Icon name={isFree ? "download" : "eye"} size={12} className={isFree ? "text-success" : "text-warning"} />
          <span>{isFree ? "Free online reading & PDF download" : "Details & Table of Contents preview"}</span>
        </Text>
      </div>
    </article>
  );
}

export default BookCard;

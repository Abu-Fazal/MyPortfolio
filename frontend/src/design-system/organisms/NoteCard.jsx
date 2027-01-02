import React, { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ThemeCtaButton } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Text } from "../atoms/Text.jsx";

function handleNoteCardPointerMove(event) {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function NoteCard({ note, index = 0 }) {
  const [tocOpen, setTocOpen] = useState(false);
  const tocPanelId = useId();

  const isFree = note.accessType === "free";
  const toc = Array.isArray(note.tableOfContents) ? note.tableOfContents : [];
  const hasContents = toc.length > 0;
  const previewTopics = toc.slice(0, 5);
  const remainingTopics = Math.max(0, toc.length - previewTopics.length);
  const fileMeta = [note.fileType || "PDF", note.fileSize].filter(Boolean).join(" · ");

  return (
    <article
      data-tone={index % 3}
      onPointerMove={handleNoteCardPointerMove}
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
            <span>{hasContents ? `${toc.length} Topics` : fileMeta}</span>
          </span>
        </div>

        <Link
          to={`/notes/${note.slug}`}
          aria-label={`Open ${note.title}`}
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
            <div
              className="relative z-10 h-full w-full overflow-hidden rounded-[6px] border border-border-subtle bg-surface-raised shadow-mono-2"
              style={{ transform: "translateZ(10px)" }}
            >
              {note.coverImage?.url ? (
                <img
                  src={note.coverImage.url}
                  alt={note.coverImage.alt || note.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between p-4 text-text">
                  <span className="font-code-sm text-[11px] uppercase tracking-[0.18em] text-accent">
                    {note.subject || "Notes"}
                  </span>
                  <span className="font-serif text-lg font-bold leading-snug">{note.title}</span>
                  <span className="font-body-sm text-text-secondary">
                    {note.category || "Study notes"}
                  </span>
                </div>
              )}
              <span className="book-showcase-card__shine" aria-hidden="true" />
            </div>
            <span className="book-showcase-card__floor-shadow" aria-hidden="true" />
          </div>
        </Link>
      </div>

      <div className="relative z-[2] flex flex-wrap items-center gap-2">
        {note.category ? (
          <span className="book-showcase-card__meta-pill">{note.category}</span>
        ) : null}
        {note.subject ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-2.5 py-1 font-code-sm text-[11px] text-text-secondary">
            <Icon name="bookmark" size={11} />
            <span>{note.subject}</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-2.5 py-1 font-code-sm text-[11px] text-text-secondary">
            <Icon name="user" size={11} />
            <span>{note.author || "Abu Fazal"}</span>
          </span>
        )}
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
          <Link
            to={`/notes/${note.slug}`}
            className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {note.title}
          </Link>
        </Text>
        <Text
          as="p"
          scale={200}
          className="line-clamp-3 !leading-relaxed text-text-secondary"
        >
          {note.description}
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
              <span>{tocOpen ? "Hide Topics" : `Preview ${toc.length} Topics`}</span>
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
                {previewTopics.map((topic, topicIndex) => (
                  <li key={`${note._id || note.slug}-topic-${topicIndex}`} className="flex items-start gap-2">
                    <span className="mt-0.5 font-code-sm text-[10.5px] font-bold text-accent">
                      {String(topicIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">{String(topic).replace(/^\d+\.\s*/, "")}</span>
                  </li>
                ))}
              </ol>
              {remainingTopics > 0 ? (
                <Link
                  to={`/notes/${note.slug}?view=contents`}
                  className="mt-2 inline-flex items-center gap-1 font-code-sm text-[11px] font-semibold text-accent hover:underline"
                >
                  <span>+{remainingTopics} more topics</span>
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
            to={`/notes/${note.slug}`}
            variant="primary"
            size="sm"
            pulse={false}
            label="Open Notes"
            className="flex-1 sm:flex-none"
            data-no-reveal
          />
          {hasContents ? (
            <ThemeCtaButton
              as={Link}
              to={`/notes/${note.slug}?view=contents`}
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
          <Icon
            name={isFree ? "download" : "eye"}
            size={12}
            className={isFree ? "text-success" : "text-warning"}
          />
          <span>{isFree ? "Free online reading & PDF download" : "Details & Table of Contents preview"}</span>
        </Text>
      </div>
    </article>
  );
}

export default NoteCard;

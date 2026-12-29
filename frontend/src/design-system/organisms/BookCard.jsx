import React from "react";
import { Link } from "react-router-dom";
import { ThemeCtaButton } from "../atoms/Button.jsx";
import { Tag } from "../atoms/Tag.jsx";
import { Text } from "../atoms/Text.jsx";

export function BookCard({ book }) {
  const isFree = book.accessType === "free";
  const hasContents = Boolean(book.tableOfContents?.length);

  return (
    <article className="theme-card group flex flex-col gap-space-3 rounded-[16px] p-card-sm">
      <Link to={`/books/${book.slug}`} aria-label={`Open ${book.title}`} className="relative z-[2] mx-auto block w-full max-w-xs py-space-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
        <div className="relative mx-auto aspect-[3/4] w-[78%] transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:[transform:rotateY(-8deg)] motion-reduce:transform-none" style={{ perspective: "1000px", transformStyle: "preserve-3d" }}>
          <div aria-hidden="true" className="absolute inset-y-[2%] -right-[5%] w-[8%] rounded-r-sm border-y border-r border-border-subtle bg-surface-raised shadow-mono-1" />
          <div aria-hidden="true" className="absolute inset-y-[1%] -left-[3%] w-[5%] rounded-l-sm bg-border-strong shadow-mono-1" />
          {book.coverImage?.url ? <img src={book.coverImage.url} alt={book.coverImage.alt || book.title} className="relative z-10 h-full w-full rounded-sm border border-border-subtle object-cover shadow-mono-2" style={{ transform: "translateZ(10px)" }} loading="lazy" /> : <div className="relative z-10 flex h-full w-full flex-col justify-between rounded-sm border border-border-subtle bg-surface-raised p-space-4 text-text shadow-mono-2" style={{ transform: "translateZ(10px)" }}><span className="text-xs uppercase tracking-[0.2em] text-accent">{book.category || "Book"}</span><span className="text-lg font-semibold">{book.title}</span><span className="text-sm text-text-secondary">{book.author}</span></div>}
        </div>
      </Link>

      <div className="relative z-[2] flex flex-wrap items-center gap-space-2">
        <Tag tone={isFree ? "success" : "warning"}>{isFree ? "Free" : "Paid"}</Tag>
        {book.category ? <Tag tone="neutral">{book.category}</Tag> : null}
      </div>

      <Text as="h3" scale={500} weight="semibold" className="relative z-[2] text-text">{book.title}</Text>

      <Text as="p" scale={200} className="relative z-[2] line-clamp-3 text-text-secondary">
        {book.description}
      </Text>

      <div className="relative z-[2] mt-auto flex flex-wrap items-center gap-2 pt-1">
        <ThemeCtaButton
          as={Link}
          to={`/books/${book.slug}`}
          variant="primary"
          size="sm"
          pulse={false}
          label="Open book"
          data-no-reveal
        />
        {hasContents ? (
          <ThemeCtaButton
            as={Link}
            to={`/books/${book.slug}?view=contents`}
            variant="inverse"
            size="sm"
            pulse={false}
            label="Table of Contents"
            data-no-reveal
          />
        ) : null}
        <Text scale={100} className="w-full text-text-muted">
          {isFree ? "Free read and download" : "Details and Table of Contents only"}
        </Text>
      </div>
    </article>
  );
}

export default BookCard;

import React from "react";
import { Link } from "react-router-dom";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiTag } from "../atoms/SushiTag.jsx";
import { SushiText } from "../atoms/SushiText.jsx";
import { SushiImageFrame } from "../molecules/SushiImageFrame.jsx";

const TYPE_LABELS = {
  article: "Article",
  personal: "Personal",
  tutorial: "Tutorial",
  book: "Book",
  note: "Notes"
};

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

/**
 * Sushi Journal Card Organism for journal listing and related content.
 */
export function SushiJournalCard({ post }) {
  if (!post) return null;

  const cover = post.coverImage?.url || "";
  const coverAlt = post.coverImage?.alt || post.title;
  const category = typeof post.categoryId === "string" ? null : post.categoryId;
  const categoryName = category?.name;
  const typeLabel = TYPE_LABELS[post.postType] || "Article";
  const date = formatDate(post.publishedAt || post.createdAt);
  const readTime = post.readingTime ? `${post.readingTime} min read` : "";

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-sushi-grey-200 bg-white shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
      <Link to={`/journal/${post.slug}`} className="block" aria-label={`Read ${post.title}`}>
        <SushiImageFrame
          src={cover}
          alt={coverAlt}
          heading={post.title}
          subText={typeLabel}
          aspectClass="aspect-video"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-sushi-small p-sushi-base">
        <div className="flex flex-wrap items-center gap-sushi-small">
          {categoryName ? <SushiTag tone="info">{categoryName}</SushiTag> : null}
          <SushiTag tone="neutral">{typeLabel}</SushiTag>
        </div>

        <SushiText as="h3" scale={500} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          <Link to={`/journal/${post.slug}`} className="transition-colors hover:text-sushi-red-500">
            {post.title}
          </Link>
        </SushiText>

        <SushiText as="p" scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
          {post.excerpt}
        </SushiText>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-sushi-small pt-sushi-small">
          <SushiText scale={100} className="text-sushi-grey-400 dark:text-sushi-grey-300">
            {date}
            {readTime ? ` | ${readTime}` : ""}
          </SushiText>

          <Link to={`/journal/${post.slug}`}>
            <SushiButton variant="outline" size="sm">
              Read
              <SushiIcon name="arrowRight" size={14} />
            </SushiButton>
          </Link>
        </div>
      </div>
    </article>
  );
}

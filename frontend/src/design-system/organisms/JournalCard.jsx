import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Tag } from "../atoms/Tag.jsx";
import { Text } from "../atoms/Text.jsx";
import { ImageFrame } from "../molecules/ImageFrame.jsx";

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

export function JournalCard({ post }) {
  if (!post) return null;

  const cover = post.coverImage?.url || "";
  const coverAlt = post.coverImage?.alt || post.title;
  const category = typeof post.categoryId === "string" ? null : post.categoryId;
  const categoryName = category?.name;
  const typeLabel = TYPE_LABELS[post.postType] || "Article";
  const date = formatDate(post.publishedAt || post.createdAt);
  const readTime = post.readingTime ? `${post.readingTime} min read` : "";

  return (
    <article className="flex flex-col overflow-hidden rounded-mono-lg border border-mono-grey-200 bg-white shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600">
      <Link to={`/journal/${post.slug}`} className="block" aria-label={`Read ${post.title}`}>
        <ImageFrame
          src={cover}
          alt={coverAlt}
          heading={post.title}
          subText={typeLabel}
          aspectClass="aspect-video"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-mono-small p-mono-base">
        <div className="flex flex-wrap items-center gap-mono-small">
          {categoryName ? <Tag tone="info">{categoryName}</Tag> : null}
          <Tag tone="neutral">{typeLabel}</Tag>
        </div>

        <Text as="h3" scale={500} weight="semibold" className="text-mono-coal-500 dark:text-white">
          <Link to={`/journal/${post.slug}`} className="transition-all duration-200 hover:text-mono-coal-500">
            {post.title}
          </Link>
        </Text>

        <Text as="p" scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
          {post.excerpt}
        </Text>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-mono-small pt-mono-small">
          <Text scale={100} className="text-mono-grey-400 dark:text-mono-grey-300">
            {date}
            {readTime ? ` | ${readTime}` : ""}
          </Text>

          <Link to={`/journal/${post.slug}`}>
            <Button variant="outline" size="sm">
              Read
              <Icon name="arrowRight" size={14} />
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}

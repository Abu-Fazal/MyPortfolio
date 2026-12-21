import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../atoms/Button.jsx";
import { Tag } from "../atoms/Tag.jsx";
import { Text } from "../atoms/Text.jsx";
import { ImageFrame } from "../molecules/ImageFrame.jsx";

export function BookCard({ book }) {
  const isFree = book.accessType === "free";

  return (
    <article className="flex flex-col gap-mono-base rounded-mono-lg border border-mono-grey-200 bg-white p-mono-base shadow-mono-1 transition-all duration-200 hover:border-mono-coal-500 dark:border-mono-grey-700 dark:bg-mono-coal-600">
      <ImageFrame
        src={book.coverImage?.url || ""}
        alt={book.coverImage?.alt || book.title}
        heading={book.title}
        subText={book.author}
        aspectClass="aspect-video"
      />

      <div className="flex flex-wrap items-center gap-mono-small">
        <Tag tone={isFree ? "success" : "warning"}>{isFree ? "Free" : "Paid"}</Tag>
        {book.category ? <Tag tone="neutral">{book.category}</Tag> : null}
      </div>

      <Text as="h3" scale={500} weight="semibold" className="text-mono-coal-500 dark:text-white">
        {book.title}
      </Text>

      <Text as="p" scale={200} className="line-clamp-3 text-mono-grey-500 dark:text-mono-grey-300">
        {book.description}
      </Text>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-mono-small">
        <Link to={`/books/${book.slug}`}>
          <Button variant="solid" size="sm">
            View details
          </Button>
        </Link>
        <Text scale={100} className="text-mono-grey-400 dark:text-mono-grey-300">
          {isFree ? "Free read and download" : "Details and Table of Contents only"}
        </Text>
      </div>
    </article>
  );
}

export default BookCard;

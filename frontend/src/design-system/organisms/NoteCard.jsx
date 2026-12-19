import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Tag } from "../atoms/Tag.jsx";
import { Text } from "../atoms/Text.jsx";
import { ImageFrame } from "../molecules/ImageFrame.jsx";

export function NoteCard({ note }) {
  const isFree = note.accessType === "free";

  return (
    <article className="flex flex-col gap-mono-base rounded-lg border border-mono-grey-200 bg-white p-mono-base shadow-mono-1 transition-colors hover:border-mono-coal-500 dark:border-mono-grey-700 dark:bg-mono-coal-600">
      <ImageFrame
        src={note.coverImage?.url || ""}
        alt={note.coverImage?.alt || note.title}
        heading={note.title}
        subText={note.subject}
        aspectClass="aspect-video"
      />

      <div className="flex flex-wrap items-center gap-mono-small">
        <Tag tone={isFree ? "success" : "warning"}>{isFree ? "Free" : "Paid"}</Tag>
        {note.category ? <Tag tone="neutral">{note.category}</Tag> : null}
        <Tag tone="info">
          <Icon name="fileText" size={12} />
          PDF
        </Tag>
      </div>

      <Text as="h3" scale={500} weight="semibold" className="text-mono-coal-500 dark:text-white">
        {note.title}
      </Text>

      <Text as="p" scale={200} className="line-clamp-3 text-mono-grey-500 dark:text-mono-grey-300">
        {note.description}
      </Text>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-mono-small">
        <Link to={`/notes/${note.slug}`}>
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

export default NoteCard;

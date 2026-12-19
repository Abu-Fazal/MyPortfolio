import React from "react";
import { Link } from "react-router-dom";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiTag } from "../atoms/SushiTag.jsx";
import { SushiText } from "../atoms/SushiText.jsx";
import { SushiImageFrame } from "../molecules/SushiImageFrame.jsx";

export function SushiNoteCard({ note }) {
  const isFree = note.accessType === "free";

  return (
    <article className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-base shadow-sushi-1 transition-colors hover:border-sushi-red-500 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
      <SushiImageFrame
        src={note.coverImage?.url || ""}
        alt={note.coverImage?.alt || note.title}
        heading={note.title}
        subText={note.subject}
        aspectClass="aspect-video"
      />

      <div className="flex flex-wrap items-center gap-sushi-small">
        <SushiTag tone={isFree ? "success" : "warning"}>{isFree ? "Free" : "Paid"}</SushiTag>
        {note.category ? <SushiTag tone="neutral">{note.category}</SushiTag> : null}
        <SushiTag tone="info">
          <SushiIcon name="fileText" size={12} />
          PDF
        </SushiTag>
      </div>

      <SushiText as="h3" scale={500} weight="semibold" className="text-sushi-coal-500 dark:text-white">
        {note.title}
      </SushiText>

      <SushiText as="p" scale={200} className="line-clamp-3 text-sushi-grey-500 dark:text-sushi-grey-300">
        {note.description}
      </SushiText>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-sushi-small">
        <Link to={`/notes/${note.slug}`}>
          <SushiButton variant="solid" size="sm">
            View details
          </SushiButton>
        </Link>
        <SushiText scale={100} className="text-sushi-grey-400 dark:text-sushi-grey-300">
          {isFree ? "Free read and download" : "Details and Table of Contents only"}
        </SushiText>
      </div>
    </article>
  );
}

export default SushiNoteCard;
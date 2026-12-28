import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Tag } from "../atoms/Tag.jsx";
import { Text } from "../atoms/Text.jsx";

export function NoteCard({ note }) {
  const isFree = note.accessType === "free";
  const hasContents = Boolean(note.tableOfContents?.length);

  return (
    <article className="group flex flex-col gap-space-3 rounded-md border border-mono-grey-200 bg-white p-card-sm shadow-mono-1 transition-all duration-200 hover:border-mono-coal-500 dark:border-mono-grey-700 dark:bg-mono-coal-600">
      <Link to={`/notes/${note.slug}`} aria-label={`Open ${note.title}`} className="mx-auto block w-full max-w-xs py-space-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mono-coal-500">
        <div className="relative mx-auto aspect-[3/4] w-[78%] transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:[transform:rotateY(-8deg)] motion-reduce:transform-none" style={{ perspective: "1000px", transformStyle: "preserve-3d" }}>
          <div aria-hidden="true" className="absolute inset-y-[2%] -right-[5%] w-[8%] rounded-r-sm border-y border-r border-mono-grey-300 bg-mono-grey-100 shadow-mono-1 dark:border-mono-grey-600 dark:bg-mono-coal-700" />
          <div aria-hidden="true" className="absolute inset-y-[1%] -left-[3%] w-[5%] rounded-l-sm bg-mono-grey-500 shadow-mono-1" />
          {note.coverImage?.url ? <img src={note.coverImage.url} alt={note.coverImage.alt || note.title} className="relative z-10 h-full w-full rounded-sm border border-mono-grey-300 object-cover shadow-mono-2 dark:border-mono-grey-600" style={{ transform: "translateZ(10px)" }} loading="lazy" /> : <div className="relative z-10 flex h-full w-full flex-col justify-between rounded-sm border border-mono-grey-300 bg-mono-grey-100 p-space-4 text-mono-coal-500 shadow-mono-2 dark:border-mono-grey-600 dark:bg-mono-coal-700 dark:text-white" style={{ transform: "translateZ(10px)" }}><span className="text-xs uppercase tracking-[0.2em]">{note.subject || "Notes"}</span><span className="text-lg font-semibold">{note.title}</span><span className="text-sm">{note.category || "Study notes"}</span></div>}
        </div>
      </Link>

      <div className="flex flex-wrap items-center gap-space-2">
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

      <div className="mt-auto flex flex-wrap items-center justify-between gap-space-2">
        <Link to={`/notes/${note.slug}`}><Button variant="solid" size="sm">Open notes</Button></Link>
        {hasContents ? <Link to={`/notes/${note.slug}?view=contents`}><Button variant="outline" size="sm">Table of Contents</Button></Link> : null}
        <Text scale={100} className="text-mono-grey-400 dark:text-mono-grey-300">
          {isFree ? "Free read and download" : "Details and Table of Contents only"}
        </Text>
      </div>
    </article>
  );
}

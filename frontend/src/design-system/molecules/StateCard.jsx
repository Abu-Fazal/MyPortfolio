import React from "react";
import { ThemeCtaButton } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Text } from "../atoms/Text.jsx";

function Block({ className = "" }) {
  return <span className={`skeleton-block ${className}`} />;
}

function Lines({ count = 3 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }, (_, index) => (
        <Block key={index} className={`h-4 rounded-md ${index === count - 1 ? "w-2/3" : "w-full"}`} />
      ))}
    </div>
  );
}

export function getPageSkeletonVariant(path) {
  if (path === "/") return "home";
  if (/^\/admin\/?$/.test(path)) return "dashboard";
  if (/^\/admin\/analytics\/?$/.test(path)) return "analytics";
  if (/^\/admin\/media\/?$/.test(path)) return "media-page";
  if (/^\/admin\/history\/?$/.test(path)) return "history";
  if (/^\/admin(?:\/|$)/.test(path)) return path.includes("login") ? "form" : "admin-page";
  if (/^\/(login|account)(?:\/|$)/.test(path)) return "form";
  if (/^\/contact(?:\/|$)/.test(path)) return "contact";
  if (/^\/about(?:\/|$)/.test(path)) return "profile";
  if (/^\/work\/[^/]+/.test(path)) return "project-detail";
  if (/^\/journal\/[^/]+/.test(path)) return "journal-detail";
  if (/^\/(books|notes)\/[^/]+/.test(path)) return "resource-detail";
  if (/^\/work\/?$/.test(path)) return "work";
  if (/^\/journal\/?$/.test(path)) return "journal";
  if (/^\/(books|notes)\/?$/.test(path)) return "catalog";
  if (/^\/privacy-policy\/?$/.test(path)) return "policy";
  return "section";
}

function getStateSkeletonVariant(title) {
  const text = title.toLowerCase();
  if (text.includes("comment")) return "comments";
  if (text.includes("reader") || text.includes("pdf")) return "reader";
  if (text.includes("article")) return "journal-detail";
  if (text.includes("project")) return "project-detail";
  if (text.includes("book") || text.includes("note")) {
    return /loading (book|note)s/.test(text) ? "catalog-results" : "resource-detail";
  }
  if (text.includes("dashboard")) return "dashboard";
  if (text.includes("analytics")) return "analytics";
  if (text.includes("media")) return "media-page";
  if (text.includes("history")) return "history";
  if (/dashboard|analytics|activity|history|users|enquiries|reports|media|records/.test(text)) return "table";
  return "catalog-results";
}

function ResourceCards() {
  return (
    <div className="grid gap-space-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }, (_, index) => (
        <article key={index} className="flex flex-col gap-space-3 rounded-md border border-mono-grey-200 bg-white p-card-sm shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600">
          <Block className="aspect-video w-full rounded-md" />
          <div className="flex gap-space-2"><Block className="h-5 w-14 rounded-full" /><Block className="h-5 w-20 rounded-full" /></div>
          <Block className="h-6 w-3/4 rounded-md" />
          <Lines count={3} />
          <div className="mt-auto flex flex-wrap items-center justify-between gap-space-2">
            <Block className="h-9 w-24 rounded-sm" /><Block className="h-3 w-28 rounded-sm" />
          </div>
        </article>
      ))}
    </div>
  );
}

function CatalogSkeleton({ resultsOnly = false }) {
  return (
    <div className="flex flex-col gap-space-6">
      {!resultsOnly && (
        <>
          <div className="space-y-3"><Block className="h-9 w-32 rounded-md" /><div className="max-w-3xl"><Lines count={2} /></div></div>
          <div className="grid gap-space-3 md:grid-cols-[1fr_220px]">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="space-y-1"><Block className="h-3 w-20 rounded-sm" /><Block className="h-11 w-full rounded-sm" /></div>
            ))}
          </div>
        </>
      )}
      <Block className="h-4 w-24 rounded-sm" />
      <ResourceCards />
      <div className="flex justify-center gap-2"><Block className="h-10 w-10 rounded-sm" /><Block className="h-10 w-10 rounded-sm" /></div>
    </div>
  );
}

function ResourceDetailSkeleton() {
  return (
    <div className="flex flex-col gap-space-6 py-space-6">
      <Block className="h-9 w-32 rounded-sm" />
      <div className="grid gap-space-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Block className="aspect-video w-full rounded-md" />
        <div className="flex flex-col gap-space-3">
          <div className="flex gap-space-2"><Block className="h-5 w-14 rounded-full" /><Block className="h-5 w-20 rounded-full" /></div>
          <Block className="h-10 w-3/4 rounded-md" />
          <Block className="h-5 w-40 rounded-md" />
          <Lines count={3} />
          <div className="flex gap-space-2"><Block className="h-11 w-28 rounded-sm" /><Block className="h-11 w-28 rounded-sm" /></div>
        </div>
      </div>
      <div className="space-y-4 rounded-lg border border-mono-grey-200 bg-white p-space-6 dark:border-mono-grey-700 dark:bg-mono-coal-600">
        <Block className="h-7 w-48 rounded-md" /><Lines count={4} />
      </div>
    </div>
  );
}

function JournalDetailSkeleton() {
  return (
    <div className="mx-auto max-w-7xl">
      <div className="border-b border-outline-variant pb-6 pt-10 md:pb-4">
        <div className="mx-auto max-w-4xl space-y-4">
          <Block className="h-10 w-4/5 rounded-md md:h-14" /><Lines count={2} />
        </div>
        <div className="mx-auto mt-6 flex max-w-4xl flex-col items-center justify-between gap-4 border-y border-outline-variant py-4 md:flex-row">
          <div className="flex items-center gap-4"><Block className="h-12 w-12 rounded-xl" /><Block className="h-5 w-40 rounded-md" /></div>
          <div className="flex gap-2"><Block className="h-10 w-20 rounded-sm" /><Block className="h-10 w-20 rounded-sm" /></div>
        </div>
      </div>
      <Block className="mx-auto mt-4 aspect-[16/9] w-full max-w-4xl rounded-sm" />
      <div className="mt-6 grid gap-8 md:mt-10 md:grid-cols-12 md:gap-10">
        <div className="space-y-6 md:col-span-8"><Block className="h-7 w-2/3 rounded-md" /><Lines count={6} /><Lines count={5} /></div>
        <div className="hidden space-y-4 border border-outline-variant p-5 md:col-span-4 md:block"><Block className="h-6 w-1/2 rounded-md" /><Lines count={4} /></div>
      </div>
    </div>
  );
}

function PublicHeadingSkeleton() {
  return <div className="space-y-4"><Block className="h-9 w-3/4 max-w-xl rounded-md" /><div className="max-w-2xl"><Lines count={2} /></div></div>;
}

function FilterSkeleton() {
  return (
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
      <div className="flex gap-2 overflow-hidden">
        {Array.from({ length: 4 }, (_, index) => <Block key={index} className="h-9 w-24 shrink-0 rounded-full" />)}
      </div>
      <Block className="h-11 w-full rounded-sm md:w-64" />
    </div>
  );
}

function EditorialCards({ journal = false }) {
  return (
    <div className={journal ? "grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3" : "grid gap-4 md:grid-cols-2 md:gap-6"}>
      {Array.from({ length: 3 }, (_, index) => (
        <article key={index} className={`flex flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest ${journal ? "p-4 md:p-0" : ""}`}>
          <Block className={journal ? "aspect-[3/2] w-full md:aspect-[2/1]" : "aspect-[16/10] w-full"} />
          <div className="flex flex-1 flex-col gap-3 p-4 md:p-6">
            <Block className="h-4 w-32 rounded-sm" /><Block className="h-6 w-3/4 rounded-md" />
            <Lines count={3} /><Block className="mt-auto h-5 w-28 rounded-sm" />
          </div>
        </article>
      ))}
    </div>
  );
}

function PublicListingSkeleton({ journal = false }) {
  return (
    <div className="w-full bg-surface pt-16">
      <section className={journal ? "border-b border-outline-variant px-6 pb-6 pt-12 sm:px-8 md:pt-20" : "border-b border-outline-variant px-6 pb-14 pt-10 sm:px-8 md:pb-20 md:pt-12"}>
        <div className="mx-auto max-w-7xl"><PublicHeadingSkeleton /></div>
      </section>
      <section className={journal ? "border-b border-outline-variant px-6 py-2 sm:px-8 md:pb-20" : "border-b border-outline-variant px-6 py-6 sm:px-8 md:py-20"}>
        <div className="mx-auto max-w-7xl"><FilterSkeleton /></div>
      </section>
      {!journal && (
        <section className="border-b border-outline-variant bg-surface-container-lowest px-6 py-8 sm:px-8 md:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-12 md:items-center md:gap-10">
            <div className="order-2 space-y-4 md:order-1 md:col-span-7">
              <Block className="h-9 w-4/5 rounded-md" /><Lines count={3} />
              <div className="flex gap-2"><Block className="h-11 w-36 rounded-sm" /><Block className="h-11 w-28 rounded-sm" /></div>
            </div>
            <Block className="order-1 aspect-[2/1] w-full rounded-xl md:order-2 md:col-span-5 md:aspect-[1.16/1]" />
          </div>
        </section>
      )}
      <section className={journal ? "px-6 py-6 sm:px-8 md:py-12" : "px-6 py-12 sm:px-8 md:py-24"}>
        <div className="mx-auto max-w-7xl space-y-6">
          {!journal && <Block className="h-6 w-44 rounded-md" />}
          <EditorialCards journal={journal} />
        </div>
      </section>
    </div>
  );
}

function ProjectDetailSkeleton() {
  return (
    <div className="flex flex-col gap-space-6 py-space-6">
      <Block className="h-4 w-24 rounded-sm" />
      <Block className="aspect-video w-full rounded-md" />
      <div className="flex gap-space-2"><Block className="h-5 w-20 rounded-full" /><Block className="h-5 w-16 rounded-full" /></div>
      <Block className="h-10 w-3/4 rounded-md" />
      <div className="max-w-3xl"><Lines count={2} /></div>
      <div className="flex gap-space-2"><Block className="h-10 w-28 rounded-sm" /><Block className="h-10 w-28 rounded-sm" /></div>
      <div className="space-y-4"><Block className="h-7 w-44 rounded-md" /><Lines count={5} /></div>
    </div>
  );
}

function ContactSkeleton() {
  return (
    <div className="w-full pt-16">
      <section className="bg-surface-container-lowest px-6 py-12 sm:px-8 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-12 md:items-center md:gap-10">
          <div className="space-y-5 md:col-span-8"><Block className="h-12 w-3/4 rounded-md md:h-16" /><div className="max-w-2xl"><Lines count={2} /></div></div>
          <div className="space-y-3 md:col-span-4"><Block className="h-12 w-full rounded-sm" /><Block className="hidden h-11 w-full rounded-sm md:block" /></div>
        </div>
      </section>
      <section className="bg-surface px-6 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-7xl space-y-6">
          <Block className="h-8 w-48 rounded-sm" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {Array.from({ length: 8 }, (_, index) => (
              <div key={index} className="flex min-h-44 flex-col gap-4 bg-surface-container-low p-4 md:min-h-52 md:bg-surface-container-lowest md:p-5">
                <Block className="h-6 w-2/3 rounded-sm" /><Lines count={2} /><Block className="mt-auto h-4 w-1/2 rounded-sm" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-surface-container-lowest px-6 py-12 sm:px-8 md:py-20">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="mx-auto w-1/2"><Block className="h-9 w-full rounded-sm" /></div>
          {Array.from({ length: 6 }, (_, index) => <div key={index} className="space-y-2"><Block className="h-3 w-24 rounded-sm" /><Block className={`w-full rounded-sm ${index === 5 ? "h-32" : "h-12"}`} /></div>)}
          <Block className="h-12 w-36 rounded-sm" />
        </div>
      </section>
      <section className="bg-surface-container-low px-6 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-7xl space-y-6">
          <Block className="h-8 w-40 rounded-sm" />
          <div className="grid gap-4 lg:grid-cols-12"><div className="space-y-5 bg-surface-container-lowest p-6 lg:col-span-4"><Lines count={5} /></div><Block className="h-64 w-full lg:col-span-8 lg:h-[360px]" /></div>
        </div>
      </section>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div className="w-full bg-surface pt-16">
      <section className="mx-auto w-full max-w-7xl border-b border-outline-variant px-margin py-space-xl md:min-h-[572px] md:py-12">
        <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-4">
          <div className="space-y-5 md:col-span-5 md:pr-6">
            <Block className="h-10 w-4/5 rounded-md md:h-7" /><Lines count={4} /><Block className="h-12 w-full rounded-sm md:w-36" />
          </div>
          <div className="grid gap-4 md:col-span-7 md:grid-cols-2">
            <Block className="aspect-[4/3] w-full rounded border border-outline-variant md:aspect-[4/5]" />
            <Block className="aspect-[4/3] w-full rounded border border-outline-variant md:mt-12 md:aspect-[4/5]" />
          </div>
        </div>
      </section>
      {Array.from({ length: 4 }, (_, index) => (
        <section key={index} className="mx-auto w-full max-w-7xl space-y-6 border-b border-outline-variant px-margin py-space-xl">
          <Block className="h-8 w-48 rounded-md" />
          <div className="grid gap-4 md:grid-cols-3">
            {Array.from({ length: 3 }, (_, item) => <div key={item} className="space-y-4 rounded-lg border border-outline-variant p-5"><Block className="h-6 w-2/3 rounded-sm" /><Lines /></div>)}
          </div>
        </section>
      ))}
    </div>
  );
}

function AdminTableSkeleton({ page = false, columns = 5 }) {
  return (
    <div className="flex flex-col gap-space-6">
      {page && <>
        <div className="space-y-2"><Block className="h-8 w-48 rounded-md" /><Block className="h-4 w-2/3 rounded-sm" /></div>
        <div className="grid gap-space-3 md:grid-cols-[1fr_220px]"><Block className="h-11 w-full rounded-sm" /><Block className="h-11 w-full rounded-sm" /></div>
      </>}
      <div className="overflow-x-auto rounded-lg border border-outline-variant">
        <div style={{ minWidth: columns > 5 ? 900 : 800 }}>
          {Array.from({ length: 6 }, (_, row) => (
            <div key={row} className={`grid gap-4 border-b border-outline-variant px-space-3 py-space-2 last:border-0 ${row === 0 ? "bg-surface-container" : ""}`} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
              {Array.from({ length: columns }, (_, column) => <Block key={column} className={row === 0 ? "h-4 w-3/4 rounded-sm" : "h-5 w-4/5 rounded-sm"} />)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HomeSkeleton() {
  return (
    <div className="w-full bg-background">
      <section className="mx-auto w-full max-w-[1600px] px-6 pb-8 pt-16 sm:px-8 md:pb-0 md:pt-48">
        <div className="max-w-[850px] space-y-5">
          <Block className="h-12 w-3/4 rounded-sm md:h-24" />
          <div className="max-w-[790px]"><Lines count={2} /></div>
          <div className="flex flex-col gap-3 sm:flex-row md:pt-8"><Block className="h-14 w-36 rounded-sm" /><Block className="h-14 w-36 rounded-sm" /></div>
        </div>
        <div className="mt-8 grid gap-2 border-y border-outline-variant py-4 md:mt-28 md:grid-cols-4 md:gap-4 md:py-5">
          {Array.from({ length: 4 }, (_, index) => <Block key={index} className="h-4 w-4/5 rounded-sm" />)}
        </div>
      </section>
      <section className="border-b border-outline-variant bg-surface-container-low px-6 py-12 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-[1600px] gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4"><Block className="h-8 w-4/5 rounded-sm" /></div>
          <div className="space-y-4 md:col-span-8"><Lines count={4} /><div className="grid gap-3 sm:grid-cols-3">{Array.from({ length: 3 }, (_, index) => <Block key={index} className="h-12 w-full rounded-sm" />)}</div></div>
        </div>
      </section>
      <section className="px-6 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-[1600px] space-y-8">
          <Block className="h-8 w-56 rounded-sm" />
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
            {Array.from({ length: 2 }, (_, index) => <article key={index} className="border border-outline-variant bg-background"><Block className="aspect-[16/9] w-full" /><div className="space-y-4 p-5 sm:p-6"><Block className="h-5 w-1/3 rounded-sm" /><Block className="h-7 w-3/4 rounded-sm" /><Lines count={3} /></div></article>)}
          </div>
        </div>
      </section>
      {["grid-cols-1 lg:grid-cols-3", "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"].map((columns, section) => (
        <section key={columns} className={section === 0 ? "border-y border-outline-variant bg-surface-container-low px-6 py-14 sm:px-8 md:py-20" : "px-6 py-14 sm:px-8 md:py-20"}>
          <div className="mx-auto max-w-[1600px] space-y-8">
            <Block className="h-8 w-48 rounded-sm" />
            <div className={`grid gap-4 ${columns}`}>{Array.from({ length: section === 0 ? 3 : 4 }, (_, index) => <div key={index} className="space-y-4 border border-outline-variant bg-background p-5 sm:p-6"><Block className="h-5 w-1/2 rounded-sm" /><Lines count={2} /></div>)}</div>
          </div>
        </section>
      ))}
      <section className="border-y border-outline-variant bg-surface-container-low px-6 py-12 sm:px-8 md:py-20">
        <div className="mx-auto grid gap-6 md:grid-cols-12"><Block className="aspect-[2/1] w-full md:col-span-5 md:aspect-[3/2]" /><div className="space-y-4 md:col-span-7"><Block className="h-8 w-3/4 rounded-sm" /><Lines count={4} /></div></div>
      </section>
      <section className="px-6 py-14 sm:px-8 md:py-20"><div className="mx-auto max-w-[1600px] space-y-6"><Block className="h-8 w-48 rounded-sm" /><EditorialCards journal /></div></section>
      <section className="bg-primary px-6 py-12 md:py-20"><div className="mx-auto max-w-2xl space-y-4"><Block className="h-10 w-full rounded-sm" /><Lines count={2} /></div></section>
      <section className="px-6 py-8 sm:px-8 md:py-16"><div className="mx-auto max-w-4xl space-y-5"><Block className="h-7 w-48 rounded-sm" />{Array.from({ length: 4 }, (_, index) => <Block key={index} className="h-12 w-full rounded-sm" />)}</div></section>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-space-6">
      <div className="space-y-2"><Block className="h-8 w-56 rounded-md" /><Block className="h-4 w-2/3 rounded-md" /></div>
      <div className="grid gap-space-3 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="space-y-2 rounded-lg border border-mono-grey-200 bg-white p-space-6 shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600">
            <Block className="h-3 w-24 rounded-sm" /><Block className="h-8 w-16 rounded-md" /><Block className="h-4 w-28 rounded-sm" />
          </div>
        ))}
      </div>
      <div className="grid gap-space-3 xl:grid-cols-[1fr_320px]">
        <div className="space-y-4 rounded-lg border border-outline-variant p-space-6"><Block className="h-7 w-40 rounded-md" /><Lines count={5} /></div>
        <div className="space-y-3 rounded-lg border border-outline-variant p-space-6"><Block className="h-7 w-32 rounded-md" />{Array.from({ length: 6 }, (_, index) => <Block key={index} className="h-10 w-full rounded-sm" />)}</div>
      </div>
    </div>
  );
}

function AnalyticsSkeleton() {
  return (
    <div className="flex flex-col gap-space-6">
      <div className="space-y-2"><Block className="h-8 w-52 rounded-md" /><Block className="h-4 w-2/3 rounded-sm" /></div>
      <div className="grid gap-space-3 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => <div key={index} className="space-y-2 rounded-lg border border-outline-variant p-space-6"><Block className="h-3 w-24 rounded-sm" /><Block className="h-7 w-16 rounded-md" /></div>)}
      </div>
      <div className="space-y-4 rounded-lg border border-outline-variant p-space-6"><Block className="h-7 w-40 rounded-md" /><AdminTableSkeleton /><Block className="h-4 w-2/3 rounded-sm" /></div>
    </div>
  );
}

function MediaSkeleton({ page = false }) {
  return (
    <div className="flex flex-col gap-space-6">
      {page && <div className="space-y-2"><Block className="h-8 w-48 rounded-md" /><Block className="h-4 w-2/3 rounded-sm" /></div>}
      <div className="grid gap-space-3 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="overflow-hidden rounded-lg border border-outline-variant">
            <Block className="aspect-video w-full" />
            <div className="space-y-2 p-space-3"><div className="flex gap-2"><Block className="h-5 w-16 rounded-full" /><Block className="h-5 w-12 rounded-full" /></div><Block className="h-5 w-3/4 rounded-sm" /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PolicySkeleton() {
  return (
    <div className="flex flex-col gap-space-6 py-space-6">
      <div className="space-y-3"><Block className="h-10 w-48 rounded-md" /><div className="max-w-3xl"><Lines count={2} /></div><Block className="h-4 w-36 rounded-sm" /></div>
      <div className="grid gap-space-6 md:grid-cols-2">
        {Array.from({ length: 7 }, (_, index) => <div key={index} className="space-y-3 rounded-lg border border-outline-variant p-space-6"><Block className="h-7 w-2/3 rounded-md" /><Lines count={4} /></div>)}
      </div>
    </div>
  );
}

function HistorySkeleton() {
  return (
    <div className="flex flex-col gap-space-6">
      <div className="space-y-2"><Block className="h-8 w-48 rounded-md" /><Block className="h-4 w-2/3 rounded-sm" /></div>
      <div className="space-y-3 rounded-lg border border-outline-variant p-space-6">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-2 last:border-0">
            <div className="flex items-center gap-2"><Block className="h-5 w-16 rounded-full" /><Block className="h-5 w-40 rounded-sm" /><Block className="h-5 w-16 rounded-full" /></div>
            <Block className="h-4 w-24 rounded-sm" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ContextSkeleton({ variant, columns }) {
  if (variant === "home") return <HomeSkeleton />;
  if (variant === "work" || variant === "journal") return <PublicListingSkeleton journal={variant === "journal"} />;
  if (variant === "catalog" || variant === "catalog-results") return <CatalogSkeleton resultsOnly={variant === "catalog-results"} />;
  if (variant === "resource-detail") return <ResourceDetailSkeleton />;
  if (variant === "project-detail") return <ProjectDetailSkeleton />;
  if (variant === "journal-detail") return <JournalDetailSkeleton />;
  if (variant === "dashboard") return <DashboardSkeleton />;
  if (variant === "analytics") return <AnalyticsSkeleton />;
  if (variant === "media-page" || variant === "media-results") return <MediaSkeleton page={variant === "media-page"} />;
  if (variant === "policy") return <PolicySkeleton />;
  if (variant === "history") return <HistorySkeleton />;
  if (variant === "contact") return <ContactSkeleton />;
  if (variant === "profile") return <ProfileSkeleton />;
  if (variant === "table" || variant === "admin-page") return <AdminTableSkeleton page={variant === "admin-page"} columns={columns} />;
  return null;
}

export function LoadingSkeleton({ variant = "section", label = "Loading content", className = "", columns }) {
  return (
    <div role="status" aria-busy="true" className={`w-full ${className}`}>
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className="space-y-6">
        <ContextSkeleton variant={variant} columns={columns} />
        {variant === "form" && (
          <>
            <Block className="h-9 w-1/2 rounded-md" />
            <Lines count={2} />
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="space-y-2">
                <Block className="h-3 w-24 rounded-md" />
                <Block className="h-12 w-full rounded-lg" />
              </div>
            ))}
            <Block className="h-12 w-36 rounded-lg" />
          </>
        )}
        {variant === "comments" && Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="flex gap-4">
            <Block className="h-10 w-10 shrink-0 rounded-full" />
            <div className="flex-1"><Lines count={2} /></div>
          </div>
        ))}
        {variant === "reader" && <Block className="h-[600px] w-full rounded-lg" />}
        {variant === "section" && <><Block className="h-8 w-1/2 rounded-md" /><Lines /></>}
      </div>
    </div>
  );
}

export function StateCard({
  state = "empty",
  title = "",
  description = "",
  actionLabel = "",
  onAction,
  skeletonVariant,
  skeletonColumns,
  className = ""
}) {
  const isLoading = state === "loading";
  const isError = state === "error";

  if (isLoading) {
    return <LoadingSkeleton variant={skeletonVariant || getStateSkeletonVariant(title)} columns={skeletonColumns} label={title || "Loading content"} className={className} />;
  }

  return (
    <div
      role={isError ? "alert" : "status"}
      className={`flex flex-col items-center justify-center gap-space-3 rounded-md border border-mono-grey-200 bg-white p-space-6 text-center shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600 ${className}`.trim()}
    >
      <Icon
        name={isError ? "alert" : "folderOpen"}
        size={24}
        className={isError ? "text-mono-coal-500" : "text-mono-grey-400 dark:text-mono-grey-300"}
      />

      {title ? (
        <Text as="h2" scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
          {title}
        </Text>
      ) : null}

      {description ? (
        <Text
          as="p"
          scale={200}
          className="max-w-md text-mono-grey-400 dark:text-mono-grey-300"
        >
          {description}
        </Text>
      ) : null}

      {actionLabel && onAction ? (
        <ThemeCtaButton
          type="button"
          variant={isError ? "primary" : "inverse"}
          size="sm"
          pulse={false}
          showArrow={false}
          label={actionLabel}
          onClick={onAction}
          data-no-reveal
        />
      ) : null}
    </div>
  );
}

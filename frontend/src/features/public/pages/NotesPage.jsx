import React, { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
import { ElasticDivider } from "../../../design-system/atoms/Divider.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { ParticleHeading } from "../../../design-system/atoms/TechText.jsx";
import { NoteCard } from "../../../design-system/organisms/NoteCard.jsx";
import { Pagination } from "../../../design-system/molecules/Pagination.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { contentApi } from "../../../services/api/content.api.js";
import {
  INITIAL_NOTES,
  getInitialNoteCategories,
  listInitialNotes
} from "../data/initialResources.js";

const ACCESS_OPTIONS = [
  { value: "", label: "All" },
  { value: "free", label: "Free" },
  { value: "paid", label: "Paid" }
];

function handleNoteSpotlightMove(event) {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export default function NotesPage() {
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [accessType, setAccessType] = useState("");
  const [category, setCategory] = useState("");
  const searchInputRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    function handleSlashShortcut(event) {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable) {
        return;
      }
      event.preventDefault();
      searchInputRef.current?.focus();
    }
    window.addEventListener("keydown", handleSlashShortcut);
    return () => window.removeEventListener("keydown", handleSlashShortcut);
  }, []);

  const notesQuery = useQuery({
    queryKey: ["notes", { page, q, accessType, category }],
    queryFn: async () =>
      (
        await contentApi.listNotes({
          page,
          limit: 9,
          q: q || undefined,
          accessType: accessType || undefined,
          category: category || undefined
        })
      ).data.data,
    placeholderData: (previousData) => previousData
  });

  const data = notesQuery.data;
  const hasApiItems = Boolean(data?.items?.length);
  const usingInitialNotes = !notesQuery.isLoading && !hasApiItems;
  const initialData = usingInitialNotes ? listInitialNotes({ page, q, accessType, category }) : null;
  const items = hasApiItems ? data.items : initialData?.items ?? [];
  const meta = hasApiItems ? data?.meta : initialData?.meta;
  const categories = hasApiItems ? data?.meta?.categories ?? [] : getInitialNoteCategories();
  const isFiltering = Boolean(q.trim() || accessType || category);

  const totalNotesCount = meta?.total ?? items.length;
  const libraryTotalForStats = usingInitialNotes ? INITIAL_NOTES.length : totalNotesCount;
  const freeNotesCount = usingInitialNotes
    ? INITIAL_NOTES.filter((note) => note.accessType === "free").length
    : items.filter((note) => note.accessType === "free").length;
  const activeCategoryLabel =
    categories.find((cat) => (cat.slug || cat.name) === category)?.name || category;
  const filterKey = `${q.trim().toLowerCase()}-${accessType}-${category}-${meta?.page ?? page}`;

  function updateQuery(nextValue) {
    setQ(nextValue);
    setPage(1);
  }

  function updateAccessType(nextValue) {
    setAccessType(nextValue);
    setPage(1);
  }

  function updateCategory(nextValue) {
    setCategory(nextValue);
    setPage(1);
  }

  function resetFilters() {
    setQ("");
    setAccessType("");
    setCategory("");
    setPage(1);
  }

  return (
    <div className="about-page-bg w-full overflow-x-clip pt-16 text-text">
      <section className="relative py-10 sm:py-12 md:py-16 2xl:py-20">
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-8 px-4 sm:px-6 md:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10 2xl:max-w-[1840px] 2xl:gap-14 2xl:px-14">
          <div className="about-hero-stage flex min-w-0 flex-col items-start lg:col-span-8">
            <div className="about-hero-eyebrow-row">
              <span className="about-hero-badge">
                <span className="about-hero-badge__bar" aria-hidden="true" />
                <span>Study Archive</span>
              </span>
              <span className="about-hero-loc-pill">
                <Icon name="fileText" size={12} />
                <span>
                  {libraryTotalForStats} {libraryTotalForStats === 1 ? "Note" : "Notes"}
                </span>
              </span>
            </div>

            <div className="about-hero-heading-wrap w-full">
              <ParticleHeading className="relative font-serif text-3xl font-bold leading-tight tracking-tight text-primary sm:text-4xl md:font-sans md:text-5xl md:font-semibold md:uppercase lg:text-6xl 2xl:text-7xl">
                Hinglish Study Notes
              </ParticleHeading>
              <span className="about-hero-heading-rail" aria-hidden="true" />
            </div>

            <div
              data-tone="0"
              onPointerMove={handleNoteSpotlightMove}
              className="about-sec-card mt-6 max-w-3xl"
            >
              <span className="about-sec-card__grid" aria-hidden="true" />
              <span className="about-sec-card__spot" aria-hidden="true" />
              <div className="relative z-[2]">
                <p className="about-sec-lead">
                  Practical{" "}
                  <span className="about-sec-mark about-sec-mark--a">topic-wise study notes</span> written for clear understanding.{" "}
                  <span className="about-sec-mark about-sec-mark--b">Free notes</span> include online reading and{" "}
                  <span className="about-sec-mark about-sec-mark--c">PDF download</span>; paid sets display full details and{" "}
                  <span className="about-sec-mark about-sec-mark--a">table of contents</span> previews.
                </p>
                <div className="about-sec-card__divider" aria-hidden="true" />
                <div className="about-sec-pills">
                  <span className="about-sec-pill" data-tone="0">Hinglish Explanations</span>
                  <span className="about-sec-pill" data-tone="1">Downloadable PDFs</span>
                  <span className="about-sec-pill" data-tone="2">Code Examples</span>
                </div>
              </div>
            </div>
          </div>

          <aside
            aria-label="Notes overview"
            onPointerMove={handleNoteSpotlightMove}
            className="books-stats-panel min-w-0 lg:col-span-4"
          >
            <span className="books-stats-panel__grid" aria-hidden="true" />
            <span className="books-stats-panel__spot" aria-hidden="true" />
            <div className="relative z-[2] flex flex-col gap-3">
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="font-code-sm text-[11px] font-bold uppercase tracking-[0.14em] text-text-muted">
                  Notes Snapshot
                </span>
                <Icon name="sparkles" size={14} className="text-accent" />
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                <div className="books-stat-tile" data-tone="0">
                  <span className="books-stat-tile__icon" aria-hidden="true">
                    <Icon name="layers" size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-2xl font-bold leading-none tabular-nums text-text">
                      {libraryTotalForStats}
                    </p>
                    <p className="mt-1 font-code-sm text-[11px] uppercase tracking-wider text-text-muted">
                      Total Notes
                    </p>
                  </div>
                </div>

                <div className="books-stat-tile" data-tone="1">
                  <span className="books-stat-tile__icon" aria-hidden="true">
                    <Icon name="download" size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-2xl font-bold leading-none tabular-nums text-text">
                      {freeNotesCount}
                    </p>
                    <p className="mt-1 font-code-sm text-[11px] uppercase tracking-wider text-text-muted">
                      Free Editions
                    </p>
                  </div>
                </div>

                <div className="books-stat-tile" data-tone="2">
                  <span className="books-stat-tile__icon" aria-hidden="true">
                    <Icon name="listTree" size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-2xl font-bold leading-none tabular-nums text-text">
                      {categories.length}
                    </p>
                    <p className="mt-1 font-code-sm text-[11px] uppercase tracking-wider text-text-muted">
                      Core Topics
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <ThemeCtaButton
                  as={Link}
                  to="/books"
                  variant="inverse"
                  size="sm"
                  pulse={false}
                  label="Explore Programming Books"
                  className="w-full justify-between"
                  data-no-reveal
                />
              </div>
            </div>
          </aside>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section id="notes-catalog" className="relative py-10 sm:py-12 md:py-16 2xl:py-20">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-4 sm:px-6 md:gap-8 md:px-8 lg:px-10 2xl:max-w-[1840px] 2xl:px-14">
          <div className="home-sec-header flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="about-sec-head" data-tone="2">
              <span className="about-sec-eyebrow">
                <span className="about-sec-eyebrow__bar" aria-hidden="true" />
                <span>01 · Notes Explorer</span>
              </span>
              <h2 data-no-split className="theme-gradient-text about-sec-title">
                Explore Study Notes
              </h2>
              <span className="about-sec-rail" aria-hidden="true" />
              <p className="home-sec-subtitle">
                Search by title, subject, or topic — switch between free downloads and paid previews, or inspect covered topics right on each card.
              </p>
            </div>
            <span className="about-sec-meta" data-tone="2" role="status" aria-live="polite">
              <Icon name="fileText" size={13} />
              <span>
                Showing {items.length} of {totalNotesCount} {totalNotesCount === 1 ? "note" : "notes"}
                {usingInitialNotes ? " · initial collection" : ""}
              </span>
            </span>
          </div>

          <div
            role="search"
            aria-label="Search and filter study notes"
            onPointerMove={handleNoteSpotlightMove}
            className="books-control-deck"
          >
            <span className="books-control-deck__grid" aria-hidden="true" />
            <span className="books-control-deck__spot" aria-hidden="true" />
            <div className="relative z-[2] flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:items-center">
                <div className="min-w-0">
                  <label htmlFor="notes-search" className="sr-only">
                    Search notes
                  </label>
                  <div className="books-search-wrap">
                    <Icon name="search" size={17} className="text-text-muted" />
                    <input
                      ref={searchInputRef}
                      id="notes-search"
                      type="search"
                      value={q}
                      onChange={(event) => updateQuery(event.target.value)}
                      placeholder="Search notes by title, subject, or category..."
                      className="books-search-input"
                    />
                    {q ? (
                      <button
                        type="button"
                        data-no-cursor-ring=""
                        aria-label="Clear search"
                        onClick={() => updateQuery("")}
                        className="books-search-clear"
                      >
                        <Icon name="close" size={13} />
                      </button>
                    ) : (
                      <kbd className="books-kbd-hint hidden sm:inline-flex" title="Press / to search">
                        /
                      </kbd>
                    )}
                  </div>
                </div>

                <div
                  role="group"
                  aria-label="Filter by access type"
                  className="books-segmented w-full sm:w-fit"
                >
                  {ACCESS_OPTIONS.map((option) => {
                    const isSelected = accessType === option.value;
                    return (
                      <button
                        key={option.value || "all"}
                        type="button"
                        data-no-cursor-ring=""
                        aria-pressed={isSelected}
                        onClick={() => updateAccessType(option.value)}
                        className="books-seg-btn"
                      >
                        {isSelected ? (
                          <motion.span
                            layoutId="notes-access-pill"
                            aria-hidden="true"
                            transition={
                              reducedMotion
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 380, damping: 32, mass: 0.8 }
                            }
                            className="pointer-events-none absolute inset-0 rounded-full bg-accent shadow-sm"
                          />
                        ) : null}
                        <span className="relative z-10">{option.label}</span>
                      </button>
                    );
                  })}
                </div>

                <ThemeCtaButton
                  type="button"
                  variant="transparent"
                  size="sm"
                  showArrow={false}
                  pulse={false}
                  disabled={!isFiltering}
                  onClick={resetFilters}
                  label="Clear Filters"
                  className="h-11 w-full justify-center sm:w-auto"
                  data-no-reveal
                />
              </div>

              {categories.length > 0 ? (
                <div className="flex flex-col gap-2.5 border-t border-border-subtle pt-4 sm:flex-row sm:items-center sm:gap-3">
                  <span className="inline-flex shrink-0 items-center gap-1.5 font-code-sm text-[11px] font-bold uppercase tracking-[0.12em] text-text-muted">
                    <Icon name="sliders" size={13} />
                    <span>Topics</span>
                  </span>
                  <div
                    role="group"
                    aria-label="Filter by category"
                    className="flex min-w-0 flex-wrap items-center gap-2"
                  >
                    {[{ slug: "", name: "All Categories", isAll: true }, ...categories].map((cat) => {
                      const catValue = cat.isAll ? "" : cat.slug || cat.name;
                      const isSelected = category === catValue;
                      return (
                        <button
                          key={catValue || "all-categories"}
                          type="button"
                          data-no-cursor-ring=""
                          aria-pressed={isSelected}
                          onClick={() => updateCategory(catValue)}
                          className="books-cat-btn"
                        >
                          {isSelected ? (
                            <motion.span
                              layoutId="notes-category-pill"
                              aria-hidden="true"
                              transition={
                                reducedMotion
                                  ? { duration: 0 }
                                  : { type: "spring", stiffness: 360, damping: 32, mass: 0.85 }
                              }
                              className="pointer-events-none absolute inset-0 rounded-full bg-accent shadow-sm"
                            />
                          ) : null}
                          <span className="relative z-10">{cat.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {isFiltering ? (
                <div className="flex flex-wrap items-center gap-2 border-t border-border-subtle pt-3">
                  <span className="font-code-sm text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                    Active:
                  </span>
                  {q.trim() ? (
                    <button
                      type="button"
                      data-no-cursor-ring=""
                      onClick={() => updateQuery("")}
                      className="books-active-chip"
                    >
                      <span>Search: &ldquo;{q.trim()}&rdquo;</span>
                      <Icon name="close" size={12} />
                    </button>
                  ) : null}
                  {accessType ? (
                    <button
                      type="button"
                      data-no-cursor-ring=""
                      onClick={() => updateAccessType("")}
                      className="books-active-chip"
                    >
                      <span>Access: {accessType === "free" ? "Free" : "Paid"}</span>
                      <Icon name="close" size={12} />
                    </button>
                  ) : null}
                  {category ? (
                    <button
                      type="button"
                      data-no-cursor-ring=""
                      onClick={() => updateCategory("")}
                      className="books-active-chip"
                    >
                      <span>Topic: {activeCategoryLabel}</span>
                      <Icon name="close" size={12} />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    data-no-cursor-ring=""
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 px-2 py-1 font-code-sm text-[11px] font-semibold text-text-secondary underline-offset-4 hover:text-accent hover:underline"
                  >
                    <Icon name="rotateCcw" size={12} />
                    <span>Reset all</span>
                  </button>
                </div>
              ) : null}
            </div>
          </div>

          {notesQuery.isLoading ? (
            <StateCard state="loading" title="Loading notes" description="Fetching the study notes catalog." />
          ) : items.length === 0 ? (
            <StateCard
              state="empty"
              title={isFiltering ? "No matching notes" : "No notes yet"}
              description={
                isFiltering
                  ? "No notes match your current search or filters. Clear the filters to explore all study notes."
                  : "Study notes will appear here once added in the admin panel."
              }
              actionLabel={isFiltering ? "Clear filters" : ""}
              onAction={isFiltering ? resetFilters : undefined}
            />
          ) : (
            <>
              <AnimatePresence mode="wait">
                <motion.div
                  key={filterKey}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={reducedMotion ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  aria-busy={notesQuery.isFetching ? "true" : undefined}
                  className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-8"
                >
                  {items.map((note, index) => (
                    <motion.div
                      key={note._id || note.slug}
                      initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : {
                              duration: 0.38,
                              delay: Math.min(index * 0.06, 0.36),
                              ease: [0.22, 1, 0.36, 1]
                            }
                      }
                      className="min-w-0"
                    >
                      <NoteCard note={note} index={index} />
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>

              <div className="pt-2">
                <Pagination
                  page={meta?.page ?? 1}
                  totalPages={meta?.totalPages ?? 1}
                  onPageChange={(nextPage) => setPage(nextPage)}
                />
              </div>
            </>
          )}
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section className="py-12 sm:py-16 md:py-20 2xl:py-24">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-10 2xl:max-w-[1840px] 2xl:px-14">
          <div
            onPointerMove={handleNoteSpotlightMove}
            className="about-cta-stage px-5 py-10 sm:px-10 md:px-14 md:py-14"
          >
            <span className="about-cta-stage__grid" aria-hidden="true" />
            <span className="about-cta-stage__spot" aria-hidden="true" />
            <div className="relative z-[2] grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center md:gap-10">
              <div className="min-w-0 md:col-span-8">
                <div className="about-sec-head" data-tone="1">
                  <span className="about-cta-stage__badge">02 · Deep-Dive Reading</span>
                  <h2 data-no-split className="theme-gradient-text about-sec-title mt-4 pb-[0.14em]">
                    Go Deeper with Programming Books.
                  </h2>
                  <span className="about-sec-rail" aria-hidden="true" />
                </div>
                <p className="about-sec-lead mt-4 max-w-2xl">
                  Move beyond quick revision with{" "}
                  <span className="about-sec-mark about-sec-mark--a">structured guides</span>, practical{" "}
                  <span className="about-sec-mark about-sec-mark--b">full-stack walkthroughs</span>, and{" "}
                  <span className="about-sec-mark about-sec-mark--c">downloadable PDFs</span> built from real projects.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="about-cta-stage__tag">Web Foundations</span>
                  <span className="about-cta-stage__tag">MERN Stack</span>
                  <span className="about-cta-stage__tag">Prompt Engineering</span>
                </div>
              </div>
              <div className="flex flex-col gap-3 md:col-span-4">
                <ThemeCtaButton
                  as={Link}
                  to="/books"
                  variant="primary"
                  size="lg"
                  label="Browse Programming Books"
                  className="w-full"
                  data-no-reveal
                />
                <ThemeCtaButton
                  as={Link}
                  to="/journal"
                  variant="inverse"
                  size="lg"
                  label="Read the Journal"
                  className="w-full"
                  data-no-reveal
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

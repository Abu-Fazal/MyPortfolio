import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiSelect } from "../../../design-system/atoms/SushiSelect.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { SushiNoteCard } from "../../../design-system/organisms/SushiNoteCard.jsx";
import { SushiPagination } from "../../../design-system/molecules/SushiPagination.jsx";
import { SushiSearchBox } from "../../../design-system/molecules/SushiSearchBox.jsx";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { contentApi } from "../../../services/api/content.api.js";

export default function NotesPage() {
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [accessType, setAccessType] = useState("");
  const [category, setCategory] = useState("");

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
  const items = data?.items ?? [];
  const meta = data?.meta;
  const categories = meta?.categories ?? [];
  const isFiltering = Boolean(q || accessType || category);

  const resetFilters = () => {
    setQ("");
    setAccessType("");
    setCategory("");
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-sushi-loose py-sushi-loose">
      <section className="flex flex-col gap-sushi-base">
        <SushiText as="h1" scale={900} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Study Notes
        </SushiText>
        <SushiText scale={400} className="max-w-3xl text-sushi-grey-500 dark:text-sushi-grey-300">
          Topic-wise Hinglish notes for web development, databases, AI, and computer science. Free notes can be read and downloaded; paid notes expose details and the Table of Contents only.
        </SushiText>
      </section>

      <section className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
        <div className="flex flex-col gap-sushi-base md:flex-row md:items-end">
          <div className="flex-1">
            <SushiText as="label" htmlFor="notes-search" scale={200} weight="medium" className="mb-sushi-nano block text-sushi-grey-500 dark:text-sushi-grey-300">
              Search notes
            </SushiText>
            <SushiSearchBox
              id="notes-search"
              value={q}
              onChange={(value) => {
                setQ(value);
                setPage(1);
              }}
              onClear={() => {
                setQ("");
                setPage(1);
              }}
              placeholder="Search by title, subject, or description"
              ariaLabel="Search notes"
            />
          </div>

          <div className="w-full md:w-48">
            <SushiText as="label" htmlFor="notes-access" scale={200} weight="medium" className="mb-sushi-nano block text-sushi-grey-500 dark:text-sushi-grey-300">
              Access
            </SushiText>
            <SushiSelect
              id="notes-access"
              value={accessType}
              onChange={(event) => {
                setAccessType(event.target.value);
                setPage(1);
              }}
              aria-label="Filter notes by access"
            >
              <option value="">All access</option>
              <option value="free">Free</option>
              <option value="paid">Paid</option>
            </SushiSelect>
          </div>

          <div className="w-full md:w-64">
            <SushiText as="label" htmlFor="notes-category" scale={200} weight="medium" className="mb-sushi-nano block text-sushi-grey-500 dark:text-sushi-grey-300">
              Category
            </SushiText>
            <SushiSelect
              id="notes-category"
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setPage(1);
              }}
              aria-label="Filter notes by category"
            >
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </SushiSelect>
          </div>

          <SushiButton
            variant="coalOutline"
            size="sm"
            onClick={resetFilters}
            disabled={!isFiltering}
          >
            Reset filters
          </SushiButton>
        </div>
      </section>

      {notesQuery.isLoading && !data ? (
        <SushiStateCard state="loading" title="Loading notes" description="Fetching the notes collection from the catalog." />
      ) : null}

      {notesQuery.isError ? (
        <SushiStateCard
          state="error"
          title="Unable to load notes"
          description="Please check your connection and try again."
          actionLabel="Retry"
          onAction={() => notesQuery.refetch()}
        />
      ) : null}

      {notesQuery.isSuccess && items.length === 0 ? (
        <SushiStateCard
          state="empty"
          title="No notes found"
          description="Try a different search term or clear the active filters."
          actionLabel="Clear filters"
          onAction={resetFilters}
        />
      ) : null}

      {notesQuery.isSuccess && items.length > 0 ? (
        <>
          <div className="grid gap-sushi-loose sm:grid-cols-2 lg:grid-cols-3">
            {items.map((note) => (
              <SushiNoteCard key={note._id} note={note} />
            ))}
          </div>

          <SushiPagination
            page={meta?.page ?? page}
            totalPages={meta?.totalPages ?? 1}
            onPageChange={(nextPage) => setPage(nextPage)}
          />
        </>
      ) : null}
    </div>
  );
}
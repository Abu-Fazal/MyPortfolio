import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Select } from "../../../design-system/atoms/Select.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { NoteCard } from "../../../design-system/organisms/NoteCard.jsx";
import { Pagination } from "../../../design-system/molecules/Pagination.jsx";
import { SearchBox } from "../../../design-system/molecules/SearchBox.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { contentApi } from "../../../services/api/content.api.js";
import { getInitialNoteCategories, listInitialNotes } from "../data/initialResources.js";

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
  const hasApiItems = Boolean(data?.items?.length);
  const usingInitialNotes = !notesQuery.isLoading && !hasApiItems;
  const initialData = usingInitialNotes ? listInitialNotes({ page, q, accessType, category }) : null;
  const items = hasApiItems ? data.items : initialData?.items ?? [];
  const meta = hasApiItems ? data?.meta : initialData?.meta;
  const categories = hasApiItems ? data?.meta?.categories ?? [] : getInitialNoteCategories();
  const isFiltering = Boolean(q || accessType || category);

  const resetFilters = () => {
    setQ("");
    setAccessType("");
    setCategory("");
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-space-6 py-space-6">
      <section className="flex flex-col gap-space-3">
        <Text as="h1" scale={900} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Study Notes
        </Text>
        <Text as="p" scale={500} className="max-w-3xl text-mono-grey-500 dark:text-mono-grey-300">
          Topic-wise study notes. Free notes are available for reading and download; paid notes
          show details and table of contents only.
        </Text>
      </section>

      <div className="grid gap-space-3 md:grid-cols-[1fr_220px]">
        <div className="flex flex-col gap-space-1">
          <Text as="label" scale={200} weight="medium" htmlFor="notes-search">
            Search
          </Text>
          <SearchBox
            id="notes-search"
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="Search notes by title, subject, or category"
          />
        </div>
        <div className="flex flex-col gap-space-1">
          <Text as="label" scale={200} weight="medium" htmlFor="notes-access">
            Access type
          </Text>
          <Select
            id="notes-access"
            value={accessType}
            onChange={(event) => setAccessType(event.target.value)}
            aria-label="Filter by access type"
          >
            <option value="">All</option>
            <option value="free">Free</option>
            <option value="paid">Paid</option>
          </Select>
        </div>
        <div className="flex flex-col gap-space-1">
          <Text as="label" scale={200} weight="medium" htmlFor="notes-category">
            Category
          </Text>
          <Select
            id="notes-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
          >
            <option value="">All categories</option>
            {categories.map((cat) => (
              <option key={cat.slug || cat.name} value={cat.slug || cat.name}>
                {cat.name}
              </option>
            ))}
          </Select>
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
              ? "Try a different search term or filter."
              : "Study notes will appear here once added in the admin panel."
          }
          actionLabel={isFiltering ? "Clear filters" : ""}
          onAction={isFiltering ? resetFilters : undefined}
        />
      ) : (
        <>
          <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
            {items.length} {items.length === 1 ? "note" : "notes"}
            {usingInitialNotes ? " · initial collection" : ""}
          </Text>
          <div className="grid gap-space-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((note) => (
              <NoteCard key={note._id} note={note} />
            ))}
          </div>
          <Pagination
            page={meta?.page ?? 1}
            totalPages={meta?.totalPages ?? 1}
            onPageChange={(nextPage) => setPage(nextPage)}
          />
        </>
      )}
    </div>
  );
}

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiSelect } from "../../../design-system/atoms/SushiSelect.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { SushiBookCard } from "../../../design-system/organisms/SushiBookCard.jsx";
import { SushiPagination } from "../../../design-system/molecules/SushiPagination.jsx";
import { SushiSearchBox } from "../../../design-system/molecules/SushiSearchBox.jsx";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { contentApi } from "../../../services/api/content.api.js";

export default function BooksPage() {
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [accessType, setAccessType] = useState("");
  const [category, setCategory] = useState("");

  const booksQuery = useQuery({
    queryKey: ["books", { page, q, accessType, category }],
    queryFn: async () =>
      (
        await contentApi.listBooks({
          page,
          limit: 9,
          q: q || undefined,
          accessType: accessType || undefined,
          category: category || undefined
        })
      ).data.data,
    placeholderData: (previousData) => previousData
  });

  const data = booksQuery.data;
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
          Books
        </SushiText>
        <SushiText scale={400} className="max-w-3xl text-sushi-grey-500 dark:text-sushi-grey-300">
          Educational programming books with free public reading and downloads, plus paid previews that show details and the Table of Contents only.
        </SushiText>
      </section>

      <section className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
        <div className="flex flex-col gap-sushi-base md:flex-row md:items-end">
          <div className="flex-1">
            <SushiText as="label" htmlFor="books-search" scale={200} weight="medium" className="mb-sushi-nano block text-sushi-grey-500 dark:text-sushi-grey-300">
              Search books
            </SushiText>
            <SushiSearchBox
              id="books-search"
              value={q}
              onChange={(value) => {
                setQ(value);
                setPage(1);
              }}
              onClear={() => {
                setQ("");
                setPage(1);
              }}
              placeholder="Search by title, author, or description"
              ariaLabel="Search books"
            />
          </div>

          <div className="w-full md:w-48">
            <SushiText as="label" htmlFor="books-access" scale={200} weight="medium" className="mb-sushi-nano block text-sushi-grey-500 dark:text-sushi-grey-300">
              Access
            </SushiText>
            <SushiSelect
              id="books-access"
              value={accessType}
              onChange={(event) => {
                setAccessType(event.target.value);
                setPage(1);
              }}
              aria-label="Filter books by access"
            >
              <option value="">All access</option>
              <option value="free">Free</option>
              <option value="paid">Paid</option>
            </SushiSelect>
          </div>

          <div className="w-full md:w-64">
            <SushiText as="label" htmlFor="books-category" scale={200} weight="medium" className="mb-sushi-nano block text-sushi-grey-500 dark:text-sushi-grey-300">
              Category
            </SushiText>
            <SushiSelect
              id="books-category"
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setPage(1);
              }}
              aria-label="Filter books by category"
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

      {booksQuery.isLoading && !data ? (
        <SushiStateCard state="loading" title="Loading books" description="Fetching the book collection from the catalog." />
      ) : null}

      {booksQuery.isError ? (
        <SushiStateCard
          state="error"
          title="Unable to load books"
          description="Please check your connection and try again."
          actionLabel="Retry"
          onAction={() => booksQuery.refetch()}
        />
      ) : null}

      {booksQuery.isSuccess && items.length === 0 ? (
        <SushiStateCard
          state="empty"
          title="No books found"
          description="Try a different search term or clear the active filters."
          actionLabel="Clear filters"
          onAction={resetFilters}
        />
      ) : null}

      {booksQuery.isSuccess && items.length > 0 ? (
        <>
          <div className="grid gap-sushi-loose sm:grid-cols-2 lg:grid-cols-3">
            {items.map((book) => (
              <SushiBookCard key={book._id} book={book} />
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
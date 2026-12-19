import React, { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { FilterBar } from "../../../design-system/molecules/FilterBar.jsx";
import { JournalCard } from "../../../design-system/organisms/JournalCard.jsx";
import { contentApi } from "../../../services/api/content.api.js";

export default function JournalPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const categoriesQuery = useQuery({
    queryKey: ["categories", "journal"],
    queryFn: async () => (await contentApi.listCategories({ scope: "journal" })).data.data.items
  });

  const postsQuery = useQuery({
    queryKey: ["journal", "public-list"],
    queryFn: async () => (await contentApi.listJournal({ limit: 100 })).data.data
  });

  const categories = useMemo(
    () => (categoriesQuery.data || []).map((item) => ({ value: item.slug, label: item.name })),
    [categoriesQuery.data]
  );

  const posts = postsQuery.data?.items || [];
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = !category || post.categoryId?.slug === category;
      const matchesSearch =
        !query ||
        post.title?.toLowerCase().includes(query) ||
        post.excerpt?.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [posts, search, category]);

  const resetFilters = () => {
    setSearch("");
    setCategory("");
  };

  const isFiltering = Boolean(search || category);

  return (
    <div className="flex flex-col gap-mono-loose py-mono-loose">
      <section className="flex flex-col gap-mono-base">
        <Text as="h1" scale={900} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Journal
        </Text>
        <Text as="p" scale={500} className="max-w-3xl text-mono-grey-500 dark:text-mono-grey-300">
          Technical articles, tutorials, books, and Hinglish study notes about web development,
          computer science, and the skills I am learning next.
        </Text>
      </section>

      <FilterBar
        idPrefix="journal"
        searchValue={search}
        onSearchChange={setSearch}
        categoryValue={category}
        onCategoryChange={setCategory}
        categories={categories}
        searchPlaceholder="Search articles and notes"
        categoryLabel="All categories"
      />

      {postsQuery.isLoading ? (
        <StateCard state="loading" title="Loading journal" description="Fetching articles and notes." />
      ) : postsQuery.isError ? (
        <StateCard
          state="error"
          title="Unable to load journal"
          description="Please check your connection and try again."
          actionLabel="Retry"
          onAction={() => postsQuery.refetch()}
        />
      ) : filtered.length === 0 ? (
        <StateCard
          state="empty"
          title={isFiltering ? "No matching journal entries" : "No journal entries yet"}
          description={
            isFiltering
              ? "Try a different search term or category."
              : "Published articles and notes will appear here once added in the admin panel."
          }
          actionLabel={isFiltering ? "Clear filters" : ""}
          onAction={isFiltering ? resetFilters : undefined}
        />
      ) : (
        <>
          <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
            {filtered.length} {filtered.length === 1 ? "entry" : "entries"}
          </Text>
          <div className="grid gap-mono-loose md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <JournalCard key={post._id} post={post} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

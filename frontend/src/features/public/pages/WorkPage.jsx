import React, { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { SushiFilterBar } from "../../../design-system/molecules/SushiFilterBar.jsx";
import { SushiProjectCard } from "../../../design-system/organisms/SushiProjectCard.jsx";
import { contentApi } from "../../../services/api/content.api.js";

export default function WorkPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const categoriesQuery = useQuery({
    queryKey: ["categories", "project"],
    queryFn: async () => (await contentApi.listCategories({ scope: "project" })).data.data.items
  });

  const projectsQuery = useQuery({
    queryKey: ["projects", "public-list"],
    queryFn: async () => (await contentApi.listProjects({ limit: 100 })).data.data
  });

  const categories = useMemo(
    () => (categoriesQuery.data || []).map((item) => ({ value: item.slug, label: item.name })),
    [categoriesQuery.data]
  );

  const projects = projectsQuery.data?.items || [];
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = !category || project.category?.slug === category || project.category === category;
      const matchesSearch =
        !query ||
        project.title?.toLowerCase().includes(query) ||
        project.shortDescription?.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [projects, search, category]);

  const resetFilters = () => {
    setSearch("");
    setCategory("");
  };

  return (
    <div className="flex flex-col gap-sushi-loose py-sushi-loose">
      <section className="flex flex-col gap-sushi-base">
        <SushiText as="h1" scale={900} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Work and projects
        </SushiText>
        <SushiText as="p" scale={500} className="max-w-3xl text-sushi-grey-500 dark:text-sushi-grey-300">
          Completed projects and development work. Filter by category or search by project name and
          description.
        </SushiText>
      </section>

      <SushiFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        categoryValue={category}
        onCategoryChange={setCategory}
        categories={categories}
        searchPlaceholder="Search projects by name or description"
        categoryLabel="All categories"
      />

      {projectsQuery.isLoading ? (
        <SushiStateCard state="loading" title="Loading projects" description="Fetching the project list." />
      ) : projectsQuery.isError ? (
        <SushiStateCard
          state="error"
          title="Unable to load projects"
          description="Please check your connection and try again."
          actionLabel="Retry"
          onAction={() => projectsQuery.refetch()}
        />
      ) : filtered.length === 0 ? (
        <SushiStateCard
          state="empty"
          title={search || category ? "No matching projects" : "No projects yet"}
          description={
            search || category
              ? "Try a different search term or category."
              : "Published projects will appear here once added in the admin panel."
          }
          actionLabel={search || category ? "Clear filters" : ""}
          onAction={search || category ? resetFilters : undefined}
        />
      ) : (
        <>
          <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          </SushiText>
          <div className="grid gap-sushi-loose md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <SushiProjectCard key={project._id} project={project} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

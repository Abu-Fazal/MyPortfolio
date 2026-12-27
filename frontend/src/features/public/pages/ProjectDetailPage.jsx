import React, { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { ImageFrame } from "../../../design-system/molecules/ImageFrame.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { EnquiryForm } from "../../../design-system/organisms/EnquiryForm.jsx";
import { ProjectCard } from "../../../design-system/organisms/ProjectCard.jsx";
import { contentApi } from "../../../services/api/content.api.js";
import { ApiClientError } from "../../../services/api/client.js";
import { findSampleProjectBySlug } from "./WorkPage.jsx";

function ExternalLink({ href, children, className = "" }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  const projectQuery = useQuery({
    queryKey: ["project", slug],
    queryFn: async () => (await contentApi.getProject(slug)).data.data,
    enabled: Boolean(slug),
    retry: false
  });

  const fallbackProject = findSampleProjectBySlug(slug);
  const project = projectQuery.data || (!projectQuery.isLoading ? fallbackProject : null);

  if (projectQuery.isLoading) {
    return (
      <div className="mx-auto w-full max-w-7xl px-6 pb-16 pt-24 sm:px-8">
        <StateCard
          state="loading"
          title="Loading project"
          description="Fetching the project details."
        />
      </div>
    );
  }

  if (!project) {
    if (projectQuery.isError && !(projectQuery.error instanceof ApiClientError && projectQuery.error.statusCode === 404)) {
      return (
        <div className="mx-auto w-full max-w-7xl px-6 pb-16 pt-24 sm:px-8">
          <StateCard
            state="error"
            title="Unable to load project"
            description="Please check your connection and try again."
            actionLabel="Retry"
            onAction={() => projectQuery.refetch()}
          />
        </div>
      );
    }

    return (
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-space-3 px-6 pb-16 pt-24 sm:px-8">
        <Tag tone="exclusive">404</Tag>
        <Text as="h1" scale={800} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Project not found
        </Text>
        <Text scale={400} className="max-w-2xl text-mono-grey-500 dark:text-mono-grey-300">
          This project may have been removed or the link may be incorrect. Please browse the Work
          page to see available projects.
        </Text>
        <Link to="/work">
          <Button variant="solid">Back to work</Button>
        </Link>
      </div>
    );
  }

  const categoryName = typeof project.category === "string" ? "" : project.category?.name;
  const gallery = Array.isArray(project.gallery) ? project.gallery : [];

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-space-6 px-6 pb-16 pt-24 sm:px-8">
      <div>
        <Link to="/work" className="inline-flex items-center gap-space-1 text-mono-grey-500 transition-colors hover:text-mono-coal-500 dark:text-mono-grey-300">
          <Icon name="arrowLeft" size={14} />
          Back to work
        </Link>
      </div>

      <section className="flex flex-col gap-space-3">
        <ImageFrame
          src={project.coverImage?.url || ""}
          alt={project.coverImage?.alt || project.title}
          heading={project.title}
          subText={categoryName || "Project"}
          aspectClass="aspect-video"
        />

        <div className="flex flex-wrap items-center gap-space-2">
          {categoryName ? <Tag tone="info">{categoryName}</Tag> : null}
          {project.isFeatured ? <Tag tone="exclusive">Featured</Tag> : null}
        </div>

        <Text as="h1" scale={800} weight="semibold" className="text-mono-coal-500 dark:text-white">
          {project.title}
        </Text>

        <Text as="p" scale={500} className="max-w-3xl text-mono-grey-500 dark:text-mono-grey-300">
          {project.shortDescription}
        </Text>

        <div className="flex flex-wrap gap-space-2">
          {project.githubUrl ? (
            <ExternalLink href={project.githubUrl}>
              <Button variant="coalOutline" size="sm">
                <Icon name="github" size={14} />
                GitHub
              </Button>
            </ExternalLink>
          ) : null}
          {project.liveUrl ? (
            <ExternalLink href={project.liveUrl}>
              <Button variant="outline" size="sm">
                <Icon name="externalLink" size={14} />
                Live website
              </Button>
            </ExternalLink>
          ) : null}
          <Link to="/contact">
            <Button variant="solid" size="sm">
              Discuss a similar project
            </Button>
          </Link>
        </div>
      </section>

      <section className="grid gap-space-6 md:grid-cols-2" aria-labelledby="project-overview">
        <div className="flex flex-col gap-space-3 rounded-lg border border-mono-grey-200 p-space-6 dark:border-mono-grey-700">
          <Text as="h2" id="project-overview" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Overview
          </Text>
          <Text scale={300} className="text-mono-grey-500 dark:text-mono-grey-300">
            {project.overview || project.shortDescription}
          </Text>
        </div>

        <div className="flex flex-col gap-space-3 rounded-lg border border-mono-grey-200 p-space-6 dark:border-mono-grey-700">
          <Text as="h2" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Challenge and solution
          </Text>
          <div className="flex flex-col gap-space-2">
            <Text scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
              Challenge
            </Text>
            <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
              {project.challenge || "Challenge details were not provided for this project."}
            </Text>
            <Text scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
              Solution
            </Text>
            <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
              {project.solution || "Solution details were not provided for this project."}
            </Text>
          </div>
        </div>
      </section>

      <section className="grid gap-space-6 md:grid-cols-2">
        <div className="flex flex-col gap-space-2 rounded-lg border border-mono-grey-200 p-space-6 dark:border-mono-grey-700">
          <Text as="h2" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Key features
          </Text>
          {project.features?.length ? (
            <ul className="flex flex-col gap-space-1">
              {project.features.map((feature) => (
                <li key={feature}>
                  <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
                    {feature}
                  </Text>
                </li>
              ))}
            </ul>
          ) : (
            <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
              Feature details were not provided for this project.
            </Text>
          )}
        </div>

        <div className="flex flex-col gap-space-2 rounded-lg border border-mono-grey-200 p-space-6 dark:border-mono-grey-700">
          <Text as="h2" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Technologies
          </Text>
          <div className="flex flex-wrap gap-space-1">
            {(project.technologies || []).length ? (
              project.technologies.map((tech) => (
                <Tag key={tech} tone="neutral">
                  {tech}
                </Tag>
              ))
            ) : (
              <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
                Technology details were not provided for this project.
              </Text>
            )}
          </div>
        </div>
      </section>

      {gallery.length > 0 ? (
        <section className="flex flex-col gap-space-3" aria-labelledby="project-gallery">
          <Text as="h2" id="project-gallery" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Screenshots and gallery
          </Text>
          <div className="grid gap-space-6 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item, index) => (
              <ImageFrame
                key={item._id || `${item.url}-${index}`}
                src={item.url}
                alt={item.alt || `${project.title} screenshot ${index + 1}`}
                aspectClass="aspect-video"
              />
            ))}
          </div>
        </section>
      ) : null}

      <section className="flex flex-col gap-space-3 rounded-lg border border-mono-grey-200 bg-mono-grey-50 p-space-6 dark:border-mono-grey-700 dark:bg-mono-coal-600">
        <Text as="h2" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Results and learnings
        </Text>
        <Text scale={300} className="text-mono-grey-500 dark:text-mono-grey-300">
          {project.results || "Outcome notes were not provided for this project."}
        </Text>
      </section>

      {(project.relatedProjects || []).length > 0 ? (
        <section className="flex flex-col gap-space-3" aria-labelledby="related-projects">
          <Text as="h2" id="related-projects" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
            Related projects
          </Text>
          <div className="grid gap-space-6 md:grid-cols-2 lg:grid-cols-3">
            {project.relatedProjects.map((related) => (
              <ProjectCard key={related._id} project={related} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="flex flex-col gap-space-3">
        <Text as="h2" scale={700} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Have a similar project?
        </Text>
        <EnquiryForm source="project" pageUrl={typeof window !== "undefined" ? window.location.href : ""} />
      </section>
    </div>
  );
}

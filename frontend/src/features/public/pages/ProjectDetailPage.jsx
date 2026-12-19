import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiIcon } from "../../../design-system/atoms/SushiIcon.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";
import { SushiImageFrame } from "../../../design-system/molecules/SushiImageFrame.jsx";
import { SushiStateCard } from "../../../design-system/molecules/SushiStateCard.jsx";
import { SushiEnquiryForm } from "../../../design-system/organisms/SushiEnquiryForm.jsx";
import { SushiProjectCard } from "../../../design-system/organisms/SushiProjectCard.jsx";
import { contentApi } from "../../../services/api/content.api.js";
import { ApiClientError } from "../../../services/api/client.js";

function ExternalLink({ href, children, className = "" }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const projectQuery = useQuery({
    queryKey: ["project", slug],
    queryFn: async () => (await contentApi.getProject(slug)).data.data,
    enabled: Boolean(slug)
  });

  const project = projectQuery.data;

  if (projectQuery.isLoading) {
    return (
      <SushiStateCard
        state="loading"
        title="Loading project"
        description="Fetching the project details."
        className="my-sushi-loose"
      />
    );
  }

  if (projectQuery.isError) {
    const notFound = projectQuery.error instanceof ApiClientError && projectQuery.error.statusCode === 404;

    if (notFound) {
      return (
        <div className="flex flex-col items-start gap-sushi-base py-sushi-loose">
          <SushiTag tone="exclusive">404</SushiTag>
          <SushiText as="h1" scale={800} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Project not found
          </SushiText>
          <SushiText scale={400} className="max-w-2xl text-sushi-grey-500 dark:text-sushi-grey-300">
            This project may have been removed or the link may be incorrect. Please browse the Work
            page to see available projects.
          </SushiText>
          <Link to="/work">
            <SushiButton variant="solid">Back to work</SushiButton>
          </Link>
        </div>
      );
    }

    return (
      <SushiStateCard
        state="error"
        title="Unable to load project"
        description="Please check your connection and try again."
        actionLabel="Retry"
        onAction={() => projectQuery.refetch()}
        className="my-sushi-loose"
      />
    );
  }

  const categoryName = typeof project.category === "string" ? "" : project.category?.name;
  const gallery = Array.isArray(project.gallery) ? project.gallery : [];

  return (
    <div className="flex flex-col gap-sushi-loose py-sushi-loose">
      <div>
        <Link to="/work" className="inline-flex items-center gap-sushi-nano text-sushi-grey-500 transition-colors hover:text-sushi-red-500 dark:text-sushi-grey-300">
          <SushiIcon name="arrowLeft" size={14} />
          Back to work
        </Link>
      </div>

      <section className="flex flex-col gap-sushi-base">
        <SushiImageFrame
          src={project.coverImage?.url || ""}
          alt={project.coverImage?.alt || project.title}
          heading={project.title}
          subText={categoryName || "Project"}
          aspectClass="aspect-video"
        />

        <div className="flex flex-wrap items-center gap-sushi-small">
          {categoryName ? <SushiTag tone="info">{categoryName}</SushiTag> : null}
          {project.isFeatured ? <SushiTag tone="exclusive">Featured</SushiTag> : null}
        </div>

        <SushiText as="h1" scale={800} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          {project.title}
        </SushiText>

        <SushiText as="p" scale={500} className="max-w-3xl text-sushi-grey-500 dark:text-sushi-grey-300">
          {project.shortDescription}
        </SushiText>

        <div className="flex flex-wrap gap-sushi-small">
          {project.githubUrl ? (
            <ExternalLink href={project.githubUrl}>
              <SushiButton variant="coalOutline" size="sm">
                <SushiIcon name="github" size={14} />
                GitHub
              </SushiButton>
            </ExternalLink>
          ) : null}
          {project.liveUrl ? (
            <ExternalLink href={project.liveUrl}>
              <SushiButton variant="outline" size="sm">
                <SushiIcon name="externalLink" size={14} />
                Live website
              </SushiButton>
            </ExternalLink>
          ) : null}
          <Link to="/contact">
            <SushiButton variant="solid" size="sm">
              Discuss a similar project
            </SushiButton>
          </Link>
        </div>
      </section>

      <section className="grid gap-sushi-loose md:grid-cols-2" aria-labelledby="project-overview">
        <div className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 p-sushi-loose dark:border-sushi-grey-700">
          <SushiText as="h2" id="project-overview" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Overview
          </SushiText>
          <SushiText scale={300} className="text-sushi-grey-500 dark:text-sushi-grey-300">
            {project.overview || project.shortDescription}
          </SushiText>
        </div>

        <div className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 p-sushi-loose dark:border-sushi-grey-700">
          <SushiText as="h2" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Challenge and solution
          </SushiText>
          <div className="flex flex-col gap-sushi-small">
            <SushiText scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
              Challenge
            </SushiText>
            <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
              {project.challenge || "Challenge details were not provided for this project."}
            </SushiText>
            <SushiText scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
              Solution
            </SushiText>
            <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
              {project.solution || "Solution details were not provided for this project."}
            </SushiText>
          </div>
        </div>
      </section>

      <section className="grid gap-sushi-loose md:grid-cols-2">
        <div className="flex flex-col gap-sushi-small rounded-lg border border-sushi-grey-200 p-sushi-loose dark:border-sushi-grey-700">
          <SushiText as="h2" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Key features
          </SushiText>
          {project.features?.length ? (
            <ul className="flex flex-col gap-sushi-nano">
              {project.features.map((feature) => (
                <li key={feature}>
                  <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
                    {feature}
                  </SushiText>
                </li>
              ))}
            </ul>
          ) : (
            <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
              Feature details were not provided for this project.
            </SushiText>
          )}
        </div>

        <div className="flex flex-col gap-sushi-small rounded-lg border border-sushi-grey-200 p-sushi-loose dark:border-sushi-grey-700">
          <SushiText as="h2" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Technologies
          </SushiText>
          <div className="flex flex-wrap gap-sushi-nano">
            {(project.technologies || []).length ? (
              project.technologies.map((tech) => (
                <SushiTag key={tech} tone="neutral">
                  {tech}
                </SushiTag>
              ))
            ) : (
              <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
                Technology details were not provided for this project.
              </SushiText>
            )}
          </div>
        </div>
      </section>

      {gallery.length > 0 ? (
        <section className="flex flex-col gap-sushi-base" aria-labelledby="project-gallery">
          <SushiText as="h2" id="project-gallery" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Screenshots and gallery
          </SushiText>
          <div className="grid gap-sushi-loose sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item, index) => (
              <SushiImageFrame
                key={item._id || `${item.url}-${index}`}
                src={item.url}
                alt={item.alt || `${project.title} screenshot ${index + 1}`}
                aspectClass="aspect-video"
              />
            ))}
          </div>
        </section>
      ) : null}

      <section className="flex flex-col gap-sushi-base rounded-lg border border-sushi-grey-200 bg-sushi-grey-50 p-sushi-loose dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
        <SushiText as="h2" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Results and learnings
        </SushiText>
        <SushiText scale={300} className="text-sushi-grey-500 dark:text-sushi-grey-300">
          {project.results || "Outcome notes were not provided for this project."}
        </SushiText>
      </section>

      {(project.relatedProjects || []).length > 0 ? (
        <section className="flex flex-col gap-sushi-base" aria-labelledby="related-projects">
          <SushiText as="h2" id="related-projects" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            Related projects
          </SushiText>
          <div className="grid gap-sushi-loose md:grid-cols-2 lg:grid-cols-3">
            {project.relatedProjects.map((related) => (
              <SushiProjectCard key={related._id} project={related} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="flex flex-col gap-sushi-base">
        <SushiText as="h2" scale={700} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          Have a similar project?
        </SushiText>
        <SushiEnquiryForm source="project" pageUrl={typeof window !== "undefined" ? window.location.href : ""} />
      </section>
    </div>
  );
}

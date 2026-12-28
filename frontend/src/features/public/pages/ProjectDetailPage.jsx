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
import { PageSEO } from "../../../shared/components/PageSEO.jsx";
import { findSampleProjectBySlug } from "./WorkPage.jsx";

function ExternalLink({ href, children, className = "" }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function ProjectTocLinks({ sections }) {
  return (
    <ol className="flex flex-col gap-space-2">
      {sections.map((section, index) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className="flex items-start justify-between gap-space-2 font-body-sm text-mono-grey-500 transition-colors hover:text-mono-coal-500 dark:text-mono-grey-300 dark:hover:text-white"
          >
            <span>{section.label}</span>
            <span className="font-code-sm text-mono-grey-400 dark:text-mono-grey-300">
              {String(index + 1).padStart(2, "0")}
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}

function ProjectTableOfContents({ sections }) {
  return (
    <>
      <details className="rounded-lg border border-mono-grey-200 bg-white p-space-4 dark:border-mono-grey-700 dark:bg-mono-coal-600 lg:hidden">
        <summary className="cursor-pointer font-code-sm font-semibold uppercase tracking-wide text-mono-coal-500 dark:text-white">
          Table of contents
        </summary>
        <div className="mt-space-3">
          <ProjectTocLinks sections={sections} />
        </div>
      </details>

      <nav
        aria-label="Project table of contents"
        className="hidden rounded-lg border border-mono-grey-200 bg-white p-space-5 dark:border-mono-grey-700 dark:bg-mono-coal-600 lg:sticky lg:top-24 lg:block"
      >
        <Text as="h2" scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
          Table of contents
        </Text>
        <div className="mt-space-3">
          <ProjectTocLinks sections={sections} />
        </div>
      </nav>
    </>
  );
}

function SectionHeading({ id, children }) {
  return (
    <Text
      as="h2"
      id={id}
      scale={700}
      weight="semibold"
      className="text-mono-coal-500 dark:text-white"
    >
      {children}
    </Text>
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

  const projectSlug = project.slug || slug || "";
  const categoryName =
    typeof project.category === "string" ? "" : project.category?.name || "";
  const gallery = Array.isArray(project.gallery) ? project.gallery : [];
  const relatedProjects = Array.isArray(project.relatedProjects) ? project.relatedProjects : [];
  const technologies = Array.isArray(project.technologies) ? project.technologies : [];
  const features = Array.isArray(project.features) ? project.features : [];

  const roleText = project.role
    ? project.role
    : "Role and contribution details are To Confirm for this project.";
  const processText =
    project.developmentProcess ||
    project.process ||
    "Detailed phase-by-phase development process notes and timeline are To Confirm for this project. The verified implementation scope is described in the Solution section.";

  const tocSections = [
    { id: "project-overview", label: "Overview" },
    { id: "project-problem-objective", label: "Problem & Objective" },
    { id: "project-role", label: "My Role" },
    { id: "project-process", label: "Development Process" },
    { id: "project-solution", label: "Solution" },
    { id: "project-features", label: "Key Features" },
    { id: "project-technologies", label: "Technologies" },
    ...(gallery.length > 0 ? [{ id: "project-gallery", label: "Screenshots & Gallery" }] : []),
    { id: "project-outcome", label: "Outcome & Learnings" },
    ...(relatedProjects.length > 0 ? [{ id: "project-related", label: "Related Projects" }] : []),
    { id: "project-enquiry", label: "Project Enquiry" }
  ];

  const cardClass =
    "flex scroll-mt-24 flex-col gap-space-3 rounded-lg border border-mono-grey-200 p-space-6 dark:border-mono-grey-700";

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-space-6 px-6 pb-16 pt-24 sm:px-8">
      <PageSEO title={`${project.title} | Projects by Abu Fazal`} description={project.shortDescription || project.description || `Project case study: ${project.title}, built by Abu Fazal.`} path={`/work/${encodeURIComponent(projectSlug)}`} image={project.coverImage?.url || project.thumbnail?.url || undefined} />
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
          {project.projectType ? <Tag tone="neutral">{project.projectType}</Tag> : null}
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
          <a href="#project-enquiry">
            <Button variant="solid" size="sm">
              Discuss a similar project
            </Button>
          </a>
        </div>
      </section>

      <div className="grid gap-space-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
        <div className="order-last flex min-w-0 flex-col gap-space-6 lg:order-first">
          <div className="grid gap-space-6 md:grid-cols-2">
            <section
              id="project-overview"
              aria-labelledby="project-overview-title"
              className={cardClass}
            >
              <SectionHeading id="project-overview-title">Overview</SectionHeading>
              <Text scale={300} className="text-mono-grey-500 dark:text-mono-grey-300">
                {project.overview || project.shortDescription}
              </Text>
            </section>

            <section
              id="project-problem-objective"
              aria-labelledby="project-problem-objective-title"
              className={cardClass}
            >
              <SectionHeading id="project-problem-objective-title">
                Problem &amp; Objective
              </SectionHeading>
              <div className="flex flex-col gap-space-2">
                <Text scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
                  Problem
                </Text>
                <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
                  {project.challenge || "Problem details were not provided for this project."}
                </Text>
                <Text scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
                  Objective
                </Text>
                <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
                  {project.objective || project.shortDescription || "Objective details were not provided for this project."}
                </Text>
              </div>
            </section>
          </div>

          <div className="grid gap-space-6 md:grid-cols-2">
            <section id="project-role" aria-labelledby="project-role-title" className={cardClass}>
              <SectionHeading id="project-role-title">My Role</SectionHeading>
              <Text scale={300} className="text-mono-grey-500 dark:text-mono-grey-300">
                {roleText}
              </Text>
              {project.projectType ? (
                <Text scale={200} className="text-mono-grey-400 dark:text-mono-grey-300">
                  Project type: {project.projectType}
                </Text>
              ) : null}
            </section>

            <section
              id="project-process"
              aria-labelledby="project-process-title"
              className={cardClass}
            >
              <SectionHeading id="project-process-title">Development Process</SectionHeading>
              <Text scale={300} className="text-mono-grey-500 dark:text-mono-grey-300">
                {processText}
              </Text>
              {technologies.length > 0 ? (
                <Text scale={200} className="text-mono-grey-400 dark:text-mono-grey-300">
                  Verified stack covered in this build: {technologies.join(", ")}.
                </Text>
              ) : null}
            </section>
          </div>

          <section
            id="project-solution"
            aria-labelledby="project-solution-title"
            className={cardClass}
          >
            <SectionHeading id="project-solution-title">Solution</SectionHeading>
            <Text scale={300} className="text-mono-grey-500 dark:text-mono-grey-300">
              {project.solution || "Solution details were not provided for this project."}
            </Text>
          </section>

          <div className="grid gap-space-6 md:grid-cols-2">
            <section
              id="project-features"
              aria-labelledby="project-features-title"
              className={cardClass}
            >
              <SectionHeading id="project-features-title">Key Features</SectionHeading>
              {features.length ? (
                <ul className="flex list-disc flex-col gap-space-1 pl-space-4">
                  {features.map((feature) => (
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
            </section>

            <section
              id="project-technologies"
              aria-labelledby="project-technologies-title"
              className={cardClass}
            >
              <SectionHeading id="project-technologies-title">Technologies</SectionHeading>
              <div className="flex flex-wrap gap-space-1">
                {technologies.length ? (
                  technologies.map((tech) => (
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
            </section>
          </div>

          {gallery.length > 0 ? (
            <section
              id="project-gallery"
              aria-labelledby="project-gallery-title"
              className="flex scroll-mt-24 flex-col gap-space-3"
            >
              <SectionHeading id="project-gallery-title">Screenshots &amp; Gallery</SectionHeading>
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

          <section
            id="project-outcome"
            aria-labelledby="project-outcome-title"
            className="flex scroll-mt-24 flex-col gap-space-3 rounded-lg border border-mono-grey-200 bg-mono-grey-50 p-space-6 dark:border-mono-grey-700 dark:bg-mono-coal-600"
          >
            <SectionHeading id="project-outcome-title">Outcome &amp; Learnings</SectionHeading>
            <Text scale={300} className="text-mono-grey-500 dark:text-mono-grey-300">
              {project.results || "Outcome notes were not provided for this project."}
            </Text>
          </section>

          {relatedProjects.length > 0 ? (
            <section
              id="project-related"
              aria-labelledby="project-related-title"
              className="flex scroll-mt-24 flex-col gap-space-3"
            >
              <SectionHeading id="project-related-title">Related Projects</SectionHeading>
              <div className="grid gap-space-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedProjects.map((related) => (
                  <ProjectCard key={related._id} project={related} />
                ))}
              </div>
            </section>
          ) : null}

          <section
            id="project-enquiry"
            aria-labelledby="project-enquiry-title"
            className="flex scroll-mt-24 flex-col gap-space-3 rounded-lg border border-mono-grey-200 p-space-6 dark:border-mono-grey-700"
          >
            <SectionHeading id="project-enquiry-title">
              Have a similar project?
            </SectionHeading>
            <Text scale={300} className="max-w-3xl text-mono-grey-500 dark:text-mono-grey-300">
              Send a message about {project.title}. This enquiry will include the project name and
              source route so it can be reviewed with full context in the admin panel.
            </Text>
            <EnquiryForm
              key={projectSlug}
              source="project"
              pageUrl={typeof window !== "undefined" ? window.location.href : ""}
              projectName={project.title}
              sourceRoute={`/work/${projectSlug}`}
              subjectDefaultValue={`Project enquiry: ${project.title}`.slice(0, 150)}
              showSubject={false}
              messagePlaceholder={`Ask about ${project.title}, share feedback, or discuss a similar project...`}
              submitLabel="Send project enquiry"
            />
          </section>
        </div>

        <aside className="order-first lg:order-last">
          <ProjectTableOfContents sections={tocSections} />
        </aside>
      </div>
    </div>
  );
}

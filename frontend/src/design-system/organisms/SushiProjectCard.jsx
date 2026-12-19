import React from "react";
import { Link } from "react-router-dom";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiTag } from "../atoms/SushiTag.jsx";
import { SushiText } from "../atoms/SushiText.jsx";
import { SushiImageFrame } from "../molecules/SushiImageFrame.jsx";

function ExternalLink({ href, children, className = "" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

/**
 * Sushi Project Card Organism for public project listings and home showcases.
 */
export function SushiProjectCard({ project }) {
  if (!project) return null;

  const cover = project.coverImage?.url || "";
  const coverAlt = project.coverImage?.alt || project.title;
  const categoryName = typeof project.category === "string" ? "" : project.category?.name;
  const detailsUrl = `/work/${project.slug}`;

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-sushi-grey-200 bg-white shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600">
      <Link to={detailsUrl} className="block" aria-label={`View ${project.title}`}>
        <SushiImageFrame
          src={cover}
          alt={coverAlt}
          heading={project.title}
          subText={categoryName || "Project"}
          aspectClass="aspect-video"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-sushi-small p-sushi-base">
        <div className="flex flex-wrap items-center gap-sushi-small">
          {categoryName ? <SushiTag tone="info">{categoryName}</SushiTag> : null}
          {project.isFeatured ? <SushiTag tone="exclusive">Featured</SushiTag> : null}
        </div>

        <SushiText as="h3" scale={500} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          <Link to={detailsUrl} className="transition-colors hover:text-sushi-red-500">
            {project.title}
          </Link>
        </SushiText>

        <SushiText as="p" scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
          {project.shortDescription}
        </SushiText>

        <div className="mt-auto flex flex-wrap gap-sushi-small pt-sushi-small">
          <Link to={detailsUrl}>
            <SushiButton variant="solid" size="sm">
              Details
            </SushiButton>
          </Link>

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
                Live
              </SushiButton>
            </ExternalLink>
          ) : null}
        </div>
      </div>
    </article>
  );
}

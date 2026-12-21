import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Tag } from "../atoms/Tag.jsx";
import { Text } from "../atoms/Text.jsx";
import { ImageFrame } from "../molecules/ImageFrame.jsx";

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

export function ProjectCard({ project }) {
  if (!project) return null;

  const cover = project.coverImage?.url || "";
  const coverAlt = project.coverImage?.alt || project.title;
  const categoryName = typeof project.category === "string" ? "" : project.category?.name;
  const detailsUrl = `/work/${project.slug}`;

  return (
    <article className="flex flex-col overflow-hidden rounded-mono-lg border border-mono-grey-200 bg-white shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600">
      <Link to={detailsUrl} className="block" aria-label={`View ${project.title}`}>
        <ImageFrame
          src={cover}
          alt={coverAlt}
          heading={project.title}
          subText={categoryName || "Project"}
          aspectClass="aspect-video"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-mono-small p-mono-base">
        <div className="flex flex-wrap items-center gap-mono-small">
          {categoryName ? <Tag tone="info">{categoryName}</Tag> : null}
          {project.isFeatured ? <Tag tone="exclusive">Featured</Tag> : null}
        </div>

        <Text as="h3" scale={500} weight="semibold" className="text-mono-coal-500 dark:text-white">
          <Link to={detailsUrl} className="transition-all duration-200 hover:text-mono-coal-500">
            {project.title}
          </Link>
        </Text>

        <Text as="p" scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
          {project.shortDescription}
        </Text>

        <div className="mt-auto flex flex-wrap gap-mono-small pt-mono-small">
          <Link to={detailsUrl}>
            <Button variant="solid" size="sm">
              Details
            </Button>
          </Link>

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
                Live
              </Button>
            </ExternalLink>
          ) : null}
        </div>
      </div>
    </article>
  );
}

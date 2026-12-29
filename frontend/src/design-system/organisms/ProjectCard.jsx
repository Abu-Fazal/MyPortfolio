import React from "react";
import { Link } from "react-router-dom";
import { ThemeCtaButton } from "../atoms/Button.jsx";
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
  const slug = String(project.slug || project.title || "")
    .toLowerCase()
    .trim()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const detailsUrl = `/work/${slug}`;

  return (
    <article className="theme-card flex flex-col rounded-[16px]">
      <Link to={detailsUrl} className="relative z-[2] block" aria-label={`View ${project.title}`}>
        <ImageFrame
          src={cover}
          alt={coverAlt}
          heading={project.title}
          subText={categoryName || "Project"}
          aspectClass="aspect-video"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-space-2 p-card-sm">
        <div className="flex flex-wrap items-center gap-space-2">
          {categoryName ? <Tag tone="info">{categoryName}</Tag> : null}
          {project.isFeatured ? <Tag tone="exclusive">Featured</Tag> : null}
        </div>

        <Text as="h3" scale={500} weight="semibold" className="text-text">
          <Link to={detailsUrl} className="transition-colors duration-200 hover:text-accent">
            {project.title}
          </Link>
        </Text>

        <Text as="p" scale={200} className="text-text-secondary">
          {project.shortDescription}
        </Text>

        <div className="relative z-[2] mt-auto flex flex-wrap gap-2 pt-space-2">
          <ThemeCtaButton
            as={Link}
            to={detailsUrl}
            variant="primary"
            size="sm"
            pulse={false}
            label="Details"
            data-no-reveal
          />

          {project.githubUrl ? (
            <ThemeCtaButton
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="inverse"
              size="sm"
              pulse={false}
              label="GitHub"
              data-no-reveal
            />
          ) : null}

          {project.liveUrl ? (
            <ThemeCtaButton
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="transparent"
              size="sm"
              pulse={false}
              label="Live"
              data-no-reveal
            />
          ) : null}
        </div>
      </div>
    </article>
  );
}

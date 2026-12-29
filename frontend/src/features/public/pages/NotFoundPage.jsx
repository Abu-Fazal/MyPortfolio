import React from "react";
import { Link } from "react-router-dom";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";
import { PageSEO } from "../../../shared/components/PageSEO.jsx";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-space-3 px-6 pb-16 pt-28 sm:px-8">
      <PageSEO title="Page Not Found | Abu Fazal" noindex />
      <Tag tone="exclusive">404</Tag>
      <Text as="h1" scale={900} weight="semibold" className="theme-gradient-text">
        404 — Page Not Found
      </Text>
      <Text scale={500} className="max-w-2xl text-text-secondary">
        The page you are looking for does not exist, was moved, or the link is incorrect. Use one of
        the links below to continue exploring the portfolio.
      </Text>

      <div className="flex flex-wrap gap-3 pt-2">
        <ThemeCtaButton as={Link} to="/" variant="primary" size="md" label="Go home" data-no-reveal />
        <ThemeCtaButton as={Link} to="/work" variant="inverse" size="md" label="View work" data-no-reveal />
        <ThemeCtaButton as={Link} to="/journal" variant="transparent" size="md" label="Read the journal" data-no-reveal />
        <ThemeCtaButton as={Link} to="/contact" variant="inverse" size="md" label="Contact me" data-no-reveal />
      </div>
    </div>
  );
}

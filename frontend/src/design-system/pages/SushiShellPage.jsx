import React from "react";
import { Helmet } from "../../shared/utils/helmet.js";
import { SushiTag } from "../atoms/SushiTag.jsx";
import { SushiText } from "../atoms/SushiText.jsx";
import { SushiStateCard } from "../molecules/SushiStateCard.jsx";

/**
 * Sushi Shell Page (PAGES layer) serving Phase 3 route scaffolding
 * cleanly while adhering to Sushi Typography, Color System, and Atomic Design.
 */
export function SushiShellPage({
  title = "Page",
  subtitle = "",
  badge = "SUSHI ATOMIC ARCHITECTURE",
  description = "Route scaffold verified under Phase 3 core architecture.",
  noIndex = false,
  actionLabel = "",
  onAction
}) {
  return (
    <>
      <Helmet>
        <title>{`${title} | Abu Fazal`}</title>
        {noIndex ? <meta name="robots" content="noindex, nofollow" /> : null}
      </Helmet>

      <section className="flex flex-col gap-sushi-loose">
        <div className="flex flex-col items-start gap-sushi-small">
          {badge ? <SushiTag tone="info">{badge}</SushiTag> : null}
          <SushiText as="h1" scale={800} weight="semibold" className="text-sushi-coal-500 dark:text-white">
            {title}
          </SushiText>
          {subtitle ? (
            <SushiText
              as="p"
              scale={400}
              className="max-w-2xl text-sushi-grey-500 dark:text-sushi-grey-300"
            >
              {subtitle}
            </SushiText>
          ) : null}
        </div>

        <SushiStateCard
          state="empty"
          title={title}
          description={description}
          actionLabel={actionLabel}
          onAction={onAction}
        />
      </section>
    </>
  );
}

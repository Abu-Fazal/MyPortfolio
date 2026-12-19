import React from "react";
import { Helmet } from "../../shared/utils/helmet.js";
import { Tag } from "../atoms/Tag.jsx";
import { Text } from "../atoms/Text.jsx";
import { StateCard } from "../molecules/StateCard.jsx";

export function ShellPage({
  title = "Page",
  subtitle = "",
  badge = "MONOCHROME DESIGN SYSTEM",
  description = "Route scaffold verified under core architecture.",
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

      <section className="flex flex-col gap-mono-loose">
        <div className="flex flex-col items-start gap-mono-small">
          {badge ? <Tag tone="info">{badge}</Tag> : null}
          <Text as="h1" scale={800} weight="semibold" className="text-mono-coal-500 dark:text-white">
            {title}
          </Text>
          {subtitle ? (
            <Text
              as="p"
              scale={400}
              className="max-w-2xl text-mono-grey-500 dark:text-mono-grey-300"
            >
              {subtitle}
            </Text>
          ) : null}
        </div>

        <StateCard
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

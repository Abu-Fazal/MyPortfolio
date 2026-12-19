import React from "react";
import { SushiButton } from "../../../design-system/atoms/SushiButton.jsx";
import { SushiTag } from "../../../design-system/atoms/SushiTag.jsx";
import { SushiText } from "../../../design-system/atoms/SushiText.jsx";

export function AdminPageHeader({
  title,
  badge = "ADMIN",
  description = "",
  children,
  actionLabel,
  onAction
}) {
  return (
    <header className="flex flex-col gap-sushi-base md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-sushi-small">
        <div className="flex flex-wrap items-center gap-sushi-small">
          <SushiTag tone="exclusive">{badge}</SushiTag>
        </div>
        <SushiText as="h1" scale={800} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          {title}
        </SushiText>
        {description ? (
          <SushiText scale={300} className="max-w-3xl text-sushi-grey-500 dark:text-sushi-grey-300">
            {description}
          </SushiText>
        ) : null}
      </div>

      {actionLabel || children ? (
        <div className="flex flex-wrap items-center gap-sushi-small">
          {children}
          {actionLabel && onAction ? (
            <SushiButton variant="solid" onClick={onAction}>
              {actionLabel}
            </SushiButton>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
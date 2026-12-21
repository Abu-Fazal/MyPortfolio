import React from "react";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { Tag } from "../../../design-system/atoms/Tag.jsx";
import { Text } from "../../../design-system/atoms/Text.jsx";

export function AdminPageHeader({
  title,
  badge = "ADMIN",
  description = "",
  children,
  actionLabel,
  onAction
}) {
  return (
    <header className="flex flex-col gap-mono-base md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-mono-small">
        <div className="flex flex-wrap items-center gap-mono-small">
          <Tag tone="exclusive">{badge}</Tag>
        </div>
        <Text as="h1" scale={800} weight="semibold" className="text-mono-coal-500 dark:text-white">
          {title}
        </Text>
        {description ? (
          <Text scale={300} className="max-w-3xl text-mono-grey-500 dark:text-mono-grey-300">
            {description}
          </Text>
        ) : null}
      </div>

      {actionLabel || children ? (
        <div className="flex flex-wrap items-center gap-mono-small">
          {children}
          {actionLabel && onAction ? (
            <Button variant="solid" onClick={onAction}>
              {actionLabel}
            </Button>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}

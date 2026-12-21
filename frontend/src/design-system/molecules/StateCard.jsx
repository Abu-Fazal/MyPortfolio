import React from "react";
import { Button } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Spinner } from "../atoms/Spinner.jsx";
import { Text } from "../atoms/Text.jsx";

export function StateCard({
  state = "empty",
  title = "",
  description = "",
  actionLabel = "",
  onAction,
  className = ""
}) {
  const isLoading = state === "loading";
  const isError = state === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      className={`flex flex-col items-center justify-center gap-mono-base rounded-mono-lg border border-mono-grey-200 bg-white p-mono-loose text-center shadow-mono-1 dark:border-mono-grey-700 dark:bg-mono-coal-600 ${className}`.trim()}
    >
      {isLoading ? (
        <Spinner size={24} label={title || "Loading content"} />
      ) : (
        <Icon
          name={isError ? "alert" : "folderOpen"}
          size={24}
          className={isError ? "text-mono-coal-500" : "text-mono-grey-400 dark:text-mono-grey-300"}
        />
      )}

      {title ? (
        <Text as="h2" scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
          {title}
        </Text>
      ) : null}

      {description ? (
        <Text
          as="p"
          scale={200}
          className="max-w-md text-mono-grey-400 dark:text-mono-grey-300"
        >
          {description}
        </Text>
      ) : null}

      {actionLabel && onAction ? (
        <Button variant={isError ? "solid" : "outline"} size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}

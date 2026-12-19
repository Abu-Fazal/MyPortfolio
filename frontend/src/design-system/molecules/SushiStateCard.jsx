import React from "react";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiSpinner } from "../atoms/SushiSpinner.jsx";
import { SushiText } from "../atoms/SushiText.jsx";

/**
 * Reusable Sushi State Card Molecule for Loading, Empty, and Error UI states.
 */
export function SushiStateCard({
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
      className={`flex flex-col items-center justify-center gap-sushi-base rounded-lg border border-sushi-grey-200 bg-white p-sushi-loose text-center shadow-sushi-1 dark:border-sushi-grey-700 dark:bg-sushi-coal-600 ${className}`.trim()}
    >
      {isLoading ? (
        <SushiSpinner size={24} label={title || "Loading content"} />
      ) : (
        <SushiIcon
          name={isError ? "alert" : "folderOpen"}
          size={24}
          className={isError ? "text-sushi-red-500" : "text-sushi-grey-400 dark:text-sushi-grey-300"}
        />
      )}

      {title ? (
        <SushiText as="h2" scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
          {title}
        </SushiText>
      ) : null}

      {description ? (
        <SushiText
          as="p"
          scale={200}
          className="max-w-md text-sushi-grey-400 dark:text-sushi-grey-300"
        >
          {description}
        </SushiText>
      ) : null}

      {actionLabel && onAction ? (
        <SushiButton variant={isError ? "solid" : "outline"} size="sm" onClick={onAction}>
          {actionLabel}
        </SushiButton>
      ) : null}
    </div>
  );
}

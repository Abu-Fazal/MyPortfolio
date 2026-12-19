import React from "react";

export function Divider({ orientation = "horizontal", className = "" }) {
  if (orientation === "vertical") {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={`inline-block w-px self-stretch bg-mono-grey-200 dark:bg-mono-grey-700 ${className}`.trim()}
      />
    );
  }

  return (
    <hr
      className={`border-0 border-t border-mono-grey-200 dark:border-mono-grey-700 ${className}`.trim()}
    />
  );
}

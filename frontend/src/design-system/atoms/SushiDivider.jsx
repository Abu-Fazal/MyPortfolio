import React from "react";

/**
 * Sushi Divider Atom for horizontal or vertical structural separation.
 */
export function SushiDivider({ orientation = "horizontal", className = "" }) {
  if (orientation === "vertical") {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={`inline-block w-px self-stretch bg-sushi-grey-200 dark:bg-sushi-grey-700 ${className}`.trim()}
      />
    );
  }

  return (
    <hr
      className={`border-0 border-t border-sushi-grey-200 dark:border-sushi-grey-700 ${className}`.trim()}
    />
  );
}

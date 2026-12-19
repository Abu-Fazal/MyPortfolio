import React from "react";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiText } from "../atoms/SushiText.jsx";

/**
 * Sushi Theme Toggle Molecule switching between Light (default) and Dark modes without route change.
 */
export function SushiThemeToggle({
  theme = "light",
  onToggle,
  showLabel = false,
  className = ""
}) {
  const isDark = theme === "dark";

  return (
    <SushiButton
      variant="coalOutline"
      size="sm"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      aria-pressed={isDark}
      className={className}
    >
      <SushiIcon name={isDark ? "sun" : "moon"} size={15} />
      {showLabel ? (
        <SushiText scale={100} weight="medium">
          {isDark ? "Light" : "Dark"}
        </SushiText>
      ) : null}
    </SushiButton>
  );
}

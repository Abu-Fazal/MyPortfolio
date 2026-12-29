import React from "react";
import { ThemeCtaButton } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";

export function ThemeToggle({
  theme = "light",
  onToggle,
  showLabel = false,
  className = ""
}) {
  const isDark = theme === "dark";
  const label = isDark ? "Light" : "Dark";

  if (showLabel) {
    return (
      <ThemeCtaButton
        type="button"
        variant="inverse"
        size="sm"
        pulse={false}
        showArrow={false}
        label={label}
        onClick={onToggle}
        aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
        aria-pressed={isDark}
        className={className}
        data-no-reveal
      />
    );
  }

  return (
    <button
      type="button"
      data-no-cursor-ring=""
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      aria-pressed={isDark}
      className={`theme-cta-btn theme-cta-btn--inverse theme-cta-btn--sm theme-cta-btn--no-arrow !h-9 !min-h-0 !w-9 !p-0 ${className}`.trim()}
    >
      <Icon name={isDark ? "sun" : "moon"} size={15} />
    </button>
  );
}

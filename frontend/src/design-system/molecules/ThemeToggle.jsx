import React from "react";
import { Button } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Text } from "../atoms/Text.jsx";

export function ThemeToggle({
  theme = "light",
  onToggle,
  showLabel = false,
  className = ""
}) {
  const isDark = theme === "dark";

  return (
    <Button
      variant="coalOutline"
      size="sm"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      aria-pressed={isDark}
      className={className}
    >
      <Icon name={isDark ? "sun" : "moon"} size={15} />
      {showLabel ? (
        <Text scale={100} weight="medium">
          {isDark ? "Light" : "Dark"}
        </Text>
      ) : null}
    </Button>
  );
}

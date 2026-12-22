import React from "react";
import { Text } from "./Text.jsx";

const TONE_CLASSES = Object.freeze({
  neutral:
    "bg-mono-grey-100 text-mono-coal-500 border border-mono-grey-200 dark:bg-mono-grey-800 dark:text-white dark:border-mono-grey-700",
  exclusive:
    "bg-mono-yellow-100 text-mono-yellow-800 border border-mono-yellow-300 dark:bg-mono-yellow-900/30 dark:text-mono-yellow-200 dark:border-mono-yellow-800",
  info:
    "bg-mono-blue-100 text-mono-blue-800 border border-mono-blue-200 dark:bg-mono-blue-900/30 dark:text-mono-blue-200 dark:border-mono-blue-800",
  success:
    "bg-mono-teal-100 text-mono-teal-800 border border-mono-teal-200 dark:bg-mono-teal-900/30 dark:text-mono-teal-200 dark:border-mono-teal-800",
  warning:
    "bg-mono-yellow-100 text-mono-coal-800 border border-mono-yellow-300 dark:bg-mono-yellow-900/30 dark:text-mono-yellow-100 dark:border-mono-yellow-800",
  solidCoal: "bg-primary text-on-primary border border-primary"
});

export function Tag({ tone = "neutral", pill = true, className = "", children, ...props }) {
  const toneClass = TONE_CLASSES[tone] || TONE_CLASSES.neutral;
  const radiusClass = pill ? "rounded-full" : "rounded-sm";

  return (
    <span
      className={`inline-flex items-center gap-space-1 border px-space-2 py-space-1 ${radiusClass} ${toneClass} ${className}`.trim()}
      {...props}
    >
      <Text scale={100} weight="medium">
        {children}
      </Text>
    </span>
  );
}

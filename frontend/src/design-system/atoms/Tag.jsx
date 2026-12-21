import React from "react";
import { Text } from "./Text.jsx";

const TONE_CLASSES = Object.freeze({
  neutral:
    "bg-mono-grey-100 text-mono-coal-500 border border-mono-grey-200 dark:bg-mono-grey-800 dark:text-white dark:border-mono-grey-700",
  exclusive:
    "bg-mono-coal-100 text-mono-coal-700 border border-mono-coal-200 dark:bg-mono-coal-900/40 dark:text-mono-coal-200 dark:border-mono-coal-800",
  info:
    "bg-mono-grey-100 text-mono-grey-700 border border-mono-grey-200 dark:bg-mono-grey-900/40 dark:text-mono-grey-200 dark:border-mono-grey-800",
  success:
    "bg-mono-coal-100 text-mono-coal-700 border border-mono-coal-200 dark:bg-mono-coal-900/40 dark:text-mono-coal-200 dark:border-mono-coal-800",
  warning:
    "bg-mono-coal-100 text-mono-coal-800 border border-mono-coal-300 dark:bg-mono-coal-900/40 dark:text-mono-coal-200 dark:border-mono-coal-800",
  solidCoal: "bg-mono-coal-500 text-mono-white border border-mono-coal-500"
});

export function Tag({ tone = "neutral", pill = true, className = "", children, ...props }) {
  const toneClass = TONE_CLASSES[tone] || TONE_CLASSES.neutral;
  const radiusClass = pill ? "rounded-mono-full" : "rounded-mono-md";

  return (
    <span
      className={`inline-flex items-center gap-mono-nano border px-mono-small py-mono-nano ${radiusClass} ${toneClass} ${className}`.trim()}
      {...props}
    >
      <Text scale={100} weight="medium">
        {children}
      </Text>
    </span>
  );
}

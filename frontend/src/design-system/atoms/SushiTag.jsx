import React from "react";
import { SushiText } from "./SushiText.jsx";

const TONE_CLASSES = Object.freeze({
  neutral:
    "bg-sushi-grey-100 text-sushi-coal-500 border-sushi-grey-200 dark:bg-sushi-grey-800 dark:text-white dark:border-sushi-grey-700",
  exclusive:
    "bg-sushi-red-100 text-sushi-red-700 border-sushi-red-200 dark:bg-sushi-red-900/40 dark:text-sushi-red-200 dark:border-sushi-red-800",
  info:
    "bg-sushi-blue-100 text-sushi-blue-700 border-sushi-blue-200 dark:bg-sushi-blue-900/40 dark:text-sushi-blue-200 dark:border-sushi-blue-800",
  success:
    "bg-sushi-teal-100 text-sushi-teal-700 border-sushi-teal-200 dark:bg-sushi-teal-900/40 dark:text-sushi-teal-200 dark:border-sushi-teal-800",
  warning:
    "bg-sushi-yellow-100 text-sushi-yellow-800 border-sushi-yellow-300 dark:bg-sushi-yellow-900/40 dark:text-sushi-yellow-200 dark:border-sushi-yellow-800",
  solidRed: "bg-sushi-red-500 text-white border-sushi-red-500",
  solidTeal: "bg-sushi-teal-500 text-white border-sushi-teal-500"
});

/**
 * Sushi Tag / Pill Atom representing AD, Exclusive, Status, or Category indicators.
 */
export function SushiTag({ tone = "neutral", pill = true, className = "", children, ...props }) {
  const toneClass = TONE_CLASSES[tone] || TONE_CLASSES.neutral;
  const radiusClass = pill ? "rounded-full" : "rounded";

  return (
    <span
      className={`inline-flex items-center gap-sushi-nano border px-sushi-small py-sushi-nano ${radiusClass} ${toneClass} ${className}`.trim()}
      {...props}
    >
      <SushiText scale={100} weight="medium">
        {children}
      </SushiText>
    </span>
  );
}

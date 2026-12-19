import React from "react";

const STATE_CLASSES = Object.freeze({
  default:
    "border-sushi-grey-200 focus:border-sushi-teal-500 dark:border-sushi-grey-700 dark:focus:border-sushi-teal-400",
  active:
    "border-sushi-teal-500 focus:border-sushi-teal-600 dark:border-sushi-teal-400",
  error:
    "border-sushi-red-500 focus:border-sushi-red-600 dark:border-sushi-red-400"
});

/**
 * Sushi Select Atom for dropdown form controls using Sushi token styling.
 */
export const SushiSelect = React.forwardRef(function SushiSelect(
  { state = "default", hasError = false, className = "", children, ...props },
  ref
) {
  const effectiveState = hasError ? "error" : state;
  const stateClass = STATE_CLASSES[effectiveState] || STATE_CLASSES.default;

  return (
    <select
      ref={ref}
      aria-invalid={hasError ? "true" : undefined}
      className={`w-full py-sushi-small text-sushi-300 font-sushi-regular text-sushi-coal-500 placeholder:text-sushi-grey-300 dark:text-white dark:placeholder:text-sushi-grey-400 border rounded bg-white px-sushi-base transition-colors focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:bg-sushi-coal-600 ${stateClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </select>
  );
});

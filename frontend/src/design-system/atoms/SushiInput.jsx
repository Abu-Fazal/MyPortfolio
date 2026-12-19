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
 * Sushi Input Atom implementing underline/boxed variants with default, active, and error states.
 */
export const SushiInput = React.forwardRef(function SushiInput(
  {
    type = "text",
    variant = "boxed",
    state = "default",
    hasError = false,
    disabled = false,
    className = "",
    ...props
  },
  ref
) {
  const effectiveState = hasError ? "error" : state;
  const stateClass = STATE_CLASSES[effectiveState] || STATE_CLASSES.default;
  const shapeClass =
    variant === "underline"
      ? "border-0 border-b-2 rounded-none px-0 bg-transparent"
      : "border rounded px-sushi-base bg-white dark:bg-sushi-coal-600";

  return (
    <input
      ref={ref}
      type={type}
      disabled={disabled}
      aria-invalid={hasError ? "true" : undefined}
      className={`w-full py-sushi-small text-sushi-300 font-sushi-regular text-sushi-coal-500 placeholder:text-sushi-grey-300 dark:text-white dark:placeholder:text-sushi-grey-400 transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed ${shapeClass} ${stateClass} ${className}`.trim()}
      {...props}
    />
  );
});

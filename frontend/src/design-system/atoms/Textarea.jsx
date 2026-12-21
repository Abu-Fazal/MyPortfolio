import React from "react";

const STATE_CLASSES = Object.freeze({
  default:
    "border-mono-grey-200 focus:border-mono-coal-500 dark:border-mono-grey-700 dark:focus:border-mono-coal-400",
  active:
    "border-mono-coal-500 focus:border-mono-coal-600 dark:border-mono-coal-400",
  error:
    "border-mono-coal-500 focus:border-mono-coal-600 dark:border-mono-coal-400"
});

export const Textarea = React.forwardRef(function Textarea(
  {
    state = "default",
    hasError = false,
    rows = 4,
    disabled = false,
    className = "",
    ...props
  },
  ref
) {
  const effectiveState = hasError ? "error" : state;
  const stateClass = STATE_CLASSES[effectiveState] || STATE_CLASSES.default;

  return (
    <textarea
      ref={ref}
      rows={rows}
      disabled={disabled}
      aria-invalid={hasError ? "true" : undefined}
      className={`w-full resize-y py-mono-small text-mono-300 font-mono-regular text-mono-coal-500 placeholder:text-mono-grey-300 dark:text-mono-white dark:placeholder:text-mono-grey-400 border rounded-mono-md bg-mono-white px-mono-base transition-colors focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:bg-mono-coal-600 ${stateClass} ${className}`.trim()}
      {...props}
    />
  );
});

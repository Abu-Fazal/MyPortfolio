import React from "react";

const STATE_CLASSES = Object.freeze({
  default:
    "border-mono-grey-200 focus:border-primary dark:border-mono-grey-700 dark:focus:border-primary",
  active:
    "border-primary focus:border-primary dark:border-primary",
  error:
    "border-error focus:border-error dark:border-error"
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
      className={`w-full resize-y py-space-2 text-body-sm font-primary font-normal text-mono-coal-500 placeholder:text-mono-grey-300 dark:text-mono-white dark:placeholder:text-mono-grey-400 border rounded-sm bg-mono-white px-space-3 transition-colors focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:bg-mono-coal-600 ${stateClass} ${className}`.trim()}
      {...props}
    />
  );
});

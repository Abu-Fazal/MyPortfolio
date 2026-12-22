import React from "react";

const STATE_CLASSES = Object.freeze({
  default:
    "border-mono-grey-200 focus:border-primary dark:border-mono-grey-700 dark:focus:border-primary",
  active:
    "border-primary focus:border-primary dark:border-primary",
  error:
    "border-error focus:border-error dark:border-error"
});

export const Select = React.forwardRef(function Select(
  { state = "default", hasError = false, className = "", children, ...props },
  ref
) {
  const effectiveState = hasError ? "error" : state;
  const stateClass = STATE_CLASSES[effectiveState] || STATE_CLASSES.default;

  return (
    <select
      ref={ref}
      aria-invalid={hasError ? "true" : undefined}
      className={`w-full py-space-2 text-body-sm font-primary font-normal text-mono-coal-500 border rounded-sm bg-mono-white px-space-3 transition-colors focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:bg-mono-coal-600 ${stateClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </select>
  );
});

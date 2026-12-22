import React from "react";

const STATE_CLASSES = Object.freeze({
  default:
    "border-mono-grey-200 focus:border-primary dark:border-mono-grey-700 dark:focus:border-primary",
  active:
    "border-primary focus:border-primary dark:border-primary",
  error:
    "border-error focus:border-error dark:border-error"
});

export const Input = React.forwardRef(function Input(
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
      : "border rounded-sm px-space-3 bg-mono-white dark:bg-mono-coal-600";

  return (
    <input
      ref={ref}
      type={type}
      disabled={disabled}
      aria-invalid={hasError ? "true" : undefined}
      className={`w-full py-space-2 text-body-sm font-primary font-normal text-mono-coal-500 placeholder:text-mono-grey-300 dark:text-mono-white dark:placeholder:text-mono-grey-400 transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed ${shapeClass} ${stateClass} ${className}`.trim()}
      {...props}
    />
  );
});

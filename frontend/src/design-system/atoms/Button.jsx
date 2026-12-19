import React from "react";

const VARIANT_CLASSES = Object.freeze({
  solid:
    "bg-mono-coal-500 text-white border border-mono-coal-500 hover:bg-mono-coal-600 active:bg-mono-coal-700",
  outline:
    "bg-transparent text-mono-coal-500 border border-mono-coal-500 hover:bg-mono-coal-100 dark:hover:bg-mono-coal-900/30",
  textOnly:
    "bg-transparent text-mono-coal-500 border border-transparent hover:text-mono-coal-600",
  coal:
    "bg-mono-coal-500 text-white border border-mono-coal-500 hover:bg-mono-coal-600 dark:bg-white dark:text-mono-coal-500 dark:border-white dark:hover:bg-mono-coal-100",
  coalOutline:
    "bg-transparent text-mono-coal-500 border border-mono-coal-200 hover:border-mono-coal-500 dark:text-white dark:border-mono-coal-600 dark:hover:border-white"
});

const SIZE_CLASSES = Object.freeze({
  sm: "px-mono-small py-mono-nano text-mono-200",
  md: "px-mono-base py-mono-small text-mono-300",
  lg: "px-mono-loose py-mono-base text-mono-400"
});

export function Button({
  variant = "solid",
  size = "md",
  type = "button",
  disabled = false,
  loading = false,
  className = "",
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.solid;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`inline-flex items-center justify-center gap-mono-small rounded font-mono-medium transition-colors focus:outline-none focus:ring-2 focus:ring-mono-coal-500 disabled:opacity-50 disabled:cursor-not-allowed ${sizeClass} ${variantClass} ${className}`.trim()}
      {...props}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}

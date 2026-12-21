import React from "react";

const VARIANT_CLASSES = Object.freeze({
  solid:
    "bg-mono-coal-500 text-mono-white border border-mono-coal-500 hover:bg-mono-coal-600 active:bg-mono-coal-700 dark:bg-mono-coal-500 dark:text-mono-white dark:hover:bg-mono-coal-600",
  outline:
    "bg-transparent text-mono-coal-500 border border-mono-coal-500 hover:bg-mono-coal-100 dark:text-white dark:border-white dark:hover:bg-mono-coal-900/30",
  textOnly:
    "bg-transparent text-mono-coal-500 border border-transparent hover:text-mono-coal-600 dark:text-white dark:hover:text-mono-coal-100",
  coal:
    "bg-mono-coal-500 text-mono-white border border-mono-coal-500 hover:bg-mono-coal-600 dark:bg-mono-white dark:text-mono-coal-500 dark:border-mono-white dark:hover:bg-mono-coal-100",
  coalOutline:
    "bg-transparent text-mono-coal-500 border border-mono-coal-200 hover:border-mono-coal-500 dark:text-mono-white dark:border-mono-coal-600 dark:hover:border-mono-white"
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
      className={`inline-flex items-center justify-center gap-mono-small rounded-mono-md font-mono-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-mono-coal-500 disabled:opacity-50 disabled:cursor-not-allowed ${sizeClass} ${variantClass} ${className}`.trim()}
      {...props}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}

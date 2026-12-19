import React from "react";

const VARIANT_CLASSES = Object.freeze({
  solid:
    "bg-sushi-red-500 text-white border border-sushi-red-500 hover:bg-sushi-red-600 active:bg-sushi-red-700",
  outline:
    "bg-transparent text-sushi-red-500 border border-sushi-red-500 hover:bg-sushi-red-100 dark:hover:bg-sushi-red-900/30",
  textOnly:
    "bg-transparent text-sushi-red-500 border border-transparent hover:text-sushi-red-600",
  coal:
    "bg-sushi-coal-500 text-white border border-sushi-coal-500 hover:bg-sushi-coal-600 dark:bg-white dark:text-sushi-coal-500 dark:border-white dark:hover:bg-sushi-grey-100",
  coalOutline:
    "bg-transparent text-sushi-coal-500 border border-sushi-grey-200 hover:border-sushi-coal-500 dark:text-white dark:border-sushi-grey-600 dark:hover:border-white"
});

const SIZE_CLASSES = Object.freeze({
  sm: "px-sushi-small py-sushi-nano text-sushi-200",
  md: "px-sushi-base py-sushi-small text-sushi-300",
  lg: "px-sushi-loose py-sushi-base text-sushi-400"
});

/**
 * Sushi Button Atom supporting solid, outline, textOnly, coal, and coalOutline variants.
 */
export function SushiButton({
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
      className={`inline-flex items-center justify-center gap-sushi-small rounded font-sushi-medium transition-colors focus:outline-none focus:ring-2 focus:ring-sushi-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${sizeClass} ${variantClass} ${className}`.trim()}
      {...props}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}

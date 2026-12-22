import React from "react";

const VARIANT_CLASSES = Object.freeze({
  solid:
    "bg-primary text-on-primary border border-primary hover:opacity-90 active:opacity-80",
  outline:
    "bg-transparent text-primary border border-primary hover:bg-primary hover:text-on-primary",
  textOnly:
    "bg-transparent text-primary border border-transparent hover:opacity-75",
  coal:
    "bg-primary text-on-primary border border-primary hover:opacity-90",
  coalOutline:
    "bg-transparent text-primary border border-outline-variant hover:border-primary hover:bg-surface-container-low"
});

const SIZE_CLASSES = Object.freeze({
  sm: "px-button-sm-x py-button-sm-y text-body-sm",
  md: "px-button-md-x py-button-md-y text-body",
  lg: "px-button-lg-x py-button-lg-y text-body-lg"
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
      aria-busy={loading || undefined}
      className={`inline-flex items-center justify-center gap-space-2 rounded-sm font-primary font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed ${sizeClass} ${variantClass} ${className}`.trim()}
      {...props}
    >
      {loading ? (
        <>
          <span aria-hidden="true" className="skeleton-block h-4 w-20 rounded-md" />
          <span className="sr-only">Loading</span>
        </>
      ) : children}
    </button>
  );
}

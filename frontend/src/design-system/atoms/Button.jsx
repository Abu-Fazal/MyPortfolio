import React from "react";

const VARIANT_CLASSES = Object.freeze({
  solid:
    "bg-cta-bg text-cta-text border border-cta-bg hover:opacity-90 active:opacity-80",
  outline:
    "bg-transparent text-text border border-border-strong hover:bg-surface-raised",
  textOnly:
    "bg-transparent text-accent border border-transparent hover:opacity-75",
  coal:
    "bg-cta-bg text-cta-text border border-cta-bg hover:opacity-90",
  coalOutline:
    "bg-transparent text-text border border-border-strong hover:border-accent hover:bg-surface-raised",
  accent:
    "bg-accent text-on-accent border border-accent hover:opacity-90 active:opacity-80"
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
      className={`inline-flex items-center justify-center gap-space-2 rounded-[10px] font-primary font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-50 disabled:cursor-not-allowed ${sizeClass} ${variantClass} ${className}`.trim()}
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

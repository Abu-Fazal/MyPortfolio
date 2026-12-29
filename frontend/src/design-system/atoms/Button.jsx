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

/**
 * Global shared animated button system with 3 theme-aware variants:
 * - "primary": solid high-contrast pill + gradient arrow circle (Sheryians style)
 * - "transparent": glass/outline opposite button for paired actions
 * - "inverse": opposite solid contrast button for alternate/dark surfaces
 * Supports `<button>`, `<a href>`, and React Router links (`as={Link} to="..."`).
 * Responsive from 320px to 4K with Light & Dark mode support.
 */
export function ThemeCtaButton({
  label,
  hoverLabel,
  variant = "primary",
  size = "md",
  pulse,
  href,
  to,
  as: Component,
  disabled = false,
  loading = false,
  type = "button",
  className = "",
  showArrow = true,
  children,
  ...props
}) {
  const resolvedVariant =
    variant === "transparent" || variant === "inverse" ? variant : "primary";
  const resolvedSize = size === "sm" || size === "lg" ? size : "md";
  const shouldPulse = pulse ?? true;
  const isDisabled = disabled || loading;
  const primaryText = loading ? "Loading…" : (label ?? children);
  const secondaryText = loading ? "Loading…" : (hoverLabel ?? primaryText);
  const spacerText =
    typeof primaryText === "string" &&
    typeof secondaryText === "string" &&
    secondaryText.length > primaryText.length
      ? secondaryText
      : primaryText;

  const content = (
    <>
      {shouldPulse && !isDisabled ? (
        <span aria-hidden="true" className="theme-cta-btn__pulse" />
      ) : null}
      {!isDisabled ? (
        <span aria-hidden="true" className="theme-cta-btn__clip">
          <span className="theme-cta-btn__sheen" />
        </span>
      ) : null}
      <span className="theme-cta-btn__label">
        <span aria-hidden="true" className="theme-cta-btn__spacer">
          {spacerText}
        </span>
        <span className="theme-cta-btn__text theme-cta-btn__text--one">
          {primaryText}
        </span>
        <span aria-hidden="true" className="theme-cta-btn__text theme-cta-btn__text--two">
          {secondaryText}
        </span>
      </span>
      {showArrow && !loading ? (
        <span aria-hidden="true" className="theme-cta-btn__icon">
          <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
            <path
              d="M2 10L10 2M4 2h6v6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      ) : null}
    </>
  );

  const classes = [
    "theme-cta-btn",
    `theme-cta-btn--${resolvedVariant}`,
    `theme-cta-btn--${resolvedSize}`,
    shouldPulse ? "theme-cta-btn--pulse" : "",
    !showArrow || loading ? "theme-cta-btn--no-arrow" : "",
    className
  ]
    .filter(Boolean)
    .join(" ");

  if (Component && to) {
    return (
      <Component
        to={to}
        data-no-cursor-ring=""
        tabIndex={isDisabled ? -1 : props.tabIndex}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        className={classes}
        {...props}
      >
        {content}
      </Component>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        data-no-cursor-ring=""
        tabIndex={isDisabled ? -1 : props.tabIndex}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        className={classes}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      data-no-cursor-ring=""
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={classes}
      {...props}
    >
      {content}
    </button>
  );
}

export function PrimaryActionButton(props) {
  return <ThemeCtaButton {...props} variant="primary" />;
}

export function TransparentActionButton(props) {
  return <ThemeCtaButton {...props} variant="transparent" />;
}

export function InverseActionButton(props) {
  return <ThemeCtaButton {...props} variant="inverse" />;
}

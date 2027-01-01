import React, { useCallback, useId, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs) => twMerge(clsx(...inputs));

// Unified Gaming + Apple + Sheryians theme card surface with persistent gradient & hover shine.
const THEMES = {
  primary: "bg-transparent",
  secondary: "bg-transparent",
  accent: "bg-transparent",
  success: "bg-transparent",
  warning: "bg-transparent",
  danger: "bg-transparent",
  info: "bg-transparent",
  neutral: "bg-transparent"
};

const THEME_GLOWS = {
  primary: "color-mix(in srgb, var(--accent) 22%, transparent)",
  secondary: "color-mix(in srgb, var(--accent-2) 22%, transparent)",
  accent: "color-mix(in srgb, var(--accent-3) 22%, transparent)",
  success: "color-mix(in srgb, var(--success) 22%, transparent)",
  warning: "color-mix(in srgb, var(--warning) 22%, transparent)",
  danger: "color-mix(in srgb, var(--error) 22%, transparent)",
  info: "color-mix(in srgb, var(--info) 22%, transparent)",
  neutral: "color-mix(in srgb, var(--accent) 16%, transparent)"
};

const SIZES = {
  sm: "min-h-60",
  md: "min-h-80",
  lg: "min-h-96",
  xl: "min-h-96 md:min-h-[440px]"
};

const VARIANTS = {
  default: "theme-card",
  minimal: "theme-card",
  premium: "theme-card theme-card--feature"
};

const GRIDS = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
};

const GAPS = {
  sm: "gap-space-4",
  md: "gap-space-6",
  lg: "gap-space-8",
  xl: "gap-space-10"
};

const containerVariants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
      duration: 0.5,
      ease: [0.23, 1, 0.32, 1]
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, rotateX: -15, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 12, mass: 0.7 }
  }
};

/**
 * Animated 3D card molecule with pointer-driven tilt, hover elevation,
 * spotlight glare, and monochrome design-system tokens.
 */
export const Animated3DCard = React.forwardRef(function Animated3DCard(
  {
    title,
    description = "",
    image,
    imageTone = "dark",
    icon,
    eyebrow,
    footer,
    items,
    theme = "primary",
    gradient,
    onClick,
    className = "",
    size = "md",
    variant = "default",
    disabled = false,
    loading = false,
    showStatusDot = true,
    showCornerBox = true,
    ...props
  },
  ref
) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const reducedMotion = useReducedMotion();
  const patternId = `animated-3d-card-pattern-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const finalGradient = useMemo(
    () => gradient || THEMES[theme] || THEMES.primary,
    [gradient, theme]
  );
  const glowColor = THEME_GLOWS[theme] || THEME_GLOWS.primary;
  const interactive = Boolean(onClick) && !disabled && !loading;
  const hasImage = Boolean(image);
  const isLightImageTop = hasImage && imageTone === "light";

  const handleMove = useCallback(
    (event) => {
      if (disabled || reducedMotion || event.pointerType === "touch") return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      setMousePos({
        x: (x / rect.width - 0.5) * 25,
        y: (y / rect.height - 0.5) * -25
      });
    },
    [disabled, reducedMotion]
  );

  const handleEnter = useCallback(
    (event) => {
      if (disabled || event?.pointerType === "touch") return;
      setHovered(true);
    },
    [disabled]
  );

  const handleLeave = useCallback(() => {
    setHovered(false);
    setMousePos({ x: 0, y: 0 });
  }, []);

  const handleClick = useCallback(() => {
    if (!interactive) return;
    onClick();
  }, [interactive, onClick]);

  const handleKeyDown = useCallback(
    (event) => {
      if (!interactive) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onClick();
      }
    },
    [interactive, onClick]
  );

  const handleFocus = useCallback(
    (event) => {
      if (event.target === event.currentTarget && !disabled) setHovered(true);
    },
    [disabled]
  );

  const tiltActive = hovered && !disabled && !reducedMotion;
  const transition = reducedMotion
    ? { duration: 0 }
    : { type: "spring", stiffness: 400, damping: 35, mass: 0.8 };

  if (hasImage) {
    return (
      <motion.div
        ref={ref}
        className={cn(
          "group relative isolate flex h-full min-h-[470px] w-full flex-col overflow-hidden rounded-[24px] border border-white/15 bg-neutral-950 text-white shadow-[var(--card-shadow-feature)] transition-shadow duration-500 ease-out hover:border-white/30 hover:shadow-[var(--card-shadow-hover)] md:min-h-[480px]",
          interactive &&
            "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
          disabled && "cursor-not-allowed opacity-50",
          loading && "pointer-events-none",
          className
        )}
        onPointerMove={handleMove}
        onPointerEnter={handleEnter}
        onPointerLeave={handleLeave}
        onPointerCancel={handleLeave}
        onFocus={handleFocus}
        onBlur={handleLeave}
        animate={{
          rotateX: tiltActive ? mousePos.y * 0.35 : 0,
          rotateY: tiltActive ? mousePos.x * 0.35 : 0
        }}
        transition={transition}
        onClick={handleClick}
        onKeyDown={interactive ? handleKeyDown : undefined}
        style={{ transformPerspective: 1100 }}
        role={interactive ? "button" : "article"}
        tabIndex={interactive ? 0 : undefined}
        aria-disabled={disabled || undefined}
        aria-busy={loading || undefined}
        {...props}
      >
        {/* Top Artwork Showcase Window — completely unobscured */}
        <div className="relative h-[255px] w-full shrink-0 overflow-hidden sm:h-[265px]">
          <img
            src={image}
            alt=""
            className="block h-full w-full object-cover object-[50%_46%] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            loading="lazy"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-neutral-950 via-neutral-950/65 to-transparent"
          />

          {(icon || eyebrow) ? (
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-space-3 p-4">
              {icon ? (
                <div
                  className={cn(
                    "inline-flex h-10 w-10 items-center justify-center rounded-xl border shadow-sm backdrop-blur-md",
                    isLightImageTop
                      ? "border-black/15 bg-white/90 text-black"
                      : "border-white/25 bg-black/35 text-white"
                  )}
                  aria-hidden="true"
                >
                  {icon}
                </div>
              ) : (
                <span />
              )}
              {eyebrow ? (
                <span
                  className={cn(
                    "rounded-full border px-2.5 py-1 font-code-sm text-[11px] font-semibold uppercase tracking-wider backdrop-blur-md",
                    isLightImageTop
                      ? "border-black/15 bg-white/85 text-black/85"
                      : "border-white/20 bg-black/35 text-white"
                  )}
                >
                  {eyebrow}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Dedicated High-Contrast Dark Content Panel */}
        <div className="relative z-10 flex flex-1 flex-col justify-between gap-4 bg-neutral-950 px-5 pb-5 pt-2 text-white">
          <div className="space-y-2">
            <h3 className="!font-heading !text-[21px] !font-bold !leading-[1.18] !tracking-[-0.02em] text-white">
              {title}
            </h3>
            {description ? (
              <p className="font-body text-[13.5px] font-normal leading-[1.55] text-white/85">
                {description}
              </p>
            ) : null}
          </div>

          {footer ? (
            <div className="pt-1">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 font-code-sm text-[11px] font-semibold uppercase tracking-wider text-white/90">
                {footer}
              </span>
            </div>
          ) : null}
        </div>

        {loading ? (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          </div>
        ) : null}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={cn(
        "group relative isolate flex h-full w-full transform-gpu overflow-hidden rounded-[24px] text-text transition-shadow duration-500 ease-out",
        SIZES[size] || SIZES.md,
        VARIANTS[variant] || VARIANTS.default,
        interactive &&
          "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        disabled && "cursor-not-allowed opacity-50",
        loading && "pointer-events-none",
        className
      )}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      onPointerCancel={handleLeave}
      onFocus={handleFocus}
      onBlur={handleLeave}
      animate={{
        rotateX: tiltActive ? mousePos.y : 0,
        rotateY: tiltActive ? mousePos.x : 0,
        z: tiltActive ? 30 : 0
      }}
      transition={transition}
      whileTap={
        interactive && !reducedMotion
          ? { scale: 0.98, rotateX: mousePos.y + 3, rotateY: mousePos.x + 3 }
          : undefined
      }
      onClick={handleClick}
      onKeyDown={interactive ? handleKeyDown : undefined}
      style={{ transformStyle: "preserve-3d", transformPerspective: 1200 }}
      role={interactive ? "button" : "article"}
      tabIndex={interactive ? 0 : undefined}
      aria-disabled={disabled || undefined}
      aria-busy={loading || undefined}
      {...props}
    >
      <motion.div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 overflow-hidden rounded-[24px]",
          !hasImage && "bg-gradient-to-br",
          !hasImage && finalGradient
        )}
        animate={{ scale: tiltActive ? (hasImage ? 1.06 : 1.02) : hasImage ? 1.02 : 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.4 }}
        style={{ transform: "translateZ(-10px)" }}
      >
        {image ? (
          <>
            <img
              src={image}
              alt=""
              className="h-full w-full object-cover object-center transition-transform duration-500"
              loading="lazy"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(7,7,10,0.96) 0%, rgba(7,7,10,0.82) 24%, rgba(7,7,10,0.32) 42%, rgba(7,7,10,0) 58%)"
              }}
            />
          </>
        ) : null}
      </motion.div>

      {!hasImage ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px] opacity-25"
        >
          <svg
            className="absolute -right-4 -top-4 h-32 w-32 text-text-muted/40"
            viewBox="0 0 100 100"
          >
            <defs>
              <pattern
                id={patternId}
                x="0"
                y="0"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="10" cy="10" r="1" fill="currentColor" opacity="0.4" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill={`url(#${patternId})`} />
          </svg>

          {showCornerBox ? (
            <motion.div
              className="absolute -bottom-4 -left-4 h-24 w-24 opacity-35"
              animate={{ rotate: tiltActive ? 180 : 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.8 }}
            >
              <svg viewBox="0 0 100 100" className="h-full w-full text-text-muted/50">
                <rect
                  x="20"
                  y="20"
                  width="60"
                  height="60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  rx="8"
                />
                <rect
                  x="35"
                  y="35"
                  width="30"
                  height="30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  rx="4"
                />
              </svg>
            </motion.div>
          ) : null}
        </div>
      ) : null}

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[24px]"
        style={{
          background:
            "radial-gradient(90% 80% at 100% 0%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 60%)",
          transform: "translateZ(5px)"
        }}
        animate={{ opacity: hovered ? 1 : 0.7 }}
        transition={{ duration: reducedMotion ? 0 : 0.3 }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
        style={{ transform: "translateZ(15px)" }}
      >
        <motion.div
          className="absolute inset-[-100%]"
          animate={{
            background:
              hovered && !reducedMotion
                ? `linear-gradient(${mousePos.x + 135}deg, transparent 40%, color-mix(in srgb, var(--accent) 12%, transparent) 50%, transparent 60%)`
                : "transparent"
          }}
          transition={{ duration: reducedMotion ? 0 : 0.3 }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[24px]"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in srgb, var(--text) 4%, transparent) 0%, transparent 40%)",
          transform: "translateZ(25px)"
        }}
        animate={{ opacity: hovered ? 1 : 0.5 }}
        transition={{ duration: reducedMotion ? 0 : 0.3 }}
      />

      {!disabled ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-0.5 z-0 rounded-[24px] blur-[15px]"
          style={{
            background: `linear-gradient(135deg, ${glowColor}, transparent)`,
            transform: "translateZ(-5px)"
          }}
          animate={{ opacity: tiltActive ? 0.18 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.4 }}
        />
      ) : null}

      <motion.div
        className={cn(
          "relative z-20 flex h-full w-full flex-col justify-between gap-space-4 p-space-6",
          hasImage ? "text-white" : "text-text"
        )}
        style={{ transform: "translateZ(20px)" }}
      >
        <div
          className={cn(
            "flex w-full gap-space-4",
            hasImage ? "items-center justify-between" : "items-start justify-between"
          )}
        >
          <div
            className={cn(
              "flex gap-space-3",
              hasImage
                ? "w-full flex-row-reverse items-center justify-between"
                : "flex-col items-start"
            )}
          >
            {eyebrow ? (
              <span
                className={cn(
                  "font-code-sm uppercase tracking-wider",
                  hasImage
                    ? isLightImageTop
                      ? "font-semibold text-black/75"
                      : "font-semibold text-white/90"
                    : "text-accent"
                )}
              >
                {eyebrow}
              </span>
            ) : null}
            {icon ? (
              <motion.div
                className={cn(
                  "inline-flex h-11 w-11 items-center justify-center border",
                  hasImage
                    ? isLightImageTop
                      ? "rounded-xl border-black/10 bg-white/85 text-black shadow-sm backdrop-blur-md"
                      : "rounded-xl border-white/25 bg-black/25 text-white shadow-sm backdrop-blur-md"
                    : "rounded-full border-border-subtle bg-surface-raised text-accent"
                )}
                animate={{
                  rotateZ: tiltActive ? 5 : 0,
                  y: tiltActive ? -2 : 0
                }}
                transition={{ duration: reducedMotion ? 0 : 0.3 }}
                aria-hidden="true"
              >
                {icon}
              </motion.div>
            ) : null}
          </div>

          {showStatusDot ? (
            <motion.div
              className="relative mt-1 shrink-0"
              animate={{ scale: tiltActive ? 1.2 : 1 }}
              transition={{ duration: reducedMotion ? 0 : 0.3 }}
              aria-hidden="true"
            >
              <div className="h-2.5 w-2.5 rounded-full bg-accent/60" />
              {!disabled && !reducedMotion ? (
                <motion.div
                  className="absolute inset-0 h-2.5 w-2.5 rounded-full bg-accent"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0.2, 0.6] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
              ) : null}
            </motion.div>
          ) : null}
        </div>

        <motion.div
          className={cn(hasImage ? "space-y-space-2" : "space-y-space-3")}
          animate={{ y: tiltActive ? -3 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.3 }}
        >
          <h3
            className={cn(
              "font-headline-sm font-semibold tracking-tight",
              hasImage ? "text-white" : "text-text"
            )}
          >
            {title}
          </h3>

          {description ? (
            <p
              className={cn(
                "font-body-sm leading-relaxed",
                hasImage ? "text-white/85" : "text-text-secondary"
              )}
            >
              {description}
            </p>
          ) : null}

          {Array.isArray(items) && items.length > 0 ? (
            <ul className="flex flex-wrap gap-space-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border-subtle bg-surface-raised px-space-2 py-space-1 font-code-sm text-text"
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : null}

          {footer ? (
            <div
              className={cn(
                "pt-space-1 font-code-sm uppercase tracking-wider",
                hasImage ? "text-white/65" : "text-text-muted"
              )}
            >
              {footer}
            </div>
          ) : null}

          {interactive ? (
            <motion.div
              className="flex items-center gap-space-2"
              animate={{
                x: tiltActive ? 0 : -8,
                opacity: tiltActive ? 1 : 0
              }}
              transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : 0.1 }}
            >
              <div className="h-0.5 w-4 rounded-full bg-accent" />
              <div className="font-code-sm font-medium text-text">
                {loading ? "Loading..." : "Explore"}
              </div>
            </motion.div>
          ) : null}
        </motion.div>
      </motion.div>

      {loading ? (
        <motion.div
          className="absolute inset-0 z-30 flex items-center justify-center rounded-2xl bg-black/20 backdrop-blur-sm"
          style={{ transform: "translateZ(30px)" }}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.3 }}
        >
          <motion.div
            className="h-6 w-6 rounded-full border-2 border-white/30 border-t-white"
            animate={reducedMotion ? { rotate: 0 } : { rotate: 360 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 1, repeat: Infinity, ease: "linear" }
            }
          />
        </motion.div>
      ) : null}
    </motion.div>
  );
});

Animated3DCard.displayName = "Animated3DCard";

/**
 * Responsive grid wrapper for Animated3DCard items with staggered scroll reveal.
 * Accepts the same CardData shape as the original 21st.dev component, plus
 * `eyebrow`, `footer`, and `items` fields for monochrome content sections.
 */
export function Animated3DCardGrid({
  cards = [],
  className = "",
  columns = 3,
  gap = "md",
  size = "md",
  variant = "default",
  animated = true,
  staggerDelay = 0.08
}) {
  const reducedMotion = useReducedMotion();
  const shouldAnimate = animated && !reducedMotion;
  const gridClass = GRIDS[columns] || GRIDS[3];
  const gapClass = GAPS[gap] || GAPS.md;

  const customVariants = useMemo(
    () => ({
      ...containerVariants,
      visible: {
        ...containerVariants.visible,
        transition: {
          ...containerVariants.visible.transition,
          staggerChildren: staggerDelay
        }
      }
    }),
    [staggerDelay]
  );

  const elements = useMemo(
    () =>
      cards.map((card, index) => (
        <motion.div
          key={card.id ?? index}
          variants={shouldAnimate ? itemVariants : undefined}
          custom={index}
          className="h-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          <Animated3DCard
            title={card.title}
            description={card.description}
            image={card.image}
            imageTone={card.imageTone}
            icon={card.icon}
            eyebrow={card.eyebrow}
            footer={card.footer}
            items={card.items}
            theme={card.theme}
            gradient={card.gradient}
            onClick={card.onClick}
            className={card.className}
            size={card.size ?? size}
            variant={card.variant ?? variant}
            disabled={card.disabled}
            loading={card.loading}
            showStatusDot={card.showStatusDot}
            showCornerBox={card.showCornerBox}
          />
        </motion.div>
      )),
    [cards, shouldAnimate, size, variant]
  );

  return (
    <div data-no-reveal className="relative">
      <motion.div
        className={cn("relative grid w-full", gridClass, gapClass, className)}
        variants={shouldAnimate ? customVariants : undefined}
        initial={shouldAnimate ? "hidden" : undefined}
        whileInView={shouldAnimate ? "visible" : undefined}
        viewport={
          shouldAnimate
            ? { once: true, margin: "-50px", amount: 0.15 }
            : undefined
        }
        style={{ perspective: 1500, transformStyle: "preserve-3d" }}
      >
        {elements}
      </motion.div>
    </div>
  );
}

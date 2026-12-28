import React, { useCallback, useId, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs) => twMerge(clsx(...inputs));

// Monochrome-only themes adapted from the 21st.dev Animated 3D Card.
const THEMES = {
  primary: "from-mono-coal-600 via-mono-coal-700 to-mono-coal-900",
  secondary: "from-mono-grey-600 via-mono-grey-700 to-mono-coal-800",
  accent: "from-mono-coal-500 via-mono-coal-700 to-mono-coal-900",
  success: "from-mono-grey-500 via-mono-grey-700 to-mono-coal-900",
  warning: "from-mono-coal-500 via-mono-grey-600 to-mono-coal-900",
  danger: "from-mono-grey-600 via-mono-coal-700 to-mono-coal-900",
  info: "from-mono-coal-500 via-mono-coal-700 to-mono-coal-800",
  neutral: "from-mono-grey-500 via-mono-grey-700 to-mono-coal-900"
};

const THEME_GLOWS = {
  primary: "rgba(255, 255, 255, 0.45)",
  secondary: "rgba(255, 255, 255, 0.28)",
  accent: "rgba(255, 255, 255, 0.36)",
  success: "rgba(255, 255, 255, 0.28)",
  warning: "rgba(255, 255, 255, 0.32)",
  danger: "rgba(255, 255, 255, 0.30)",
  info: "rgba(255, 255, 255, 0.34)",
  neutral: "rgba(255, 255, 255, 0.25)"
};

const SIZES = {
  sm: "min-h-60",
  md: "min-h-80",
  lg: "min-h-96",
  xl: "min-h-96 md:min-h-[440px]"
};

const VARIANTS = {
  default: "shadow-mono-2 hover:shadow-mono-4",
  minimal: "border border-mono-grey-200/70 shadow-mono-1 hover:shadow-mono-2 dark:border-mono-grey-700",
  premium: "shadow-mono-3 hover:shadow-mono-4 ring-1 ring-white/20"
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

  return (
    <motion.div
      ref={ref}
      className={cn(
        "group relative isolate flex h-full w-full transform-gpu overflow-hidden rounded-2xl border border-white/10 text-white transition-shadow duration-500 ease-out",
        SIZES[size] || SIZES.md,
        VARIANTS[variant] || VARIANTS.default,
        interactive &&
          "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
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
          "absolute inset-0 rounded-2xl",
          !image && "bg-gradient-to-br",
          !image && finalGradient
        )}
        animate={{ scale: tiltActive ? 1.02 : 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.4 }}
        style={{ transform: "translateZ(-10px)" }}
      >
        {image ? (
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover transition-transform duration-500"
            loading="lazy"
          />
        ) : null}
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl opacity-20"
      >
        <svg
          className="absolute -right-4 -top-4 h-32 w-32 text-white/30"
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
              <circle cx="10" cy="10" r="1" fill="currentColor" opacity="0.3" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill={`url(#${patternId})`} />
        </svg>

        <motion.div
          className="absolute -bottom-4 -left-4 h-24 w-24 opacity-30"
          animate={{ rotate: tiltActive ? 180 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.8 }}
        >
          <svg viewBox="0 0 100 100" className="h-full w-full text-white/40">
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
      </div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.1) 100%)",
          transform: "translateZ(5px)"
        }}
        animate={{ opacity: hovered ? 0.5 : 0.7 }}
        transition={{ duration: reducedMotion ? 0 : 0.3 }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
        style={{ transform: "translateZ(15px)" }}
      >
        <motion.div
          className="absolute inset-[-100%]"
          animate={{
            background:
              hovered && !reducedMotion
                ? `linear-gradient(${mousePos.x + 135}deg, transparent 40%, rgba(255,255,255,0.25) 50%, transparent 60%)`
                : "transparent"
          }}
          transition={{ duration: reducedMotion ? 0 : 0.3 }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.1) 100%)",
          transform: "translateZ(25px)"
        }}
        animate={{ opacity: hovered ? 1 : 0.7 }}
        transition={{ duration: reducedMotion ? 0 : 0.3 }}
      />

      {!disabled ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-0.5 z-0 rounded-2xl blur-[15px]"
          style={{
            background: `linear-gradient(135deg, ${glowColor}, transparent)`,
            transform: "translateZ(-5px)"
          }}
          animate={{ opacity: tiltActive ? 0.2 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.4 }}
        />
      ) : null}

      <motion.div
        className="relative z-20 flex h-full w-full flex-col justify-between gap-space-4 p-space-6 text-white"
        style={{ transform: "translateZ(20px)" }}
      >
        <div className="flex items-start justify-between gap-space-4">
          <div className="flex flex-col items-start gap-space-3">
            {eyebrow ? (
              <span className="font-code-sm uppercase tracking-wider text-white/65">
                {eyebrow}
              </span>
            ) : null}
            {icon ? (
              <motion.div
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white"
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

          <motion.div
            className="relative mt-1 shrink-0"
            animate={{ scale: tiltActive ? 1.2 : 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.3 }}
            aria-hidden="true"
          >
            <div className="h-2.5 w-2.5 rounded-full bg-white/40 backdrop-blur-sm" />
            {!disabled && !reducedMotion ? (
              <motion.div
                className="absolute inset-0 h-2.5 w-2.5 rounded-full bg-white/70"
                animate={{ scale: [1, 1.4, 1], opacity: [0.7, 0.3, 0.7] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            ) : null}
          </motion.div>
        </div>

        <motion.div
          className="space-y-space-3"
          animate={{ y: tiltActive ? -3 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.3 }}
        >
          <h3 className="font-headline-sm font-semibold tracking-tight text-white">
            {title}
          </h3>

          {description ? (
            <p className="font-body-sm leading-relaxed text-mono-grey-200">
              {description}
            </p>
          ) : null}

          {Array.isArray(items) && items.length > 0 ? (
            <ul className="flex flex-wrap gap-space-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/15 bg-white/10 px-space-2 py-space-1 font-code-sm text-mono-grey-100"
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : null}

          {footer ? (
            <div className="pt-space-1 font-code-sm uppercase tracking-wider text-white/80">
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
              <div className="h-0.5 w-4 rounded-full bg-white/70" />
              <div className="font-code-sm font-medium text-white/90">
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

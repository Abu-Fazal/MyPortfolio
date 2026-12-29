import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const SCALE_CLASSES = Object.freeze({
  100: "text-overline",
  200: "text-body-sm",
  300: "text-body",
  400: "text-body-lg",
  500: "text-h6",
  600: "text-h5",
  700: "text-h4",
  800: "text-h3",
  900: "text-h2"
});

const WEIGHT_CLASSES = Object.freeze({
  regular: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold"
});

/**
 * Global 3D flip-up text reveal powered by GSAP and GSAP SplitText.
 */
export function FlipTextReveal({
  word,
  children,
  as: Component = "span",
  mode = "chars",
  variant = "inline",
  duration = 0.98,
  delay = 0.16,
  stagger,
  ease = "expo.out",
  perspective = 900,
  fromYPercent = 135,
  fromRotateX = -72,
  triggerOnScroll = true,
  start = "top 86%",
  replayable = false,
  replayLabel = "Replay Action",
  className = "",
  ...props
}) {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const [replayKey, setReplayKey] = useState(0);
  const content = word !== undefined ? word : children;
  const contentKey = typeof content === "string" || typeof content === "number" ? String(content) : "node";
  const isCard = variant === "card";

  useBrowserLayoutEffect(() => {
    if (typeof window === "undefined") return undefined;

    const container = containerRef.current;
    const textEl = textRef.current;
    if (!container || !textEl) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    gsap.registerPlugin(ScrollTrigger, SplitText);

    let activeSplit = null;
    let ctx = null;
    let resizeObserver = null;
    let revealed = false;

    const runReveal = () => {
      if (revealed || textEl.getClientRects().length === 0) return;
      revealed = true;

      const splitMode = mode === "lines" ? "lines" : mode === "words" ? "words" : "chars";
      const splitType =
        splitMode === "chars"
          ? "words,chars"
          : splitMode === "lines"
            ? "lines"
            : "words";

      ctx = gsap.context(() => {
        activeSplit = SplitText.create(textEl, {
          type: splitType,
          mask: splitMode,
          smartWrap: splitMode === "chars",
          wordsClass: "next-reveal-word",
          charsClass: "next-reveal-char",
          linesClass: "next-reveal-line",
          aria: "auto"
        });

        const targets =
          splitMode === "lines"
            ? activeSplit.lines
            : splitMode === "words"
              ? activeSplit.words
              : activeSplit.chars;

        if (!targets.length) {
          activeSplit.revert();
          return;
        }

        const isGradientText = container.classList.contains("theme-gradient-text");
        if (isGradientText) {
          container.dataset.gradientSplit = splitMode;
          const containerRect = container.getBoundingClientRect();
          const width = Math.max(1, containerRect.width);
          const height = Math.max(1, containerRect.height);
          targets.forEach((unit) => {
            const rect = unit.getBoundingClientRect();
            unit.style.backgroundImage = "var(--accent-grad)";
            unit.style.backgroundSize = `${width}px ${height}px`;
            unit.style.backgroundPosition = `${-(rect.left - containerRect.left)}px ${-(rect.top - containerRect.top)}px`;
            unit.style.backgroundRepeat = "no-repeat";
            unit.style.webkitBackgroundClip = "text";
            unit.style.backgroundClip = "text";
            unit.style.webkitTextFillColor = "transparent";
          });
        }

        const totalBudget = splitMode === "chars" ? 0.52 : splitMode === "words" ? 0.42 : 0.34;
        const perUnit = stagger !== undefined ? stagger : splitMode === "chars" ? 0.022 : 0.024;
        const amount = Math.min(totalBudget, Math.max(0.14, targets.length * perUnit));
        const rotateStart = splitMode === "chars" ? fromRotateX : Math.max(-50, fromRotateX * 0.65);

        gsap.set(targets, {
          opacity: 0,
          yPercent: fromYPercent,
          rotationX: rotateStart,
          transformOrigin: "50% 100%",
          transformPerspective: perspective,
          willChange: "transform, opacity"
        });

        const timeline = gsap.timeline({
          delay,
          ...(triggerOnScroll
            ? {
                scrollTrigger: {
                  trigger: container,
                  start,
                  once: true
                }
              }
            : {}),
          onComplete: () => {
            if (activeSplit?.isSplit) {
              activeSplit.revert();
            }
            if (isGradientText) {
              delete container.dataset.gradientSplit;
            }
          }
        });

        timeline.to(
          targets,
          {
            yPercent: 0,
            rotationX: 0,
            duration,
            ease,
            stagger: { amount, from: "start" },
            clearProps: "transform,willChange"
          },
          0
        );

        timeline.to(
          targets,
          {
            opacity: 1,
            duration: 0.1,
            ease: "power1.out",
            stagger: { amount, from: "start" },
            clearProps: "opacity"
          },
          0
        );
      }, containerRef);
    };

    runReveal();

    if (!revealed && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        if (!revealed && textEl.getClientRects().length > 0) {
          resizeObserver?.disconnect();
          runReveal();
        }
      });
      resizeObserver.observe(container);
    }

    return () => {
      resizeObserver?.disconnect();
      if (activeSplit?.isSplit) {
        activeSplit.revert();
      }
      delete container.dataset.gradientSplit;
      ctx?.revert();
    };
  }, [contentKey, replayKey, mode, duration, delay, stagger, ease, perspective, fromYPercent, fromRotateX, triggerOnScroll, start]);

  if (isCard || replayable) {
    return (
      <div
        ref={containerRef}
        data-no-reveal
        className={`${isCard ? "next-reveal--card" : "next-reveal flex flex-col items-center"} ${className}`.trim()}
      >
        <Component className="next-reveal__heading" {...props}>
          <span key={`${replayKey}-${contentKey}`} ref={textRef} className="next-reveal__text">
            {content}
          </span>
        </Component>
        {replayable ? (
          <button
            type="button"
            className="next-reveal__replay"
            onClick={() => setReplayKey((prev) => prev + 1)}
          >
            <span>{replayLabel}</span>
          </button>
        ) : null}
      </div>
    );
  }

  return (
    <Component
      ref={containerRef}
      data-no-reveal
      className={`next-reveal ${className}`.trim()}
      {...props}
    >
      <span key={`${replayKey}-${contentKey}`} ref={textRef} className="next-reveal__text">
        {content}
      </span>
    </Component>
  );
}

export function Text({
  as: Component = "span",
  scale = 400,
  weight = "regular",
  reveal = "none",
  delay = 0.16,
  duration = 0.95,
  stagger,
  ease = "expo.out",
  className = "",
  children,
  ...props
}) {
  const scaleClass = SCALE_CLASSES[scale] || SCALE_CLASSES[400];
  const weightClass = WEIGHT_CLASSES[weight] || WEIGHT_CLASSES.regular;
  const familyClass = /^h[1-6]$/.test(Component) || scale >= 700 ? "font-heading" : "font-body";
  const classes = `${familyClass} ${scaleClass} ${weightClass} ${className}`.trim();

  if (reveal !== "none") {
    const mode = reveal === "words" || reveal === "lines" ? reveal : "chars";
    return (
      <FlipTextReveal
        as={Component}
        mode={mode}
        delay={delay}
        duration={duration}
        stagger={stagger}
        ease={ease}
        className={classes}
        {...props}
      >
        {children}
      </FlipTextReveal>
    );
  }

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}

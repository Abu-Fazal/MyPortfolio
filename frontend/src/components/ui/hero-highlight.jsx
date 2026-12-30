"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import clsx from "clsx";
import { motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion } from "motion/react";
import { twMerge } from "tailwind-merge";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const cn = (...inputs) => twMerge(clsx(inputs));

const DOT_PATTERNS = {
  light: {
    default: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16' fill='none'%3E%3Ccircle fill='%23d4d4d8' id='pattern-circle' cx='10' cy='10' r='2.5'%3E%3C/circle%3E%3C/svg%3E")`,
    hover: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16' fill='none'%3E%3Ccircle fill='%23c2410c' id='pattern-circle' cx='10' cy='10' r='2.5'%3E%3C/circle%3E%3C/svg%3E")`
  },
  dark: {
    default: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16' fill='none'%3E%3Ccircle fill='%2330303b' id='pattern-circle' cx='10' cy='10' r='2.5'%3E%3C/circle%3E%3C/svg%3E")`,
    hover: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16' fill='none'%3E%3Ccircle fill='%23ffb057' id='pattern-circle' cx='10' cy='10' r='2.5'%3E%3C/circle%3E%3C/svg%3E")`
  }
};

export const HeroHighlight = ({
  children,
  className,
  containerClassName
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const reducedMotion = useReducedMotion();

  const maskImage = useMotionTemplate`
    radial-gradient(
      200px circle at ${mouseX}px ${mouseY}px,
      black 0%,
      transparent 100%
    )
  `;

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    if (!currentTarget || reducedMotion) return;
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={cn(
        "group relative flex w-full items-center justify-center bg-bg-subtle dark:bg-bg",
        containerClassName
      )}
      onMouseMove={handleMouseMove}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 dark:hidden"
        style={{ backgroundImage: DOT_PATTERNS.light.default }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{ backgroundImage: DOT_PATTERNS.dark.default }}
      />
      {!reducedMotion ? (
        <>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 dark:hidden"
            style={{
              backgroundImage: DOT_PATTERNS.light.hover,
              WebkitMaskImage: maskImage,
              maskImage
            }}
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden opacity-0 transition duration-300 group-hover:opacity-100 dark:block"
            style={{
              backgroundImage: DOT_PATTERNS.dark.hover,
              WebkitMaskImage: maskImage,
              maskImage
            }}
          />
        </>
      ) : null}

      <div className={cn("relative z-20", className)}>{children}</div>
    </div>
  );
};

export const Highlight = ({
  children,
  className,
  loop = true,
  delay = 0.3,
  duration = 4.2,
  pauseDuration = 1.5,
  lineByLine = false,
  lineDuration = 0.65,
  holdDuration = 1.7
}) => {
  const ref = useRef(null);
  const textRef = useRef(null);
  const [lineRects, setLineRects] = useState([]);
  const inView = useInView(ref, { amount: 0.2 });
  const reducedMotion = useReducedMotion();

  useBrowserLayoutEffect(() => {
    if (!lineByLine || typeof window === "undefined") return undefined;

    const wrapper = ref.current;
    const textEl = textRef.current;
    if (!wrapper || !textEl) return undefined;

    let alive = true;
    let rafId = 0;

    const measure = () => {
      if (!alive || !textEl.isConnected) return;
      const anchor = wrapper.offsetParent || wrapper.parentElement;
      if (!anchor) return;

      const anchorRect = anchor.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(textEl);
      const rawRects = Array.from(range.getClientRects()).filter(
        (rect) => rect.width > 1 && rect.height > 1
      );

      const merged = [];
      for (const rect of rawRects) {
        const midY = rect.top + rect.height / 2;
        const existing = merged.find(
          (item) => Math.abs(item.midY - midY) < Math.min(item.height, rect.height) * 0.55
        );
        if (existing) {
          existing.left = Math.min(existing.left, rect.left);
          existing.right = Math.max(existing.right, rect.right);
          existing.top = Math.min(existing.top, rect.top);
          existing.bottom = Math.max(existing.bottom, rect.bottom);
          existing.width = existing.right - existing.left;
          existing.height = existing.bottom - existing.top;
          existing.midY = (existing.top + existing.bottom) / 2;
        } else {
          merged.push({
            left: rect.left,
            right: rect.right,
            top: rect.top,
            bottom: rect.bottom,
            width: rect.width,
            height: rect.height,
            midY
          });
        }
      }

      merged.sort((a, b) => a.top - b.top);

      const nextRects = merged.map((rect) => ({
        left: Math.round(rect.left - anchorRect.left - 6),
        top: Math.round(rect.top - anchorRect.top - 3),
        width: Math.round(rect.width + 12),
        height: Math.round(rect.height + 6)
      }));

      setLineRects((prev) => {
        if (
          prev.length === nextRects.length &&
          prev.every(
            (item, idx) =>
              Math.abs(item.left - nextRects[idx].left) <= 1 &&
              Math.abs(item.top - nextRects[idx].top) <= 1 &&
              Math.abs(item.width - nextRects[idx].width) <= 1 &&
              Math.abs(item.height - nextRects[idx].height) <= 1
          )
        ) {
          return prev;
        }
        return nextRects;
      });
    };

    const scheduleMeasure = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(measure);
    };

    measure();

    const observeTarget = wrapper.offsetParent || wrapper.parentElement || document.documentElement;
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(scheduleMeasure) : null;
    resizeObserver?.observe(observeTarget);
    window.addEventListener("resize", scheduleMeasure, { passive: true });
    document.fonts?.ready?.then(() => {
      if (alive) scheduleMeasure();
    });

    return () => {
      alive = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
    };
  }, [lineByLine, children]);

  if (lineByLine) {
    const lineCount = lineRects.length;
    const sweepTotal = lineCount * lineDuration;
    const fadeOutTime = 0.45;
    const totalDuration = Math.max(0.1, sweepTotal + holdDuration + fadeOutTime);
    const tHoldEnd = (sweepTotal + holdDuration) / totalDuration;

    return (
      <span ref={ref} className="inline">
        <span aria-hidden="true" className="pointer-events-none">
          {lineRects.map((rect, index) => {
            const boxStyle = {
              left: `${rect.left}px`,
              top: `${rect.top}px`,
              width: `${rect.width}px`,
              height: `${rect.height}px`,
              transformOrigin: "left center",
              backgroundSize: "100% 100%",
              backgroundRepeat: "no-repeat"
            };

            if (reducedMotion) {
              return (
                <span
                  key={index}
                  style={boxStyle}
                  className={cn(
                    "theme-text-highlight pointer-events-none absolute z-0 rounded-[3px]",
                    className
                  )}
                />
              );
            }

            if (loop) {
              const tStart = (index * lineDuration) / totalDuration;
              const tEnd = ((index + 1) * lineDuration) / totalDuration;
              const isFirst = index === 0;

              return (
                <motion.span
                  key={`${lineCount}-${index}`}
                  style={boxStyle}
                  initial={{ scaleX: 0, opacity: 1 }}
                  animate={
                    inView
                      ? isFirst
                        ? { scaleX: [0, 1, 1, 1], opacity: [1, 1, 1, 0] }
                        : { scaleX: [0, 0, 1, 1, 1], opacity: [1, 1, 1, 1, 0] }
                      : { scaleX: 0, opacity: 1 }
                  }
                  transition={
                    inView
                      ? {
                          duration: totalDuration,
                          times: isFirst ? [0, tEnd, tHoldEnd, 1] : [0, tStart, tEnd, tHoldEnd, 1],
                          ease: "easeInOut",
                          delay,
                          repeat: Infinity,
                          repeatDelay: pauseDuration
                        }
                      : { duration: 0.2 }
                  }
                  className={cn(
                    "theme-text-highlight pointer-events-none absolute z-0 rounded-[3px]",
                    className
                  )}
                />
              );
            }

            return (
              <motion.span
                key={`${lineCount}-${index}`}
                style={boxStyle}
                initial={{ scaleX: 0, opacity: 1 }}
                animate={inView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 1 }}
                transition={{
                  duration: lineDuration,
                  delay: inView ? delay + index * lineDuration : 0,
                  ease: "easeInOut"
                }}
                className={cn(
                  "theme-text-highlight pointer-events-none absolute z-0 rounded-[3px]",
                  className
                )}
              />
            );
          })}
        </span>
        <span ref={textRef} className="relative z-[1]">
          {children}
        </span>
      </span>
    );
  }

  if (reducedMotion) {
    return (
      <span
        style={{
          backgroundSize: "100% 100%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "left center",
          display: "inline"
        }}
        className={cn(
          "theme-text-highlight relative -mx-1.5 rounded-[3px] px-1.5 py-1",
          className
        )}
      >
        {children}
      </span>
    );
  }

  return (
    <motion.span
      ref={ref}
      initial={{ backgroundSize: "0% 100%" }}
      animate={
        inView
          ? loop
            ? { backgroundSize: ["0% 100%", "100% 100%", "100% 100%", "0% 100%"] }
            : { backgroundSize: "100% 100%" }
          : { backgroundSize: "0% 100%" }
      }
      transition={
        inView
          ? loop
            ? {
                duration,
                times: [0, 0.36, 0.72, 1],
                ease: "easeInOut",
                delay,
                repeat: Infinity,
                repeatDelay: pauseDuration
              }
            : {
                duration: 1.6,
                ease: "linear",
                delay
              }
          : { duration: 0.2 }
      }
      style={{
        backgroundRepeat: "no-repeat",
        backgroundPosition: "left center",
        display: "inline"
      }}
      className={cn(
        "theme-text-highlight relative -mx-1.5 rounded-[3px] px-1.5 py-1",
        className
      )}
    >
      {children}
    </motion.span>
  );
};

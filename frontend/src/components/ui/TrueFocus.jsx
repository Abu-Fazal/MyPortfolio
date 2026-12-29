"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import "./TrueFocus.css";

const CORNERS = ["top-left", "top-right", "bottom-left", "bottom-right"];
const SMOOTH_EASE = [0.65, 0, 0.35, 1];
const SMOOTH_CSS = "cubic-bezier(0.65, 0, 0.35, 1)";
const SPRING_CSS = "cubic-bezier(0.34, 1.56, 0.64, 1)";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const TrueFocus = ({
  sentence = "True Focus",
  separator = " ",
  items = null,
  manualMode = false,
  focusStyle = "brackets",
  order = "sequential",
  easing = "smooth",
  blurAmount = 5,
  focusScale = 1,
  borderColor = "var(--accent)",
  highlightColor,
  glowColor = "var(--accent-2)",
  animationDuration = 0.5,
  pauseBetweenAnimations = 1,
  cornerSize = 14,
  borderWidth = 2.5,
  frameGap = 8,
  unfocusedOpacity = 0.72,
  className = "",
  wordClassName = ""
}) => {
  const entries = Array.isArray(items) && items.length > 0
    ? items
    : sentence
        .split(separator)
        .filter((word) => word.trim() !== "")
        .map((word) => ({ title: word }));

  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focusRect, setFocusRect] = useState(null);
  const containerRef = useRef(null);
  const wordRefs = useRef([]);
  const inView = useInView(containerRef, { amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : animationDuration;
  const activeIndex = entries.length ? currentIndex % entries.length : -1;
  const spring = easing === "spring" && !reduceMotion;
  const transition = spring
    ? { type: "spring", visualDuration: duration, bounce: 0.38 }
    : { duration, ease: SMOOTH_EASE };

  useEffect(() => {
    if (manualMode || paused || !inView || entries.length < 2) return undefined;
    const interval = window.setInterval(
      () => {
        const roll = Math.random();
        setCurrentIndex((prev) => {
          const current = prev % entries.length;
          if (order !== "random") return (current + 1) % entries.length;
          const next = Math.floor(roll * (entries.length - 1));
          return next >= current ? next + 1 : next;
        });
      },
      (animationDuration + pauseBetweenAnimations) * 1000
    );
    return () => window.clearInterval(interval);
  }, [manualMode, paused, inView, animationDuration, pauseBetweenAnimations, entries.length, order]);

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    const word = wordRefs.current[activeIndex];
    if (!container || !word) return undefined;

    const measure = () => {
      const next = {
        x: word.offsetLeft,
        y: word.offsetTop,
        width: word.offsetWidth,
        height: word.offsetHeight
      };
      setFocusRect((prev) =>
        prev &&
        prev.x === next.x &&
        prev.y === next.y &&
        prev.width === next.width &&
        prev.height === next.height
          ? prev
          : next
      );
    };

    measure();
    if (typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    wordRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [activeIndex, sentence, separator, entries.length]);

  const frame = focusRect && {
    x: focusRect.x - (focusRect.width * (focusScale - 1)) / 2,
    y: focusRect.y - (focusRect.height * (focusScale - 1)) / 2,
    width: focusRect.width * focusScale,
    height: focusRect.height * focusScale
  };

  const corners = frame && {
    "top-left": { x: frame.x - frameGap, y: frame.y - frameGap },
    "top-right": { x: frame.x + frame.width + frameGap - cornerSize, y: frame.y - frameGap },
    "bottom-left": { x: frame.x - frameGap, y: frame.y + frame.height + frameGap - cornerSize },
    "bottom-right": {
      x: frame.x + frame.width + frameGap - cornerSize,
      y: frame.y + frame.height + frameGap - cornerSize
    }
  };

  const shapes = frame && {
    box: {
      x: frame.x - frameGap,
      y: frame.y - frameGap,
      width: frame.width + frameGap * 2,
      height: frame.height + frameGap * 2
    },
    underline: {
      x: frame.x,
      y: frame.y + frame.height + frameGap * 0.4,
      width: frame.width,
      height: borderWidth
    },
    highlight: {
      x: frame.x - frame.height * 0.14,
      y: frame.y + frame.height * 0.04,
      width: frame.width + frame.height * 0.28,
      height: frame.height * 0.92
    }
  };

  const frameStyle = {
    "--border-color": borderColor,
    "--highlight-color": `color-mix(in srgb, ${highlightColor ?? borderColor} 24%, transparent)`,
    "--glow-color": glowColor,
    "--corner-size": `${cornerSize}px`,
    "--border-width": `${borderWidth}px`
  };

  return (
    <div
      className={`focus-container ${items ? "focus-container--grid" : ""} ${className}`.trim()}
      ref={containerRef}
      style={frameStyle}
      onMouseLeave={() => setPaused(false)}
    >
      {focusStyle === "highlight" && shapes ? (
        <motion.span
          className="focus-highlight"
          aria-hidden="true"
          initial={{ ...shapes.highlight, opacity: 0 }}
          animate={{ ...shapes.highlight, opacity: 1 }}
          transition={transition}
        />
      ) : null}

      {entries.map((entry, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={entry.subtitle ? `${entry.title}-${entry.subtitle}` : `${entry.title}-${index}`}
            ref={(el) => {
              wordRefs.current[index] = el;
            }}
            data-no-cursor-ring=""
            className={`focus-word ${items ? "focus-word--item" : ""} ${manualMode ? "manual" : ""} ${isActive ? "active" : ""} ${wordClassName}`.trim()}
            style={{
              filter: reduceMotion ? "none" : `blur(${isActive ? 0 : blurAmount}px)`,
              opacity: reduceMotion || isActive ? 1 : unfocusedOpacity,
              transform: !reduceMotion && focusScale !== 1 ? `scale(${isActive ? focusScale : 1})` : undefined,
              transition: `filter ${duration}s ease, opacity ${duration}s ease, transform ${duration}s ${spring ? SPRING_CSS : SMOOTH_CSS}`
            }}
            onMouseEnter={() => {
              setPaused(true);
              setCurrentIndex(index);
            }}
            onClick={() => setCurrentIndex(index)}
          >
            {items ? (
              <>
                <div className="font-serif text-lg font-semibold text-accent">{entry.title}</div>
                {entry.subtitle ? (
                  <div className="mt-1 font-code-sm uppercase text-text-secondary">{entry.subtitle}</div>
                ) : null}
              </>
            ) : (
              entry.title
            )}
          </div>
        );
      })}

      {shapes && corners && focusStyle !== "highlight" ? (
        <div className="focus-frame" aria-hidden="true">
          {focusStyle === "box" ? (
            <motion.span
              className="focus-box"
              initial={{ ...shapes.box, opacity: 0 }}
              animate={{ ...shapes.box, opacity: 1 }}
              transition={transition}
            />
          ) : null}
          {focusStyle === "underline" ? (
            <motion.span
              className="focus-underline"
              initial={{ ...shapes.underline, opacity: 0 }}
              animate={{ ...shapes.underline, opacity: 1 }}
              transition={transition}
            />
          ) : null}
          {focusStyle !== "box" &&
            focusStyle !== "underline" &&
            CORNERS.map((corner) => (
              <motion.span
                key={corner}
                className={`corner ${corner}`}
                initial={{ ...corners[corner], opacity: 0 }}
                animate={{ ...corners[corner], opacity: 1 }}
                transition={transition}
              />
            ))}
        </div>
      ) : null}
    </div>
  );
};

export default TrueFocus;

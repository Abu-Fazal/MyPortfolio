"use client";

import React, { useRef } from "react";
import clsx from "clsx";
import { motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion } from "motion/react";
import { twMerge } from "tailwind-merge";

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
  pauseDuration = 1.5
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.2 });
  const reducedMotion = useReducedMotion();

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
          "theme-text-highlight relative rounded-md px-1.5 py-0.5 font-semibold text-text",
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
        "theme-text-highlight relative rounded-md px-1.5 py-0.5 font-semibold text-text",
        className
      )}
    >
      {children}
    </motion.span>
  );
};

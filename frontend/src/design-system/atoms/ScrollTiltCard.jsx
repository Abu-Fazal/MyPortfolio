import React, { useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Global reusable card wrapper that applies:
 * 1. GSAP ScrollTrigger scroll-reveal animation (opacity + y + scale)
 * 2. Tilt-on-hover via CSS custom properties (same as .tilt-card in tailwind.css)
 * 3. data-no-reveal so PublicPageTemplate's useAnimatedContent skips it
 *
 * Usage:
 *   <ScrollTiltCard className="p-6 border rounded-xl">
 *     <article>...</article>
 *   </ScrollTiltCard>
 */
export function ScrollTiltCard({
  children,
  className = "",
  maxTilt = 26,
  shine = 0.3,
  duration = 0.85,
  delay = 0,
  onPointerMove,
  onPointerLeave,
  onPointerCancel,
  ...props
}) {
  const cardRef = useRef(null);

  // ---- Scroll reveal (GSAP ScrollTrigger) ----
  useBrowserLayoutEffect(() => {
    if (typeof window === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    gsap.registerPlugin(ScrollTrigger);

    const card = cardRef.current;
    if (!card) return undefined;

    gsap.set(card, {
      opacity: 0,
      y: 40,
      scale: 0.94
    });

    const scrollAnim = gsap.to(card, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration,
      delay,
      ease: "expo.out",
      scrollTrigger: {
        trigger: card,
        start: "top 82%",
        once: true
      }
    });

    return () => scrollAnim.kill();
  }, [duration, delay]);

  // ---- Tilt on hover ----
  const handlePointerMove = useCallback(
    (event) => {
      if (event.pointerType === "touch") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const card = event.currentTarget;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      card.dataset.tiltActive = "true";
      card.style.setProperty("--tilt-x", `${(0.5 - y) * 2 * maxTilt}deg`);
      card.style.setProperty("--tilt-y", `${(x - 0.5) * 2 * maxTilt}deg`);
      card.style.setProperty("--tilt-light-x", `${x * 100}%`);
      card.style.setProperty("--tilt-light-y", `${y * 100}%`);
      onPointerMove?.(event);
    },
    [maxTilt, onPointerMove]
  );

  const handleReset = useCallback(
    (event) => {
      const card = event.currentTarget;
      card.removeAttribute("data-tilt-active");
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      onPointerLeave?.(event);
    },
    [onPointerLeave]
  );

  const handleCancel = useCallback(
    (event) => {
      const card = event.currentTarget;
      card.removeAttribute("data-tilt-active");
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      onPointerCancel?.(event);
    },
    [onPointerCancel]
  );

  return (
    <article
      ref={cardRef}
      className={`scroll-tilt-card tilt-card ${className}`.trim()}
      data-no-reveal
      style={{ "--tilt-shine": Math.min(1, Math.max(0, shine)), ...props.style }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handleReset}
      onPointerCancel={handleCancel}
      {...props}
    >
      {children}
    </article>
  );
}
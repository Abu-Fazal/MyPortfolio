import React from "react";

const DESKTOP_QUERY = "(min-width: 1024px)";

function isDesktopViewport() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(DESKTOP_QUERY).matches
  );
}

/**
 * Global tilt-on-hover atom (desktop-only).
 * Applies a pointer-driven 3D tilt to any single React element on desktop;
 * tablet and mobile keep the element static with no hover animation.
 */
export function TiltCard({ children, maxTilt = 26 }) {
  if (!React.isValidElement(children)) return children;

  function move(event) {
    if (
      event.pointerType === "touch" ||
      !isDesktopViewport() ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    card.dataset.tiltActive = "true";
    card.style.setProperty("--tilt-x", `${(0.5 - y) * 2 * maxTilt}deg`);
    card.style.setProperty("--tilt-y", `${(x - 0.5) * 2 * maxTilt}deg`);
  }

  function reset(event) {
    const card = event.currentTarget;
    card.removeAttribute("data-tilt-active");
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  }

  return React.cloneElement(children, {
    className: `${children.props.className || ""} tilt-card`.trim(),
    onPointerMove: (event) => { children.props.onPointerMove?.(event); move(event); },
    onPointerLeave: (event) => { children.props.onPointerLeave?.(event); reset(event); },
    onPointerCancel: (event) => { children.props.onPointerCancel?.(event); reset(event); }
  });
}

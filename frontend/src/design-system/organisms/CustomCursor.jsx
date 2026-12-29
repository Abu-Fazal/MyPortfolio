import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const INTERACTIVE_SELECTOR =
  "a, button, input, textarea, select, [role='button'], [data-cursor-target]";

function isInteractiveNode(node) {
  if (!(node instanceof Element)) return false;
  const selection = node.closest("[data-element-selection]")?.dataset.elementSelection;
  if (selection === "none") return false;
  const rawTarget = node.closest(INTERACTIVE_SELECTOR);
  if (!rawTarget || rawTarget.closest("[data-no-cursor-ring], .theme-cta-btn")) return false;
  return true;
}

/**
 * Pure GPU transform-only custom cursor modeled after Cuberto's MouseFollower:
 * zero width/height mutations, zero getBoundingClientRect() during scroll,
 * velocity micro-skewing, and automatic will-change: auto sleep when idle.
 */
export function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return undefined;

    document.documentElement.classList.add("custom-cursor-enabled");

    let visible = false;
    let hoveringInteractive = false;
    let pointerX = -100;
    let pointerY = -100;
    let dotX = -100;
    let dotY = -100;
    let ringX = -100;
    let ringY = -100;
    let ringScale = 1;
    let needsRender = false;
    let layerActive = false;

    const setLayerActive = (active) => {
      if (layerActive === active) return;
      layerActive = active;
      const value = active ? "transform" : "auto";
      ring.style.willChange = value;
      dot.style.willChange = value;
    };

    const updateHoverState = (node) => {
      const nextHover = isInteractiveNode(node);
      if (nextHover === hoveringInteractive) return;
      hoveringInteractive = nextHover;
      ring.classList.toggle("custom-cursor-ring--target", nextHover);
      needsRender = true;
    };

    const onPointerMove = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!visible) {
        visible = true;
        dotX = pointerX;
        dotY = pointerY;
        ringX = pointerX;
        ringY = pointerY;
        ring.classList.add("custom-cursor-ring--visible");
        dot.classList.add("custom-cursor-dot--visible");
      }
      updateHoverState(event.target);
      needsRender = true;
    };

    const onPointerOver = (event) => {
      if (!visible) return;
      updateHoverState(event.target);
    };

    const hideCursor = () => {
      visible = false;
      needsRender = false;
      hoveringInteractive = false;
      setLayerActive(false);
      ring.classList.remove("custom-cursor-ring--visible", "custom-cursor-ring--target");
      dot.classList.remove("custom-cursor-dot--visible");
    };

    const onTick = (_time, deltaTime) => {
      if (!visible || !needsRender) return;
      setLayerActive(true);

      const dt = Math.min(0.05, Math.max(0.001, (deltaTime || 16.67) / 1000));
      const dotAlpha = 1 - Math.exp(-34 * dt);
      const ringAlpha = 1 - Math.exp(-12 * dt);
      const scaleAlpha = 1 - Math.exp(-14 * dt);

      const prevRingX = ringX;
      const prevRingY = ringY;

      dotX += (pointerX - dotX) * dotAlpha;
      dotY += (pointerY - dotY) * dotAlpha;
      ringX += (pointerX - ringX) * ringAlpha;
      ringY += (pointerY - ringY) * ringAlpha;

      const targetScale = hoveringInteractive ? 1.48 : 1;
      ringScale += (targetScale - ringScale) * scaleAlpha;

      const vx = ringX - prevRingX;
      const vy = ringY - prevRingY;
      const speed = Math.hypot(vx, vy);
      const skew = hoveringInteractive ? 0 : Math.min(0.14, speed * 0.006);

      dot.style.transform = `translate3d(${dotX.toFixed(2)}px, ${dotY.toFixed(2)}px, 0)`;

      if (skew > 0.004) {
        const angle = (Math.atan2(vy, vx) * 180) / Math.PI;
        const sx = (ringScale * (1 + skew)).toFixed(3);
        const sy = (ringScale * (1 - skew)).toFixed(3);
        ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) rotate(${angle.toFixed(1)}deg) scale(${sx}, ${sy})`;
      } else {
        const s = ringScale.toFixed(3);
        ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) scale(${s})`;
      }

      const settled =
        Math.abs(pointerX - dotX) < 0.06 &&
        Math.abs(pointerY - dotY) < 0.06 &&
        Math.abs(pointerX - ringX) < 0.06 &&
        Math.abs(pointerY - ringY) < 0.06 &&
        Math.abs(targetScale - ringScale) < 0.004;

      if (settled) {
        dotX = pointerX;
        dotY = pointerY;
        ringX = pointerX;
        ringY = pointerY;
        ringScale = targetScale;
        dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${ringScale})`;
        needsRender = false;
        setLayerActive(false);
      }
    };

    gsap.ticker.add(onTick);
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("pointerleave", hideCursor);
    window.addEventListener("blur", hideCursor);

    return () => {
      gsap.ticker.remove(onTick);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
      document.documentElement.classList.remove("custom-cursor-enabled");
    };
  }, []);

  return (
    <>
      <style>{`
        html.custom-cursor-enabled,html.custom-cursor-enabled *{cursor:none!important}
        .custom-cursor-ring,.custom-cursor-dot{position:fixed;left:0;top:0;z-index:10000;pointer-events:none;contain:layout style size}
        .custom-cursor-ring{width:40px;height:40px;margin:-20px 0 0 -20px;border:1px solid var(--color-primary);border-radius:9999px;opacity:0;transform:translate3d(-100px,-100px,0);transition:opacity .24s cubic-bezier(.16,1,.3,1),background-color .35s cubic-bezier(.16,1,.3,1),border-color .35s cubic-bezier(.16,1,.3,1)}
        .custom-cursor-ring--visible{opacity:1}
        .custom-cursor-ring--target{background:color-mix(in srgb,var(--color-primary) 12%,transparent)}
        .custom-cursor-dot{width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;opacity:0;background:var(--color-secondary);transform:translate3d(-100px,-100px,0);transition:opacity .16s ease}
        .custom-cursor-dot--visible{opacity:1}
        @media (pointer:coarse),(prefers-reduced-motion:reduce){.custom-cursor-ring,.custom-cursor-dot{display:none}html.custom-cursor-enabled,html.custom-cursor-enabled *{cursor:auto!important}}
      `}</style>
      <span className="custom-cursor-ring" ref={ringRef} aria-hidden="true" />
      <span className="custom-cursor-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
}

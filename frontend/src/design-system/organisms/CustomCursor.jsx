import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR = "a, button, input, textarea, select, [role='button'], [data-cursor-target]";

export function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    const ring = ringRef.current;
    const dot = dotRef.current;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let activeTarget = null;

    document.documentElement.classList.add("custom-cursor-enabled");

    const updateCursor = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const element = document.elementFromPoint(pointerX, pointerY);
        const selection = element?.closest?.("[data-element-selection]")?.dataset.elementSelection;
        const rawTarget = selection === "none" ? null : element?.closest?.(INTERACTIVE_SELECTOR);
        const target = rawTarget?.closest?.("[data-no-cursor-ring], .theme-cta-btn") ? null : rawTarget;
        dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
        ring.classList.add("custom-cursor-ring--visible");

        if (target) {
          const rect = target.getBoundingClientRect();
          const padding = 7;
          activeTarget = target;
          ring.style.width = `${Math.max(34, rect.width + padding * 2)}px`;
          ring.style.height = `${Math.max(34, rect.height + padding * 2)}px`;
          ring.style.transform = `translate3d(${rect.left - padding}px, ${rect.top - padding}px, 0)`;
          ring.classList.add("custom-cursor-ring--target");
        } else {
          activeTarget = null;
          ring.style.width = "42px";
          ring.style.height = "42px";
          ring.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
          ring.classList.remove("custom-cursor-ring--target");
        }
        frame = 0;
      });
    };

    const hideCursor = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      ring.classList.remove("custom-cursor-ring--visible");
      ring.classList.remove("custom-cursor-ring--target");
      activeTarget = null;
    };

    document.addEventListener("pointermove", updateCursor, { passive: true });
    document.addEventListener("pointerleave", hideCursor);
    window.addEventListener("blur", hideCursor);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", updateCursor);
      document.removeEventListener("pointerleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
      document.documentElement.classList.remove("custom-cursor-enabled");
      void activeTarget;
    };
  }, []);

  return (
    <>
      <style>{`
        html.custom-cursor-enabled,html.custom-cursor-enabled *{cursor:none!important}
        .custom-cursor-ring,.custom-cursor-dot{position:fixed;left:0;top:0;z-index:10000;pointer-events:none}
        .custom-cursor-ring{width:42px;height:42px;border:1px solid var(--color-primary,#665BCB);border-radius:9999px;opacity:0;transform:translate3d(-100px,-100px,0);transition:width .24s cubic-bezier(.2,.8,.2,1),height .24s cubic-bezier(.2,.8,.2,1),transform .13s ease-out,opacity .16s ease,background-color .2s ease,border-radius .2s ease;will-change:width,height,transform}
        .custom-cursor-ring--visible{opacity:1}
        .custom-cursor-ring--target{border-radius:12px;background:color-mix(in srgb,var(--color-primary,#665BCB) 8%,transparent)}
        .custom-cursor-dot{width:6px;height:6px;margin:-3px;border-radius:50%;background:var(--color-secondary,#367F83);transition:transform .045s linear}
        @media (pointer:coarse),(prefers-reduced-motion:reduce){.custom-cursor-ring,.custom-cursor-dot{display:none}html.custom-cursor-enabled,html.custom-cursor-enabled *{cursor:auto!important}}
      `}</style>
      <span className="custom-cursor-ring" ref={ringRef} aria-hidden="true" />
      <span className="custom-cursor-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
}

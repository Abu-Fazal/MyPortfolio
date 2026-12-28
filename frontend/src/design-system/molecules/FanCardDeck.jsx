import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { TiltCard } from "../atoms/TiltCard.jsx";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const CARD_WIDTH = 330;
const CARD_HEIGHT = 460;
const ARC_Y = 18;
const ARC_ROTATE = 6;
const ROTATION_PATTERN = [1, 0.5, -0.3, -1, 0.2, 0.75, -0.6, 0.35, -0.85, 0.1];
const HOVER_SCALE = 1.05;
const SCALE_DAMPING_RATIO = 0.6;
const REVEAL_DELAY = 0.15;
const REVEAL_STAGGER = 0.1;
const STACK_BREAKPOINT = 820;
const DESKTOP_QUERY = "(min-width: 1024px)";
const ORIGIN = { x: 0, y: 0, rotate: 0 };

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function isDesktopViewport() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(DESKTOP_QUERY).matches
  );
}

function getLayout(width, count, desktop) {
  const half = (count - 1) / 2;
  const radius = Math.max(1, half);
  const spacing = clamp((width - CARD_WIDTH) / (2 * radius) - 40, 120, 300);
  const push = clamp((width - CARD_WIDTH - 2 * radius * spacing) / 2 + 60, 40, 120);
  return {
    slots: Array.from({ length: count }, (_, index) => ({
      x: (index - half) * spacing,
      y: ARC_Y * ((index - half) / radius) ** 2,
      rotate: ARC_ROTATE * ROTATION_PATTERN[index % ROTATION_PATTERN.length]
    })),
    push,
    stacked: !desktop || width < STACK_BREAKPOINT
  };
}

function springStep(position, velocity, target, stiffness, damping, delta) {
  const nextVelocity = velocity + ((target - position) * stiffness - velocity * damping) * delta;
  return [position + nextVelocity * delta, nextVelocity];
}

function getTarget(layout, index, activeIndex, revealed) {
  const slot = layout.stacked ? ORIGIN : layout.slots[index];
  const base = { ...slot, scale: revealed ? 1 : 0 };
  if (activeIndex < 0 || !revealed) return base;
  if (index === activeIndex) {
    return { ...base, y: slot.y - CARD_HEIGHT * 0.04, rotate: 0, scale: HOVER_SCALE };
  }
  return { ...base, x: slot.x + Math.sign(index - activeIndex) * layout.push };
}

function getTransform(layout, state) {
  const scale = Math.max(0, state.scale).toFixed(4);
  if (layout.stacked) return `scale(${scale})`;
  return `translate(-50%, -50%) translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0) rotate(${state.rotate.toFixed(3)}deg) scale(${scale})`;
}

/**
 * Global reusable fan-deck card animation.
 * Desktop-only: scroll-triggered spring reveal + pointer-driven fan/lift hover
 * physics ported 1:1 from the reference card deck.
 * Tablet and mobile render plain, static, responsive cards with no animation.
 */
export function FanCardDeck({ children, className = "", cardClassName = "", plain = false, tilt = true }) {
  const rootRef = useRef(null);
  const cardRefs = useRef([]);
  const kickRef = useRef(() => {});
  const [width, setWidth] = useState(1200);
  const [desktop, setDesktop] = useState(isDesktopViewport);
  const cardItems = React.Children.toArray(children);
  const count = cardItems.length;
  const layout = getLayout(width, count, desktop);
  const animated = !layout.stacked;
  const layoutRef = useRef(layout);
  layoutRef.current = layout;
  const animatedRef = useRef(animated);
  animatedRef.current = animated;

  useBrowserLayoutEffect(() => {
    if (rootRef.current) setWidth(rootRef.current.getBoundingClientRect().width);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined;
    const mediaQuery = window.matchMedia(DESKTOP_QUERY);
    const handleChange = (event) => setDesktop(event.matches);
    setDesktop(mediaQuery.matches);
    if (mediaQuery.addEventListener) mediaQuery.addEventListener("change", handleChange);
    else mediaQuery.addListener(handleChange);
    return () => {
      if (mediaQuery.removeEventListener) mediaQuery.removeEventListener("change", handleChange);
      else mediaQuery.removeListener(handleChange);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const resizeObserver = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width);
      if (animatedRef.current) kickRef.current();
    });
    resizeObserver.observe(root);

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    if (!animated) {
      cardRefs.current.forEach((node) => {
        if (!node) return;
        node.style.transform = "";
        node.style.zIndex = "";
        node.removeAttribute("data-active");
      });
      return undefined;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const states = [];
    const motion = { hovered: -1, time: 0, layer: -2, started: reduced };
    let frame = 0;
    let lastTime = performance.now();
    let alive = true;

    const getState = (index) => {
      if (!states[index]) {
        const slot = layoutRef.current.slots[index] ?? ORIGIN;
        states[index] = { ...slot, scale: reduced ? 1 : 0, vx: 0, vy: 0, vr: 0, vs: 0 };
      }
      return states[index];
    };

    const stepCard = (index, delta, substeps) => {
      const currentLayout = layoutRef.current;
      const revealed = reduced || (motion.started && motion.time >= REVEAL_DELAY + index * REVEAL_STAGGER);
      const target = getTarget(currentLayout, index, currentLayout.stacked ? -1 : motion.hovered, revealed);
      const state = getState(index);
      const translateStiffness = 210;
      const translateDamping = 2 * (reduced ? 1 : 0.72) * Math.sqrt(translateStiffness);
      const scaleStiffness = 170;
      const scaleDamping = 2 * (1 - 0.85 * SCALE_DAMPING_RATIO) * Math.sqrt(scaleStiffness);

      for (let step = 0; step < substeps; step += 1) {
        [state.x, state.vx] = springStep(state.x, state.vx, target.x, translateStiffness, translateDamping, delta);
        [state.y, state.vy] = springStep(state.y, state.vy, target.y, translateStiffness, translateDamping, delta);
        [state.rotate, state.vr] = springStep(state.rotate, state.vr, target.rotate, translateStiffness, translateDamping, delta);
        if (reduced) {
          state.scale = target.scale;
          state.vs = 0;
        } else {
          [state.scale, state.vs] = springStep(state.scale, state.vs, target.scale, scaleStiffness, scaleDamping, delta);
        }
      }

      if (!motion.started) {
        Object.assign(state, { x: target.x, y: target.y, rotate: target.rotate, vx: 0, vy: 0, vr: 0 });
      }

      return (
        Math.abs(state.vx) +
        Math.abs(state.vy) +
        Math.abs(state.vr) +
        Math.abs(state.vs) * 100 +
        Math.abs(target.x - state.x) +
        Math.abs(target.y - state.y) +
        Math.abs(target.rotate - state.rotate) +
        Math.abs(target.scale - state.scale) * 100 +
        (revealed ? 0 : 1)
      );
    };

    const syncLayer = (activeIndex) => {
      if (motion.layer === activeIndex) return;
      motion.layer = activeIndex;
      cardRefs.current.forEach((node, index) => {
        if (!node) return;
        node.style.zIndex = String(index === activeIndex ? cardRefs.current.length + 1 : index + 1);
        node.toggleAttribute("data-active", index === activeIndex);
      });
    };

    const animate = (time) => {
      frame = 0;
      if (!alive) return;
      const currentLayout = layoutRef.current;
      const delta = clamp((time - lastTime) / 1000, 1 / 240, 1 / 30);
      lastTime = time;
      if (motion.started) motion.time += delta;
      const substeps = Math.ceil(delta * 240);
      let energy = 0;

      cardRefs.current.forEach((node, index) => {
        if (!node) return;
        energy += stepCard(index, delta / substeps, substeps);
        node.style.transform = getTransform(currentLayout, getState(index));
      });
      syncLayer(currentLayout.stacked ? -1 : motion.hovered);
      if (motion.started && energy > 0.02) frame = requestAnimationFrame(animate);
    };

    const schedule = () => {
      if (frame || !alive || !animatedRef.current) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(animate);
    };
    kickRef.current = schedule;

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || motion.started) return;
      motion.started = true;
      schedule();
    }, { threshold: 0.25 });
    intersectionObserver.observe(root);

    const hitTest = (event) => {
      const currentLayout = layoutRef.current;
      if (currentLayout.stacked) return -1;
      const rect = root.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      let hit = -1;
      let nearest = Infinity;
      currentLayout.slots.forEach((slot, index) => {
        const node = cardRefs.current[index];
        const cardWidth = node?.offsetWidth || CARD_WIDTH;
        const cardHeight = node?.offsetHeight || CARD_HEIGHT;
        const dx = Math.abs(x - slot.x);
        const dy = Math.abs(y - slot.y);
        if (dx <= cardWidth / 2 + 12 && dy <= cardHeight / 2 + 12 && dx < nearest) {
          hit = index;
          nearest = dx;
        }
      });
      if (hit < 0) return -1;
      const previous = currentLayout.slots[motion.hovered];
      if (previous && motion.hovered !== hit && Math.abs(x - previous.x) - nearest < 6) {
        return motion.hovered;
      }
      return hit;
    };

    const setHovered = (index) => {
      if (index === motion.hovered) return;
      motion.hovered = index;
      schedule();
    };

    const handlePointerMove = (event) => setHovered(hitTest(event));
    const handlePointerLeave = () => setHovered(-1);
    const handleClick = (event) => {
      const index = hitTest(event);
      if (index < 0 || !states[index] || reduced) return;
      states[index].vs -= 2.2;
      schedule();
    };
    const handleFocusIn = (event) => {
      const index = cardRefs.current.findIndex((node) => node?.contains(event.target));
      if (index >= 0) setHovered(index);
    };
    const handleFocusOut = () => setHovered(-1);

    root.addEventListener("pointermove", handlePointerMove);
    root.addEventListener("pointerleave", handlePointerLeave);
    root.addEventListener("click", handleClick);
    root.addEventListener("focusin", handleFocusIn);
    root.addEventListener("focusout", handleFocusOut);
    schedule();

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      intersectionObserver.disconnect();
      kickRef.current = () => {};
      root.removeEventListener("pointermove", handlePointerMove);
      root.removeEventListener("pointerleave", handlePointerLeave);
      root.removeEventListener("click", handleClick);
      root.removeEventListener("focusin", handleFocusIn);
      root.removeEventListener("focusout", handleFocusOut);
      cardRefs.current.forEach((node) => {
        if (!node) return;
        node.style.transform = "";
        node.style.zIndex = "";
        node.removeAttribute("data-active");
      });
    };
  }, [animated]);

  useEffect(() => {
    if (animated) kickRef.current();
  }, [animated]);

  return (
    <div
      ref={rootRef}
      data-stacked={layout.stacked ? "" : undefined}
      data-animated={animated ? "" : undefined}
      data-no-reveal
      className={`fan-deck ${className}`.trim()}
    >
      {cardItems.map((child, index) => {
        const surface = plain ? (
          <div className={`fan-deck__surface fan-deck__surface--plain ${cardClassName}`.trim()}>
            {child}
          </div>
        ) : (
          <article className={`fan-deck__surface ${cardClassName}`.trim()}>
            {child}
          </article>
        );
        return (
          <div
            key={child.key ?? index}
            ref={(node) => { cardRefs.current[index] = node; }}
            tabIndex={animated ? 0 : undefined}
            className="fan-deck__item"
          >
            {tilt ? <TiltCard>{surface}</TiltCard> : surface}
          </div>
        );
      })}
    </div>
  );
}

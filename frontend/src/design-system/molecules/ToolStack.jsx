import { useEffect, useRef, useState } from "react";

import "./ToolStack.css";

const MAX_ROTATION = 9;
const CARD_GAP = 12;
const MAX_CARD_WIDTH = 158;
const CARD_PADDING_Y = 70;

const seeded = (index) => ((Math.sin((index + 1) * 12.9898) * 43758.5453) % 1 + 1) % 1;

export function ToolStack({
  items,
  label = "Core tools",
  hint = "Hover to deal them out",
  touchHint = "Tap to stack or deal them out",
  className = ""
}) {
  const stackRef = useRef(null);
  const [isTouch, setIsTouch] = useState(false);
  const count = items.length;

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return undefined;
    const cards = [...stack.children];
    if (!cards.length) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const noHover = window.matchMedia("(hover: none)").matches;
    setIsTouch(noHover);

    let expanded = reduced;
    let userToggled = false;
    let rotations = cards.map((_, index) => (seeded(index) * 2 - 1) * MAX_ROTATION);

    const metrics = () => {
      const usable = Math.max(240, stack.clientWidth - 24);
      let cols = cards.length;
      let width = Math.min(MAX_CARD_WIDTH, (usable - CARD_GAP * (cards.length - 1)) / cards.length);
      if (width < 128) {
        if (usable >= 512 + 3 * CARD_GAP) cols = 4;
        else if (usable >= 324 + 2 * CARD_GAP) cols = 3;
        else cols = 2;
        width = Math.min(MAX_CARD_WIDTH, (usable - CARD_GAP * (cols - 1)) / cols);
      }
      return {
        width,
        height: Math.round(width * 1.3),
        gap: CARD_GAP,
        cols,
        rows: Math.ceil(cards.length / cols)
      };
    };

    const layout = () => {
      const grid = metrics();
      stack.style.setProperty("--ts-cw", `${grid.width}px`);
      stack.style.setProperty("--ts-ch", `${grid.height}px`);

      const collapsedHeight = grid.height + CARD_PADDING_Y;
      const expandedHeight = grid.rows * grid.height + (grid.rows - 1) * grid.gap + 40;
      stack.style.height = `${expanded ? Math.max(expandedHeight, collapsedHeight) : collapsedHeight}px`;

      cards.forEach((card, index) => {
        const col = index % grid.cols;
        const row = Math.floor(index / grid.cols);
        const rowCount = Math.min(grid.cols, cards.length - row * grid.cols);
        const x = (col - (rowCount - 1) / 2) * (grid.width + grid.gap);
        const y = (row - (grid.rows - 1) / 2) * (grid.height + grid.gap);
        card.style.transitionDelay = reduced ? "0s" : `${expanded ? (index / Math.max(1, cards.length - 1)) * 0.14 : 0}s`;
        card.style.zIndex = String(100 - index);
        card.style.transform = expanded
          ? `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
          : `rotate(${rotations[index].toFixed(2)}deg)`;
      });
    };

    const expand = () => {
      expanded = true;
      stack.setAttribute("aria-expanded", "true");
      layout();
    };

    const collapse = () => {
      expanded = false;
      rotations = rotations.map(() => (Math.random() * 2 - 1) * MAX_ROTATION);
      stack.setAttribute("aria-expanded", "false");
      layout();
    };

    const toggle = () => {
      userToggled = true;
      if (expanded) collapse();
      else expand();
    };

    const onPointerDown = (event) => {
      if (event.pointerType !== "mouse") toggle();
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape") collapse();
      else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    };

    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(layout);
    resizeObserver?.observe(stack);
    window.addEventListener("resize", layout, { passive: true });

    // On mobile/touch devices, deal the stacked cards out smoothly when scrolled into view
    let revealTimer = 0;
    let intersectionObserver = null;
    if (noHover && !reduced && typeof IntersectionObserver !== "undefined") {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          if (userToggled) return;
          if (entry.isIntersecting) {
            window.clearTimeout(revealTimer);
            revealTimer = window.setTimeout(expand, 180);
          } else {
            window.clearTimeout(revealTimer);
            collapse();
          }
        },
        { threshold: 0.28 }
      );
      intersectionObserver.observe(stack);
    }

    if (!noHover) {
      stack.addEventListener("mouseenter", expand);
      stack.addEventListener("mouseleave", collapse);
      stack.addEventListener("focus", expand);
      stack.addEventListener("blur", collapse);
    }
    stack.addEventListener("pointerdown", onPointerDown);
    stack.addEventListener("keydown", onKeyDown);

    stack.setAttribute("aria-expanded", expanded ? "true" : "false");
    layout();

    return () => {
      window.clearTimeout(revealTimer);
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      stack.removeEventListener("mouseenter", expand);
      stack.removeEventListener("mouseleave", collapse);
      stack.removeEventListener("focus", expand);
      stack.removeEventListener("blur", collapse);
      stack.removeEventListener("pointerdown", onPointerDown);
      stack.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", layout);
    };
  }, [count]);

  return (
    <div className={`tool-stack ${className}`.trim()}>
      <div
        ref={stackRef}
        className="tool-stack__deck"
        role="group"
        tabIndex={0}
        aria-label={label}
        aria-expanded="false"
      >
        {items.map((item) => (
          <div
            key={item.name}
            data-tone={item.summary ? "summary" : item.tone || "default"}
            className={`tool-stack__card ${item.summary ? "tool-stack__card--summary" : ""}`.trim()}
          >
            {item.summary ? (
              <>
                <span className="tool-stack__count">{item.value}</span>
                <b className="tool-stack__name">{item.name}</b>
                <small className="tool-stack__role">{item.role}</small>
              </>
            ) : (
              <>
                <span className={`tool-stack__icon tool-stack__icon--${item.tone || "default"}`} aria-hidden="true">
                  {item.icon}
                </span>
                <b className="tool-stack__name">{item.name}</b>
                <small className="tool-stack__role">{item.role}</small>
              </>
            )}
          </div>
        ))}
      </div>
      <p className="tool-stack__hint">{isTouch ? touchHint : hint}</p>
    </div>
  );
}

export default ToolStack;

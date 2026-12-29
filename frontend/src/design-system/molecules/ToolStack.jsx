import { useEffect, useRef } from "react";

import "./ToolStack.css";

const MAX_ROTATION = 9;
const CARD_GAP = 12;
const MAX_CARD_WIDTH = 158;
const CARD_PADDING_Y = 70;

const seeded = (index) => ((Math.sin((index + 1) * 12.9898) * 43758.5453) % 1 + 1) % 1;

export function ToolStack({ items, label = "Core tools", hint = "Hover to deal them out", className = "" }) {
  const stackRef = useRef(null);
  const count = items.length;

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return undefined;
    const cards = [...stack.children];
    if (!cards.length) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const noHover = window.matchMedia("(hover: none)").matches;
    let expanded = noHover;
    let rotations = cards.map((_, index) => (seeded(index) * 2 - 1) * MAX_ROTATION);

    const metrics = () => {
      const usable = stack.clientWidth - 24;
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
        card.style.transitionDelay = reduced ? "0s" : `${expanded ? (index / (cards.length - 1)) * 0.1 : 0}s`;
        card.style.zIndex = String(100 - index);
        card.style.transform = expanded
          ? `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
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

    const toggle = () => (expanded ? collapse() : expand());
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

    window.addEventListener("resize", layout);
    if (noHover) {
      stack.setAttribute("aria-expanded", "true");
      layout();
      return () => window.removeEventListener("resize", layout);
    }

    stack.addEventListener("mouseenter", expand);
    stack.addEventListener("mouseleave", collapse);
    stack.addEventListener("focus", expand);
    stack.addEventListener("blur", collapse);
    stack.addEventListener("pointerdown", onPointerDown);
    stack.addEventListener("keydown", onKeyDown);
    layout();

    return () => {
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
      <p className="tool-stack__hint">{hint}</p>
    </div>
  );
}

export default ToolStack;

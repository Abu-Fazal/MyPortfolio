import clsx from "clsx";
import { motion, useReducedMotion } from "motion/react";
import { twMerge } from "tailwind-merge";

import { useLayoutEffect, useRef, useState } from "react";

const cn = (...inputs) => twMerge(clsx(...inputs));

export const HoverEffect = ({
  items,
  className,
  renderItem,
  highlightClassName = "rounded-xl bg-surface-container-high"
}) => {
  const gridRef = useRef(null);
  const activeCard = useRef(null);
  const [highlight, setHighlight] = useState(null);
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  function positionHighlight(card) {
    if (!card) return;
    activeCard.current = card;
    setHighlight({
      x: card.offsetLeft,
      y: card.offsetTop,
      width: card.offsetWidth,
      height: card.offsetHeight
    });
  }

  function activateCard(card) {
    positionHighlight(card);
    setVisible(true);
  }

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(() => {
      if (activeCard.current?.isConnected) positionHighlight(activeCard.current);
    });
    observer.observe(grid);
    for (const card of grid.querySelectorAll("[data-hover-card]")) observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={gridRef}
      className={cn("relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 py-10", className)}
      onPointerLeave={() => {
        const focused = gridRef.current?.querySelector(":focus-visible")?.closest("[data-hover-card]");
        if (focused) activateCard(focused);
        else setVisible(false);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setVisible(false);
      }}>
      {highlight && (
        <motion.span
          aria-hidden="true"
          className={cn("pointer-events-none absolute left-0 top-0", highlightClassName)}
          initial={{ ...highlight, opacity: 0 }}
          animate={{ ...highlight, opacity: visible ? 1 : 0 }}
          transition={reducedMotion ? { duration: 0 } : {
            type: "spring", stiffness: 300, damping: 30,
            opacity: { duration: 0.15 }
          }}
        />
      )}
      {items.map((item, idx) => (
        <div
          key={item?.key ?? item?.link ?? item?.title ?? idx}
          data-hover-card
          className="group relative block h-full w-full rounded-2xl p-2"
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") activateCard(event.currentTarget);
          }}
          onFocusCapture={(event) => {
            if (event.target.matches(":focus-visible")) activateCard(event.currentTarget);
          }}>
          <div className="relative z-10 h-full overflow-hidden rounded-xl border border-outline-variant bg-surface-container-low transition-colors duration-200 group-hover:bg-surface-container-high group-focus-within:bg-surface-container-high md:bg-surface-container-lowest [&>article]:h-full">
            {renderItem ? renderItem(item) : (
              <a href={item?.link} className="block h-full w-full p-2">
                <Card>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </Card>
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export const Card = ({
  className,
  children
}) => {
  return (
    <div
      className={cn(
        "relative z-20 h-full w-full overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-low p-4 transition-colors group-hover:border-primary",
        className
      )}>
      <div className="relative z-50">
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
};
export const CardTitle = ({
  className,
  children
}) => {
  return (
    <h4 className={cn("mt-4 font-semibold tracking-wide text-primary", className)}>
      {children}
    </h4>
  );
};
export const CardDescription = ({
  className,
  children
}) => {
  return (
    <p
      className={cn("mt-8 font-body-sm leading-relaxed tracking-wide text-on-surface-variant", className)}>
      {children}
    </p>
  );
};

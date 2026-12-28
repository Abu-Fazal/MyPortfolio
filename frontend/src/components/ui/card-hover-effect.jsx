import clsx from "clsx";
import { motion, useReducedMotion } from "motion/react";
import { twMerge } from "tailwind-merge";

import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion as galleryMotion, useReducedMotion as useGalleryReducedMotion } from "framer-motion";
import { ElasticDivider } from "../../design-system/atoms/Divider.jsx";

const cn = (...inputs) => twMerge(clsx(...inputs));

export function ScrollCardDeck({ items, renderItem, getKey = (item, index) => item?.title ?? index, className, cardClassName, bare = false }) {
  const rootRef = useRef(null);
  const gridRef = useRef(null);
  const focusedRef = useRef(false);
  const activeCard = useRef(null);
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(null);
  const [highlightVisible, setHighlightVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  function activateCard(card) {
    if (!open || !card) return;
    activeCard.current = card;
    setHighlight({ x: card.offsetLeft, y: card.offsetTop, width: card.offsetWidth, height: card.offsetHeight });
    setHighlightVisible(true);
  }

  useLayoutEffect(() => {
    const root = rootRef.current;
    const grid = gridRef.current;
    if (!root || !grid) return undefined;
    let frame = 0;
    const measure = () => {
      const cards = Array.from(grid.querySelectorAll("[data-deck-card]"));
      const foldHeight = Math.max(0, ...cards.map(card => card.offsetHeight)) + 40;
      root.style.setProperty("--deck-fold-height", `${foldHeight}px`);
      root.style.setProperty("--deck-open-height", `${grid.offsetHeight + 32}px`);
      cards.forEach((card, index) => {
        const x = (grid.clientWidth - card.offsetWidth) / 2 - card.offsetLeft;
        const y = (foldHeight - card.offsetHeight) / 2 - 16 - card.offsetTop;
        const angles = [8, -8, 3, -4, 6, -6];
        card.style.setProperty("--deck-fold-x", `${x}px`);
        card.style.setProperty("--deck-fold-y", `${y}px`);
        card.style.setProperty("--deck-fold-angle", `${angles[index % angles.length]}deg`);
        card.style.setProperty("--deck-delay", `${index / 60}s`);
        card.style.zIndex = String(cards.length - index);
      });
    };
    const update = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const viewport = window.innerHeight;
      const nextOpen = focusedRef.current || (rect.top < viewport * 0.78 && rect.bottom > viewport * 0.65);
      setOpen(nextOpen);
      if (!nextOpen) {
        activeCard.current = null;
        setHighlightVisible(false);
      }
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const resize = () => { measure(); schedule(); };
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);
    observer?.observe(grid);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    measure();
    update();
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [items.length]);

  return (
    <div ref={rootRef} data-no-reveal data-open={open ? "true" : "false"} className={cn("scroll-card-deck", className)}
      onFocusCapture={() => { focusedRef.current = true; setOpen(true); }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          focusedRef.current = false;
          const rect = event.currentTarget.getBoundingClientRect();
          setOpen(rect.top < window.innerHeight * 0.78 && rect.bottom > window.innerHeight * 0.65);
        }
      }}>
      <div className="scroll-card-deck__stage">
        <div ref={gridRef} className="scroll-card-deck__grid"
          onPointerLeave={() => {
            const focused = gridRef.current?.querySelector(":focus-visible")?.closest("[data-deck-card]");
            if (focused) activateCard(focused);
            else {
              activeCard.current = null;
              setHighlightVisible(false);
            }
          }}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHighlightVisible(false);
          }}>
          {highlight && (
            <motion.span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 contact-card-highlight rounded-2xl shadow-lg"
              initial={{ ...highlight, opacity: 0 }} animate={{ ...highlight, opacity: open && highlightVisible ? 1 : 0 }}
              transition={reducedMotion ? { duration: 0 } : {
                type: "spring", stiffness: 300, damping: 30, opacity: { duration: 0.15 }
              }} />
          )}
          {items.map((item, index) => (
            <div key={getKey(item, index)} data-deck-card
              className={cn("scroll-card-deck__card relative rounded-2xl p-2", open && "group")}
              onPointerEnter={(event) => {
                if (event.pointerType !== "touch") activateCard(event.currentTarget);
              }}
              onPointerMove={(event) => {
                if (event.pointerType !== "touch" && activeCard.current !== event.currentTarget) activateCard(event.currentTarget);
              }}
              onFocusCapture={(event) => {
                if (event.target.matches(":focus-visible")) activateCard(event.currentTarget);
              }}>
              {bare ? (
                <div className={cn("relative z-10 h-full", cardClassName)}>
                  {renderItem(item, index)}
                </div>
              ) : (
                <div className={cn("relative z-10 h-full overflow-hidden rounded-xl border border-outline-variant bg-surface-container-low transition-colors duration-200 group-hover:bg-surface-container-high group-focus-within:bg-surface-container-high md:bg-surface-container-lowest", cardClassName)}>
                  {renderItem(item, index)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const HoverEffect = ({
  items,
  className,
  renderItem,
  highlightClassName = "rounded-xl bg-surface-container-high",
  bare = false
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
          <div className={cn("relative z-10 h-full", !bare && "overflow-hidden rounded-xl border border-outline-variant bg-surface-container-low transition-colors duration-200 group-hover:bg-surface-container-high group-focus-within:bg-surface-container-high md:bg-surface-container-lowest [&>article]:h-full")}>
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

const galleryServerDesktop = () => false;

const subscribeGalleryDesktop = (notify) => {
  const media = window.matchMedia("(min-width: 1024px)");
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};
const isGalleryDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

function ServiceGraphic({ variant }) {
  const gradientId = `service-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const shapes = Array.from({ length: 8 }, (_, index) => index);
  return (
    <svg className="service-accordion__graphic" viewBox="0 0 600 374" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="var(--color-primary)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--color-primary)" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      <g fill={`url(#${gradientId})`} stroke="var(--color-primary)" strokeOpacity="0.28" strokeWidth="1">
        {shapes.map((index) => {
          const size = 70 + index * 62;
          if (variant % 4 === 0) return <rect key={index} x={index * 75} y="0" width="75" height="374" />;
          if (variant % 4 === 1) return <path key={index} d={`M${300 - size},374 L300,${374 - size} L${300 + size},374 Z`} />;
          if (variant % 4 === 2) return <circle key={index} cx="300" cy="374" r={size} />;
          return <path key={index} d={`M300,${187 - size} L${300 + size},187 L300,${187 + size} L${300 - size},187 Z`} />;
        }).reverse()}
      </g>
    </svg>
  );
}

export function ScrollCardAccordion({ items }) {
  const listRef = useRef(null);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const hoverRef = useRef(null);
  const focusRef = useRef(null);
  const titleId = useId();
  const [active, setActive] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    const cards = [...list.children];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastScroll = window.scrollY;
    list.dataset.observe = "true";
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.dataset.visible = "true";
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    cards.forEach((card) => observer.observe(card));

    const update = () => {
      frame = 0;
      if (hoverRef.current !== null || focusRef.current !== null || reduced.matches) return;
      const rect = list.getBoundingClientRect();
      const trigger = window.innerHeight * 0.52 - rect.top;
      const index = trigger >= 0 && trigger <= rect.height
        ? Math.min(items.length - 1, Math.floor(trigger / (rect.height / items.length))) : null;
      setActive(index);
    };
    const onScroll = () => {
      if (lastScroll === window.scrollY) return;
      lastScroll = window.scrollY;
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      delete list.dataset.observe;
    };
  }, [items.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected !== null && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  if (!items.length) return null;

  return (
    <>
      <div ref={listRef} className="service-accordion" onPointerLeave={() => { hoverRef.current = null; }}>
        {items.map((item, index) => (
          <article key={item.title} className="service-accordion__card" data-active={active === index}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") { hoverRef.current = index; setActive(index); }
            }}
            onPointerLeave={() => { hoverRef.current = null; }}
            onFocusCapture={(event) => { if (event.target.matches(":focus-visible")) focusRef.current = index; }}
            onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) focusRef.current = null; }}>
            <div className="service-accordion__fill" aria-hidden="true" />
            <ServiceGraphic variant={index} />
            <button type="button" className="service-accordion__head" aria-expanded={active === index}
              onClick={(event) => {
                const toggle = event.detail === 0 || window.matchMedia("(hover: none)").matches;
                setActive((current) => toggle && current === index ? null : index);
              }}>
              <span>{item.title}</span><span className="service-accordion__number">{String(index + 1).padStart(2, "0")}</span>
            </button>
            <div className="service-accordion__body" aria-hidden={active !== index}>
              <div className="service-accordion__clip"><div className="service-accordion__content">
                <p>{item.description}</p>
                <button type="button" className="service-accordion__explore" tabIndex={active === index ? 0 : -1}
                  onClick={(event) => { openerRef.current = event.currentTarget; setSelected(index); }}>
                  Explore <span aria-hidden="true">↗</span>
                </button>
              </div></div>
            </div>
          </article>
        ))}
      </div>
      <dialog ref={dialogRef} className="service-accordion__dialog" aria-labelledby={titleId}
        onClose={() => { setSelected(null); openerRef.current?.focus(); }}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        {selected !== null && items[selected] && <>
          <button type="button" className="service-accordion__close" onClick={() => dialogRef.current?.close()} aria-label="Close service details">×</button>
          <h3 id={titleId}>{items[selected].title}</h3><p>{items[selected].description}</p>
        </>}
      </dialog>
    </>
  );
}

export function ExpandableGallery({ items, renderDescription, itemLabel = "item" }) {
  const titleId = useId();
  const desktop = useSyncExternalStore(subscribeGalleryDesktop, isGalleryDesktop, galleryServerDesktop);
  const reduced = useGalleryReducedMotion();
  const [hovered, setHovered] = useState(null);
  const [expanded, setExpanded] = useState(0);
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const open = selected !== null;
  const transition = { duration: reduced ? 0 : 0.5, ease: "easeInOut" };
  const fade = { duration: reduced ? 0 : 0.3 };

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("button")?.focus();
    function onKey(event) {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") setSelected((i) => (i + 1) % items.length);
      if (event.key === "ArrowLeft") setSelected((i) => (i - 1 + items.length) % items.length);
      if (event.key === "Tab") {
        const buttons = Array.from(dialogRef.current?.querySelectorAll("button") || []);
        if (!buttons.length) return;
        if (event.shiftKey && document.activeElement === buttons[0]) {
          event.preventDefault();
          buttons[buttons.length - 1].focus();
        } else if (!event.shiftKey && document.activeElement === buttons[buttons.length - 1]) {
          event.preventDefault();
          buttons[0].focus();
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      openerRef.current?.focus();
    };
  }, [open]);

  function openDetails(index, event) {
    openerRef.current = event.currentTarget;
    setSelected(index);
  }

  return (
    <>
      <div className="flex w-full flex-col gap-3 lg:h-[clamp(300px,25vw,420px)] lg:flex-row lg:gap-2" onMouseLeave={() => setHovered(null)}>
        {items.map((service, index) => {
          const active = desktop ? hovered === index : expanded === index;
          return (
            <galleryMotion.article
              key={service.title}
              className="relative min-w-0 overflow-hidden rounded-xl border border-[#302c2a] bg-[#010101] text-white lg:flex hover:bg-[#1f1a18] hover:shadow-[0_0_30px_5px_rgba(232,96,46,0.25)] transition-colors duration-200"
              style={{ flex: desktop ? 1 : undefined }}
              animate={desktop ? { flex: hovered === null ? 1 : active ? 1.4 : 0.5 } : {}}
              transition={transition}
              onMouseEnter={() => { if (desktop) setHovered(index); }}
            >
              <galleryMotion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#e8602e]"
                initial={false}
                animate={{ opacity: active ? 0.05 : 0 }}
                transition={fade}
              />
              <button
                type="button"
                className="relative flex w-full min-w-0 flex-col items-start gap-3 p-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary sm:p-6 lg:justify-between"
                aria-expanded={desktop ? undefined : active}
                onFocus={() => { if (desktop) setHovered(index); }}
                onClick={(event) => {
                  if (desktop) openDetails(index, event);
                  else setExpanded(active ? null : index);
                }}
              >
                <span className="font-code-sm text-[#d7d7d7]">0{index + 1}</span>
                <span className="font-serif text-lg font-semibold leading-tight text-[#e8602e] lg:text-xl">{service.title}</span>
                {desktop && (
                  <galleryMotion.span
                    className="block font-body-md leading-relaxed text-[#d7d7d7]"
                    initial={false}
                    animate={{ opacity: active ? 1 : 0 }}
                    transition={fade}
                    aria-hidden={!active}
                  >
                    {renderDescription ? renderDescription(service) : service.description}
                  </galleryMotion.span>
                )}
              </button>
              {!desktop && (
                <AnimatePresence initial={false}>
                  {active && (
                    <galleryMotion.div
                      className="relative overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={transition}
                    >
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                        <p className="font-body-md leading-relaxed text-[#d7d7d7]">{renderDescription ? renderDescription(service) : service.description}</p>
                        <button type="button" className="mt-4 text-sm font-semibold text-[#e8602e] underline underline-offset-4" onClick={(event) => openDetails(index, event)}>View details</button>
                      </div>
                    </galleryMotion.div>
                  )}
                </AnimatePresence>
              )}
            </galleryMotion.article>
          );
        })}
      </div>
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {open && (
            <galleryMotion.div
              className="fixed inset-0 z-[300] flex items-center justify-center bg-black/70 p-4"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={fade}
              onClick={() => setSelected(null)}
            >
              <galleryMotion.div
                ref={dialogRef}
                role="dialog" aria-modal="true" aria-labelledby={titleId}
                className="w-full max-w-xl rounded-xl border border-outline-variant bg-background p-6 text-on-surface sm:p-8"
                initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} transition={fade}
                onClick={(event) => event.stopPropagation()}
              >
                <button type="button" className="ml-auto block text-sm text-on-surface-variant" onClick={() => setSelected(null)} aria-label={`Close ${itemLabel} details`}>Close ×</button>
                <AnimatePresence mode="wait">
                  <galleryMotion.div key={selected} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={fade}>
                    <h3 id={titleId} className="mt-4 font-serif text-2xl font-semibold text-[#e8602e]">{items[selected].title}</h3>
                    <p className="mt-4 font-body-md leading-relaxed text-[#d7d7d7]">{renderDescription ? renderDescription(items[selected]) : items[selected].description}</p>
                  </galleryMotion.div>
                </AnimatePresence>
                <div className="relative mt-6 flex justify-between pt-4">
                  <ElasticDivider variant="border" position="top" />
                  <button type="button" className="relative z-[2]" onClick={() => setSelected((i) => (i - 1 + items.length) % items.length)}>← Previous</button>
                  <button type="button" className="relative z-[2]" onClick={() => setSelected((i) => (i + 1) % items.length)}>Next →</button>
                </div>
              </galleryMotion.div>
            </galleryMotion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

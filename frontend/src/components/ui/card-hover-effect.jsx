import clsx from "clsx";
import { motion, useReducedMotion } from "motion/react";
import { twMerge } from "tailwind-merge";

import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion as galleryMotion, useReducedMotion as useGalleryReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ThemeCtaButton } from "../../design-system/atoms/Button.jsx";
import { ElasticDivider } from "../../design-system/atoms/Divider.jsx";
import { useThemeStore } from "../../shared/store/index.js";

gsap.registerPlugin(ScrollTrigger);

const cn = (...inputs) => twMerge(clsx(...inputs));

export function ScrollCardDeck({ items, renderItem, getKey = (item, index) => item?.title ?? index, className, cardClassName, bare = false, highlightClassName = "contact-card-highlight rounded-[32px] shadow-lg" }) {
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
            <motion.span aria-hidden="true" className={cn("pointer-events-none absolute left-0 top-0", highlightClassName)}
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
  highlightClassName = "rounded-[32px] bg-surface-container-high",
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

function ServiceGraphic({ variant, image }) {
  const gradientId = `service-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const shapes = Array.from({ length: 8 }, (_, index) => index);
  if (image) {
    return (
      <div className="service-accordion__graphic service-accordion__graphic--image" aria-hidden="true">
        <img src={image} alt="" loading="lazy" decoding="async" />
      </div>
    );
  }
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
  const mainRef = useRef(null);
  const listRef = useRef(null);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const titleId = useId();
  const theme = useThemeStore((state) => state.theme);
  const [mobileOpen, setMobileOpen] = useState(() => new Set([0]));
  const [isDesktopMode, setIsDesktopMode] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches
  );
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const media = window.matchMedia("(min-width: 768px)");
    const onChange = () => setIsDesktopMode(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useLayoutEffect(() => {
    const main = mainRef.current;
    const list = listRef.current;
    if (!main || !list || !items.length) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !isDesktopMode) {
      main.style.minHeight = "";
      delete list.dataset.scrubbed;
      return undefined;
    }

    const cards = Array.from(list.querySelectorAll(".service-accordion__card"));
    if (!cards.length) return undefined;

    list.dataset.scrubbed = "true";

    const rootStyles = getComputedStyle(document.documentElement);
    const inactiveText = rootStyles.getPropertyValue("--color-text").trim() || "#141418";
    const activeText = rootStyles.getPropertyValue("--inverse-on-surface").trim() || "#FFFFFF";

    let bounds = [];
    const timelines = [];

    const measureExpandedBounds = () => {
      timelines.forEach((tl) => tl.progress(1));
      cards.forEach((card) => {
        const body = card.querySelector(".service-accordion__body");
        if (body) body.style.gridTemplateRows = "1fr";
      });
      const listRect = list.getBoundingClientRect();
      main.style.minHeight = `${Math.ceil(listRect.height)}px`;
      bounds = cards.map((card) => {
        const rect = card.getBoundingClientRect();
        return {
          top: rect.top - listRect.top,
          bottom: rect.bottom - listRect.top
        };
      });
      timelines.forEach((tl) => {
        if (tl.scrollTrigger) tl.progress(tl.scrollTrigger.progress);
      });
    };

    const ctx = gsap.context(() => {
      // Cuberto section fade-in reveal
      gsap.fromTo(
        main,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: main,
            start: "top 88%",
            once: true
          }
        }
      );

      // Measure expanded geometry once so scrubbed expansion never causes layout shift
      measureExpandedBounds();

      cards.forEach((card, index) => {
        const fillEl = card.querySelector(".service-accordion__fill");
        const graphicEl = card.querySelector(".service-accordion__graphic");
        const bodyEl = card.querySelector(".service-accordion__body");
        const contentEl = card.querySelector(".service-accordion__content");
        const numEl = card.querySelector(".service-accordion__number");
        const headBtn = card.querySelector(".service-accordion__head");
        const exploreBtn = card.querySelector(".service-accordion__content .theme-cta-btn");

        // Row 01 stays permanently open (exact Cuberto behavior)
        if (index === 0) {
          card.dataset.active = "true";
          gsap.set(card, { color: activeText });
          if (fillEl) gsap.set(fillEl, { opacity: 1 });
          if (graphicEl) gsap.set(graphicEl, { opacity: 1, scale: 1 });
          if (bodyEl) gsap.set(bodyEl, { gridTemplateRows: "1fr" });
          if (contentEl) gsap.set(contentEl, { opacity: 1, y: 0 });
          if (numEl) gsap.set(numEl, { opacity: 0.5 });
          if (headBtn) headBtn.setAttribute("aria-expanded", "true");
          if (bodyEl) bodyEl.setAttribute("aria-hidden", "false");
          if (exploreBtn) exploreBtn.tabIndex = 0;
          return;
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: main,
            start: () => `top+=${bounds[index]?.top ?? 0} center+=20%`,
            end: () => `top+=${bounds[index]?.bottom ?? 0} center+=30%`,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const isOpen = self.progress > 0.35;
              card.dataset.active = isOpen ? "true" : "false";
              if (headBtn) headBtn.setAttribute("aria-expanded", String(isOpen));
              if (bodyEl) bodyEl.setAttribute("aria-hidden", String(!isOpen));
              if (exploreBtn) exploreBtn.tabIndex = isOpen ? 0 : -1;
            }
          }
        });

        tl.fromTo(card, { color: inactiveText }, { color: activeText, duration: 1, ease: "power1.out" }, 0);
        if (fillEl) tl.fromTo(fillEl, { opacity: 0 }, { opacity: 1, duration: 1, ease: "power1.out" }, 0);
        if (graphicEl) {
          tl.fromTo(
            graphicEl,
            { opacity: 0, scale: 1.06 },
            { opacity: 1, scale: 1, duration: 1, ease: "none" },
            0
          );
        }
        if (bodyEl) {
          tl.fromTo(
            bodyEl,
            { gridTemplateRows: "0fr" },
            { gridTemplateRows: "1fr", duration: 1, ease: "none" },
            0
          );
        }
        if (numEl) tl.fromTo(numEl, { opacity: 0.2 }, { opacity: 0.5, duration: 1, ease: "power1.out" }, 0);
        // Staggered inner content reveal: starts at 40% scrub progress (exact Cuberto t=0.4, duration=0.6)
        if (contentEl) {
          tl.fromTo(
            contentEl,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power1.out" },
            0.4
          );
        }

        timelines.push(tl);
      });
    }, mainRef);

    ScrollTrigger.addEventListener("refreshInit", measureExpandedBounds);
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.removeEventListener("refreshInit", measureExpandedBounds);
      ctx.revert();
      main.style.minHeight = "";
      delete list.dataset.scrubbed;
    };
  }, [items.length, isDesktopMode, theme]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected !== null && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  if (!items.length) return null;

  const toggleMobileRow = (index) => {
    if (isDesktopMode) return;
    setMobileOpen((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
    window.requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  return (
    <>
      <div ref={mainRef} className="service-accordion-wrap">
        <div ref={listRef} className="service-accordion">
          {items.map((item, index) => {
            const isOpen = isDesktopMode ? index === 0 : mobileOpen.has(index);
            return (
              <article
                key={item.title}
                className="service-accordion__card"
                data-active={isOpen ? "true" : "false"}
              >
                <div className="service-accordion__fill" aria-hidden="true" />
                <ServiceGraphic variant={index} image={item.image} />
                <button
                  type="button"
                  data-no-cursor-ring=""
                  className="service-accordion__head"
                  aria-expanded={isOpen}
                  onClick={() => toggleMobileRow(index)}
                >
                  <span>{item.title}</span>
                  <span className="service-accordion__number">{String(index + 1).padStart(2, "0")}</span>
                </button>
                <div className="service-accordion__body" aria-hidden={!isOpen}>
                  <div className="service-accordion__clip">
                    <div className="service-accordion__content">
                      <p>{item.description}</p>
                      <ThemeCtaButton
                        type="button"
                        variant="inverse"
                        size="sm"
                        pulse={false}
                        label="Explore"
                        tabIndex={isOpen ? 0 : -1}
                        className="mt-6"
                        onClick={(event) => {
                          openerRef.current = event.currentTarget;
                          setSelected(index);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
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

  function handlePointerMove(event) {
    if (!desktop || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <>
      <div
        className="expand-gallery"
        onMouseLeave={() => setHovered(null)}
      >
        {items.map((service, index) => {
          const active = desktop ? hovered === index : expanded === index;
          const itemCount = Array.isArray(service.items) ? service.items.length : 0;
          const hasExtra = Boolean(service.summary || (Array.isArray(service.highlights) && service.highlights.length > 0));
          const cardStyle = desktop
            ? { flex: hovered === null ? 1 : active ? 2.95 : 0.78 }
            : undefined;
          return (
            <article
              key={service.title}
              data-accent={index % 4}
              data-expanded={active ? "true" : "false"}
              data-has-hover={desktop && hovered !== null ? "true" : "false"}
              data-reduced={reduced ? "true" : "false"}
              className="expand-gallery__card"
              style={cardStyle}
              onMouseEnter={() => { if (desktop) setHovered(index); }}
              onPointerMove={handlePointerMove}
            >
              <span className="expand-gallery__topline" aria-hidden="true" />
              <span className="expand-gallery__grid" aria-hidden="true" />
              <span className="expand-gallery__spot" aria-hidden="true" />
              <button
                type="button"
                className="expand-gallery__trigger focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                aria-expanded={active}
                onFocus={() => { if (desktop) setHovered(index); }}
                onClick={(event) => {
                  if (desktop) openDetails(index, event);
                  else setExpanded(active ? null : index);
                }}
              >
                <span className="expand-gallery__head">
                  <span className="expand-gallery__index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="expand-gallery__head-meta">
                    {itemCount > 0 && (
                      <span className="expand-gallery__count">
                        {itemCount} {itemCount === 1 ? "item" : "items"}
                      </span>
                    )}
                    {!desktop && (
                      <span className="expand-gallery__toggle" aria-hidden="true">+</span>
                    )}
                  </span>
                </span>
                <span className={desktop && service.image ? "expand-gallery__split" : "expand-gallery__main"}>
                  <span className="expand-gallery__main">
                    <span className="expand-gallery__title">{service.title}</span>
                    {desktop && hasExtra && (
                      <span className="expand-gallery__extra" aria-hidden={!active}>
                        <span className="expand-gallery__extra-inner">
                          {service.summary && (
                            <span className="expand-gallery__summary">{service.summary}</span>
                          )}
                          {Array.isArray(service.highlights) && service.highlights.length > 0 && (
                            <span className="expand-gallery__highlights">
                              {service.highlights.map((point) => (
                                <span key={point} className="expand-gallery__highlight">
                                  <span className="expand-gallery__highlight-mark" aria-hidden="true">→</span>
                                  <span>{point}</span>
                                </span>
                              ))}
                            </span>
                          )}
                        </span>
                      </span>
                    )}
                    {desktop && (
                      <span
                        className="expand-gallery__desc"
                        aria-hidden={hovered !== null && !active}
                      >
                        {renderDescription ? renderDescription(service) : service.description}
                      </span>
                    )}
                  </span>
                  {desktop && service.image && (
                    <span className="expand-gallery__media-wrap" aria-hidden={!active}>
                      <span className="expand-gallery__media">
                        <img
                          src={service.image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="expand-gallery__media-img"
                        />
                        {service.focusNote && (
                          <span className="expand-gallery__media-caption">
                            <span className="expand-gallery__media-label">Focus</span>
                            <span className="expand-gallery__media-note">{service.focusNote}</span>
                          </span>
                        )}
                      </span>
                    </span>
                  )}
                </span>
                {desktop && (
                  <span className="expand-gallery__foot" aria-hidden="true">
                    <span className="expand-gallery__hint">Explore stack</span>
                    <span className="expand-gallery__arrow">↗</span>
                  </span>
                )}
              </button>
              {!desktop && (
                <AnimatePresence initial={false}>
                  {active && (
                    <galleryMotion.div
                      className="relative z-[2] overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={transition}
                    >
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                        <div className="expand-gallery__divider mb-4" aria-hidden="true" />
                        {service.image && (
                          <div className="expand-gallery__media expand-gallery__media--mobile mb-4">
                            <img
                              src={service.image}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              className="expand-gallery__media-img"
                            />
                            {service.focusNote && (
                              <span className="expand-gallery__media-caption">
                                <span className="expand-gallery__media-label">Focus</span>
                                <span className="expand-gallery__media-note">{service.focusNote}</span>
                              </span>
                            )}
                          </div>
                        )}
                        {service.summary && (
                          <p className="expand-gallery__summary expand-gallery__summary--mobile mb-3">{service.summary}</p>
                        )}
                        {Array.isArray(service.highlights) && service.highlights.length > 0 && (
                          <ul className="expand-gallery__highlights mb-4">
                            {service.highlights.map((point) => (
                              <li key={point} className="expand-gallery__highlight">
                                <span className="expand-gallery__highlight-mark" aria-hidden="true">→</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        <div className="expand-gallery__desc expand-gallery__desc--mobile">
                          {renderDescription ? renderDescription(service) : service.description}
                        </div>
                        <button
                          type="button"
                          className="expand-gallery__more mt-4"
                          onClick={(event) => openDetails(index, event)}
                        >
                          <span>View details</span>
                          <span aria-hidden="true">↗</span>
                        </button>
                      </div>
                    </galleryMotion.div>
                  )}
                </AnimatePresence>
              )}
            </article>
          );
        })}
      </div>
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {open && (
            <galleryMotion.div
              className="fixed inset-0 z-[300] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={fade}
              onClick={() => setSelected(null)}
            >
              <galleryMotion.div
                ref={dialogRef}
                role="dialog" aria-modal="true" aria-labelledby={titleId}
                data-accent={selected % 4}
                className="expand-gallery__dialog relative w-full max-w-2xl max-h-[90svh] overflow-y-auto overflow-x-hidden p-6 sm:p-8"
                initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }} transition={fade}
                onClick={(event) => event.stopPropagation()}
              >
                <span className="expand-gallery__topline" aria-hidden="true" />
                <span className="expand-gallery__grid" aria-hidden="true" />
                <div className="relative z-[2] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="expand-gallery__index">{String(selected + 1).padStart(2, "0")}</span>
                    {Array.isArray(items[selected]?.items) && items[selected].items.length > 0 && (
                      <span className="expand-gallery__count">
                        {items[selected].items.length} {items[selected].items.length === 1 ? "item" : "items"}
                      </span>
                    )}
                  </div>
                  <button type="button" className="expand-gallery__dialog-close" onClick={() => setSelected(null)} aria-label={`Close ${itemLabel} details`}>Close ×</button>
                </div>
                <AnimatePresence mode="wait">
                  <galleryMotion.div key={selected} className="relative z-[2]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={fade}>
                    {items[selected]?.image && (
                      <div className="expand-gallery__media expand-gallery__media--dialog mt-5">
                        <img
                          src={items[selected].image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="expand-gallery__media-img"
                        />
                        {items[selected]?.focusNote && (
                          <span className="expand-gallery__media-caption">
                            <span className="expand-gallery__media-label">Focus</span>
                            <span className="expand-gallery__media-note">{items[selected].focusNote}</span>
                          </span>
                        )}
                      </div>
                    )}
                    <h3 id={titleId} className="expand-gallery__title mt-5">{items[selected].title}</h3>
                    {items[selected]?.summary && (
                      <p className="expand-gallery__summary expand-gallery__summary--dialog mt-3">{items[selected].summary}</p>
                    )}
                    {Array.isArray(items[selected]?.highlights) && items[selected].highlights.length > 0 && (
                      <ul className="expand-gallery__highlights expand-gallery__highlights--dialog mt-4">
                        {items[selected].highlights.map((point) => (
                          <li key={point} className="expand-gallery__highlight">
                            <span className="expand-gallery__highlight-mark" aria-hidden="true">→</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="expand-gallery__divider mt-5" aria-hidden="true" />
                    <div className="expand-gallery__dialog-body mt-5">{renderDescription ? renderDescription(items[selected]) : items[selected].description}</div>
                  </galleryMotion.div>
                </AnimatePresence>
                <div className="expand-gallery__dialog-nav relative z-[2] mt-7 flex items-center justify-between pt-5">
                  <ElasticDivider variant="border" position="top" />
                  <button type="button" className="expand-gallery__nav-btn relative z-[2]" onClick={() => setSelected((i) => (i - 1 + items.length) % items.length)}>← Previous</button>
                  <button type="button" className="expand-gallery__nav-btn relative z-[2]" onClick={() => setSelected((i) => (i + 1) % items.length)}>Next →</button>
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

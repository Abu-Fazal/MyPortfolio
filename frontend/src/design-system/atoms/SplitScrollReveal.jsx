import React, { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export const SPLIT_SCROLL_REVEAL_CONFIG = Object.freeze({
  desktopQuery: "(min-width: 768px)",
  mobileQuery: "(max-width: 767px)",
  reducedQuery: "(prefers-reduced-motion: reduce)",
  desktopLeftRatio: 0.42,
  desktopRightRatio: 0.38,
  mobileRatio: 0.6,
  scrub: 1.2,
  enterStart: "top bottom",
  enterEnd: "center center",
  enterEase: "power2.out",
  exitEnd: "bottom top",
  exitEase: "power2.in",
  tallRatio: 0.92,
  itemDuration: 0.7,
  itemStaggerAmount: 0.3,
  wipeLeftClosed: "inset(0% 100% 0% 0% round 16px)",
  wipeRightClosed: "inset(0% 0% 0% 100% round 16px)",
  wipeOpen: "inset(0% 0% 0% 0% round 16px)",
  imgScale: 1.3,
  parallaxPercent: 6
});

function animateSide({
  enterTl,
  exitTl,
  wrap,
  items,
  travel,
  hasWipe,
  closedClip,
  imgEl
}) {
  if (!wrap) return;

  const { itemDuration, itemStaggerAmount, wipeOpen, imgScale } = SPLIT_SCROLL_REVEAL_CONFIG;

  if (items.length > 0) {
    const stagger = items.length > 1 ? { amount: itemStaggerAmount } : 0;
    const duration = items.length > 1 ? itemDuration : 1;

    enterTl.fromTo(
      items,
      { x: travel, opacity: 0 },
      { x: 0, opacity: 1, duration, stagger },
      0
    );
    exitTl.fromTo(
      items,
      { x: 0, opacity: 1 },
      { x: travel, opacity: 0, duration, stagger },
      0
    );
    return;
  }

  const closedOpacity = hasWipe ? 0.15 : 0;
  const fromVars = hasWipe
    ? { x: travel, opacity: closedOpacity, clipPath: closedClip }
    : { x: travel, opacity: closedOpacity };
  const openVars = hasWipe
    ? { x: 0, opacity: 1, clipPath: wipeOpen, duration: 1 }
    : { x: 0, opacity: 1, duration: 1 };
  const exitFromVars = hasWipe
    ? { x: 0, opacity: 1, clipPath: wipeOpen }
    : { x: 0, opacity: 1 };
  const exitToVars = hasWipe
    ? { x: travel, opacity: closedOpacity, clipPath: closedClip, duration: 1 }
    : { x: travel, opacity: closedOpacity, duration: 1 };

  enterTl.fromTo(wrap, fromVars, openVars, 0);
  exitTl.fromTo(wrap, exitFromVars, exitToVars, 0);

  if (imgEl) {
    enterTl.fromTo(imgEl, { scale: imgScale }, { scale: 1, duration: 1 }, 0);
    exitTl.fromTo(imgEl, { scale: 1 }, { scale: imgScale, duration: 1 }, 0);
  }
}

/**
 * Global reusable bidirectional scroll-scrubbed split reveal component.
 * Mark left and right columns with `data-split-left` and `data-split-right`.
 * Optional attributes inside either column:
 * - `data-split-item`: stagger child elements along the slide axis
 * - `data-split-wipe`: clip-path wipe reveal (best for framed images)
 * - `data-split-img`: subtle entrance/exit zoom (1.3 -> 1 -> 1.3)
 * - `data-split-move`: subtle vertical scroll parallax (-6% -> +6%)
 */
export function SplitScrollReveal({
  as: Component = "section",
  className = "",
  children,
  ...props
}) {
  const sectionRef = useRef(null);

  useBrowserLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window === "undefined") return undefined;

    gsap.registerPlugin(ScrollTrigger);

    const leftWrap = section.querySelector("[data-split-left]");
    const rightWrap = section.querySelector("[data-split-right]");
    if (!leftWrap && !rightWrap) return undefined;

    const leftItems = leftWrap ? Array.from(leftWrap.querySelectorAll("[data-split-item]")) : [];
    const rightItems = rightWrap ? Array.from(rightWrap.querySelectorAll("[data-split-item]")) : [];
    const leftHasWipe = Boolean(leftWrap?.hasAttribute("data-split-wipe"));
    const rightHasWipe = Boolean(rightWrap?.hasAttribute("data-split-wipe"));
    const leftImg = leftWrap?.querySelector("[data-split-img]") || null;
    const rightImg = rightWrap?.querySelector("[data-split-img]") || null;
    const moveElements = Array.from(section.querySelectorAll("[data-split-move]"));

    const promotedPanels = [];
    if (leftWrap && !leftItems.length) {
      leftWrap.setAttribute("data-split-panel", "");
      promotedPanels.push(leftWrap);
    }
    if (rightWrap && !rightItems.length) {
      rightWrap.setAttribute("data-split-panel", "");
      promotedPanels.push(rightWrap);
    }

    const mm = gsap.matchMedia();
    const cfg = SPLIT_SCROLL_REVEAL_CONFIG;

    mm.add(
      {
        desktop: cfg.desktopQuery,
        mobile: cfg.mobileQuery,
        reduced: cfg.reducedQuery
      },
      (context) => {
        const { desktop, reduced } = context.conditions;

        if (reduced) {
          const allTargets = [
            leftWrap,
            rightWrap,
            leftImg,
            rightImg,
            ...leftItems,
            ...rightItems,
            ...moveElements
          ].filter(Boolean);
          gsap.set(allTargets, { clearProps: "all" });
          return;
        }

        const leftTravel = () =>
          -window.innerWidth * (desktop ? cfg.desktopLeftRatio : cfg.mobileRatio);
        const rightTravel = () =>
          window.innerWidth * (desktop ? cfg.desktopRightRatio : cfg.mobileRatio);
        const isTallSection = () => section.offsetHeight >= window.innerHeight * cfg.tallRatio;

        // ENTER: section top at viewport bottom -> completes smoothly at viewport center.
        const enterTl = gsap.timeline({
          defaults: { ease: cfg.enterEase, force3D: true },
          scrollTrigger: {
            trigger: section,
            start: cfg.enterStart,
            end: cfg.enterEnd,
            scrub: cfg.scrub,
            invalidateOnRefresh: true
          }
        });

        // EXIT: visibly slides elements back out while leaving the viewport.
        const exitTl = gsap.timeline({
          defaults: { ease: cfg.exitEase, force3D: true, immediateRender: false },
          scrollTrigger: {
            trigger: section,
            start: () => (isTallSection() ? cfg.enterEnd : "top top"),
            end: cfg.exitEnd,
            scrub: cfg.scrub,
            invalidateOnRefresh: true
          }
        });

        animateSide({
          enterTl,
          exitTl,
          wrap: leftWrap,
          items: leftItems,
          travel: leftTravel,
          hasWipe: leftHasWipe,
          closedClip: cfg.wipeLeftClosed,
          imgEl: leftImg
        });

        animateSide({
          enterTl,
          exitTl,
          wrap: rightWrap,
          items: rightItems,
          travel: rightTravel,
          hasWipe: rightHasWipe,
          closedClip: cfg.wipeRightClosed,
          imgEl: rightImg
        });

        moveElements.forEach((moveEl) => {
          gsap.fromTo(
            moveEl,
            { yPercent: -cfg.parallaxPercent },
            {
              yPercent: cfg.parallaxPercent,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: section,
                start: cfg.enterStart,
                end: cfg.exitEnd,
                scrub: cfg.scrub,
                invalidateOnRefresh: true
              }
            }
          );
        });
      },
      section
    );

    return () => {
      mm.revert();
      promotedPanels.forEach((panel) => panel.removeAttribute("data-split-panel"));
    };
  }, []);

  return (
    <Component
      ref={sectionRef}
      data-no-reveal
      className={`split-scroll-reveal ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}

export default SplitScrollReveal;

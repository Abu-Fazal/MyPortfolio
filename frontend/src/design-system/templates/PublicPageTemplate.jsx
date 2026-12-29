import React, { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useLocation } from "react-router-dom";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const revealSelector = "h1, h2, p, [data-text-reveal]";
const NON_TEXT_CHILD_SELECTOR = "a, button, input, textarea, select, canvas, svg, img, video, iframe";
const SKIP_ANCESTOR_SELECTOR =
  '[data-beam-footer], [data-no-reveal], [aria-hidden="true"], [role="status"], [role="alert"], [aria-live], .sr-only';
const SKIP_SPLIT_CONTAINER_SELECTOR =
  "[data-no-split], form, article, aside, nav, table, .journal-content, [data-hover-card]";

export function useAnimatedContent(contentRef, footerRef, routeKey) {
  useBrowserLayoutEffect(() => {
    if (typeof window === "undefined") return undefined;

    const roots = [contentRef.current, footerRef?.current].filter(Boolean);
    if (!roots.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    gsap.registerPlugin(ScrollTrigger, SplitText);

    const seen = new WeakSet();
    const splits = new Set();
    const context = gsap.context(() => {});
    let disposed = false;
    let refreshFrame = 0;

    const scheduleRefresh = () => {
      if (refreshFrame || disposed) return;
      refreshFrame = window.requestAnimationFrame(() => {
        refreshFrame = 0;
        if (!disposed) ScrollTrigger.refresh();
      });
    };

    function canSplitTarget(target, minLength, maxLength) {
      if (target.hasAttribute("data-no-split")) return false;
      if (!target.hasAttribute("data-text-reveal") && target.closest(SKIP_SPLIT_CONTAINER_SELECTOR)) return false;
      if (target.querySelector(NON_TEXT_CHILD_SELECTOR)) return false;
      const textLength = target.textContent.trim().length;
      return textLength >= minLength && textLength <= maxLength;
    }

    function animateSplit(target, mode) {
      const isChars = mode === "chars";
      const split = SplitText.create(target, {
        type: isChars ? "words,chars" : "words",
        mask: isChars ? "chars" : "words",
        smartWrap: isChars,
        wordsClass: "next-reveal-word",
        charsClass: "next-reveal-char",
        aria: "auto"
      });
      splits.add(split);

      const units = isChars ? split.chars : split.words;
      if (!units.length) {
        if (split.isSplit) split.revert();
        splits.delete(split);
        return false;
      }

      const isGradientText = target.classList.contains("theme-gradient-text");
      if (isGradientText) {
        target.dataset.gradientSplit = isChars ? "chars" : "words";
        const targetRect = target.getBoundingClientRect();
        const width = Math.max(1, targetRect.width);
        const height = Math.max(1, targetRect.height);
        units.forEach((unit) => {
          const rect = unit.getBoundingClientRect();
          unit.style.backgroundImage = "var(--accent-grad)";
          unit.style.backgroundSize = `${width}px ${height}px`;
          unit.style.backgroundPosition = `${-(rect.left - targetRect.left)}px ${-(rect.top - targetRect.top)}px`;
          unit.style.backgroundRepeat = "no-repeat";
          unit.style.webkitBackgroundClip = "text";
          unit.style.backgroundClip = "text";
          unit.style.webkitTextFillColor = "transparent";
        });
      }

      const maxBudget = isChars ? 0.52 : 0.42;
      const minBudget = isChars ? 0.14 : 0.12;
      const perUnit = isChars ? 0.022 : 0.018;
      const amount = Math.min(maxBudget, Math.max(minBudget, units.length * perUnit));
      const duration = isChars ? 0.98 : 0.9;

      gsap.set(target, { perspective: 900 });
      gsap.set(units, {
        opacity: 0,
        yPercent: 135,
        rotationX: isChars ? -72 : -46,
        transformOrigin: "50% 100%",
        transformPerspective: 900,
        willChange: "transform, opacity"
      });

      const timeline = gsap.timeline({
        delay: isChars ? 0.16 : 0.28,
        scrollTrigger: { trigger: target, start: "top 86%", once: true },
        onComplete: () => {
          gsap.set(target, { clearProps: "perspective" });
          if (split.isSplit && !target.hasAttribute("data-keep-split")) {
            split.revert();
            splits.delete(split);
            if (isGradientText) {
              delete target.dataset.gradientSplit;
            }
          }
        }
      });

      timeline.to(
        units,
        {
          yPercent: 0,
          rotationX: 0,
          duration,
          ease: isChars ? "expo.out" : "power4.out",
          stagger: { amount, from: "start" },
          clearProps: "transform,willChange"
        },
        0
      );

      timeline.to(
        units,
        {
          opacity: 1,
          duration: 0.1,
          ease: "power1.out",
          stagger: { amount, from: "start" },
          clearProps: "opacity"
        },
        0
      );

      return true;
    }

    function reveal(node, root) {
      if (!(node instanceof Element)) return;
      const targets = [
        ...(node.matches(revealSelector) ? [node] : []),
        ...node.querySelectorAll(revealSelector)
      ];
      context.add(() => {
        targets.forEach((target) => {
          if (seen.has(target) || target.closest(SKIP_ANCESTOR_SELECTOR)) {
            return;
          }
          if (target.getClientRects().length === 0) return;
          const parent = target.parentElement?.closest(revealSelector);
          if (parent && root.contains(parent)) return;

          seen.add(target);

          const explicitMode = target.dataset.textReveal;
          const isHeading = /^H[1-2]$/.test(target.tagName) || explicitMode === "chars";
          const isParagraph = target.tagName === "P" || explicitMode === "words";

          if (isHeading && canSplitTarget(target, 1, 180)) {
            animateSplit(target, "chars");
            return;
          }

          if (
            isParagraph &&
            !target.closest("a, button, label") &&
            canSplitTarget(target, explicitMode ? 1 : 24, 460)
          ) {
            animateSplit(target, "words");
          }
        });
      });
    }

    const observers = roots.map((root) => {
      reveal(root, root);
      const observer = new MutationObserver((records) => {
        let hasNewNodes = false;
        records.forEach((record) => {
          if (record.target instanceof Element && seen.has(record.target)) return;
          record.addedNodes.forEach((node) => {
            if (
              node instanceof Element &&
              !node.classList.contains("next-reveal-word") &&
              !node.classList.contains("next-reveal-char") &&
              !node.classList.contains("next-reveal-line") &&
              !node.classList.contains("next-reveal-word-mask") &&
              !node.classList.contains("next-reveal-char-mask") &&
              !node.classList.contains("next-reveal-line-mask")
            ) {
              hasNewNodes = true;
              reveal(node, root);
            }
          });
        });
        if (hasNewNodes) scheduleRefresh();
      });
      observer.observe(root, { childList: true, subtree: true });
      return observer;
    });

    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(scheduleRefresh);
    roots.forEach((root) => resize?.observe(root));
    document.fonts?.ready.then(() => {
      if (!disposed) scheduleRefresh();
    });
    scheduleRefresh();

    function showFocused(event) {
      let target = event.target;
      while (target instanceof Element) {
        if (seen.has(target)) gsap.getTweensOf(target).forEach((tween) => tween.progress(1));
        target = target.parentElement;
      }
    }

    roots.forEach((root) => root.addEventListener("focusin", showFocused));
    return () => {
      disposed = true;
      if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
      resize?.disconnect();
      observers.forEach((observer) => observer.disconnect());
      roots.forEach((root) => root.removeEventListener("focusin", showFocused));
      splits.forEach((split) => {
        if (split.isSplit) split.revert();
      });
      splits.clear();
      roots.forEach((root) => {
        root.querySelectorAll("[data-gradient-split]").forEach((el) => {
          delete el.dataset.gradientSplit;
        });
      });
      context.revert();
    };
  }, [contentRef, footerRef, routeKey]);
}

export function AnimatedRouteContent({ children, routeKey }) {
  const contentRef = useRef(null);
  useAnimatedContent(contentRef, null, routeKey);
  return <div key={routeKey} ref={contentRef}>{children}</div>;
}

export function PublicPageTemplate({ header, footer, children, mainClassName = "" }) {
  const location = useLocation();
  const contentRef = useRef(null);
  const footerRef = useRef(null);
  useAnimatedContent(contentRef, footerRef, location.pathname);

  return (
    <div className="about-page-bg flex min-h-screen flex-col text-text">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xs focus:bg-primary focus:px-space-3 focus:py-space-2 focus:text-on-primary focus:shadow-mono-2"
      >
        Skip to main content
      </a>
      {header}
      <main id="main-content" className={`w-full flex-1 ${mainClassName}`.trim()}>
        <div key={location.pathname} ref={contentRef} className="min-h-full">
          {children}
        </div>
      </main>
      <div ref={footerRef}>{footer}</div>
    </div>
  );
}

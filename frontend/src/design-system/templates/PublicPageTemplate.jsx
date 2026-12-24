import React, { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocation } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const revealSelector = "h1, h2, h3, h4, h5, h6, p, a, button, label, img, span, [data-home-reveal]";

export function useAnimatedContent(contentRef, footerRef, routeKey) {
  useBrowserLayoutEffect(() => {
    const roots = [contentRef.current, footerRef?.current].filter(Boolean);
    if (!roots.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const seen = new WeakSet();
    const context = gsap.context(() => {});
    let refreshFrame = 0;
    const scheduleRefresh = () => {
      if (refreshFrame) return;
      refreshFrame = window.requestAnimationFrame(() => {
        refreshFrame = 0;
        ScrollTrigger.refresh();
      });
    };

    function reveal(node, root) {
      if (!(node instanceof Element)) return;
      const targets = [
        ...(node.matches(revealSelector) ? [node] : []),
        ...node.querySelectorAll(revealSelector)
      ];
      context.add(() => {
        targets.forEach((target) => {
          if (seen.has(target) || target.closest('[data-beam-footer], [data-no-reveal], [aria-hidden="true"], [role="status"], .sr-only')) return;
          if (target.tagName === "SPAN" && (target.children.length || !target.textContent.trim())) return;
          const parent = target.parentElement?.closest(revealSelector);
          if (parent && root.contains(parent)) return;
          seen.add(target);
          if (window.getComputedStyle(target).display === "inline") {
            gsap.set(target, { display: "inline-block" });
          }
          gsap.fromTo(target, { y: 100, opacity: 0 }, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: target, start: "top 90%", once: true }
          });
        });
      });
    }

    const observers = roots.map((root) => {
      reveal(root, root);
      const observer = new MutationObserver((records) => {
        records.forEach((record) => record.addedNodes.forEach((node) => reveal(node, root)));
        scheduleRefresh();
      });
      observer.observe(root, { childList: true, subtree: true });
      return observer;
    });
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(scheduleRefresh);
    roots.forEach((root) => resize?.observe(root));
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
      if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
      resize?.disconnect();
      observers.forEach((observer) => observer.disconnect());
      roots.forEach((root) => root.removeEventListener("focusin", showFocused));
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
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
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

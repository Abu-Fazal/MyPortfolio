import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocation } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

export function PublicPageTemplate({ header, footer, children, mainClassName = "" }) {
  const location = useLocation();
  const contentRef = useRef(null);

  useEffect(() => {
    const root = contentRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const context = gsap.context(() => {
      const sections = gsap.utils.toArray("section", root);
      sections.forEach((section, index) => {
        const targets = section.querySelectorAll(":scope > div, :scope > h1, :scope > p, :scope > article");
        if (!targets.length) return;
        gsap.fromTo(targets,
          { autoAlpha: 0, y: 34 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: {
              trigger: section,
              start: index === 0 ? "top 90%" : "top 82%",
              once: true
            }
          }
        );
      });

      const cards = gsap.utils.toArray("[data-scroll-card]", root);
      cards.forEach((card, index) => {
        gsap.fromTo(card,
          { y: 42, autoAlpha: 0, rotateX: 2 },
          {
            y: 0,
            autoAlpha: 1,
            rotateX: 0,
            duration: 0.85,
            delay: Math.min(index * 0.07, 0.28),
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 88%", once: true }
          }
        );
      });

      ScrollTrigger.refresh();
    }, root);

    return () => context.revert();
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xs focus:bg-primary focus:px-space-3 focus:py-space-2 focus:text-on-primary focus:shadow-mono-2"
      >
        Skip to main content
      </a>

      {header}

      <main
        id="main-content"
        className={`w-full flex-1 ${mainClassName}`.trim()}
      >
          <motion.div
            key={location.pathname}
            ref={contentRef}
            className="min-h-full"
            initial={{ opacity: 0, y: 12, filter: "blur(3px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
      </main>

      {footer}
    </div>
  );
}

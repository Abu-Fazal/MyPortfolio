import React, { useEffect, useRef } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "../../shared/utils/helmet.js";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { StateCard } from "../../design-system/molecules/index.js";
import { useThemeStore, useUiStore } from "../../shared/store/index.js";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false
    }
  }
});

/**
 * Top-level React Error Boundary catching unhandled UI render errors safely.
 */
export class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleReload = () => {
    this.setState({ hasError: false });
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-background p-space-6">
          <StateCard
            state="error"
            title="Something went wrong"
            description="An unexpected interface error occurred. Please reload to continue."
            actionLabel="Reload Page"
            onAction={this.handleReload}
          />
        </div>
      );
    }

    return this.props.children;
  }
}

function ThemeInitializer() {
  const initTheme = useThemeStore((state) => state.initTheme);

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return null;
}

function ImageLoadingObserver() {
  useEffect(() => {
    function updateImage(image) {
      if (!(image instanceof HTMLImageElement)) return;
      const hasSource = image.hasAttribute("src") || image.hasAttribute("srcset");
      image.toggleAttribute("data-loading-image", hasSource && !image.complete);
    }

    function scan(node) {
      if (node instanceof HTMLImageElement) updateImage(node);
      if (node instanceof Element) node.querySelectorAll("img").forEach(updateImage);
    }

    const onSettled = (event) => updateImage(event.target);
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "attributes") updateImage(record.target);
        else record.addedNodes.forEach(scan);
      }
    });
    scan(document.body);
    document.addEventListener("load", onSettled, true);
    document.addEventListener("error", onSettled, true);
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["src", "srcset"]
    });
    return () => {
      observer.disconnect();
      document.removeEventListener("load", onSettled, true);
      document.removeEventListener("error", onSettled, true);
    };
  }, []);
  return null;
}

function SmoothScrollManager() {
  const lenisRef = useRef(null);
  const isOverlayOpen = useUiStore((state) => state.isMobileMenuOpen || state.isIssueModalOpen);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    gsap.registerPlugin(ScrollTrigger);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarseQuery = window.matchMedia("(pointer: coarse)");
    let lenis = null;
    let tickerCallback = null;

    const cleanupLenis = () => {
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
        tickerCallback = null;
      }
      if (lenis) {
        lenis.off("scroll", ScrollTrigger.update);
        lenis.destroy();
        lenis = null;
      }
      lenisRef.current = null;
    };

    const initLenis = () => {
      if (motionQuery.matches || coarseQuery.matches || lenis) return;

      lenis = new Lenis({
        duration: 1.35,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.35,
        autoRaf: false,
        anchors: { offset: -72 },
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
        prevent: (node) =>
          Boolean(node?.closest?.('[role="dialog"], dialog, [data-lenis-prevent]'))
      });

      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      tickerCallback = (time) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);

      if (useUiStore.getState().isMobileMenuOpen || useUiStore.getState().isIssueModalOpen) {
        lenis.stop();
      }
    };

    initLenis();

    const handlePreferenceChange = () => {
      if (motionQuery.matches || coarseQuery.matches) cleanupLenis();
      else initLenis();
    };

    motionQuery.addEventListener("change", handlePreferenceChange);
    coarseQuery.addEventListener("change", handlePreferenceChange);

    return () => {
      motionQuery.removeEventListener("change", handlePreferenceChange);
      coarseQuery.removeEventListener("change", handlePreferenceChange);
      cleanupLenis();
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isOverlayOpen) lenis.stop();
    else lenis.start();
  }, [isOverlayOpen]);

  return null;
}

/**
 * Root application providers wrapping Helmet SEO, TanStack Query, Theme sync, Toast, and ErrorBoundary.
 */
export function AppProviders({ children }) {
  const theme = useThemeStore((state) => state.theme);

  return (
    <AppErrorBoundary>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeInitializer />
          <SmoothScrollManager />
          <ImageLoadingObserver />
          {children}
          <ToastContainer
            position="bottom-right"
            theme={theme === "dark" ? "dark" : "light"}
            autoClose={4000}
            hideProgressBar={false}
          />
        </QueryClientProvider>
      </HelmetProvider>
    </AppErrorBoundary>
  );
}

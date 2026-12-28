import React, { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { AnalyticsConsentBanner, Footer, Header, IssueReportModal } from "../../design-system/organisms/index.js";
import { PublicPageTemplate } from "../../design-system/templates/index.js";
import { useAuthStore, useThemeStore, useUiStore } from "../../shared/store/index.js";
import { contentApi } from "../../services/api/content.api.js";
import { PageSEO } from "../../shared/components/PageSEO.jsx";
import { useAnalyticsConsent } from "../../shared/utils/analytics-consent.js";

/**
 * Connected Public Layout binding React Router and Zustand state to templates and organisms.
 */
export function PublicLayout({ children }) {
  const location = useLocation();
  const analyticsConsent = useAnalyticsConsent();
  useEffect(() => {
    if (analyticsConsent !== "accepted") return undefined;
    const path = location.pathname.slice(0, 200);
    contentApi.trackAnalyticsEvent({ type: "page_view", path }).catch(() => {});
    const sections = [...document.querySelectorAll("main section, main article")];
    const seen = new WeakSet();
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !seen.has(entry.target)) {
          seen.add(entry.target);
          const index = sections.indexOf(entry.target);
          const target = (entry.target.id || `section-${index + 1}`).toLowerCase().replace(/[^a-z0-9/_-]/g, "-").slice(0, 100);
          contentApi.trackAnalyticsEvent({ type: "section_view", path, target }).catch(() => {});
        }
      });
    }, { threshold: 0.35 });
    sections.forEach((section) => observer?.observe(section));
    const onClick = (event) => {
      const element = event.target.closest("a[href],button");
      if (!element) return;
      const href = element.getAttribute("href");
      const target = href ? (() => { try { return new URL(href, window.location.origin).pathname; } catch { return "link"; } })() : (element.id || element.tagName.toLowerCase());
      contentApi.trackAnalyticsEvent({ type: "click", path, target: String(target).toLowerCase().replace(/[^a-z0-9/_-]/g, "-").slice(0, 100) }).catch(() => {});
    };
    document.addEventListener("click", onClick, { passive: true });
    return () => { observer?.disconnect(); document.removeEventListener("click", onClick); };
  }, [location.pathname, analyticsConsent]);
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const role = useAuthStore((state) => state.role);
  const isMobileMenuOpen = useUiStore((state) => state.isMobileMenuOpen);
  const toggleMobileMenu = useUiStore((state) => state.toggleMobileMenu);
  const closeMobileMenu = useUiStore((state) => state.closeMobileMenu);
  const openIssueModal = useUiStore((state) => state.openIssueModal);
  const isIssueModalOpen = useUiStore((state) => state.isIssueModalOpen);
  const closeIssueModal = useUiStore((state) => state.closeIssueModal);

  return (
    <>
      <PageSEO />
      <PublicPageTemplate
        header={
          <Header
            currentPath={location.pathname}
            theme={theme}
            onToggleTheme={toggleTheme}
            isAuthenticated={isAuthenticated}
            role={role}
            userName={user?.name || ""}
            userEmail={user?.email || ""}
            userProfileImage={user?.profileImage || ""}
            isMobileMenuOpen={isMobileMenuOpen}
            onToggleMobileMenu={toggleMobileMenu}
            onCloseMobileMenu={closeMobileMenu}
            LinkComponent={Link}
            onOpenIssueReport={openIssueModal}
          />
        }
        footer={<Footer LinkComponent={Link} onOpenIssueReport={openIssueModal} />}
      >
        {children || <Outlet />}
      </PublicPageTemplate>
      <IssueReportModal open={isIssueModalOpen} onClose={closeIssueModal} />
      <AnalyticsConsentBanner />
    </>
  );
}

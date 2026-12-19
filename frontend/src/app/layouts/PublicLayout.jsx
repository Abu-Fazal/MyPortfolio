import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { SushiFooter, SushiHeader, SushiIssueReportModal } from "../../design-system/organisms/index.js";
import { PublicPageTemplate } from "../../design-system/templates/index.js";
import { useAuthStore, useThemeStore, useUiStore } from "../../shared/store/index.js";

/**
 * Connected Public Layout binding React Router and Zustand state to Sushi templates and organisms.
 */
export function PublicLayout({ children }) {
  const location = useLocation();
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
      <PublicPageTemplate
        header={
          <SushiHeader
            currentPath={location.pathname}
            theme={theme}
            onToggleTheme={toggleTheme}
            isAuthenticated={isAuthenticated}
            role={role}
            userName={user?.name || ""}
            isMobileMenuOpen={isMobileMenuOpen}
            onToggleMobileMenu={toggleMobileMenu}
            onCloseMobileMenu={closeMobileMenu}
            LinkComponent={Link}
          />
        }
        footer={<SushiFooter onOpenIssueReport={openIssueModal} LinkComponent={Link} />}
      >
        {children || <Outlet />}
      </PublicPageTemplate>
      <SushiIssueReportModal open={isIssueModalOpen} onClose={closeIssueModal} />
    </>
  );
}

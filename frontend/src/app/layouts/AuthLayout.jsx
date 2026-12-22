import React from "react";
import { AnimatedRouteContent } from "../../design-system/templates/PublicPageTemplate.jsx";
import { Link, Outlet, useLocation } from "react-router-dom";
import { AuthTemplate } from "../../design-system/templates/index.js";
import { useThemeStore } from "../../shared/store/index.js";

/**
 * Connected Auth Layout selecting title/subtitle context for /login and /admin/login.
 */
export function AuthLayout({ children }) {
  const location = useLocation();
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  const isAdminLogin = location.pathname.startsWith("/admin/login");
  if (!isAdminLogin) {
    return (
      <AnimatedRouteContent routeKey={location.pathname}>
        {children || <Outlet />}
      </AnimatedRouteContent>
    );
  }
  const title = isAdminLogin ? "Administrator Sign In" : "Sign In";
  const subtitle = isAdminLogin
    ? "Restricted access using Admin username and password"
    : "Continue with Google to like and comment on Journal articles";

  return (
    <AnimatedRouteContent routeKey={location.pathname}>
    <AuthTemplate
      title={title}
      subtitle={subtitle}
      theme={theme}
      onToggleTheme={toggleTheme}
      LinkComponent={Link}
    >
      {children || <Outlet />}
    </AuthTemplate>
    </AnimatedRouteContent>
  );
}

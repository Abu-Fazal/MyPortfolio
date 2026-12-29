import React from "react";
import { AnimatedRouteContent } from "../../design-system/templates/PublicPageTemplate.jsx";
import { Outlet } from "react-router-dom";

/**
 * Unified Auth Layout keeping /login and /admin/login mounted inside one smooth card shell.
 */
export function AuthLayout({ children }) {
  return (
    <AnimatedRouteContent routeKey="/auth">
      {children || <Outlet />}
    </AnimatedRouteContent>
  );
}

import React from "react";
import { motion } from "framer-motion";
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
      <motion.div key={location.pathname} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
        {children || <Outlet />}
      </motion.div>
    );
  }
  const title = isAdminLogin ? "Administrator Sign In" : "Sign In";
  const subtitle = isAdminLogin
    ? "Restricted access using Admin username and password"
    : "Continue with Google to like and comment on Journal articles";

  return (
    <AuthTemplate
      title={title}
      subtitle={subtitle}
      theme={theme}
      onToggleTheme={toggleTheme}
      LinkComponent={Link}
    >
      {children || <Outlet />}
    </AuthTemplate>
  );
}

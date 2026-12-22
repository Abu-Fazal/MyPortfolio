import React from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AdminSidebar } from "../../design-system/organisms/index.js";
import { AdminDashboardTemplate } from "../../design-system/templates/index.js";
import { authApi } from "../../services/api/index.js";
import { useAuthStore, useThemeStore, useUiStore } from "../../shared/store/index.js";

/**
 * Connected Admin Layout binding protected admin navigation, theme toggle, and logout.
 */
export function AdminLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const user = useAuthStore((state) => state.user);
  const logoutStore = useAuthStore((state) => state.logout);
  const collapsed = useUiStore((state) => state.isAdminSidebarCollapsed);
  const toggleSidebar = useUiStore((state) => state.toggleAdminSidebar);

  async function handleAdminLogout() {
    try {
      await authApi.logoutAdmin();
    } catch {
      // Clear local admin session regardless of network failure.
    } finally {
      logoutStore();
      navigate("/admin/login", { replace: true });
    }
  }

  return (
    <AdminDashboardTemplate
      sidebar={
        <AdminSidebar
          currentPath={location.pathname}
          collapsed={collapsed}
          onToggleCollapse={toggleSidebar}
          LinkComponent={Link}
        />
      }
      adminName={user?.name || user?.username || "Administrator"}
      theme={theme}
      onToggleTheme={toggleTheme}
      onLogout={handleAdminLogout}
      routeKey={location.pathname}
    >
      {children || <Outlet />}
    </AdminDashboardTemplate>
  );
}

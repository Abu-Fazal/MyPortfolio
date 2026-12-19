import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../../shared/store/auth.store.js";
import {
  evaluateAdminRouteAccess,
  evaluatePublicRouteAccess,
  evaluateUserRouteAccess
} from "./guard-helpers.js";

/**
 * Route guard for public routes with optional redirect for already-authenticated users.
 */
export function PublicRoute({ redirectIfAuthenticated = false, children }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const role = useAuthStore((state) => state.role);
  const decision = evaluatePublicRouteAccess(
    { isAuthenticated, role },
    { redirectIfAuthenticated }
  );

  if (!decision.allowed) {
    return <Navigate to={decision.redirectTo} replace />;
  }

  return children || <Outlet />;
}

/**
 * Route guard protecting regular Google-authenticated user routes (/account).
 */
export function UserRoute({ children }) {
  const location = useLocation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const role = useAuthStore((state) => state.role);
  const decision = evaluateUserRouteAccess({ isAuthenticated, role });

  if (!decision.allowed) {
    return <Navigate to={decision.redirectTo} state={{ from: location.pathname }} replace />;
  }

  return children || <Outlet />;
}

/**
 * Route guard protecting /admin/* routes for authenticated Admin role only.
 */
export function AdminRoute({ children }) {
  const location = useLocation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const role = useAuthStore((state) => state.role);
  const decision = evaluateAdminRouteAccess({ isAuthenticated, role });

  if (!decision.allowed) {
    return <Navigate to={decision.redirectTo} state={{ from: location.pathname }} replace />;
  }

  return children || <Outlet />;
}

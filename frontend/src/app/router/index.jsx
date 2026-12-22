import React, { Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AdminLayout, AuthLayout, PublicLayout } from "../layouts/index.js";
import { ADMIN_ROUTE_DEFINITIONS, buildAdminRouteElements } from "./admin.routes.jsx";
import { AUTH_ROUTE_DEFINITIONS, buildAuthRouteElements } from "./auth.routes.jsx";
import { PUBLIC_ROUTE_DEFINITIONS, buildPublicRouteElements } from "./public.routes.jsx";
import { AdminRoute, PublicRoute, UserRoute } from "./route-guards.jsx";

/**
 * Declarative route manifest exposed for routing tests and navigation metadata.
 */
export const routes = [
  ...PUBLIC_ROUTE_DEFINITIONS.map((r) => ({ ...r, access: "public" })),
  ...AUTH_ROUTE_DEFINITIONS.map((r) => ({ ...r, access: r.guard })),
  ...ADMIN_ROUTE_DEFINITIONS.map((r) => ({ ...r, access: "adminOnly" }))
];

/**
 * Renders the full React Router v7 route tree guarded by PublicRoute, UserRoute, and AdminRoute.
 */
export function AppRoutes() {
  const publicElements = buildPublicRouteElements();
  const authElements = buildAuthRouteElements();
  const adminElements = buildAdminRouteElements();

  const guestOnlyAuthRoutes = authElements.filter((item) => item.guard === "publicGuestOnly");
  const userProtectedRoutes = authElements.filter((item) => item.guard === "userOnly");

  return (
    <Suspense fallback={<div className="flex min-h-[40vh] items-center justify-center text-on-surface-variant" role="status">Loading page...</div>}>
      <Routes>
      {/* Protected Administrator Routes */}
      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          {adminElements.map((item) => (
            <Route key={item.path} path={item.path} element={item.element} />
          ))}
        </Route>
      </Route>

      {/* Protected Regular User Account Routes */}
      <Route element={<UserRoute />}>
        <Route element={<PublicLayout />}>
          {userProtectedRoutes.map((item) => (
            <Route key={item.path} path={item.path} element={item.element} />
          ))}
        </Route>
      </Route>

      {/* Guest Authentication Entry Routes */}
      <Route element={<PublicRoute redirectIfAuthenticated />}>
        <Route element={<AuthLayout />}>
          {guestOnlyAuthRoutes.map((item) => (
            <Route key={item.path} path={item.path} element={item.element} />
          ))}
        </Route>
      </Route>

      {/* Public Portfolio & Resource Routes + 404 Catch-All */}
      <Route element={<PublicRoute />}>
        <Route element={<PublicLayout />}>
          {publicElements.map((item) => (
            <Route key={item.path} path={item.path} element={item.element} />
          ))}
        </Route>
      </Route>
      </Routes>
    </Suspense>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

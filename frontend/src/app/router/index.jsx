import React, { Suspense } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { LoadingSkeleton, getPageSkeletonVariant } from "../../design-system/molecules/index.js";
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

function RouteLoadingSkeleton() {
  const { pathname } = useLocation();
  return (
    <LoadingSkeleton
      variant={getPageSkeletonVariant(pathname)}
      label="Loading page"
      className={/^\/journal\/[^/]+/.test(pathname) ? "min-h-[60vh] bg-surface px-6 pb-16 pt-16 sm:px-8" : "min-h-[60vh]"}
    />
  );
}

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
    <Suspense fallback={<RouteLoadingSkeleton />}>
      <Routes>
      {/* Protected Administrator Routes */}
      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          {adminElements.map((item) => (
            <Route key={item.path} path={item.path} element={<Suspense fallback={<RouteLoadingSkeleton />}>{item.element}</Suspense>} />
          ))}
        </Route>
      </Route>

      {/* Protected Regular User Account Routes */}
      <Route element={<UserRoute />}>
        <Route element={<PublicLayout />}>
          {userProtectedRoutes.map((item) => (
            <Route key={item.path} path={item.path} element={<Suspense fallback={<RouteLoadingSkeleton />}>{item.element}</Suspense>} />
          ))}
        </Route>
      </Route>

      {/* Guest Authentication Entry Routes */}
      <Route element={<PublicRoute redirectIfAuthenticated />}>
        <Route element={<AuthLayout />}>
          {guestOnlyAuthRoutes.map((item) => (
            <Route key={item.path} path={item.path} element={<Suspense fallback={<RouteLoadingSkeleton />}>{item.element}</Suspense>} />
          ))}
        </Route>
      </Route>

      {/* Public Portfolio & Resource Routes + 404 Catch-All */}
      <Route element={<PublicRoute />}>
        <Route element={<PublicLayout />}>
          {publicElements.map((item) => (
            <Route key={item.path} path={item.path} element={<Suspense fallback={<RouteLoadingSkeleton />}>{item.element}</Suspense>} />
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

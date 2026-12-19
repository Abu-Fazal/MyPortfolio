/**
 * Pure guard evaluator for PublicRoute.
 */
export function evaluatePublicRouteAccess(
  { isAuthenticated = false, role = null },
  { redirectIfAuthenticated = false } = {}
) {
  if (redirectIfAuthenticated && isAuthenticated) {
    return {
      allowed: false,
      redirectTo: role === "admin" ? "/admin" : "/account"
    };
  }

  return { allowed: true, redirectTo: null };
}

/**
 * Pure guard evaluator for UserRoute (registered Google users only).
 */
export function evaluateUserRouteAccess({ isAuthenticated = false, role = null }) {
  if (!isAuthenticated) {
    return { allowed: false, redirectTo: "/login" };
  }

  if (role === "admin") {
    return { allowed: false, redirectTo: "/admin" };
  }

  if (role !== "user") {
    return { allowed: false, redirectTo: "/login" };
  }

  return { allowed: true, redirectTo: null };
}

/**
 * Pure guard evaluator for AdminRoute (sole Administrator role only).
 */
export function evaluateAdminRouteAccess({ isAuthenticated = false, role = null }) {
  if (!isAuthenticated) {
    return { allowed: false, redirectTo: "/admin/login" };
  }

  if (role !== "admin") {
    return { allowed: false, redirectTo: "/" };
  }

  return { allowed: true, redirectTo: null };
}

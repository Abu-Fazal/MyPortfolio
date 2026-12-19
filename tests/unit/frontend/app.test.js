import { test, describe, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { useAuthStore } from "../../../frontend/src/shared/store/auth.store.js";
import {
  DEFAULT_THEME,
  useThemeStore
} from "../../../frontend/src/shared/store/theme.store.js";
import { useUiStore } from "../../../frontend/src/shared/store/ui.store.js";
import {
  evaluateAdminRouteAccess,
  evaluatePublicRouteAccess,
  evaluateUserRouteAccess
} from "../../../frontend/src/app/router/guard-helpers.js";

describe("Frontend Store and Router Tests", () => {
  beforeEach(() => {
    useAuthStore.getState().logout();
    useThemeStore.getState().setTheme(DEFAULT_THEME);
    useUiStore.getState().resetUi();
  });

  test("Auth Zustand store initializes with unauthenticated state", () => {
    const initialState = useAuthStore.getState();
    assert.strictEqual(initialState.isAuthenticated, false);
    assert.strictEqual(initialState.user, null);
    assert.strictEqual(initialState.role, null);
    assert.strictEqual(initialState.accessToken, null);
  });

  test("Auth store correctly updates user, role, access token, and logout state", () => {
    useAuthStore.getState().setUser({ name: "Abu Fazal" }, "admin", "access-jwt-123");
    const updatedState = useAuthStore.getState();
    assert.strictEqual(updatedState.isAuthenticated, true);
    assert.strictEqual(updatedState.role, "admin");
    assert.strictEqual(updatedState.accessToken, "access-jwt-123");

    useAuthStore.getState().logout();
    assert.strictEqual(useAuthStore.getState().isAuthenticated, false);
    assert.strictEqual(useAuthStore.getState().accessToken, null);
  });

  test("Theme store defaults to light mode and toggles cleanly", () => {
    assert.strictEqual(useThemeStore.getState().theme, "light");

    useThemeStore.getState().toggleTheme();
    assert.strictEqual(useThemeStore.getState().theme, "dark");

    useThemeStore.getState().toggleTheme();
    assert.strictEqual(useThemeStore.getState().theme, "light");

    useThemeStore.getState().setTheme("invalid-theme");
    assert.strictEqual(useThemeStore.getState().theme, "light");
  });

  test("UI store manages mobile menu, admin sidebar, and issue modal flags", () => {
    useUiStore.getState().toggleMobileMenu();
    assert.strictEqual(useUiStore.getState().isMobileMenuOpen, true);

    useUiStore.getState().closeMobileMenu();
    assert.strictEqual(useUiStore.getState().isMobileMenuOpen, false);

    useUiStore.getState().toggleAdminSidebar();
    assert.strictEqual(useUiStore.getState().isAdminSidebarCollapsed, true);

    useUiStore.getState().openIssueModal();
    assert.strictEqual(useUiStore.getState().isIssueModalOpen, true);

    useUiStore.getState().resetUi();
    assert.strictEqual(useUiStore.getState().isAdminSidebarCollapsed, false);
    assert.strictEqual(useUiStore.getState().isIssueModalOpen, false);
  });

  test("Route guard evaluators enforce PublicRoute, UserRoute, and AdminRoute boundaries", () => {
    // PublicRoute allows guests and authenticated visitors by default
    assert.deepStrictEqual(
      evaluatePublicRouteAccess({ isAuthenticated: false, role: null }),
      { allowed: true, redirectTo: null }
    );

    // Guest-only auth entry redirects authenticated users appropriately
    assert.deepStrictEqual(
      evaluatePublicRouteAccess(
        { isAuthenticated: true, role: "user" },
        { redirectIfAuthenticated: true }
      ),
      { allowed: false, redirectTo: "/account" }
    );
    assert.deepStrictEqual(
      evaluatePublicRouteAccess(
        { isAuthenticated: true, role: "admin" },
        { redirectIfAuthenticated: true }
      ),
      { allowed: false, redirectTo: "/admin" }
    );

    // UserRoute restricts unauthenticated guests and redirects admin to /admin
    assert.deepStrictEqual(
      evaluateUserRouteAccess({ isAuthenticated: false, role: null }),
      { allowed: false, redirectTo: "/login" }
    );
    assert.deepStrictEqual(
      evaluateUserRouteAccess({ isAuthenticated: true, role: "user" }),
      { allowed: true, redirectTo: null }
    );
    assert.deepStrictEqual(
      evaluateUserRouteAccess({ isAuthenticated: true, role: "admin" }),
      { allowed: false, redirectTo: "/admin" }
    );

    // AdminRoute restricts guests and regular users strictly
    assert.deepStrictEqual(
      evaluateAdminRouteAccess({ isAuthenticated: false, role: null }),
      { allowed: false, redirectTo: "/admin/login" }
    );
    assert.deepStrictEqual(
      evaluateAdminRouteAccess({ isAuthenticated: true, role: "user" }),
      { allowed: false, redirectTo: "/" }
    );
    assert.deepStrictEqual(
      evaluateAdminRouteAccess({ isAuthenticated: true, role: "admin" }),
      { allowed: true, redirectTo: null }
    );
  });
});

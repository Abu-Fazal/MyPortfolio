import { test, describe, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { register } from "node:module";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HelmetProvider } from "../../../frontend/src/shared/utils/helmet.js";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Register Node 20+ compatible JSX/CSS loader for Node native test runner
const esbuildUrl = import.meta.resolve("esbuild");
const jsxCssLoaderSource = `
import fs from "node:fs";
import { fileURLToPath } from "node:url";

let esbuild;

export async function initialize(data) {
  const mod = await import(data.esbuildUrl);
  esbuild = mod.default || mod;
}

export async function load(url, context, nextLoad) {
  if (url.endsWith(".jsx")) {
    const source = fs.readFileSync(fileURLToPath(url), "utf8");
    const { code } = esbuild.transformSync(source, {
      loader: "jsx",
      format: "esm",
      jsx: "automatic",
      sourcefile: url
    });
    return { format: "module", shortCircuit: true, source: code };
  }
  if (url.endsWith(".css")) {
    return { format: "module", shortCircuit: true, source: "" };
  }
  return nextLoad(url, context);
}
`;

register(`data:text/javascript,${encodeURIComponent(jsxCssLoaderSource)}`, {
  parentURL: import.meta.url,
  data: { esbuildUrl }
});

const {
  Button,
  Divider,
  Input,
  Label,
  Spinner,
  Tag,
  Text,
  Toggle
} = await import("../../../frontend/src/design-system/atoms/index.js");

const {
  FormField,
  ImageFrame,
  RatingBadge,
  SearchBox,
  StateCard,
  ThemeToggle
} = await import("../../../frontend/src/design-system/molecules/index.js");

const {
  AdminSidebar,
  Footer,
  Header
} = await import("../../../frontend/src/design-system/organisms/index.js");

const {
  AdminDashboardTemplate,
  AuthTemplate,
  PublicPageTemplate
} = await import("../../../frontend/src/design-system/templates/index.js");

const { routes } = await import("../../../frontend/src/app/router/index.jsx");
const {
  evaluateAdminRouteAccess,
  evaluatePublicRouteAccess,
  evaluateUserRouteAccess
} = await import("../../../frontend/src/app/router/guard-helpers.js");
const { ShellPage } = await import("../../../frontend/src/design-system/pages/ShellPage.jsx");
const { default: AdminLoginPage } = await import("../../../frontend/src/features/admin/pages/AdminLoginPage.jsx");
const { default: NotFoundPage } = await import("../../../frontend/src/features/public/pages/NotFoundPage.jsx");
const { useAuthStore } = await import("../../../frontend/src/shared/store/auth.store.js");

function renderWithProviders(element) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } }
  });

  return renderToStaticMarkup(
    React.createElement(
      QueryClientProvider,
      { client: queryClient },
      React.createElement(
        HelmetProvider,
        null,
        React.createElement(MemoryRouter, { initialEntries: ["/"] }, element)
      )
    )
  );
}

describe("Monochrome UI Library, Organisms, Templates & React Router v7 Tests", () => {
  beforeEach(() => {
    useAuthStore.getState().logout();
  });

  test("Monochrome Atoms render exact Monochrome typography, variants, tags, toggles, and labels", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        "div",
        null,
        React.createElement(Text, { as: "h1", scale: 900, weight: "semibold" }, "Heading 900"),
        React.createElement(Button, { variant: "outline" }, "Explore"),
        React.createElement(Button, { loading: true }, "Submit"),
        React.createElement(Label, { htmlFor: "email", required: true }, "Email"),
        React.createElement(Input, { id: "email", variant: "underline", hasError: true }),
        React.createElement(Tag, { tone: "exclusive" }, "EXCLUSIVE"),
        React.createElement(Toggle, { checked: true, label: "Enable" }),
        React.createElement(Spinner, { label: "Loading feed" }),
        React.createElement(Divider)
      )
    );

    assert.ok(html.includes("text-h2"));
    assert.ok(html.includes("font-semibold"));
    assert.ok(html.includes("Explore"));
    assert.ok(html.includes('aria-label="Loading feed"'));
    assert.ok(html.includes('aria-invalid="true"'));
    assert.ok(html.includes("EXCLUSIVE"));
    assert.ok(html.includes('aria-checked="true"'));
    assert.ok(html.includes("Loading feed"));
  });

  test("Monochrome Molecules render form fields, search box, rating badge, image frames, and state cards", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        "div",
        null,
        React.createElement(FormField, {
          id: "name",
          label: "Full Name",
          required: true,
          error: "Name is required"
        }),
        React.createElement(SearchBox, { value: "React", onChange: () => {}, onClear: () => {} }),
        React.createElement(RatingBadge, { rating: "4.8", reviewCount: "120 Reviews" }),
        React.createElement(ImageFrame, {
          src: "https://example.com/cover.webp",
          alt: "Project cover",
          frameType: "info",
          bannerText: "Offer or Info"
        }),
        React.createElement(ImageFrame, { frameType: "noMedia" }),
        React.createElement(StateCard, {
          state: "error",
          title: "Failed to load",
          actionLabel: "Retry",
          onAction: () => {}
        }),
        React.createElement(ThemeToggle, { theme: "light", showLabel: true })
      )
    );

    assert.ok(html.includes("Name is required"));
    assert.ok(html.includes('aria-label="Clear search"'));
    assert.ok(html.includes("4.8"));
    assert.ok(html.includes("120 Reviews"));
    assert.ok(html.includes("Offer or Info"));
    assert.ok(html.includes("No Media Available"));
    assert.ok(html.includes("Failed to load"));
    assert.ok(html.includes("Retry"));
  });

  test("Monochrome Organisms and Templates render accessible navigation, footer, sidebar, and layout shells", () => {
    const headerHtml = renderToStaticMarkup(
      React.createElement(Header, {
        currentPath: "/work",
        isMobileMenuOpen: true,
        isAuthenticated: true,
        role: "admin",
        userName: "Abu Fazal",
        onOpenIssueReport: () => {}
      })
    );
    assert.ok(headerHtml.includes("Abu Fazal"));
    assert.ok(headerHtml.includes('aria-current="page"'));
    assert.ok(headerHtml.includes('id="mobile-menu-drawer"'));
    assert.ok(headerHtml.includes("Report a Problem"));

    const footerHtml = renderToStaticMarkup(
      React.createElement(Footer, { onOpenIssueReport: () => {} })
    );
    assert.ok(footerHtml.includes("Abu Fazal"));
    assert.ok(footerHtml.includes("Report a Problem"));
    assert.ok(footerHtml.includes("https://github.com/Abu-Fazal"));

    const sidebarHtml = renderToStaticMarkup(
      React.createElement(AdminSidebar, { currentPath: "/admin/projects" })
    );
    assert.ok(sidebarHtml.includes("Content Management"));
    assert.ok(sidebarHtml.includes("Projects"));

    const templateHtml = renderToStaticMarkup(
      React.createElement(
        MemoryRouter,
        { initialEntries: ["/"] },
        React.createElement(
          PublicPageTemplate,
          { header: "HDR", footer: "FTR" },
          React.createElement("p", null, "Main Content")
        )
      )
    );
    assert.ok(templateHtml.includes("Skip to main content"));
    assert.ok(templateHtml.includes('id="main-content"'));

    const authTplHtml = renderToStaticMarkup(
      React.createElement(AuthTemplate, { title: "Sign In" }, "Form")
    );
    assert.ok(authTplHtml.includes("Back to Home"));

    const adminTplHtml = renderToStaticMarkup(
      React.createElement(
        AdminDashboardTemplate,
        { sidebar: "SIDEBAR", onLogout: () => {} },
        "Panel"
      )
    );
    assert.ok(adminTplHtml.includes("Logout"));
  });

  test("React Router v7 route manifest and guards enforce guest, user, and admin route access", () => {
    assert.ok(routes.some((r) => r.path === "/" && r.access === "public"));
    assert.ok(routes.some((r) => r.path === "/admin" && r.access === "adminOnly"));
    assert.ok(routes.some((r) => r.path === "/account" && r.access === "userOnly"));

    // 1. Pure guard decision matrix used by PublicRoute, UserRoute, and AdminRoute
    assert.deepEqual(evaluatePublicRouteAccess({ isAuthenticated: false, role: null }), {
      allowed: true,
      redirectTo: null
    });
    assert.deepEqual(
      evaluatePublicRouteAccess({ isAuthenticated: true, role: "user" }, { redirectIfAuthenticated: true }),
      { allowed: false, redirectTo: "/account" }
    );
    assert.deepEqual(
      evaluatePublicRouteAccess({ isAuthenticated: true, role: "admin" }, { redirectIfAuthenticated: true }),
      { allowed: false, redirectTo: "/admin" }
    );

    assert.deepEqual(evaluateUserRouteAccess({ isAuthenticated: false, role: null }), {
      allowed: false,
      redirectTo: "/login"
    });
    assert.deepEqual(evaluateUserRouteAccess({ isAuthenticated: true, role: "user" }), {
      allowed: true,
      redirectTo: null
    });
    assert.deepEqual(evaluateUserRouteAccess({ isAuthenticated: true, role: "admin" }), {
      allowed: false,
      redirectTo: "/admin"
    });

    assert.deepEqual(evaluateAdminRouteAccess({ isAuthenticated: false, role: null }), {
      allowed: false,
      redirectTo: "/admin/login"
    });
    assert.deepEqual(evaluateAdminRouteAccess({ isAuthenticated: true, role: "user" }), {
      allowed: false,
      redirectTo: "/"
    });
    assert.deepEqual(evaluateAdminRouteAccess({ isAuthenticated: true, role: "admin" }), {
      allowed: true,
      redirectTo: null
    });

    // 2. Regular authenticated user visiting /account renders User Account shell
    const userAccountHtml = renderWithProviders(
      React.createElement(ShellPage, {
        title: "User Account",
        badge: "ACCOUNT",
        subtitle: "Manage your profile, liked articles, and comments.",
        description: "Authenticated user workspace protected by UserRoute.",
        noIndex: true
      })
    );
    assert.ok(userAccountHtml.includes("User Account"));

    // 3. Guest admin login view renders the protected admin redirect target
    const adminLoginHtml = renderWithProviders(React.createElement(AdminLoginPage));
    assert.ok(adminLoginHtml.includes("Administrator sign in"));

    // 4. Unknown public slug renders dedicated 404 Not Found view
    const notFoundHtml = renderWithProviders(React.createElement(NotFoundPage));
    assert.ok(notFoundHtml.includes("404 — Page Not Found"));
  });
});

import { test, describe, beforeEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";
import esbuild from "esbuild";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HelmetProvider } from "../../../frontend/src/shared/utils/helmet.js";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Register lightweight synchronous JSX/CSS loader for Node native test runner
registerHooks({
  load(url, context, nextLoad) {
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
});

const {
  SushiButton,
  SushiDivider,
  SushiInput,
  SushiLabel,
  SushiSpinner,
  SushiTag,
  SushiText,
  SushiToggle
} = await import("../../../frontend/src/design-system/atoms/index.js");

const {
  SushiFormField,
  SushiImageFrame,
  SushiRatingBadge,
  SushiSearchBox,
  SushiStateCard,
  SushiThemeToggle
} = await import("../../../frontend/src/design-system/molecules/index.js");

const {
  SushiAdminSidebar,
  SushiFooter,
  SushiHeader
} = await import("../../../frontend/src/design-system/organisms/index.js");

const {
  AdminDashboardTemplate,
  AuthTemplate,
  PublicPageTemplate
} = await import("../../../frontend/src/design-system/templates/index.js");

const { AppRoutes, routes } = await import("../../../frontend/src/app/router/index.jsx");
const { useAuthStore } = await import("../../../frontend/src/shared/store/auth.store.js");

function renderWithRouter(initialPath) {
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
        React.createElement(
          MemoryRouter,
          { initialEntries: [initialPath] },
          React.createElement(AppRoutes)
        )
      )
    )
  );
}

describe("Zomato Sushi UI Library, Organisms, Templates & React Router v7 Tests", () => {
  beforeEach(() => {
    useAuthStore.getState().logout();
  });

  test("Sushi Atoms render exact Sushi typography, variants, tags, toggles, and labels", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        "div",
        null,
        React.createElement(SushiText, { as: "h1", scale: 900, weight: "semibold" }, "Heading 900"),
        React.createElement(SushiButton, { variant: "outline" }, "Explore"),
        React.createElement(SushiButton, { loading: true }, "Submit"),
        React.createElement(SushiLabel, { htmlFor: "email", required: true }, "Email"),
        React.createElement(SushiInput, { id: "email", variant: "underline", hasError: true }),
        React.createElement(SushiTag, { tone: "exclusive" }, "EXCLUSIVE"),
        React.createElement(SushiToggle, { checked: true, label: "Enable" }),
        React.createElement(SushiSpinner, { label: "Loading feed" }),
        React.createElement(SushiDivider)
      )
    );

    assert.ok(html.includes("text-sushi-900"));
    assert.ok(html.includes("font-sushi-semibold"));
    assert.ok(html.includes("Explore"));
    assert.ok(html.includes("Loading..."));
    assert.ok(html.includes('aria-invalid="true"'));
    assert.ok(html.includes("EXCLUSIVE"));
    assert.ok(html.includes('aria-checked="true"'));
    assert.ok(html.includes("Loading feed"));
  });

  test("Sushi Molecules render form fields, search box, rating badge, image frames, and state cards", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        "div",
        null,
        React.createElement(SushiFormField, {
          id: "name",
          label: "Full Name",
          required: true,
          error: "Name is required"
        }),
        React.createElement(SushiSearchBox, { value: "React", onChange: () => {}, onClear: () => {} }),
        React.createElement(SushiRatingBadge, { rating: "4.8", reviewCount: "120 Reviews" }),
        React.createElement(SushiImageFrame, {
          src: "https://example.com/cover.webp",
          alt: "Project cover",
          frameType: "info",
          bannerText: "Offer or Info"
        }),
        React.createElement(SushiImageFrame, { frameType: "noMedia" }),
        React.createElement(SushiStateCard, {
          state: "error",
          title: "Failed to load",
          actionLabel: "Retry",
          onAction: () => {}
        }),
        React.createElement(SushiThemeToggle, { theme: "light", showLabel: true })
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

  test("Sushi Organisms and Templates render accessible navigation, footer, sidebar, and layout shells", () => {
    const headerHtml = renderToStaticMarkup(
      React.createElement(SushiHeader, {
        currentPath: "/work",
        isMobileMenuOpen: true,
        isAuthenticated: true,
        role: "admin",
        userName: "Abu Fazal"
      })
    );
    assert.ok(headerHtml.includes("abu fazal"));
    assert.ok(headerHtml.includes('aria-current="page"'));
    assert.ok(headerHtml.includes('id="mobile-primary-nav"'));
    assert.ok(headerHtml.includes("ADMIN"));

    const footerHtml = renderToStaticMarkup(
      React.createElement(SushiFooter, { onOpenIssueReport: () => {} })
    );
    assert.ok(footerHtml.includes("abu fazal all rights reserved"));
    assert.ok(footerHtml.includes("Report a Problem"));
    assert.ok(footerHtml.includes("https://github.com/Abu-Fazal"));

    const sidebarHtml = renderToStaticMarkup(
      React.createElement(SushiAdminSidebar, { currentPath: "/admin/projects" })
    );
    assert.ok(sidebarHtml.includes("Content Management"));
    assert.ok(sidebarHtml.includes("Projects"));

    const templateHtml = renderToStaticMarkup(
      React.createElement(
        PublicPageTemplate,
        { header: "HDR", footer: "FTR" },
        React.createElement("p", null, "Main Content")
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

    // 1. Public home route renders PublicLayout + Home shell
    const homeHtml = renderWithRouter("/");
    assert.ok(homeHtml.includes("abu fazal all rights reserved"));
    assert.ok(homeHtml.includes("Home"));

    // 2. Guest visiting /admin must NOT render protected Admin UI (<Navigate to="/admin/login" />)
    const guestAdminHtml = renderWithRouter("/admin");
    assert.ok(!guestAdminHtml.includes("Admin Panel"));
    assert.ok(!guestAdminHtml.includes("Admin Dashboard"));

    const adminLoginHtml = renderWithRouter("/admin/login");
    assert.ok(adminLoginHtml.includes("Administrator Sign In"));

    // 3. Regular authenticated user visiting /admin must NOT render protected Admin UI
    useAuthStore.getState().setSession({ user: { name: "Reader" }, role: "user" });
    const userOnAdminHtml = renderWithRouter("/admin");
    assert.ok(!userOnAdminHtml.includes("Admin Panel"));
    assert.ok(!userOnAdminHtml.includes("Admin Dashboard"));

    // Regular authenticated user visiting /account renders User Account
    const userAccountHtml = renderWithRouter("/account");
    assert.ok(userAccountHtml.includes("User Account"));

    // 4. Authenticated Admin visiting /admin renders AdminLayout + Admin Dashboard
    useAuthStore.getState().setSession({ user: { name: "Abu Fazal" }, role: "admin" });
    const adminHtml = renderWithRouter("/admin");
    assert.ok(adminHtml.includes("Admin Panel"));
    assert.ok(adminHtml.includes("Admin Dashboard"));

    // 5. Unknown public slug renders dedicated 404 Not Found view
    const notFoundHtml = renderWithRouter("/non-existent-route");
    assert.ok(notFoundHtml.includes("404 — Page Not Found"));
  });
});

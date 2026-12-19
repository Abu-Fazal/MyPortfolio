import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import esbuild from "esbuild";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { create as createZustand } from "zustand";

registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith(".jsx")) {
      const source = readFileSync(fileURLToPath(url), "utf8");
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

const { HelmetProvider } = await import("./frontend/src/shared/utils/helmet.js");
const { AppRoutes } = await import("./frontend/src/app/router/index.jsx");
const { useAuthStore: testStore, AUTH_STORE_ID: testId } = await import("./tests/unit/frontend/../../../frontend/src/shared/store/auth.store.js");
const { useAuthStore: routeStore, AUTH_STORE_ID: routeId } = await import("./frontend/src/shared/store/auth.store.js");

console.log("STORE_IDENTITY", testStore === routeStore, testId, routeId);
routeStore.subscribe((state) => console.log("STORE_CHANGE", state.isAuthenticated, state.role, !!state.user));
testStore.getState().setSession({ user: { name: "Reader" }, role: "user" });
console.log("TEST_STORE_STATE", testStore.getState().isAuthenticated, testStore.getState().role);
console.log("ROUTE_STORE_STATE", routeStore.getState().isAuthenticated, routeStore.getState().role);
function Probe() {
  const selected = routeStore((state) => `${state.isAuthenticated}:${state.role}`);
  return `${selected}|${routeStore.getState().isAuthenticated}`;
}
console.log("PROBE", renderToStaticMarkup(React.createElement(Probe)));

const miniStore = createZustand((set) => ({ value: true, bump: () => set({ value: true }) }));
function MiniProbe() {
  const selected = miniStore((state) => `${state.value}`);
  return `${selected}|${miniStore.getState().value}`;
}
console.log("MINI_PROBE", renderToStaticMarkup(React.createElement(MiniProbe)));

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
const html = renderToStaticMarkup(
  React.createElement(
    QueryClientProvider,
    { client: queryClient },
    React.createElement(
      HelmetProvider,
      null,
      React.createElement(MemoryRouter, { initialEntries: ["/account"] }, React.createElement(AppRoutes))
    )
  )
);
console.log("HTML_LEN", html.length);
console.log(html.slice(0, 600));
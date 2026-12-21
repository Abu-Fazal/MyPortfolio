import React from "react";

export function PublicPageTemplate({ header, footer, children, mainClassName = "" }) {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-mono-sm focus:bg-mono-coal-500 focus:px-mono-base focus:py-mono-small focus:text-white focus:shadow-mono-2"
      >
        Skip to main content
      </a>

      {header}

      <main
        id="main-content"
        className={`w-full flex-1 ${mainClassName}`.trim()}
      >
        {children}
      </main>

      {footer}
    </div>
  );
}

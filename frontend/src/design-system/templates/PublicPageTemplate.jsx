import React from "react";

/**
 * Sushi Public Page Template (TEMPLATES layer).
 * Defines structural skip-link, sticky header, main workspace, and footer slots.
 */
export function PublicPageTemplate({ header, footer, children, mainClassName = "" }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-sushi-coal-500 dark:bg-sushi-coal-500 dark:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-sushi-red-500 focus:px-sushi-base focus:py-sushi-small focus:text-white focus:shadow-sushi-2"
      >
        Skip to main content
      </a>

      {header}

      <main
        id="main-content"
        className={`mx-auto w-full max-w-6xl flex-1 px-sushi-base py-sushi-alone md:px-sushi-loose ${mainClassName}`.trim()}
      >
        {children}
      </main>

      {footer}
    </div>
  );
}

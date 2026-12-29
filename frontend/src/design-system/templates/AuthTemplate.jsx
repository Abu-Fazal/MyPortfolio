import React from "react";
import { ThemeCtaButton } from "../atoms/Button.jsx";
import { Text } from "../atoms/Text.jsx";
import { ThemeToggle } from "../molecules/ThemeToggle.jsx";

function AuthBrandLink({ LinkComponent = "a", to, className = "", children }) {
  if (LinkComponent === "a") {
    return (
      <a href={to} className={className}>
        {children}
      </a>
    );
  }
  return (
    <LinkComponent to={to} className={className}>
      {children}
    </LinkComponent>
  );
}

export function AuthTemplate({
  title = "Sign In",
  subtitle = "",
  theme = "light",
  onToggleTheme,
  LinkComponent = "a",
  children
}) {
  return (
    <div className="about-page-bg flex min-h-screen flex-col text-text">
      <header className="flex flex-wrap items-center justify-between gap-3 px-space-3 py-space-3 md:px-space-6">
        {LinkComponent === "a" ? (
          <ThemeCtaButton
            href="/"
            variant="transparent"
            size="sm"
            pulse={false}
            label="Back to Home"
            data-no-reveal
          />
        ) : (
          <ThemeCtaButton
            as={LinkComponent}
            to="/"
            variant="transparent"
            size="sm"
            pulse={false}
            label="Back to Home"
            data-no-reveal
          />
        )}

        <ThemeToggle theme={theme} onToggle={onToggleTheme} showLabel />
      </header>

      <main className="flex flex-1 items-center justify-center px-space-3 py-space-8">
        <section className="theme-card theme-card--feature w-full max-w-md p-space-8">
          <div className="relative z-[2] mb-space-6 flex flex-col gap-space-1 text-center">
            <Text scale={600} weight="semibold" as="h1" className="theme-gradient-text">
              {title}
            </Text>
            {subtitle ? (
              <Text
                scale={200}
                as="p"
                className="text-text-secondary"
              >
                {subtitle}
              </Text>
            ) : null}
          </div>

          <div className="relative z-[2]">{children}</div>
        </section>
      </main>
    </div>
  );
}

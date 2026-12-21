import React from "react";
import { Icon } from "../atoms/Icon.jsx";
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
    <div className="flex min-h-screen flex-col bg-mono-grey-100 text-mono-coal-500 dark:bg-mono-coal-500 dark:text-white">
      <header className="flex items-center justify-between px-mono-base py-mono-base md:px-mono-loose">
        <AuthBrandLink
          LinkComponent={LinkComponent}
          to="/"
          className="inline-flex items-center gap-mono-small text-mono-coal-500 hover:text-mono-coal-500 dark:text-white"
        >
          <Icon name="arrowLeft" size={16} />
          <Text scale={200} weight="medium">
            Back to Home
          </Text>
        </AuthBrandLink>

        <ThemeToggle theme={theme} onToggle={onToggleTheme} showLabel />
      </header>

      <main className="flex flex-1 items-center justify-center px-mono-base py-mono-alone">
        <section className="w-full max-w-md rounded-mono-lg border border-mono-grey-200 bg-white p-mono-alone shadow-mono-2 dark:border-mono-grey-800 dark:bg-mono-coal-600">
          <div className="mb-mono-loose flex flex-col gap-mono-nano text-center">
            <Text scale={600} weight="semibold" as="h1">
              {title}
            </Text>
            {subtitle ? (
              <Text
                scale={200}
                as="p"
                className="text-mono-grey-400 dark:text-mono-grey-300"
              >
                {subtitle}
              </Text>
            ) : null}
          </div>

          {children}
        </section>
      </main>
    </div>
  );
}

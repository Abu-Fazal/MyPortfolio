import React from "react";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiText } from "../atoms/SushiText.jsx";
import { SushiThemeToggle } from "../molecules/SushiThemeToggle.jsx";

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

/**
 * Sushi Auth Template (TEMPLATES layer).
 * Centered authentication wireframe skeleton with isolated user/admin entry card.
 */
export function AuthTemplate({
  title = "Sign In",
  subtitle = "",
  theme = "light",
  onToggleTheme,
  LinkComponent = "a",
  children
}) {
  return (
    <div className="flex min-h-screen flex-col bg-sushi-grey-100 text-sushi-coal-500 dark:bg-sushi-coal-500 dark:text-white">
      <header className="flex items-center justify-between px-sushi-base py-sushi-base md:px-sushi-loose">
        <AuthBrandLink
          LinkComponent={LinkComponent}
          to="/"
          className="inline-flex items-center gap-sushi-small text-sushi-coal-500 hover:text-sushi-red-500 dark:text-white"
        >
          <SushiIcon name="arrowLeft" size={16} />
          <SushiText scale={200} weight="medium">
            Back to Home
          </SushiText>
        </AuthBrandLink>

        <SushiThemeToggle theme={theme} onToggle={onToggleTheme} showLabel />
      </header>

      <main className="flex flex-1 items-center justify-center px-sushi-base py-sushi-alone">
        <section className="w-full max-w-md rounded-lg border border-sushi-grey-200 bg-white p-sushi-alone shadow-sushi-2 dark:border-sushi-grey-800 dark:bg-sushi-coal-600">
          <div className="mb-sushi-loose flex flex-col gap-sushi-nano text-center">
            <SushiText scale={600} weight="semibold" as="h1">
              {title}
            </SushiText>
            {subtitle ? (
              <SushiText
                scale={200}
                as="p"
                className="text-sushi-grey-400 dark:text-sushi-grey-300"
              >
                {subtitle}
              </SushiText>
            ) : null}
          </div>

          {children}
        </section>
      </main>
    </div>
  );
}

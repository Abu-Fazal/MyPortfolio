import React from "react";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiTag } from "../atoms/SushiTag.jsx";
import { SushiText } from "../atoms/SushiText.jsx";
import { SushiThemeToggle } from "../molecules/SushiThemeToggle.jsx";

/**
 * Sushi Admin Dashboard Template (TEMPLATES layer).
 * Defines the responsive sidebar + topbar + admin workspace grid skeleton.
 */
export function AdminDashboardTemplate({
  sidebar,
  adminName = "Abu Fazal",
  theme = "light",
  onToggleTheme,
  onLogout,
  children
}) {
  return (
    <div className="flex min-h-screen flex-col bg-sushi-grey-100 text-sushi-coal-500 dark:bg-sushi-coal-500 dark:text-white lg:flex-row">
      {sidebar}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-sushi-base border-b border-sushi-grey-200 bg-white px-sushi-base py-sushi-small dark:border-sushi-grey-800 dark:bg-sushi-coal-600 md:px-sushi-loose">
          <div className="flex items-center gap-sushi-small">
            <SushiTag tone="exclusive">ADMIN</SushiTag>
            <SushiText scale={300} weight="semibold">
              {adminName}
            </SushiText>
          </div>

          <div className="flex items-center gap-sushi-small">
            <SushiThemeToggle theme={theme} onToggle={onToggleTheme} />
            {onLogout ? (
              <SushiButton variant="outline" size="sm" onClick={onLogout}>
                <SushiIcon name="logout" size={14} />
                Logout
              </SushiButton>
            ) : null}
          </div>
        </header>

        <main className="flex-1 p-sushi-base md:p-sushi-loose">{children}</main>
      </div>
    </div>
  );
}

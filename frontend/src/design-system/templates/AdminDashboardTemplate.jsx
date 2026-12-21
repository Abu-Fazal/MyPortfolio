import React from "react";
import { Button } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Tag } from "../atoms/Tag.jsx";
import { Text } from "../atoms/Text.jsx";
import { ThemeToggle } from "../molecules/ThemeToggle.jsx";

export function AdminDashboardTemplate({
  sidebar,
  adminName = "Abu Fazal",
  theme = "light",
  onToggleTheme,
  onLogout,
  children
}) {
  return (
    <div className="flex min-h-screen flex-col bg-mono-grey-100 text-mono-coal-500 dark:bg-mono-coal-500 dark:text-white lg:flex-row">
      {sidebar}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-mono-base border-b border-mono-grey-200 bg-white px-mono-base py-mono-small dark:border-mono-grey-800 dark:bg-mono-coal-600 md:px-mono-loose">
          <div className="flex items-center gap-mono-small">
            <Tag tone="exclusive">ADMIN</Tag>
            <Text scale={300} weight="semibold">
              {adminName}
            </Text>
          </div>

          <div className="flex items-center gap-mono-small">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            {onLogout ? (
              <Button variant="outline" size="sm" onClick={onLogout}>
                <Icon name="logout" size={14} />
                Logout
              </Button>
            ) : null}
          </div>
        </header>

        <main className="flex-1 p-mono-base md:p-mono-loose">{children}</main>
      </div>
    </div>
  );
}

import React from "react";
import { motion } from "framer-motion";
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
  routeKey = "admin",
  children
}) {
  return (
    <div className="flex min-h-screen flex-col bg-mono-grey-100 text-mono-coal-500 dark:bg-mono-coal-500 dark:text-white lg:flex-row">
      {sidebar}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-space-3 border-b border-mono-grey-200 bg-white px-space-3 py-space-2 dark:border-mono-grey-800 dark:bg-mono-coal-600 md:px-space-6">
          <div className="flex items-center gap-space-2">
            <Tag tone="exclusive">ADMIN</Tag>
            <Text scale={300} weight="semibold">
              {adminName}
            </Text>
          </div>

          <div className="flex items-center gap-space-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            {onLogout ? (
              <Button variant="outline" size="sm" onClick={onLogout}>
                <Icon name="logout" size={14} />
                Logout
              </Button>
            ) : null}
          </div>
        </header>

        <main className="flex-1 p-space-3 md:p-space-6">
          <motion.div key={routeKey} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}>
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

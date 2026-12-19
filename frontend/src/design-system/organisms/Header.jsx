import React from "react";
import { Button } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Tag } from "../atoms/Tag.jsx";
import { Text } from "../atoms/Text.jsx";
import { ThemeToggle } from "../molecules/ThemeToggle.jsx";

export const DEFAULT_PUBLIC_NAV_ITEMS = Object.freeze([
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Work", to: "/work" },
  { label: "Journal", to: "/journal" },
  { label: "Books", to: "/books" },
  { label: "Notes", to: "/notes" },
  { label: "Contact", to: "/contact" }
]);

function NavAnchor({ LinkComponent = "a", to, className = "", onClick, children, ...props }) {
  if (LinkComponent === "a") {
    return (
      <a href={to} className={className} onClick={onClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <LinkComponent to={to} className={className} onClick={onClick} {...props}>
      {children}
    </LinkComponent>
  );
}

export function Header({
  currentPath = "/",
  navItems = DEFAULT_PUBLIC_NAV_ITEMS,
  theme = "light",
  onToggleTheme,
  isAuthenticated = false,
  role = null,
  userName = "",
  isMobileMenuOpen = false,
  onToggleMobileMenu,
  onCloseMobileMenu,
  LinkComponent = "a"
}) {
  const accountPath = isAuthenticated ? (role === "admin" ? "/admin" : "/account") : "/login";
  const accountLabel = isAuthenticated
    ? role === "admin"
      ? "Admin"
      : userName || "Account"
    : "Sign in";

  return (
    <header className="sticky top-0 z-40 border-b border-mono-grey-200 bg-white/95 backdrop-blur dark:border-mono-grey-800 dark:bg-mono-coal-500/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-mono-base px-mono-base py-mono-small md:px-mono-loose">
        <NavAnchor
          LinkComponent={LinkComponent}
          to="/"
          onClick={onCloseMobileMenu}
          className="inline-flex items-center gap-mono-small text-mono-coal-500 focus:outline-none focus:ring-2 focus:ring-mono-coal-500 dark:text-white"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-mono-coal-500 text-white shadow-mono-1">
            <Text scale={200} weight="semibold">
              af
            </Text>
          </span>
          <Text scale={400} weight="semibold" className="tracking-tight">
            abu fazal
          </Text>
        </NavAnchor>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-mono-loose md:flex">
          {navItems.map((item) => {
            const isActive =
              item.to === "/"
                ? currentPath === "/"
                : currentPath === item.to || currentPath.startsWith(`${item.to}/`);

            return (
              <NavAnchor
                key={item.to}
                LinkComponent={LinkComponent}
                to={item.to}
                aria-current={isActive ? "page" : undefined}
                className={`rounded px-mono-small py-mono-nano transition-colors focus:outline-none focus:ring-2 focus:ring-mono-coal-500 ${
                  isActive
                    ? "text-mono-coal-500"
                    : "text-mono-grey-500 hover:text-mono-coal-500 dark:text-mono-grey-300 dark:hover:text-white"
                }`}
              >
                <Text scale={300} weight={isActive ? "semibold" : "medium"}>
                  {item.label}
                </Text>
              </NavAnchor>
            );
          })}
        </nav>

        <div className="flex items-center gap-mono-small">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <NavAnchor
            LinkComponent={LinkComponent}
            to={accountPath}
            aria-label={accountLabel}
            className="inline-flex items-center gap-mono-nano rounded border border-mono-grey-200 px-mono-small py-mono-nano text-mono-coal-500 transition-colors hover:border-mono-coal-500 hover:text-mono-coal-500 focus:outline-none focus:ring-2 focus:ring-mono-coal-500 dark:border-mono-grey-700 dark:text-white"
          >
            <Icon name={role === "admin" ? "shield" : "user"} size={15} />
            <Text scale={200} weight="medium" className="hidden sm:inline">
              {accountLabel}
            </Text>
            {isAuthenticated && role === "admin" ? <Tag tone="exclusive">ADMIN</Tag> : null}
          </NavAnchor>

          <Button
            variant="coalOutline"
            size="sm"
            onClick={onToggleMobileMenu}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={Boolean(isMobileMenuOpen)}
            aria-controls="mobile-primary-nav"
            className="md:hidden"
          >
            <Icon name={isMobileMenuOpen ? "close" : "menu"} size={18} />
          </Button>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile Navigation"
          className="border-t border-mono-grey-200 bg-white px-mono-base py-mono-base dark:border-mono-grey-800 dark:bg-mono-coal-500 md:hidden"
        >
          <ul className="flex flex-col gap-mono-small">
            {navItems.map((item) => {
              const isActive =
                item.to === "/"
                  ? currentPath === "/"
                  : currentPath === item.to || currentPath.startsWith(`${item.to}/`);

              return (
                <li key={item.to}>
                  <NavAnchor
                    LinkComponent={LinkComponent}
                    to={item.to}
                    onClick={onCloseMobileMenu}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between rounded px-mono-base py-mono-small ${
                      isActive
                        ? "bg-mono-coal-100 text-mono-coal-600 dark:bg-mono-coal-900/30 dark:text-mono-coal-300"
                        : "text-mono-coal-500 hover:bg-mono-grey-100 dark:text-white dark:hover:bg-mono-grey-800"
                    }`}
                  >
                    <Text scale={300} weight={isActive ? "semibold" : "medium"}>
                      {item.label}
                    </Text>
                    <Icon name="arrowRight" size={14} />
                  </NavAnchor>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

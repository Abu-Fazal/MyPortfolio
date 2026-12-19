import React from "react";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiTag } from "../atoms/SushiTag.jsx";
import { SushiText } from "../atoms/SushiText.jsx";
import { SushiThemeToggle } from "../molecules/SushiThemeToggle.jsx";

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

/**
 * Sushi Header Organism implementing responsive desktop navigation, theme toggle,
 * role-aware account entry point, and accessible mobile hamburger drawer.
 */
export function SushiHeader({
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
    <header className="sticky top-0 z-40 border-b border-sushi-grey-200 bg-white/95 backdrop-blur dark:border-sushi-grey-800 dark:bg-sushi-coal-500/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-sushi-base px-sushi-base py-sushi-small md:px-sushi-loose">
        <NavAnchor
          LinkComponent={LinkComponent}
          to="/"
          onClick={onCloseMobileMenu}
          className="inline-flex items-center gap-sushi-small text-sushi-coal-500 focus:outline-none focus:ring-2 focus:ring-sushi-blue-500 dark:text-white"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-sushi-red-500 text-white shadow-sushi-1">
            <SushiText scale={200} weight="semibold">
              af
            </SushiText>
          </span>
          <SushiText scale={400} weight="semibold" className="tracking-tight">
            abu fazal
          </SushiText>
        </NavAnchor>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-sushi-loose md:flex">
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
                className={`rounded px-sushi-small py-sushi-nano transition-colors focus:outline-none focus:ring-2 focus:ring-sushi-blue-500 ${
                  isActive
                    ? "text-sushi-red-500"
                    : "text-sushi-grey-500 hover:text-sushi-coal-500 dark:text-sushi-grey-300 dark:hover:text-white"
                }`}
              >
                <SushiText scale={300} weight={isActive ? "semibold" : "medium"}>
                  {item.label}
                </SushiText>
              </NavAnchor>
            );
          })}
        </nav>

        <div className="flex items-center gap-sushi-small">
          <SushiThemeToggle theme={theme} onToggle={onToggleTheme} />

          <NavAnchor
            LinkComponent={LinkComponent}
            to={accountPath}
            aria-label={accountLabel}
            className="inline-flex items-center gap-sushi-nano rounded border border-sushi-grey-200 px-sushi-small py-sushi-nano text-sushi-coal-500 transition-colors hover:border-sushi-red-500 hover:text-sushi-red-500 focus:outline-none focus:ring-2 focus:ring-sushi-blue-500 dark:border-sushi-grey-700 dark:text-white"
          >
            <SushiIcon name={role === "admin" ? "shield" : "user"} size={15} />
            <SushiText scale={200} weight="medium" className="hidden sm:inline">
              {accountLabel}
            </SushiText>
            {isAuthenticated && role === "admin" ? <SushiTag tone="exclusive">ADMIN</SushiTag> : null}
          </NavAnchor>

          <SushiButton
            variant="coalOutline"
            size="sm"
            onClick={onToggleMobileMenu}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={Boolean(isMobileMenuOpen)}
            aria-controls="mobile-primary-nav"
            className="md:hidden"
          >
            <SushiIcon name={isMobileMenuOpen ? "close" : "menu"} size={18} />
          </SushiButton>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile Navigation"
          className="border-t border-sushi-grey-200 bg-white px-sushi-base py-sushi-base dark:border-sushi-grey-800 dark:bg-sushi-coal-500 md:hidden"
        >
          <ul className="flex flex-col gap-sushi-small">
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
                    className={`flex items-center justify-between rounded px-sushi-base py-sushi-small ${
                      isActive
                        ? "bg-sushi-red-100 text-sushi-red-600 dark:bg-sushi-red-900/30 dark:text-sushi-red-300"
                        : "text-sushi-coal-500 hover:bg-sushi-grey-100 dark:text-white dark:hover:bg-sushi-grey-800"
                    }`}
                  >
                    <SushiText scale={300} weight={isActive ? "semibold" : "medium"}>
                      {item.label}
                    </SushiText>
                    <SushiIcon name="arrowRight" size={14} />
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

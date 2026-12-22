import React, { useEffect } from "react";
import { Icon } from "../atoms/Icon.jsx";

export const DEFAULT_PUBLIC_NAV_ITEMS = Object.freeze([
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Work", to: "/work" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" }
]);

function NavAnchor({ LinkComponent = "a", to, className = "", onClick, children, ...props }) {
  if (LinkComponent === "a") {
    return <a href={to} className={className} onClick={onClick} {...props}>{children}</a>;
  }
  return <LinkComponent to={to} className={className} onClick={onClick} {...props}>{children}</LinkComponent>;
}

export function Header({
  currentPath = "/",
  navItems = DEFAULT_PUBLIC_NAV_ITEMS,
  theme = "light",
  onToggleTheme,
  isMobileMenuOpen = false,
  onToggleMobileMenu,
  onCloseMobileMenu,
  LinkComponent = "a"
}) {
  const isActive = (item) => item.to === "/"
    ? currentPath === "/"
    : currentPath === item.to || currentPath.startsWith(`${item.to}/`);

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onCloseMobileMenu?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen, onCloseMobileMenu]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-outline-variant bg-background">
        <div className="flex h-nav-height-mobile w-full items-center justify-between px-margin md:h-nav-height-tablet lg:h-nav-height-desktop xxl:h-nav-height-large">
          <NavAnchor
            LinkComponent={LinkComponent}
            to="/"
            onClick={onCloseMobileMenu}
            className="shrink-0 font-serif text-base font-semibold tracking-tight text-on-surface"
          >
            Abu Fazal
          </NavAnchor>

          <nav aria-label="Primary navigation" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active = isActive(item);
              return (
                <NavAnchor
                  key={item.to}
                  LinkComponent={LinkComponent}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={`px-2 py-1.5 text-sm transition-colors lg:px-2.5 ${active ? "bg-primary font-medium text-on-primary" : "text-on-surface-variant hover:text-on-surface"}`}
                >
                  {item.label}
                </NavAnchor>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              aria-pressed={theme === "dark"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-outline text-on-surface transition-colors hover:bg-surface-variant"
              onClick={onToggleTheme}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} size={15} />
            </button>

            <NavAnchor
              LinkComponent={LinkComponent}
              to="/login"
              aria-label="User profile"
              onClick={onCloseMobileMenu}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-primary bg-primary text-on-primary transition-colors hover:bg-surface hover:text-on-surface"
            >
              <Icon name="user" size={17} />
            </NavAnchor>

            <button
              type="button"
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu-drawer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-outline text-on-surface transition-colors hover:bg-surface-variant md:hidden"
              onClick={onToggleMobileMenu}
            >
              <Icon name={isMobileMenuOpen ? "close" : "menu"} size={17} />
            </button>
          </div>
        </div>
      </header>

      <div
        aria-hidden={!isMobileMenuOpen}
        className={`fixed inset-0 z-[60] bg-mono-coal-500/30 transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={onCloseMobileMenu}
      />
      <nav
        id="mobile-menu-drawer"
        aria-label="Mobile navigation"
        aria-hidden={!isMobileMenuOpen}
        className={`fixed inset-y-0 right-0 z-[70] flex w-[min(82vw,320px)] flex-col border-l border-outline-variant bg-background px-6 pb-8 pt-5 transition-transform duration-300 ease-out md:hidden ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex h-11 items-center justify-between border-b border-outline-variant pb-4">
          <span className="font-body text-base font-semibold text-on-surface">Abu Fazal</span>
          <button
            type="button"
            aria-label="Close navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-outline text-on-surface hover:bg-surface-variant"
            onClick={onCloseMobileMenu}
          >
            <Icon name="close" size={17} />
          </button>
        </div>
        <div className="flex flex-col gap-1 py-6">
          {navItems.map((item) => {
            const active = isActive(item);
            return (
              <NavAnchor
                key={item.to}
                LinkComponent={LinkComponent}
                to={item.to}
                aria-current={active ? "page" : undefined}
                onClick={onCloseMobileMenu}
                className={`px-3 py-3 text-base transition-colors ${active ? "bg-primary font-medium text-on-primary" : "text-on-surface hover:bg-surface-variant"}`}
              >
                {item.label}
              </NavAnchor>
            );
          })}
        </div>
        <button
          type="button"
          className="mt-auto flex items-center justify-between border-t border-outline-variant pt-5 text-sm text-on-surface"
          onClick={onToggleTheme}
        >
          <span>Switch to {theme === "dark" ? "light" : "dark"} theme</span>
          <Icon name={theme === "dark" ? "sun" : "moon"} size={17} />
        </button>
      </nav>
    </>
  );
}


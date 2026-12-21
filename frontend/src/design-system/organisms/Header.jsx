import React from "react";
import { Icon } from "../atoms/Icon.jsx";
import { Text } from "../atoms/Text.jsx";

export const DEFAULT_PUBLIC_NAV_ITEMS = Object.freeze([
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Work", to: "/work" },
  { label: "Journal", to: "/journal" },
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
  const isActive = (item) => (item.to === "/" ? currentPath === "/" : currentPath === item.to || currentPath.startsWith(`${item.to}/`));

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md border-b border-outline-variant">
      <div className="h-16 max-w-7xl mx-auto px-margin flex items-center justify-between">
        <div className="font-headline-sm tracking-tight text-primary uppercase font-semibold">
          <NavAnchor
            LinkComponent={LinkComponent}
            to="/"
            onClick={onCloseMobileMenu}
            className="hover:text-on-surface-variant transition-colors"
          >
            Abu Fazal
          </NavAnchor>
        </div>

        {/* Desktop Navigation - always visible on md+ */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-space-lg mx-auto"
        >
          {navItems.map((item) => {
            const active = isActive(item);
            return (
              <NavAnchor
                key={item.to}
                LinkComponent={LinkComponent}
                to={item.to}
                aria-current={active ? "page" : undefined}
                onClick={onCloseMobileMenu}
                className={`transition-colors ${active ? "bg-primary text-on-primary font-semibold px-space-sm py-1" : "text-body-md text-on-surface-variant hover:text-on-surface"}`}
              >
                {item.label}
              </NavAnchor>
            );
          })}
        </nav>

        <div className="flex items-center gap-space-md">
          <button
            aria-label="Toggle Theme"
            className="w-8 h-8 rounded-full border border-outline flex items-center justify-center hover:bg-surface-variant text-on-surface transition-colors"
            onClick={onToggleTheme}
          >
            <Icon name={theme === "dark" ? "sun" : "dark_mode"} size={16} className="text-[16px]" />
          </button>

          <div className="relative group">
            <button
              aria-label="User Profile"
              className="w-8 h-8 rounded-full bg-primary flex items-center justify-center hover:bg-surface-variant hover:text-on-surface border border-primary transition-colors"
            >
              <Icon name="person" size={18} className="text-on-primary group-hover:text-primary transition-colors text-[18px]" />
            </button>
          </div>

          {/* Hamburger - MOBILE ONLY (hidden on desktop) */}
          <button
            className="md:hidden w-8 h-8 rounded-full border border-outline flex items-center justify-center hover:bg-surface-variant text-on-surface transition-colors"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={onToggleMobileMenu}
          >
            <Icon name={isMobileMenuOpen ? "close" : "menu"} size={16} className="text-[16px]" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer - matches Figma home_mobile exactly */}
      {isMobileMenuOpen ? (
        <nav
          id="mobile-menu-drawer"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-surface transform translate-x-full transition-transform duration-300 flex flex-col p-margin md:hidden"
        >
          <div className="flex justify-between items-center pb-space-lg border-b border-outline-variant">
            <span className="font-headline-sm text-primary">NAVIGATION</span>
            <button
              id="close-drawer"
              className="w-10 h-10 rounded-full border border-outline flex items-center justify-center text-on-surface"
              onClick={onCloseMobileMenu}
            >
              <Icon name="close" size={20} className="text-[20px]" />
            </button>
          </div>
          <nav className="flex flex-col gap-space-md py-space-xl">
            {navItems.map((item) => {
              const active = isActive(item);
              return (
                <NavAnchor
                  key={item.to}
                  LinkComponent={LinkComponent}
                  to={item.to}
                  onClick={onCloseMobileMenu}
                  aria-current={active ? "page" : undefined}
                  className={`text-headline-md font-headline-md ${active ? "text-primary font-semibold" : "text-on-surface hover:text-primary"} transition-colors`}
                >
                  {item.label}
                </NavAnchor>
              );
            })}
            <button
              className="text-left text-headline-md font-headline-md text-on-surface hover:text-primary transition-colors flex items-center justify-between pt-space-md border-t border-outline-variant"
              onClick={onToggleTheme}
            >
              <span>Toggle Theme</span>
              <Icon name={theme === "dark" ? "sun" : "dark_mode"} size={20} className="text-[20px]" />
            </button>
          </nav>
          <div className="mt-auto pt-space-lg border-t border-outline-variant text-code-md text-on-surface-variant">
            Abu Fazal — Full Stack Developer &amp; MERN Architect
          </div>
        </nav>
      ) : null}
    </header>
  );
}

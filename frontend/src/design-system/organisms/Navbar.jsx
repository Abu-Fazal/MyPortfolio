import React from "react";
import { ElasticDivider } from "../atoms/Divider.jsx";
import { Icon } from "../atoms/Icon.jsx";

export const DEFAULT_PUBLIC_NAV_ITEMS = Object.freeze([
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Work", to: "/work" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" },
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

export function Navbar({ currentPath = "/", navItems = DEFAULT_PUBLIC_NAV_ITEMS, theme = "light", LinkComponent = "a" }) {
  const isActive = (item) => (item.to === "/" ? currentPath === "/" : currentPath === item.to || currentPath.startsWith(`${item.to}/`));

  const navLinkActive = "bg-primary text-on-primary";

  return (
    <header className="fixed top-0 w-full z-50 bg-background text-foreground">
      <div className="relative z-[2] h-nav-height-mobile max-w-7xl mx-auto px-margin flex items-center justify-between md:h-nav-height-tablet lg:h-nav-height-desktop xxl:h-nav-height-large">
        <div className="font-headline-sm tracking-tight text-primary uppercase font-semibold">
          <NavAnchor LinkComponent={LinkComponent} to="/" className="hover:text-on-surface-variant transition-colors">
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
                onClick={() => {}}
                className={`transition-colors ${active ? navLinkActive : "text-body-md text-on-surface-variant hover:text-on-surface"}`}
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
            onClick={() => {}}
          >
            <Icon name={theme === "dark" ? "sun" : "dark_mode"} size={16} className="text-[16px]" />
          </button>

          {/* Mobile Hamburger - hidden on desktop */}
          <button
            className="md:hidden w-8 h-8 rounded-full border border-outline flex items-center justify-center hover:bg-surface-variant text-on-surface transition-colors"
            aria-label="Open navigation menu"
          >
            <Icon name="menu" size={16} className="text-[16px]" />
          </button>
        </div>
      </div>
      <ElasticDivider color="var(--border)" position="bottom" />
    </header>
  );
}

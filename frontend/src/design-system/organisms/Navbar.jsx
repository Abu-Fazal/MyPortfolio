import React from "react";
import { Link } from "react-router-dom";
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

/**
 * Exact Navbar per Figma Design Specifications:
 * - Style: Strict Minimalist Black & White Editorial
 * - Elevation: 0px (Zero drop shadows; flat 1px solid borders)
 * - Radius: 4px (ROUND_FOUR) across buttons, cards, inputs, badges
 * - Light Mode: #F9F9F9 background, #000000 primary, #E5E5E5 outline
 * - Dark Mode: #0A0A0A background, #FFFFFF ink, #262626 outline
 * - Typography: Manrope (400, 600, 700, 800), JetBrains Mono (400, 500, 600)
 */

export function Navbar({ currentPath = "/", navItems = DEFAULT_PUBLIC_NAV_ITEMS, theme = "light", isAuthenticated = false, role = null, userName = "", LinkComponent = "a" }) {
  const isActive = (item) => (item.to === "/" ? currentPath === "/" : currentPath === item.to || currentPath.startsWith(`${item.to}/`));

  // Figma-specifiec colors based on theme
  const bgColor = theme === "dark" ? "bg-[#0A0A0A]" : "bg-[#F9F9F9]";
  const textColor = theme === "dark" ? "text-[#FFFFFF]" : "text-[#000000]";
  const borderColor = theme === "dark" ? "border-[#262626]" : "border-[#E5E5E5]";
  const navLinkActive = theme === "dark" ? "bg-[#16A34A] text-on-primary" : "bg-primary text-on-primary";
  const navLinkHover = theme === "dark" ? "hover:bg-[#FFFFFF] hover:text-[#000000]" : "hover:text-black";
  const ctaButton = theme === "dark" ? "bg-[#16A34A] text-on-primary" : "bg-primary text-on-primary";

  return (
    <header className="fixed top-0 w-full z-50" style={{backgroundColor: theme === "dark" ? "#0A0A0A" : "#F9F9F9"}}>
      <div className="h-16 max-w-7xl mx-auto px-margin flex items-center justify-between">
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
    </header>
  );
}
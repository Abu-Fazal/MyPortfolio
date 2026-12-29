import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ThemeCtaButton } from "../atoms/Button.jsx";
import { ElasticDivider } from "../atoms/Divider.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";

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

function isCurrentPath(path, target) {
  return target === "/" ? path === "/" : path === target || path.startsWith(`${target}/`);
}

function RubberLinks({ currentPath, navItems, LinkComponent, vertical = false, onNavigate }) {
  const trackRef = useRef(null);
  const animations = useRef([]);
  const initialized = useRef(false);
  const position = useMotionValue(0);
  const length = useMotionValue(0);
  const reducedMotion = useReducedMotion();
  const currentItem = navItems.find((item) => isCurrentPath(currentPath, item.to));
  const [highlighted, setHighlighted] = useState(currentItem?.to);

  function moveTo(link, immediate = false) {
    if (!link) return;
    const start = vertical ? link.offsetTop : link.offsetLeft;
    const size = vertical ? link.offsetHeight : link.offsetWidth;
    if (!size) return;
    animations.current.forEach((animation) => animation.stop());
    if (immediate || reducedMotion || !initialized.current) {
      position.set(start);
      length.set(size);
      initialized.current = true;
      return;
    }
    const previous = position.get();
    const previousSize = length.get();
    const direction = start >= previous ? 1 : -1;
    const stretchStart = direction > 0 ? previous + (start - previous) * 0.2 : start - 3;
    const stretchEnd = direction > 0 ? start + size + 3 : previous + previousSize;
    const timing = { duration: 0.48, times: [0, 0.42, 0.78, 1], ease: "easeInOut" };
    animations.current = [
      animate(position, [previous, stretchStart, start + size * 0.035, start], timing),
      animate(length, [previousSize, stretchEnd - stretchStart, size * 0.93, size], timing)
    ];
  }

  function activate(link, target) {
    setHighlighted(target);
    moveTo(link);
  }

  function restore() {
    setHighlighted(currentItem?.to);
    moveTo(trackRef.current?.querySelector('[aria-current="page"]'));
  }

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    setHighlighted(currentItem?.to);
    moveTo(track.querySelector('[aria-current="page"]'));
    return undefined;
  }, [currentPath, currentItem?.to, vertical, reducedMotion]);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => {
      moveTo(track.querySelector('[aria-current="page"]'), true);
    });
    observer?.observe(track);
    return () => {
      observer?.disconnect();
      animations.current.forEach((animation) => animation.stop());
    };
  }, [vertical, reducedMotion]);

  return (
    <div
      ref={trackRef}
      className={vertical
        ? "relative flex flex-col gap-1 rounded-2xl bg-surface-container p-1"
        : "relative flex items-center gap-1 rounded-full border border-outline-variant bg-surface-container p-1"}
      onPointerLeave={restore}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) restore();
      }}
    >
      <motion.span
        aria-hidden="true"
        className={vertical
          ? "pointer-events-none absolute left-1 right-1 top-0 rounded-xl bg-primary"
          : "pointer-events-none absolute bottom-1 left-0 top-1 rounded-full bg-primary"}
        style={vertical
          ? { y: position, height: length, opacity: highlighted ? 1 : 0 }
          : { x: position, width: length, opacity: highlighted ? 1 : 0 }}
      />
      {navItems.map((item) => (
        <NavAnchor
          key={item.to}
          LinkComponent={LinkComponent}
          to={item.to}
          aria-current={isCurrentPath(currentPath, item.to) ? "page" : undefined}
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") activate(event.currentTarget, item.to);
          }}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) activate(event.currentTarget, item.to);
          }}
          onClick={onNavigate}
          className={`relative z-10 rounded-full font-medium transition-colors duration-200 ${vertical ? "px-3 py-3 text-base" : "px-3 py-1.5 text-sm"} ${highlighted === item.to ? "text-on-primary" : "text-on-surface-variant"}`}
        >
          {item.label}
        </NavAnchor>
      ))}
    </div>
  );
}

export function Header({
  currentPath = "/",
  navItems = DEFAULT_PUBLIC_NAV_ITEMS,
  theme = "light",
  onToggleTheme,
  isAuthenticated = false,
  userName = "",
  userEmail = "",
  userProfileImage = "",
  isMobileMenuOpen = false,
  onToggleMobileMenu,
  onCloseMobileMenu,
  LinkComponent = "a",
  onOpenIssueReport
}) {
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
      <header className="site-navbar fixed inset-x-0 top-0 z-50">
        <div className="relative z-[2] flex h-nav-height-mobile w-full items-center justify-between px-margin md:h-nav-height-tablet lg:h-nav-height-desktop xxl:h-nav-height-large">
          <NavAnchor
            LinkComponent={LinkComponent}
            to="/"
            onClick={onCloseMobileMenu}
            className="theme-gradient-text shrink-0 font-serif text-base font-semibold tracking-tight"
          >
            Abu Fazal
          </NavAnchor>

          <nav aria-label="Primary navigation" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
            <RubberLinks currentPath={currentPath} navItems={navItems} LinkComponent={LinkComponent} />
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            {onOpenIssueReport ? (
              <div className="hidden lg:inline-flex">
                <ThemeCtaButton
                  type="button"
                  onClick={onOpenIssueReport}
                  variant="transparent"
                  size="sm"
                  pulse={false}
                  showArrow={false}
                  label="Report a Problem"
                  data-no-reveal
                />
              </div>
            ) : null}

            <button
              type="button"
              data-no-cursor-ring=""
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              aria-pressed={theme === "dark"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-outline text-on-surface transition-colors hover:bg-surface-variant"
              onClick={onToggleTheme}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} size={16} />
            </button>

            <NavAnchor
              LinkComponent={LinkComponent}
              to={isAuthenticated ? "/account" : "/login"}
              aria-label={isAuthenticated ? `Open ${userName || userEmail || "user"} account` : "Sign in to your account"}
              onClick={onCloseMobileMenu}
              className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-outline-variant bg-surface-container text-on-surface transition-colors hover:border-primary"
            >
              {isAuthenticated && userProfileImage ? (
                <img src={userProfileImage} alt="" className="h-full w-full object-cover" />
              ) : isAuthenticated ? (
                <span className="font-body-sm font-semibold">{(userName || userEmail || "U").slice(0, 1).toUpperCase()}</span>
              ) : (
                <Icon name="user" size={17} />
              )}
            </NavAnchor>

            <button
              type="button"
              data-no-cursor-ring=""
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu-drawer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-outline text-on-surface transition-colors hover:bg-surface-variant md:hidden"
              onClick={onToggleMobileMenu}
            >
              <Icon name={isMobileMenuOpen ? "close" : "menu"} size={18} />
            </button>
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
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
        inert={!isMobileMenuOpen}
        data-lenis-prevent=""
        className={`site-navbar fixed inset-y-0 right-0 z-[70] flex w-[min(85vw,320px)] flex-col overflow-y-auto overscroll-contain border-l border-border-subtle px-5 pb-8 pt-5 transition-transform duration-300 ease-out md:hidden ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="relative flex h-12 shrink-0 items-center justify-between pb-4">
          <span className="theme-gradient-text font-body text-base font-semibold">Abu Fazal</span>
          <button
            type="button"
            data-no-cursor-ring=""
            aria-label="Close navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-outline text-on-surface hover:bg-surface-variant"
            onClick={onCloseMobileMenu}
          >
            <Icon name="close" size={18} />
          </button>
          <ElasticDivider variant="border" position="bottom" />
        </div>
        <div className="flex flex-col gap-4 py-6">
          <RubberLinks currentPath={currentPath} navItems={navItems} LinkComponent={LinkComponent} vertical onNavigate={onCloseMobileMenu} />

          {isAuthenticated ? (
            <NavAnchor
              LinkComponent={LinkComponent}
              to="/account"
              onClick={onCloseMobileMenu}
              className="flex min-h-12 items-center gap-3 rounded-xl border border-border-subtle bg-surface-raised px-3.5 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border-subtle bg-surface text-accent">
                {userProfileImage ? (
                  <img src={userProfileImage} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span className="font-semibold">{(userName || userEmail || "U").slice(0, 1).toUpperCase()}</span>
                )}
              </span>
              <span className="min-w-0 truncate">{userName || userEmail || "My Account"}</span>
            </NavAnchor>
          ) : LinkComponent === "a" ? (
            <ThemeCtaButton
              href="/login"
              variant="primary"
              size="md"
              pulse={false}
              label="Sign In"
              onClick={onCloseMobileMenu}
              className="w-full justify-between"
              data-no-reveal
            />
          ) : (
            <ThemeCtaButton
              as={LinkComponent}
              to="/login"
              variant="primary"
              size="md"
              pulse={false}
              label="Sign In"
              onClick={onCloseMobileMenu}
              className="w-full justify-between"
              data-no-reveal
            />
          )}
        </div>
        <div className="relative mt-auto flex flex-col gap-3 pt-5">
          <ElasticDivider variant="border" position="top" />
          <ThemeCtaButton
            type="button"
            variant="inverse"
            size="sm"
            pulse={false}
            showArrow={false}
            label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            onClick={onToggleTheme}
            className="relative z-[2] w-full"
            data-no-reveal
          />
          {onOpenIssueReport ? (
            <ThemeCtaButton
              type="button"
              variant="transparent"
              size="sm"
              pulse={false}
              showArrow={false}
              label="Report a Problem"
              onClick={() => {
                onCloseMobileMenu?.();
                onOpenIssueReport();
              }}
              className="relative z-[2] w-full"
              data-no-reveal
            />
          ) : null}
        </div>
      </nav>
    </>
  );
}


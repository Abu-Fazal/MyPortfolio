import React from "react";
import { Button } from "../atoms/Button.jsx";
import { Divider } from "../atoms/Divider.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Text } from "../atoms/Text.jsx";

export const DEFAULT_FOOTER_NAV_LINKS = Object.freeze([
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Work", to: "/work" },
  { label: "Journal", to: "/journal" },
  { label: "Books", to: "/books" },
  { label: "Notes", to: "/notes" },
  { label: "Contact", to: "/contact" },
  { label: "Privacy Policy", to: "/privacy-policy" }
]);

export const DEFAULT_SOCIAL_LINKS = Object.freeze([
  { label: "Gmail", href: "mailto:abufazal460@gmail.com" },
  { label: "WhatsApp", href: "https://wa.me/919718162907" },
  { label: "Instagram", href: "https://instagram.com/fazal_shaikh.9" },
  { label: "Fiverr", href: "https://www.fiverr.com/abufazal_460" },
  { label: "GitHub", href: "https://github.com/Abu-Fazal" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abu-fazal-1950703a6/" }
]);

function FooterNavAnchor({ LinkComponent = "a", to, className = "", children }) {
  if (LinkComponent === "a") {
    return (
      <a href={to} className={className}>
        {children}
      </a>
    );
  }

  return (
    <LinkComponent to={to} className={className}>
      {children}
    </LinkComponent>
  );
}

export function Footer({
  navLinks = DEFAULT_FOOTER_NAV_LINKS,
  socialLinks = DEFAULT_SOCIAL_LINKS,
  onOpenIssueReport,
  LinkComponent = "a"
}) {
  return (
    <footer className="border-t border-mono-grey-200 bg-mono-grey-100 dark:border-mono-grey-800 dark:bg-mono-coal-600">
      <div className="mx-auto flex max-w-6xl flex-col gap-mono-loose px-mono-base py-mono-alone md:px-mono-loose">
        <div className="grid gap-mono-loose md:grid-cols-3">
          <div className="flex flex-col gap-mono-small">
            <Text scale={400} weight="semibold" className="text-mono-coal-500 dark:text-white">
              abu fazal
            </Text>
            <Text scale={200} className="text-mono-grey-500 dark:text-mono-grey-300">
              Full Stack Developer | Freelance Builder | Tech Educator
            </Text>
            {onOpenIssueReport ? (
              <div className="pt-mono-small">
                <Button variant="outline" size="sm" onClick={onOpenIssueReport}>
                  <Icon name="alert" size={14} />
                  Report a Problem
                </Button>
              </div>
            ) : null}
          </div>

          <div className="flex flex-col gap-mono-small">
            <Text
              scale={200}
              weight="semibold"
              className="uppercase tracking-wider text-mono-coal-500 dark:text-white"
            >
              Navigation
            </Text>
            <ul className="grid grid-cols-2 gap-mono-small">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <FooterNavAnchor
                    LinkComponent={LinkComponent}
                    to={link.to}
                    className="text-mono-grey-500 transition-colors hover:text-mono-coal-500 dark:text-mono-grey-300 dark:hover:text-mono-coal-400"
                  >
                    <Text scale={200}>{link.label}</Text>
                  </FooterNavAnchor>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-mono-small">
            <Text
              scale={200}
              weight="semibold"
              className="uppercase tracking-wider text-mono-coal-500 dark:text-white"
            >
              Connect
            </Text>
            <ul className="grid grid-cols-2 gap-mono-small">
              {socialLinks.map((social) => {
                const isExternal = social.href.startsWith("http");
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-mono-nano text-mono-grey-500 transition-colors hover:text-mono-coal-500 dark:text-mono-grey-300 dark:hover:text-mono-coal-400"
                    >
                      <Text scale={200}>{social.label}</Text>
                      {isExternal ? <Icon name="externalLink" size={12} /> : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <Divider />

        <div className="flex flex-col items-start justify-between gap-mono-small sm:flex-row sm:items-center">
          <Text scale={100} className="text-mono-grey-400 dark:text-mono-grey-300">
            abu fazal all rights reserved
          </Text>
          <Text scale={100} className="text-mono-grey-400 dark:text-mono-grey-300">
            Built with Monochrome Design System
          </Text>
        </div>
      </div>
    </footer>
  );
}

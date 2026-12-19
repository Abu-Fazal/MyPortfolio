import React from "react";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiDivider } from "../atoms/SushiDivider.jsx";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiText } from "../atoms/SushiText.jsx";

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

/**
 * Sushi Footer Organism implementing consistent site navigation, contact channels,
 * issue reporting trigger, and required non-clickable copyright notice.
 */
export function SushiFooter({
  navLinks = DEFAULT_FOOTER_NAV_LINKS,
  socialLinks = DEFAULT_SOCIAL_LINKS,
  onOpenIssueReport,
  LinkComponent = "a"
}) {
  return (
    <footer className="border-t border-sushi-grey-200 bg-sushi-grey-100 dark:border-sushi-grey-800 dark:bg-sushi-coal-600">
      <div className="mx-auto flex max-w-6xl flex-col gap-sushi-loose px-sushi-base py-sushi-alone md:px-sushi-loose">
        <div className="grid gap-sushi-loose md:grid-cols-3">
          <div className="flex flex-col gap-sushi-small">
            <SushiText scale={400} weight="semibold" className="text-sushi-coal-500 dark:text-white">
              abu fazal
            </SushiText>
            <SushiText scale={200} className="text-sushi-grey-500 dark:text-sushi-grey-300">
              Full Stack Developer | Freelance Builder | Tech Educator
            </SushiText>
            {onOpenIssueReport ? (
              <div className="pt-sushi-small">
                <SushiButton variant="outline" size="sm" onClick={onOpenIssueReport}>
                  <SushiIcon name="alert" size={14} />
                  Report a Problem
                </SushiButton>
              </div>
            ) : null}
          </div>

          <div className="flex flex-col gap-sushi-small">
            <SushiText
              scale={200}
              weight="semibold"
              className="uppercase tracking-wider text-sushi-coal-500 dark:text-white"
            >
              Navigation
            </SushiText>
            <ul className="grid grid-cols-2 gap-sushi-small">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <FooterNavAnchor
                    LinkComponent={LinkComponent}
                    to={link.to}
                    className="text-sushi-grey-500 transition-colors hover:text-sushi-red-500 dark:text-sushi-grey-300 dark:hover:text-sushi-red-400"
                  >
                    <SushiText scale={200}>{link.label}</SushiText>
                  </FooterNavAnchor>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-sushi-small">
            <SushiText
              scale={200}
              weight="semibold"
              className="uppercase tracking-wider text-sushi-coal-500 dark:text-white"
            >
              Connect
            </SushiText>
            <ul className="grid grid-cols-2 gap-sushi-small">
              {socialLinks.map((social) => {
                const isExternal = social.href.startsWith("http");
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-sushi-nano text-sushi-grey-500 transition-colors hover:text-sushi-red-500 dark:text-sushi-grey-300 dark:hover:text-sushi-red-400"
                    >
                      <SushiText scale={200}>{social.label}</SushiText>
                      {isExternal ? <SushiIcon name="externalLink" size={12} /> : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <SushiDivider />

        <div className="flex flex-col items-start justify-between gap-sushi-small sm:flex-row sm:items-center">
          <SushiText scale={100} className="text-sushi-grey-400 dark:text-sushi-grey-300">
            abu fazal all rights reserved
          </SushiText>
          <SushiText scale={100} className="text-sushi-grey-400 dark:text-sushi-grey-300">
            Built with Zomato Sushi Design System
          </SushiText>
        </div>
      </div>
    </footer>
  );
}

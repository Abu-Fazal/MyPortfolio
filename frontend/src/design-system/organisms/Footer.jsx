import React from "react";
import { Icon } from "../atoms/Icon.jsx";

export const DEFAULT_FOOTER_NAV_LINKS = Object.freeze([
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Work / Projects", to: "/work" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" }
]);

export const DEFAULT_SOCIAL_LINKS = Object.freeze([
  { label: "GitHub", href: "https://github.com/abufazal", display: "(github.com/abufazal)" },
  { label: "LinkedIn", href: "https://linkedin.com/in/abufazal", display: "(linkedin.com/in/abufazal)" },
  { label: "Instagram", href: "https://instagram.com/abufazal.dev", display: "(@abufazal.dev)" },
  { label: "Fiverr", href: "https://fiverr.com/abufazal", display: "(fiverr.com/abufazal)" }
]);

function FooterNavAnchor({ LinkComponent = "a", to, className = "", children }) {
  if (LinkComponent === "a") {
    return <a href={to} className={className}>{children}</a>;
  }
  return <LinkComponent to={to} className={className}>{children}</LinkComponent>;
}

export function Footer({
  navLinks = DEFAULT_FOOTER_NAV_LINKS,
  socialLinks = DEFAULT_SOCIAL_LINKS,
  LinkComponent = "a"
}) {
  return (
    <footer className="w-full border-t border-outline-variant bg-background text-on-surface">
      <div className="grid grid-cols-1 gap-y-8 px-8 pb-12 pt-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,2.8fr)_minmax(0,1.1fr)_minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-x-10 lg:gap-y-0 lg:pb-24 lg:pt-16">
        <section aria-label="About Abu Fazal" className="flex flex-col items-start">
          <h2 className="mb-2 font-serif text-base font-semibold text-on-surface">Abu Fazal</h2>
          <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-on-surface-variant">
            FULL STACK DEVELOPER | MERN STACK DEVELOPER | TECH EDUCATOR
          </p>
          <p className="mb-4 max-w-sm text-sm leading-relaxed text-on-surface-variant">
            Building digital experiences through web development, creative problem-solving and technology education.
          </p>
          <p className="font-mono text-[10px] font-medium uppercase tracking-wide text-on-surface-variant">
            NEW DELHI, INDIA • AVAILABLE FOR SELECT CONTRACTS
          </p>
        </section>

        <nav aria-label="Quick links" className="border-t border-outline-variant pt-3 sm:border-t-0 sm:pt-0">
          <h2 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-on-surface">QUICK LINKS</h2>
          <ul className="flex flex-col gap-2 text-sm text-on-surface-variant">
            {navLinks.map((link) => (
              <li key={link.to}>
                <FooterNavAnchor LinkComponent={LinkComponent} to={link.to} className="transition-colors hover:text-on-surface">
                  {link.label}
                </FooterNavAnchor>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-labelledby="footer-network-title">
          <h2 id="footer-network-title" className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-on-surface">NETWORK &amp; PROFILES</h2>
          <ul className="flex flex-col gap-2 text-sm text-on-surface-variant">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-on-surface">
                  <span>{social.label}</span>
                  <span className="hidden text-xs text-on-surface-variant lg:inline">{social.display}</span>
                  <Icon name="arrow_right" size={12} />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title" className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-on-surface">GET IN TOUCH</h2>
          <div className="flex flex-col gap-3 text-sm text-on-surface-variant">
            <a href="mailto:abufazal460@gmail.com" className="inline-flex items-center gap-2 transition-colors hover:text-on-surface">
              <Icon name="mail" size={14} />
              <span>abufazal460@gmail.com</span>
            </a>
            <a href="tel:+919718162907" className="inline-flex items-center gap-2 transition-colors hover:text-on-surface">
              <Icon name="message" size={14} />
              <span className="hidden lg:inline">+91 9718162907</span>
              <span className="lg:hidden">+91 [Phone Configured / On Request]</span>
            </a>
            <FooterNavAnchor LinkComponent={LinkComponent} to="/contact" className="mt-1 inline-flex w-fit items-center gap-1 border border-on-surface px-4 py-2 text-xs font-medium uppercase text-on-surface transition-colors hover:bg-primary hover:text-on-primary">
              CONTACT ME <Icon name="arrow_right" size={14} />
            </FooterNavAnchor>
          </div>
        </section>
      </div>

      <div className="flex flex-col items-center gap-2 border-t border-outline-variant px-8 py-5 text-xs text-on-surface-variant sm:flex-row sm:justify-between sm:gap-4">
        <span>© Abu Fazal. All rights reserved.</span>
        <nav aria-label="Legal links" className="flex flex-wrap items-center justify-center gap-4">
          <FooterNavAnchor LinkComponent={LinkComponent} to="/privacy-policy" className="transition-colors hover:text-on-surface">Privacy Policy</FooterNavAnchor>
          <FooterNavAnchor LinkComponent={LinkComponent} to="/terms" className="transition-colors hover:text-on-surface">Terms of Service</FooterNavAnchor>
          <a href="#main-content" className="transition-colors hover:text-on-surface">Back to Top ↑</a>
        </nav>
      </div>
    </footer>
  );
}

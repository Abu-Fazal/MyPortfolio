import React from "react";
import { Link } from "react-router-dom";
import { Icon } from "../atoms/Icon.jsx";

export const DEFAULT_FOOTER_NAV_LINKS = Object.freeze([
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Work / Projects", to: "/work" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" },
]);

export const DEFAULT_SOCIAL_LINKS = Object.freeze([
  { label: "GitHub", href: "https://github.com/abufazal", display: "(github.com/abufazal)" },
  { label: "LinkedIn", href: "https://linkedin.com/in/abufazal", display: "(linkedin.com/in/abufazal)" },
  { label: "Instagram", href: "https://instagram.com", display: "(instagram.com)" },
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
  LinkComponent = "a",
}) {
  return (
    <footer
      style={{
        backgroundColor: "#F9F9F9",
        color: "#000000",
        border: "1px solid #E5E5E5",
        borderRadius: "4px",
      }}
    >
      <div
          style={{
            margin: "0 auto",
            maxWidth: "768px",
          }}
        >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12">
          <div className="lg:col-span-5 flex flex-col items-start">
            <div
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: "700",
                fontSize: "1.25rem",
                color: "#000000",
                marginBottom: "0.5rem",
              }}
            >
              Abu Fazal
            </div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.6875rem",
                fontWeight: "500",
                textTransform: "uppercase",
                color: "#525252",
                marginBottom: "0.75rem",
              }}
            >
              FULL STACK DEVELOPER | MERN STACK DEVELOPER | TECH EDUCATOR
            </div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.875rem",
                lineHeight: "1.6",
                color: "#525252",
                maxWidth: "18rem",
                marginBottom: "1rem",
              }}
            >
              Building digital experiences through web development, creative problem-solving and technology education.
            </p>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.6875rem",
                fontWeight: "500",
                textTransform: "uppercase",
                color: "#525252",
              }}
            >
              NEW DELHI, INDIA • AVAILABLE FOR SELECT CONTRACTS
            </div>
          </div>
          <div className="lg:col-span-2 flex flex-col">
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.6875rem",
                fontWeight: "500",
                textTransform: "uppercase",
                color: "#000000",
                marginBottom: "0.75rem",
              }}
            >
              QUICK LINKS
            </div>
            <ul
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.875rem",
                lineHeight: "1.6",
                color: "#525252",
                gap: "0.5rem",
              }}
            >
              {navLinks.map((link) => (
                <li key={link.to}>
                  <FooterNavAnchor
                    LinkComponent={LinkComponent}
                    to={link.to}
                    className="hover:text-black transition-colors block"
                  >
                    {link.label}
                  </FooterNavAnchor>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3 flex flex-col">
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.6875rem",
                fontWeight: "500",
                textTransform: "uppercase",
                color: "#000000",
                marginBottom: "0.75rem",
              }}
            >
              NETWORK &amp; PROFILES
            </div>
            <ul
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.875rem",
                lineHeight: "1.6",
                color: "#525252",
                gap: "0.75rem",
              }}
            >
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: "#525252",
                      '&:hover': {
                        color: "#000000",
                        textDecoration: "none",
                      },
                    }}
                  >
                    <span>{social.label}</span>
                    <span
                      style={{fontSize: "0.75rem", color: "#525252"}}
                    >
                      {social.display}
                    </span>
                    <Icon
                      name="north_east"
                      size={10}
                      style={{color: "#525252", width: "10px", height: "10px"}}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div
          style={{
            marginTop: "2rem",
            paddingTop: "1.5rem",
            borderTopWidth: "1px",
            borderTopColor: "#E5E5E5",
            borderTopStyle: "solid",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1.5rem",
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.75rem",
                color: "#525252",
              }}
            >
              © 2024 Editorial Architecture. All rights reserved.
            </span>
            <div
              style={{
                display: "flex",
                gap: "1rem",
              }}
            >
              <a
                href="https://github.com/abufazal"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.75rem",
                  color: "#000000",
                  '&:hover': {
                    color: "#333333",
                    textDecoration: "underline",
                  },
                }}
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/abufazal"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.75rem",
                  color: "#000000",
                  '&:hover': {
                    color: "#333333",
                    textDecoration: "underline",
                  },
                }}
              >
                LinkedIn
              </a>
              <a
                href="#"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.75rem",
                  color: "#000000",
                  '&:hover': {
                    color: "#333333",
                    textDecoration: "underline",
                  },
                }}
              >
                Back to Top
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

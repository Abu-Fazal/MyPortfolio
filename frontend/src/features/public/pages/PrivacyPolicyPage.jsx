import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
import { ElasticDivider } from "../../../design-system/atoms/Divider.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { ParticleHeading } from "../../../design-system/atoms/TechText.jsx";
import { PageSEO } from "../../../shared/components/PageSEO.jsx";
import { clearAnalyticsConsent } from "../../../shared/utils/analytics-consent.js";

const PRIVACY_EMAIL = "abufazal460@gmail.com";

const POLICY_SECTIONS = [
  {
    id: "information-collected",
    icon: "database",
    title: "Information collected",
    tldr: "We only collect the details you submit through enquiries, sign-in, journal interactions, or newsletter sign-up.",
    highlights: ["Enquiry Details", "Google Sign-In", "Hashed Sessions", "Newsletter Email"],
    paragraphs: [
      "Contact enquiries store your name, email, subject, message, source/page URL, status, and timestamps. Google sign-in stores your Google account ID, name, email, profile image, role/status, and last-login details.",
      "Auth sessions store a refresh-token hash, IP address, user-agent, expiry, and revocation details. Journal comments and likes are associated with their authors. Newsletter sign-up stores an email, confirmation time, and a hashed, expiring confirmation token while pending."
    ]
  },
  {
    id: "use-and-providers",
    icon: "server",
    title: "Use and service providers",
    tldr: "Your information is used strictly to run the site and answer you — enquiry and account data is never sold.",
    highlights: ["No Data Sold", "Vercel Hosting", "MongoDB Storage", "Cloudinary & Resend"],
    paragraphs: [
      "Information is used to answer enquiries, operate sign-in and sessions, moderate comments, send requested newsletter confirmation and moderation email, and keep aggregate site activity reports.",
      "Site infrastructure uses Vercel hosting, MongoDB storage, Google sign-in, Cloudinary media storage, and Resend email delivery. These providers process information needed to provide their services under their own terms and privacy policies. Enquiry and account information is not sold."
    ]
  },
  {
    id: "cookies-and-analytics",
    icon: "sliders",
    title: "Cookies, storage, and analytics",
    tldr: "First-party analytics runs only if you click Allow, with zero ad cookies, session recordings, or heatmaps.",
    highlights: ["Opt-In Only", "400-Day Expiry", "No Ad Cookies", "No IP in Analytics"],
    paragraphs: [
      "The theme preference and analytics choice are stored in browser local storage. Sign-in uses authentication cookies. First-party analytics only starts after you choose Allow; it records event type, page path, optional click/section target, and timestamps, without account IDs, IP addresses, or analytics cookies.",
      "Rejecting or withdrawing consent stops future analytics. Analytics records expire after 400 days. No advertising cookies, session recordings, or heatmaps are used. External services you open have their own privacy practices."
    ]
  },
  {
    id: "retention-and-deletion",
    icon: "clock",
    title: "Retention and account deletion",
    tldr: "Sessions expire in 30 days, analytics in 400 days, and newsletter confirmation tokens in 24 hours.",
    highlights: ["400d Analytics", "30d Sessions", "24h Tokens", "Revoked on Delete"],
    paragraphs: [
      "Analytics events expire after 400 days. Refresh-session records expire at their configured expiry, normally 30 days for user sessions, and are revoked on logout or account deletion. Newsletter confirmation tokens expire after 24 hours; confirmed newsletter addresses do not currently have an automatic expiry.",
      "Enquiry records and other account-related records may be retained for administration because a complete retention schedule has not yet been set. Deleting a user account marks it deleted and revokes active sessions; existing comments and likes are not removed by that action. Contact me to request review of newsletter or enquiry data."
    ]
  },
  {
    id: "files-and-security",
    icon: "shieldCheck",
    title: "Files and security",
    tldr: "Validation, hashed tokens, session revocation, and strict upload limits help keep the platform safe.",
    highlights: ["Images ≤ 10 MB", "PDFs ≤ 20 MB", "Token Hashing", "Server Validation"],
    paragraphs: [
      "Uploaded images are limited to 10 MB and PDFs to 20 MB in the application. Server-side validation, hashed refresh tokens, session revocation, and secure transport where available help protect the service.",
      "Avoid sending passwords or sensitive information in enquiry messages. No online service can promise absolute security."
    ]
  },
  {
    id: "your-choices",
    icon: "userCheck",
    title: "Your choices and privacy requests",
    tldr: "You can ask to access, correct, or review deletion of your personal data anytime by email.",
    highlights: ["Access Request", "Data Correction", "Deletion Review", "Clear Storage Anytime"],
    paragraphs: [
      "You can request access, correction, or deletion review for personal information by contacting me. You may clear local storage or stop using the site.",
      "Newsletter subscription currently has no self-service unsubscribe control; email me to request removal. Requests are handled within a reasonable timeframe, subject to applicable legal and operational needs."
    ]
  },
  {
    id: "policy-changes",
    icon: "refreshCw",
    title: "Changes to this policy",
    tldr: "Whenever practices or legal requirements change, the revised version is published right here with a new date.",
    highlights: ["Updated Dec 27, 2026", "Transparent Revisions", "Published On-Page"],
    paragraphs: [
      "This policy may be updated if the site, data practices, or legal requirements change. The updated version will be published on this page with a revised date."
    ]
  }
];

const VIEW_MODES = [
  { id: "full", label: "Full Policy" },
  { id: "summary", label: "Quick Summary" }
];

function handlePrivacySpotlightMove(event) {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export default function PrivacyPolicyPage() {
  const [viewMode, setViewMode] = useState("full");
  const [focusedId, setFocusedId] = useState(null);
  const [expandedIds, setExpandedIds] = useState({});
  const [consentResetNotice, setConsentResetNotice] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  function markEmailCopied() {
    setEmailCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setEmailCopied(false), 2200);
  }

  async function copyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PRIVACY_EMAIL);
        markEmailCopied();
        return;
      }
    } catch {
      // Fallback below handles restricted clipboard environments.
    }
    try {
      const helper = document.createElement("textarea");
      helper.value = PRIVACY_EMAIL;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(helper);
      if (ok) markEmailCopied();
    } catch {
      window.location.href = `mailto:${PRIVACY_EMAIL}`;
    }
  }

  function handleChangeConsent() {
    clearAnalyticsConsent();
    setConsentResetNotice(true);
  }

  function handleJumpToSection(sectionId) {
    setFocusedId(sectionId);
    setExpandedIds((prev) => ({ ...prev, [sectionId]: true }));
  }

  function toggleSectionExpanded(sectionId) {
    setExpandedIds((prev) => ({ ...prev, [sectionId]: !prev[sectionId] }));
  }

  return (
    <div className="about-page-bg w-full overflow-x-clip pt-16 text-text">
      <PageSEO
        title="Privacy Policy | Abu Fazal"
        description="How personal information, cookies, analytics, and privacy requests are handled on Abu Fazal's portfolio."
        path="/privacy-policy"
      />

      <section className="relative py-10 sm:py-12 md:py-16 2xl:py-20">
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-8 px-4 sm:px-6 md:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10 2xl:max-w-[1840px] 2xl:gap-14 2xl:px-14">
          <div className="about-hero-stage flex min-w-0 flex-col items-start lg:col-span-8">
            <div className="about-hero-eyebrow-row">
              <span className="about-hero-badge">
                <span className="about-hero-badge__bar" aria-hidden="true" />
                <span>Legal &amp; Transparency</span>
              </span>
              <span className="about-hero-loc-pill">
                <Icon name="calendar" size={12} />
                <span>Last updated: December 27, 2026</span>
              </span>
              <span className="about-hero-loc-pill">
                <Icon name="shieldCheck" size={12} />
                <span>{POLICY_SECTIONS.length} Sections</span>
              </span>
            </div>

            <div className="about-hero-heading-wrap w-full">
              <ParticleHeading className="relative font-serif text-3xl font-bold leading-tight tracking-tight text-primary sm:text-4xl md:font-sans md:text-5xl md:font-semibold md:uppercase lg:text-6xl 2xl:text-7xl">
                Privacy Policy
              </ParticleHeading>
              <span className="about-hero-heading-rail" aria-hidden="true" />
            </div>

            <div
              data-tone="0"
              onPointerMove={handlePrivacySpotlightMove}
              className="about-sec-card mt-6 max-w-3xl"
            >
              <span className="about-sec-card__grid" aria-hidden="true" />
              <span className="about-sec-card__spot" aria-hidden="true" />
              <div className="relative z-[2]">
                <p className="about-sec-lead">
                  This policy describes in clear language what{" "}
                  <span className="about-sec-mark about-sec-mark--a">personal information</span> this portfolio handles, how it is{" "}
                  <span className="about-sec-mark about-sec-mark--b">protected</span>, and how you can make a{" "}
                  <span className="about-sec-mark about-sec-mark--c">privacy request</span> anytime.
                </p>
                <div className="about-sec-card__divider" aria-hidden="true" />
                <div className="about-sec-pills">
                  <span className="about-sec-pill" data-tone="0">No Data Sold</span>
                  <span className="about-sec-pill" data-tone="1">Opt-In Analytics</span>
                  <span className="about-sec-pill" data-tone="2">No Ad Trackers</span>
                </div>
              </div>
            </div>
          </div>

          <aside
            aria-label="Privacy highlights"
            onPointerMove={handlePrivacySpotlightMove}
            className="books-stats-panel min-w-0 lg:col-span-4"
          >
            <span className="books-stats-panel__grid" aria-hidden="true" />
            <span className="books-stats-panel__spot" aria-hidden="true" />
            <div className="relative z-[2] flex flex-col gap-3">
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="font-code-sm text-[11px] font-bold uppercase tracking-[0.14em] text-text-muted">
                  Privacy at a Glance
                </span>
                <Icon name="shieldCheck" size={14} className="text-accent" />
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                <div className="books-stat-tile" data-tone="0">
                  <span className="books-stat-tile__icon" aria-hidden="true">
                    <Icon name="eyeOff" size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-xl font-bold leading-none text-text">
                      0 Ad Trackers
                    </p>
                    <p className="mt-1 font-code-sm text-[11px] uppercase tracking-wider text-text-muted">
                      No Heatmaps / Recordings
                    </p>
                  </div>
                </div>

                <div className="books-stat-tile" data-tone="1">
                  <span className="books-stat-tile__icon" aria-hidden="true">
                    <Icon name="clock" size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-xl font-bold leading-none text-text">
                      Opt-In · 400d
                    </p>
                    <p className="mt-1 font-code-sm text-[11px] uppercase tracking-wider text-text-muted">
                      Analytics Expiry
                    </p>
                  </div>
                </div>

                <div className="books-stat-tile" data-tone="2">
                  <span className="books-stat-tile__icon" aria-hidden="true">
                    <Icon name="lock" size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-xl font-bold leading-none text-text">
                      30-Day Tokens
                    </p>
                    <p className="mt-1 font-code-sm text-[11px] uppercase tracking-wider text-text-muted">
                      Hashed User Sessions
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <ThemeCtaButton
                  type="button"
                  variant="inverse"
                  size="sm"
                  pulse={false}
                  showArrow={false}
                  label="Change Analytics Choice"
                  onClick={handleChangeConsent}
                  className="w-full justify-center"
                  data-no-reveal
                />
                {consentResetNotice ? (
                  <p role="status" className="mt-2.5 flex items-center justify-center gap-1.5 font-body-sm text-[12px] font-medium text-success">
                    <Icon name="checkCircle" size={13} />
                    <span>Analytics preference cleared.</span>
                  </p>
                ) : null}
              </div>
            </div>
          </aside>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section className="relative py-10 sm:py-12 md:py-14">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-4 sm:px-6 md:gap-8 md:px-8 lg:px-10 2xl:max-w-[1840px] 2xl:px-14">
          <div className="home-sec-header flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="about-sec-head" data-tone="2">
              <span className="about-sec-eyebrow">
                <span className="about-sec-eyebrow__bar" aria-hidden="true" />
                <span>01 · Quick Navigation</span>
              </span>
              <h2 data-no-split className="theme-gradient-text about-sec-title">
                Quick Topic Guide
              </h2>
              <span className="about-sec-rail" aria-hidden="true" />
              <p className="home-sec-subtitle">
                Jump straight to any section to understand how your data, cookies, and privacy choices work.
              </p>
            </div>
            <span className="about-sec-meta" data-tone="2">
              <Icon name="shieldCheck" size={13} />
              <span>Plain-Language Breakdown</span>
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {POLICY_SECTIONS.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                data-tone={index % 3}
                onClick={() => handleJumpToSection(section.id)}
                className="resource-toc-item"
              >
                <span className="resource-toc-item__num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1 font-body-md text-[14px] font-semibold leading-snug text-text">
                  {section.title}
                </span>
                <Icon name="chevronRight" size={15} className="resource-toc-item__arrow" />
              </a>
            ))}
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section className="relative py-10 sm:py-12 md:py-16">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-4 sm:px-6 md:gap-8 md:px-8 lg:px-10 2xl:max-w-[1840px] 2xl:px-14">
          <div className="home-sec-header flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="about-sec-head" data-tone="1">
              <span className="about-sec-eyebrow">
                <span className="about-sec-eyebrow__bar" aria-hidden="true" />
                <span>02 · Policy Breakdown</span>
              </span>
              <h2 data-no-split className="theme-gradient-text about-sec-title">
                How Your Data Is Handled
              </h2>
              <span className="about-sec-rail" aria-hidden="true" />
              <p className="home-sec-subtitle">
                Switch between the complete official policy and a fast plain-English summary for effortless reading.
              </p>
            </div>

            <div
              role="group"
              aria-label="Policy reading mode"
              className="books-segmented w-full sm:w-fit"
            >
              {VIEW_MODES.map((mode) => {
                const isSelected = viewMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    data-no-cursor-ring=""
                    aria-pressed={isSelected}
                    onClick={() => setViewMode(mode.id)}
                    className="books-seg-btn"
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="privacy-view-pill"
                        aria-hidden="true"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32, mass: 0.8 }
                        }
                        className="pointer-events-none absolute inset-0 rounded-full bg-accent shadow-sm"
                      />
                    ) : null}
                    <span className="relative z-10">{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:gap-6">
            {POLICY_SECTIONS.map((section, index) => {
              const isLastOdd =
                POLICY_SECTIONS.length % 2 === 1 && index === POLICY_SECTIONS.length - 1;
              const isFocused = focusedId === section.id;
              const showFullText = viewMode === "full" || Boolean(expandedIds[section.id]);

              return (
                <article
                  key={section.id}
                  id={section.id}
                  data-tone={index % 3}
                  onPointerMove={handlePrivacySpotlightMove}
                  className={`about-sec-card scroll-mt-24 transition-shadow duration-300 ${
                    isLastOdd ? "lg:col-span-2" : ""
                  } ${isFocused ? "ring-2 ring-accent" : ""}`}
                >
                  <span className="about-sec-card__grid" aria-hidden="true" />
                  <span className="about-sec-card__spot" aria-hidden="true" />

                  <div className="relative z-[2] flex h-full flex-col gap-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="resource-toc-item__num" aria-hidden="true">
                          <Icon name={section.icon} size={17} />
                        </span>
                        <div className="min-w-0">
                          <span className="font-code-sm text-[11px] font-bold uppercase tracking-[0.12em] text-text-muted">
                            Section {String(index + 1).padStart(2, "0")}
                          </span>
                          <h3 className="!font-heading !text-[clamp(1.15rem,1.65vw,1.4rem)] !font-bold !leading-snug text-text">
                            {section.title}
                          </h3>
                        </div>
                      </div>
                      {isFocused ? (
                        <span className="shrink-0 rounded-full border border-accent bg-surface px-2.5 py-1 font-code-sm text-[10.5px] font-bold uppercase tracking-wider text-accent">
                          Focused
                        </span>
                      ) : null}
                    </div>

                    <div className="rounded-[12px] border border-border-subtle bg-surface-raised p-3.5">
                      <p className="flex items-start gap-2 font-body-sm text-[13.5px] font-medium leading-relaxed text-text">
                        <Icon name="sparkles" size={14} className="mt-1 text-accent" />
                        <span className="min-w-0 flex-1">
                          <strong className="font-bold text-accent">In short:</strong>{" "}
                          {section.tldr}
                        </span>
                      </p>
                    </div>

                    <div className="about-sec-pills">
                      {section.highlights.map((chip, chipIndex) => (
                        <span
                          key={chip}
                          className="about-sec-pill"
                          data-tone={(index + chipIndex) % 3}
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    {showFullText ? (
                      <>
                        <div className="about-sec-card__divider" aria-hidden="true" />
                        <div className="flex flex-col gap-3 font-body-md text-[14.5px] leading-relaxed text-text-secondary">
                          {section.paragraphs.map((paragraph, pIndex) => (
                            <p key={`${section.id}-p-${pIndex}`}>{paragraph}</p>
                          ))}
                        </div>
                      </>
                    ) : null}

                    {viewMode === "summary" ? (
                      <div className="mt-auto pt-1">
                        <button
                          type="button"
                          data-no-cursor-ring=""
                          aria-expanded={showFullText}
                          onClick={() => toggleSectionExpanded(section.id)}
                          className="book-showcase-card__toc-btn"
                        >
                          <span>{showFullText ? "Hide full policy text" : "Read full policy text"}</span>
                          <Icon
                            name="chevronDown"
                            size={15}
                            className={`transition-transform duration-300 ${
                              showFullText ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section className="py-12 sm:py-16 md:py-20 2xl:py-24">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-10 2xl:max-w-[1840px] 2xl:px-14">
          <div
            onPointerMove={handlePrivacySpotlightMove}
            className="about-cta-stage px-5 py-10 sm:px-10 md:px-14 md:py-14"
          >
            <span className="about-cta-stage__grid" aria-hidden="true" />
            <span className="about-cta-stage__spot" aria-hidden="true" />
            <div className="relative z-[2] grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center md:gap-10">
              <div className="min-w-0 md:col-span-8">
                <div className="about-sec-head" data-tone="0">
                  <span className="about-cta-stage__badge">03 · Your Privacy Controls</span>
                  <h2 data-no-split className="theme-gradient-text about-sec-title mt-4 pb-[0.14em]">
                    Contact About Privacy.
                  </h2>
                  <span className="about-sec-rail" aria-hidden="true" />
                </div>
                <p className="about-sec-lead mt-4 max-w-2xl">
                  For{" "}
                  <span className="about-sec-mark about-sec-mark--a">questions</span>,{" "}
                  <span className="about-sec-mark about-sec-mark--b">corrections</span>, or{" "}
                  <span className="about-sec-mark about-sec-mark--c">deletion requests</span> related to your information, email{" "}
                  <strong className="font-semibold text-text">{PRIVACY_EMAIL}</strong> with the details needed to identify the request.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="about-cta-stage__tag">Access Request</span>
                  <span className="about-cta-stage__tag">Correction</span>
                  <span className="about-cta-stage__tag">Deletion Review</span>
                  <span className="about-cta-stage__tag">Unsubscribe Help</span>
                </div>
                {consentResetNotice ? (
                  <p
                    role="status"
                    className="mt-4 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 font-body-sm text-[12.5px] font-medium text-success"
                  >
                    <Icon name="checkCircle" size={14} />
                    <span>Analytics preference cleared. You can choose Allow or Reject again.</span>
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-3 md:col-span-4">
                <ThemeCtaButton
                  as={Link}
                  to="/contact"
                  variant="primary"
                  size="lg"
                  label="Go to Contact"
                  className="w-full"
                  data-no-reveal
                />
                <ThemeCtaButton
                  type="button"
                  variant="inverse"
                  size="lg"
                  pulse={false}
                  showArrow={false}
                  label="Change Analytics Choice"
                  onClick={handleChangeConsent}
                  className="w-full"
                  data-no-reveal
                />
                <button
                  type="button"
                  data-no-cursor-ring=""
                  data-copied={emailCopied ? "true" : "false"}
                  onClick={copyEmail}
                  aria-live="polite"
                  className="resource-share-btn w-full"
                >
                  <Icon name={emailCopied ? "check" : "copy"} size={13} />
                  <span>{emailCopied ? "Email Copied" : `Copy ${PRIVACY_EMAIL}`}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

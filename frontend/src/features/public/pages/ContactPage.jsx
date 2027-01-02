import React, { useEffect, useRef, useState } from "react";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { ParticleHeading } from "../../../design-system/atoms/TechText.jsx";
import { ElasticDivider } from "../../../design-system/atoms/Divider.jsx";
import { EnquiryForm } from "../../../design-system/organisms/EnquiryForm.jsx";
import { PlatformMatrix } from "../../../design-system/organisms/PlatformMatrix.jsx";

const EMAIL = "abufazal460@gmail.com";
const LOCATION = "Delhi, India";

function handleContactCardPointerMove(event) {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  function markCopied() {
    setCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
  }

  async function copyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
        markCopied();
        return;
      }
    } catch {
      // Fallback below handles HTTP/mobile environments where Clipboard API is restricted.
    }

    try {
      const helper = document.createElement("textarea");
      helper.value = EMAIL;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      const didCopy = document.execCommand("copy");
      document.body.removeChild(helper);
      if (didCopy) {
        markCopied();
        return;
      }
    } catch {
      // Fall back to mailto below if copy is unavailable.
    }

    window.location.href = `mailto:${EMAIL}`;
  }

  return (
    <div className="about-page-bg w-full pt-16 text-text">
      <section className="relative px-6 py-12 sm:px-8 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
          <div className="about-hero-stage flex flex-col items-start md:col-span-8">
            <div className="about-hero-eyebrow-row">
              <span className="about-hero-badge">
                <span className="about-hero-badge__bar" aria-hidden="true" />
                <span>Direct Contact</span>
              </span>
              <span className="about-hero-loc-pill">
                <Icon name="globe" size={12} />
                <span>{LOCATION}</span>
              </span>
            </div>
            <div className="about-hero-heading-wrap w-full">
              <ParticleHeading className="relative font-serif text-3xl font-bold leading-tight tracking-tight text-primary sm:text-4xl md:font-sans md:text-5xl md:font-semibold md:uppercase lg:text-6xl">
                Let's Work Together.
              </ParticleHeading>
              <span className="about-hero-heading-rail" aria-hidden="true" />
            </div>
            <div
              data-tone="0"
              className="about-sec-card mt-6 max-w-2xl"
              onPointerMove={handleContactCardPointerMove}
            >
              <span className="about-sec-card__grid" aria-hidden="true" />
              <span className="about-sec-card__spot" aria-hidden="true" />
              <div className="relative z-[2]">
                <p className="about-sec-lead">
                  Have a{" "}
                  <span className="about-sec-mark about-sec-mark--a">project idea</span>,{" "}
                  <span className="about-sec-mark about-sec-mark--b">business inquiry</span>,{" "}
                  <span className="about-sec-mark about-sec-mark--c">collaboration opportunity</span>, or just want to connect? I'd love to hear from you.
                </p>
                <div className="about-sec-card__divider" aria-hidden="true" />
                <div className="about-sec-pills">
                  <span className="about-sec-pill" data-tone="0">Freelance Projects</span>
                  <span className="about-sec-pill" data-tone="1">Collaborations</span>
                  <span className="about-sec-pill" data-tone="2">Teaching Enquiries</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
            <ThemeCtaButton
              href="#contact-form"
              variant="primary"
              size="lg"
              label="Send an Enquiry"
              className="w-full md:w-auto"
              data-no-reveal
            />
            <button
              type="button"
              onClick={copyEmail}
              data-copied={copied ? "true" : "false"}
              data-no-reveal=""
              data-no-cursor-ring=""
              aria-live="polite"
              className="theme-cta-btn theme-cta-btn--inverse theme-cta-btn--md theme-cta-btn--pulse copy-email-btn w-full justify-between md:w-auto"
            >
              <span className="copy-email-btn__label relative z-[1] min-w-0">
                <span className="copy-email-btn__text copy-email-btn__text--idle">
                  Copy {EMAIL}
                </span>
                <span aria-hidden={!copied} className="copy-email-btn__text copy-email-btn__text--done">
                  Email copied
                </span>
              </span>
              <span aria-hidden="true" className="copy-email-btn__badge relative z-[1]">
                <span className="copy-email-btn__icon copy-email-btn__icon--copy">
                  <Icon name="copy" size={14} />
                </span>
                <span className="copy-email-btn__icon copy-email-btn__icon--tick">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      className="copy-email-btn__tick-path"
                      d="M3.2 8.4L6.4 11.6L12.8 4.8"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </span>
            </button>
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section className="px-6 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="home-sec-header mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end md:mb-8">
            <div className="about-sec-head" data-tone="1">
              <span className="about-sec-eyebrow">
                <span className="about-sec-eyebrow__bar" aria-hidden="true" />
                <span>01 · Direct Channels</span>
              </span>
              <h2 data-no-split className="theme-gradient-text about-sec-title">
                Platform Matrix
              </h2>
              <span className="about-sec-rail" aria-hidden="true" />
              <p className="home-sec-subtitle">
                Reach out through email, GitHub, LinkedIn, or social platforms — pick whichever channel works best for you.
              </p>
            </div>
            <span className="about-sec-meta" data-tone="1">
              <Icon name="mail" size={13} />
              <span>Direct &amp; Social Links</span>
            </span>
          </div>
          <PlatformMatrix email={EMAIL} />
        </div>
      </section>

      <section id="contact-form" className="scroll-mt-20 px-6 py-12 sm:px-8 md:py-20">
        <div className="mx-auto max-w-4xl">
          <header className="home-showcase__header mb-7 md:mb-10">
            <span className="about-hero-badge">
              <span className="about-hero-badge__bar" aria-hidden="true" />
              <span>02 · Direct Enquiry</span>
            </span>
            <h2 className="home-showcase__heading" data-no-split>
              Send a <span className="home-showcase__heading-accent">Message</span>
            </h2>
            <span className="home-showcase__rail" aria-hidden="true" />
            <p className="home-showcase__sub">
              Fill out the form below with your project details, timeline and requirements. I will review your message and reply by email.
            </p>
            <div className="home-showcase__tags">
              <span className="about-sec-pill" data-tone="0">Project Scope</span>
              <span className="about-sec-pill" data-tone="1">Clear Timeline</span>
              <span className="about-sec-pill" data-tone="2">Direct Email Reply</span>
            </div>
          </header>
          <div className="theme-card rounded-[24px] p-4 sm:p-6 md:p-8">
            <div className="relative z-[2]">
            <EnquiryForm
              source="contact"
              pageUrl={typeof window !== "undefined" ? window.location.href : ""}
              includeProjectDetails
              subjectDefaultValue=""
              labels={{ name: "Full Name", namePlaceholder: "Your full name", email: "Email Address", emailPlaceholder: "you@example.com", phone: "Phone Number", subject: "Subject", subjectPlaceholder: "Project enquiry, freelance work or collaboration", inquiryType: "Inquiry Type", budget: "Project Budget", message: "Message / Scope Brief", phonePlaceholder: "+91 98765 43210" }}
              messagePlaceholder="Tell me about your idea, goals, timeline and requirements..."
              submitLabel="Send Message"
              privacyNotice="Privacy Notice: Your information is used only to respond to this enquiry."
              useThemeCta
              formClassName="!gap-4 md:!gap-5 [&>div]:!gap-4 [&_label]:!font-serif [&_label]:!text-[11px] [&_label]:!uppercase [&_label]:!tracking-wide [&_input]:!h-12 [&_input]:!rounded-[10px] [&_input]:!border [&_input]:!border-border-strong [&_input]:!bg-surface [&_input]:!px-4 [&_input]:!py-3 [&_textarea]:!min-h-32 [&_textarea]:!rounded-[10px] [&_textarea]:!border [&_textarea]:!border-border-strong [&_textarea]:!bg-surface [&_textarea]:!px-4 [&_textarea]:!py-3 [&_textarea]:!resize-y [&_select]:!rounded-[10px]"
              submitButtonClassName="!min-h-12 !w-full !rounded-[10px] !bg-cta-bg !font-serif !text-base !font-semibold !normal-case !tracking-normal !text-cta-text md:!w-auto md:!px-10"
            />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-12 sm:px-8 md:py-20">
        <div
          className="about-cta-stage mx-auto max-w-7xl px-6 py-12 sm:px-10 md:px-14 md:py-16"
          onPointerMove={handleContactCardPointerMove}
        >
          <span className="about-cta-stage__grid" aria-hidden="true" />
          <span className="about-cta-stage__spot" aria-hidden="true" />
          <div className="relative z-[2] grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center md:gap-10">
            <div className="md:col-span-8">
              <div className="about-sec-head" data-tone="0">
                <span className="about-cta-stage__badge">03 · Start a Conversation</span>
                <h2 data-no-split className="theme-gradient-text about-sec-title mt-4 pb-[0.14em]">
                  Have Something in Mind?
                </h2>
                <span className="about-sec-rail" aria-hidden="true" />
              </div>
              <p className="about-sec-lead mt-4 max-w-2xl">
                Let's discuss your{" "}
                <span className="about-sec-mark about-sec-mark--a">ideas</span> and turn them into something{" "}
                <span className="about-sec-mark about-sec-mark--b">meaningful</span>. Share your{" "}
                <span className="about-sec-mark about-sec-mark--c">goals and timeline</span> to get started.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="about-cta-stage__tag">Project Ideas</span>
                <span className="about-cta-stage__tag">Collaborations</span>
                <span className="about-cta-stage__tag">Teaching Enquiries</span>
              </div>
            </div>
            <div className="flex flex-col gap-3 md:col-span-4">
              <ThemeCtaButton
                href="#contact-form"
                variant="primary"
                size="lg"
                label="Send an Enquiry"
                className="w-full"
                data-no-reveal
              />
              <ThemeCtaButton
                href={`mailto:${EMAIL}`}
                variant="inverse"
                size="lg"
                label="Contact Me"
                className="w-full"
                data-no-reveal
              />
            </div>
          </div>
          <div className="relative z-[2] mt-10 pt-4 md:hidden">
            <ElasticDivider color="var(--border-subtle)" opacity={1} position="top" />
            <p className="text-center font-code-sm uppercase tracking-wide text-text-muted">Abu Fazal · Full Stack Developer &amp; Tech Educator</p>
          </div>
        </div>
      </section>
    </div>
  );
}

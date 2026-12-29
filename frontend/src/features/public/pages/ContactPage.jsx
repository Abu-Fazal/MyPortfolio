import React, { useState } from "react";
import { ParticleHeading } from "../../../design-system/atoms/TechText.jsx";
import { ElasticDivider } from "../../../design-system/atoms/Divider.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { EnquiryForm } from "../../../design-system/organisms/EnquiryForm.jsx";
import { PlatformMatrix } from "../../../design-system/organisms/PlatformMatrix.jsx";

const EMAIL = "abufazal460@gmail.com";
const LOCATION = "Delhi, India";
const DIRECTIONS_URL = "https://www.google.com/maps/search/?api=1&query=Delhi%2C+India";
const MAP_EMBED_URL = "https://www.google.com/maps?q=Delhi%2C+India&output=embed";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <div className="about-page-bg w-full pt-16 text-text">
      <section className="px-6 py-12 sm:px-8 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-8">
            <ParticleHeading>Let's Work Together.</ParticleHeading>
            <p className="mt-5 max-w-2xl font-body-lg leading-relaxed text-text-secondary">Have a project idea, business inquiry, collaboration opportunity, or just want to connect? I'd love to hear from you.</p>
          </div>
          <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
            <a href="#contact-form" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-cta-bg px-5 font-code-sm uppercase tracking-wider text-cta-text transition-opacity hover:opacity-90 md:w-auto">Send an Enquiry <Icon name="arrow_downward" size={16} /></a>
            <button type="button" onClick={copyEmail} className="hidden min-h-11 items-center justify-center gap-2 rounded-[10px] border border-border-strong bg-surface px-5 font-code-sm uppercase tracking-wider text-text transition-colors hover:bg-surface-raised md:inline-flex"><Icon name="content_copy" size={16} />{copied ? "Email copied" : `Copy ${EMAIL}`}</button>
          </div>
        </div>
      </section>

      <section className="px-6 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-7xl">
          <h2 className="theme-gradient-text mb-5 font-serif text-3xl font-semibold uppercase md:mb-6 md:font-sans md:text-3xl md:font-medium">Platform Matrix</h2>
          <PlatformMatrix email={EMAIL} />
        </div>
      </section>

      <section id="contact-form" className="scroll-mt-20 px-6 py-12 sm:px-8 md:py-20">
        <div className="mx-auto max-w-4xl">
          <header className="mb-7 text-center md:mb-10">
            <h2 className="theme-gradient-text font-serif text-3xl font-semibold uppercase md:font-sans md:text-4xl md:font-medium">Send a Message</h2>
            <p className="mx-auto mt-3 max-w-2xl font-body-md leading-relaxed text-text-secondary md:text-base">Fill out the form below with your project details, timeline and requirements. I will review your message and reply by email.</p>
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
              formClassName="!gap-4 md:!gap-5 [&>div]:!gap-4 [&_label]:!font-serif [&_label]:!text-[11px] [&_label]:!uppercase [&_label]:!tracking-wide [&_input]:!h-12 [&_input]:!rounded-[10px] [&_input]:!border [&_input]:!border-border-strong [&_input]:!bg-surface [&_input]:!px-4 [&_input]:!py-3 [&_textarea]:!min-h-32 [&_textarea]:!rounded-[10px] [&_textarea]:!border [&_textarea]:!border-border-strong [&_textarea]:!bg-surface [&_textarea]:!px-4 [&_textarea]:!py-3 [&_textarea]:!resize-y [&_select]:!rounded-[10px]"
              submitButtonClassName="!min-h-12 !w-full !rounded-[10px] !bg-cta-bg !font-serif !text-base !font-semibold !normal-case !tracking-normal !text-cta-text md:!w-auto md:!px-10"
            />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="mb-5 flex flex-col gap-2 md:mb-6 md:flex-row md:items-end md:justify-between">
            <h2 className="theme-gradient-text font-serif text-3xl font-semibold uppercase md:font-sans md:text-3xl md:font-medium">Find Me Here</h2>
            <p className="font-body-md text-text-secondary">Based in {LOCATION}. Remote collaboration can be arranged.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
            <div className="theme-card order-2 rounded-[16px] p-5 lg:order-1 lg:col-span-4 lg:p-6">
              <div className="relative z-[2]">
              <div className="relative pb-4"><p className="font-code-sm uppercase tracking-wide text-text-muted">Location</p><h3 className="mt-1 font-serif text-lg text-text">{LOCATION}</h3><ElasticDivider variant="border" position="bottom" /></div>
              <div className="relative py-4"><p className="font-code-sm uppercase tracking-wide text-text-muted">Timezone</p><p className="mt-1 font-body-md text-text">IST (UTC+5:30)</p><p className="mt-1 font-body-md text-text-secondary">Collaboration schedules can be agreed over email.</p><ElasticDivider variant="border" position="bottom" /></div>
              <div className="py-4"><p className="font-code-sm uppercase tracking-wide text-text-muted">Enquiries</p><p className="mt-1 font-body-md text-text">Freelance projects, collaborations and teaching enquiries</p></div>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 w-full items-center justify-between rounded-[10px] border border-border-strong bg-surface-raised px-4 font-code-sm font-semibold uppercase tracking-wide text-text transition-colors hover:border-accent">View Map <Icon name="north_east" size={16} /></a>
              </div>
            </div>
            <div className="relative order-1 h-64 overflow-hidden rounded-[16px] border border-border-subtle bg-surface-raised shadow-[var(--card-shadow-std)] lg:order-2 lg:col-span-8 lg:h-full lg:min-h-[360px]">
              <iframe
                src={MAP_EMBED_URL}
                title="Location map"
                className="h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-10 sm:px-8 md:py-14">
        <div className="theme-card theme-card--feature mx-auto max-w-7xl p-6 sm:p-8 md:p-16">
          <div className="relative z-[2] grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center md:gap-10">
            <div className="md:col-span-8">
              <h2 className="theme-gradient-text font-serif text-5xl font-semibold leading-none md:font-sans md:text-6xl md:font-semibold md:uppercase">Have Something in Mind?</h2>
              <p className="mt-5 max-w-2xl font-body-md leading-relaxed text-text-secondary md:text-base">Let's discuss your ideas and turn them into something meaningful.</p>
              <p className="mt-4 font-code-sm uppercase tracking-wide text-text-muted"><span className="text-accent">●</span> Share your idea, goals and timeline to start the conversation</p>
            </div>
            <div className="flex flex-col gap-3 md:col-span-4">
              <a href="#contact-form" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-cta-bg px-5 font-code-sm uppercase tracking-wider text-cta-text transition-opacity hover:opacity-90">Send an Enquiry <Icon name="arrow_forward" size={16} /></a>
              <a href={`mailto:${EMAIL}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border border-border-strong px-5 font-code-sm uppercase tracking-wider text-text transition-colors hover:bg-surface-raised">Contact Me <Icon name="mail" size={16} /></a>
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

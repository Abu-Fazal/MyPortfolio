import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { EnquiryForm } from "../../../design-system/organisms/EnquiryForm.jsx";

const EMAIL = "abu.fazal@example.com";
const MAP_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuAdlnAtUv2rPo_O6yKXWJ7mCc5BdIsRJ_Fiw87mhFLWUFwvZVZ73KTFzQDIlJvXfj7DZd-c-AEKN9LkVlc0yyt7UPSIboHfOS-ZQqaH-CJKLZEQVVw4DFJ9agut-9wfj8RR2GZuj6zEMnhcpy0jVFdg9LZ0mzsGYUoqqeP4Eec_xw8c5tc1oRm8WEEES6ltAfs83zLf47LBfrA1E_6RRHfFdzzGyNuOUmTep4RqdZw";

const contactChannels = [
  { icon: "mail", title: "Gmail", description: "Email me directly for technical consultation & projects.", value: EMAIL, href: `mailto:${EMAIL}`, action: "Send Email", badge: "Priority" },
  { icon: "message", title: "WhatsApp", description: "Start a direct conversation for fast discussions.", value: "+91 [Phone Configured / On Request]", href: "https://wa.me/", action: "Message on WhatsApp", badge: "Fast response" },
  { icon: "linkedin", title: "LinkedIn", description: "Professional networking, career history, and updates.", value: "linkedin.com/in/abufazal", href: "https://linkedin.com/in/abufazal", action: "Visit Profile" },
  { icon: "github", title: "GitHub", description: "Explore open source repositories, architecture & code.", value: "github.com/abufazal", href: "https://github.com/abufazal", action: "Explore Repositories", badge: "Source" },
  { icon: "instagram", title: "Instagram", description: "Follow design thoughts, tech education & behind-the-scenes.", value: "@abufazal.dev", href: "https://instagram.com/abufazal.dev", action: "Follow & Connect" },
  { icon: "briefcase", title: "Fiverr", description: "Hire me for freelance architecture, full-stack MVPs & audits.", value: "fiverr.com/abufazal", href: "https://fiverr.com/abufazal", action: "Hire Me", badge: "Verified" }
];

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
    <div className="w-full pt-16 text-on-surface">
      <section className="bg-surface-container-lowest px-6 py-12 sm:px-8 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-8">
            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-primary md:font-sans md:text-6xl md:font-semibold md:uppercase">Let's Work Together.</h1>
            <p className="mt-5 max-w-2xl font-body-lg leading-relaxed text-on-surface-variant">Have a project idea, business inquiry, collaboration opportunity, or just want to connect? I'd love to hear from you.</p>
          </div>
          <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
            <a href="#contact-form" className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-primary px-5 font-code-sm uppercase tracking-wider text-on-primary transition-colors hover:bg-surface-variant hover:text-on-surface md:w-auto">Send an Enquiry <Icon name="arrow_downward" size={16} /></a>
            <button type="button" onClick={copyEmail} className="hidden min-h-11 items-center justify-center gap-2 bg-surface-container-low px-5 font-code-sm uppercase tracking-wider text-primary transition-colors hover:bg-surface-container-high md:inline-flex"><Icon name="content_copy" size={16} />{copied ? "Email copied" : `Copy ${EMAIL}`}</button>
          </div>
        </div>
      </section>

      <section className="bg-surface px-6 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-5 font-serif text-3xl font-semibold uppercase text-primary md:mb-6 md:font-sans md:text-3xl md:font-medium">Platform Matrix</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {contactChannels.map((channel) => (
              <article key={channel.title} className="flex min-h-44 flex-col bg-surface-container-low p-4 transition-colors hover:bg-surface-container md:min-h-52 md:bg-surface-container-lowest md:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3 md:block">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-container md:mb-3 md:h-6 md:w-6 md:rounded-none md:bg-transparent"><Icon name={channel.icon} size={20} /></span>
                    <div className="min-w-0"><h3 className="font-sans text-base font-semibold text-primary">{channel.title}</h3><p className="truncate font-serif text-sm text-on-surface-variant md:mt-1 md:font-code-sm">{channel.value}</p></div>
                  </div>
                  {channel.badge ? <span className="shrink-0 bg-surface-container px-2 py-1 font-code-sm uppercase text-on-surface-variant">{channel.badge}</span> : null}
                </div>
                <p className="mt-3 flex-1 font-body-md leading-relaxed text-on-surface-variant">{channel.description}</p>
                <a href={channel.href} target={channel.href.startsWith("http") ? "_blank" : undefined} rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined} className="mt-4 inline-flex min-h-10 items-center justify-between border-t border-outline-variant pt-3 font-code-sm font-semibold uppercase tracking-wide text-primary hover:underline">{channel.action}<Icon name="north_east" size={16} /></a>
              </article>
            ))}
            <article className="flex min-h-44 flex-col bg-surface-container-low p-4 transition-colors hover:bg-surface-container md:min-h-52 md:bg-surface-container-lowest md:p-5">
              <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container md:mb-3 md:h-6 md:w-6 md:rounded-none md:bg-transparent"><Icon name="folder_special" size={20} /></span><div><h3 className="font-sans text-base font-semibold text-primary">Portfolio / Archive</h3><p className="font-code-sm text-on-surface-variant">/work</p></div></div>
              <p className="mt-3 flex-1 font-body-md leading-relaxed text-on-surface-variant">Explore deep case studies, engineering specs &amp; live systems.</p>
              <Link to="/work" className="mt-4 inline-flex min-h-10 items-center justify-between border-t border-outline-variant pt-3 font-code-sm font-semibold uppercase tracking-wide text-primary hover:underline">Explore My Work <Icon name="north_east" size={16} /></Link>
            </article>
            <article className="hidden min-h-52 flex-col justify-between bg-primary p-5 text-on-primary md:flex">
              <div><p className="font-code-sm uppercase tracking-wide text-on-primary/70">Response SLA</p><h3 className="mt-2 font-sans text-lg font-semibold">≤ 24 Business Hours</h3><p className="mt-2 font-body-md leading-relaxed text-on-primary/70">All direct queries routed through verified channels receive prioritized response handling.</p></div>
              <p className="flex items-center gap-2 border-t border-on-primary/20 pt-4 font-code-sm uppercase tracking-wide text-on-primary/70"><span className="h-1.5 w-1.5 rounded-full bg-on-primary" />Encrypted direct dispatch</p>
            </article>
          </div>
        </div>
      </section>

      <section id="contact-form" className="scroll-mt-20 bg-surface-container-lowest px-6 py-12 sm:px-8 md:py-20">
        <div className="mx-auto max-w-4xl">
          <header className="mb-7 text-center md:mb-10">
            <h2 className="font-serif text-3xl font-semibold uppercase text-primary md:font-sans md:text-4xl md:font-medium">Initiate Transmission</h2>
            <p className="mx-auto mt-3 max-w-2xl font-body-md leading-relaxed text-on-surface-variant md:text-base">Fill out the form below with your project scope, timeline, and specifications. Every submission is reviewed within 24 business hours.</p>
          </header>
          <div className="bg-surface-container-low p-4 sm:p-6 md:bg-transparent md:p-0">
            <EnquiryForm
              source="contact"
              pageUrl={typeof window !== "undefined" ? window.location.href : ""}
              includeProjectDetails
              subjectDefaultValue=""
              labels={{ name: "Full Name", namePlaceholder: "Ada Lovelace", email: "Email Address", emailPlaceholder: "ada@computing.io", phone: "Phone Number", subject: "Subject", subjectPlaceholder: "High-throughput Distributed Architecture", inquiryType: "Inquiry Type", budget: "Project Budget", message: "Message / Scope Brief", phonePlaceholder: "+1 555 019 2834" }}
              messagePlaceholder="Tell me about your architectural goals, timeline, and current system stack..."
              submitLabel="Send Message"
              privacyNotice="🔒 Privacy Notice: Your information is strictly confidential. NDA available upon request."
              formClassName="!gap-4 md:!gap-5 [&>div]:!gap-4 [&_label]:!font-serif [&_label]:!text-[11px] [&_label]:!uppercase [&_label]:!tracking-wide [&_input]:!h-12 [&_input]:!rounded-none [&_input]:!border-0 [&_input]:!bg-surface-container-lowest [&_input]:!px-4 [&_input]:!py-3 [&_textarea]:!min-h-32 [&_textarea]:!rounded-none [&_textarea]:!border-0 [&_textarea]:!bg-surface-container-lowest [&_textarea]:!px-4 [&_textarea]:!py-3 [&_textarea]:!resize-y [&_select]:!rounded-none"
              submitButtonClassName="!min-h-12 !w-full !rounded-none !bg-primary !font-serif !text-base !font-semibold !normal-case !tracking-normal !text-on-primary md:!w-auto md:!px-10"
            />
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low px-6 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="mb-5 flex flex-col gap-2 md:mb-6 md:flex-row md:items-end md:justify-between">
            <h2 className="font-serif text-3xl font-semibold uppercase text-primary md:font-sans md:text-3xl md:font-medium">Find Me Here</h2>
            <p className="font-body-md text-on-surface-variant">Operating globally with core base located in New Delhi, India.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
            <div className="order-2 bg-surface-container-lowest p-5 lg:order-1 lg:col-span-4 lg:p-6">
              <div className="border-b border-outline-variant pb-4"><p className="font-code-sm uppercase tracking-wide text-on-surface-variant">City &amp; Region</p><h3 className="mt-1 font-serif text-lg text-primary">New Delhi, India [SYS.LOC]</h3><p className="mt-1 font-code-sm text-on-surface-variant">28.6139° N, 77.2090° E</p></div>
              <div className="border-b border-outline-variant py-4"><p className="font-code-sm uppercase tracking-wide text-on-surface-variant">Timezone &amp; Sync</p><p className="mt-1 font-body-md text-primary">IST (UTC+5:30)</p><p className="mt-1 font-body-md text-on-surface-variant">Active Collaboration Window: 09:00 — 19:00 IST</p></div>
              <div className="py-4"><p className="font-code-sm uppercase tracking-wide text-on-surface-variant">Operating Scope</p><p className="mt-1 font-body-md text-primary">Available for Remote Worldwide Contracts &amp; On-site Consulting</p></div>
              <a href="https://maps.google.com/?q=New+Delhi,+India" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 w-full items-center justify-between bg-surface-container px-4 font-code-sm font-semibold uppercase tracking-wide text-primary hover:bg-surface-container-high">Get Directions <Icon name="north_east" size={16} /></a>
            </div>
            <div className="relative order-1 h-64 overflow-hidden bg-surface-container-high lg:order-2 lg:col-span-8 lg:h-[360px]">
              <img src={MAP_IMAGE} alt="Map showing New Delhi, India" loading="lazy" className="h-full w-full object-cover lg:hidden" />
              <div className="absolute inset-0 hidden text-outline-variant lg:block">
                <svg className="h-full w-full" aria-hidden="true" viewBox="0 0 800 360" preserveAspectRatio="none"><defs><pattern id="contact-map-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" /></pattern></defs><rect width="100%" height="100%" fill="url(#contact-map-grid)" /><path d="M0 180H800M400 0V360" stroke="currentColor" strokeDasharray="5 6" /></svg>
              </div>
              <div className="absolute inset-x-3 top-3 flex items-center justify-between bg-surface/90 px-3 py-2 font-code-sm uppercase text-on-surface-variant"><span className="hidden lg:inline">Grid system: EPSG 4326 // New Delhi</span><span className="lg:hidden">New Delhi, India</span><span>Zoom: 12.4x</span></div>
              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-on-primary shadow-lg"><Icon name="location_on" size={20} /></span>
                <span className="mt-2 bg-surface px-4 py-2 text-center shadow"><span className="block font-serif text-base font-semibold text-primary">NEW DELHI</span><span className="font-code-sm text-on-surface-variant">28.6139° N, 77.2090° E</span></span>
              </div>
              <div className="absolute inset-x-3 bottom-3 hidden items-center justify-between bg-surface/90 px-3 py-2 font-code-sm uppercase text-on-surface-variant lg:flex"><span>Lat: 28°36'49.8&quot; N · Lon: 77°12'32.4&quot; E</span><span>Signal status: Active 24/7</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-lowest px-6 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-7xl bg-primary p-6 text-on-primary sm:p-8 md:p-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center md:gap-10">
            <div className="md:col-span-8">
              <h2 className="font-serif text-5xl font-semibold leading-none md:font-sans md:text-6xl md:font-semibold md:uppercase">Have Something in Mind?</h2>
              <p className="mt-5 max-w-2xl font-body-md leading-relaxed text-on-primary/75 md:text-base">Let's discuss your ideas and turn them into something meaningful.</p>
              <p className="mt-4 font-code-sm uppercase tracking-wide text-on-primary/70">● Current availability: Accepting Q3/Q4 engagements</p>
            </div>
            <div className="flex flex-col gap-3 md:col-span-4">
              <a href="#contact-form" className="inline-flex min-h-12 items-center justify-center gap-2 bg-surface px-5 font-code-sm uppercase tracking-wider text-primary hover:bg-surface-variant">Start a Project <Icon name="arrow_forward" size={16} /></a>
              <a href={`mailto:${EMAIL}`} className="inline-flex min-h-12 items-center justify-center gap-2 border border-on-primary/30 px-5 font-code-sm uppercase tracking-wider text-on-primary hover:bg-on-primary/10">Contact Me <Icon name="mail" size={16} /></a>
            </div>
          </div>
          <p className="mt-10 border-t border-on-primary/20 pt-4 text-center font-code-sm uppercase tracking-wide text-on-primary/70 md:hidden">End transmission // encrypted comms active</p>
        </div>
      </section>
    </div>
  );
}

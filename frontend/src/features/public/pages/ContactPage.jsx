import React, { useEffect, useRef, useState } from "react";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { EnquiryForm } from "../../../design-system/organisms/EnquiryForm.jsx";
import { PlatformMatrix } from "../../../design-system/organisms/PlatformMatrix.jsx";

const EMAIL = "abu.fazal@example.com";
const MAP_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuAdlnAtUv2rPo_O6yKXWJ7mCc5BdIsRJ_Fiw87mhFLWUFwvZVZ73KTFzQDIlJvXfj7DZd-c-AEKN9LkVlc0yyt7UPSIboHfOS-ZQqaH-CJKLZEQVVw4DFJ9agut-9wfj8RR2GZuj6zEMnhcpy0jVFdg9LZ0mzsGYUoqqeP4Eec_xw8c5tc1oRm8WEEES6ltAfs83zLf47LBfrA1E_6RRHfFdzzGyNuOUmTep4RqdZw";

function ParticleHeading({ children }) {
  const headingRef = useRef(null);
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const heading = headingRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!heading || !context || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const padding = 40;
    let particles = [];
    let width = 0;
    let height = 0;
    let color = "";
    let frame = 0;
    let lastTime = 0;
    let started = 0;
    let visible = true;
    const pointer = { x: -1000, y: -1000, active: false };

    function draw(time) {
      frame = 0;
      if (!visible) return;
      const dt = Math.min(2, Math.max(0.25, (time - (lastTime || time - 16)) / 16));
      lastTime = time;
      const intro = Math.min(1, (time - started) / 1100);
      let moving = intro < 1 || pointer.active;
      context.clearRect(0, 0, width, height);
      context.fillStyle = color;
      for (const particle of particles) {
        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (pointer.active && distance < 85) {
          const force = (1 - distance / 85) * 3;
          particle.vx += (dx / (distance || 1)) * force;
          particle.vy += (dy / (distance || 1)) * force;
        }
        particle.vx += (particle.tx - particle.x) * 0.055 * dt;
        particle.vy += (particle.ty - particle.y) * 0.055 * dt;
        particle.vx *= Math.pow(0.76, dt);
        particle.vy *= Math.pow(0.76, dt);
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        if (Math.abs(particle.tx - particle.x) + Math.abs(particle.ty - particle.y) > 0.15) moving = true;
        context.globalAlpha = Math.min(1, Math.max(0.15, intro * 1.5));
        context.beginPath();
        context.arc(particle.x, particle.y, 1.25, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
      if (moving) frame = requestAnimationFrame(draw);
    }

    function wake() {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    }

    function rebuild() {
      const rect = heading.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const style = getComputedStyle(heading);
      color = style.color;
      width = Math.ceil(rect.width + padding * 2);
      height = Math.ceil(rect.height + padding * 2);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.ceil(width * ratio);
      canvas.height = Math.ceil(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const mask = document.createElement("canvas");
      mask.width = width;
      mask.height = height;
      const ink = mask.getContext("2d", { willReadFrequently: true });
      if (!ink) return;
      ink.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      ink.textBaseline = "alphabetic";
      if ("letterSpacing" in ink) ink.letterSpacing = style.letterSpacing;
      const text = style.textTransform === "uppercase" ? String(children).toUpperCase() : String(children);
      const lines = [];
      let line = "";
      for (const word of text.split(" ")) {
        const candidate = line ? `${line} ${word}` : word;
        if (line && ink.measureText(candidate).width > rect.width) {
          lines.push(line);
          line = word;
        } else {
          line = candidate;
        }
      }
      if (line) lines.push(line);
      const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.25;
      const metrics = ink.measureText("Mg");
      const ascent = metrics.fontBoundingBoxAscent || parseFloat(style.fontSize) * 0.9;
      const descent = metrics.fontBoundingBoxDescent || parseFloat(style.fontSize) * 0.2;
      const baseline = padding + (lineHeight - ascent - descent) / 2 + ascent;
      lines.forEach((item, index) => ink.fillText(item, padding, baseline + index * lineHeight));
      const pixels = ink.getImageData(0, 0, width, height).data;
      particles = [];
      const step = Math.max(2, Math.ceil(Math.sqrt(rect.width * rect.height / 12000)));
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          if (pixels[(y * width + x) * 4 + 3] < 100) continue;
          particles.push({
            tx: x, ty: y,
            x: x + (Math.random() - 0.5) * 100,
            y: y + (Math.random() - 0.5) * 80,
            vx: 0, vy: 0
          });
        }
      }
      started = performance.now();
      setReady(particles.length > 0);
      wake();
    }

    function move(event) {
      const rect = heading.getBoundingClientRect();
      pointer.x = event.clientX - rect.left + padding;
      pointer.y = event.clientY - rect.top + padding;
      pointer.active = true;
      wake();
    }
    function leave() {
      pointer.active = false;
      wake();
    }
    function scatter(event) {
      const rect = heading.getBoundingClientRect();
      const x = event.clientX - rect.left + padding;
      const y = event.clientY - rect.top + padding;
      for (const particle of particles) {
        const dx = particle.x - x;
        const dy = particle.y - y;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < 110) {
          const force = (1 - distance / 110) * 12;
          particle.vx += (dx / distance) * force;
          particle.vy += (dy / distance) * force;
        }
      }
      wake();
    }

    const resize = new ResizeObserver(rebuild);
    resize.observe(heading);
    const theme = new MutationObserver(rebuild);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] });
    theme.observe(document.body, { attributes: true, attributeFilter: ["class", "data-theme", "style"] });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      if (visible) {
        lastTime = 0;
        wake();
      }
    });
    intersection.observe(heading);
    heading.addEventListener("pointermove", move);
    heading.addEventListener("pointerleave", leave);
    heading.addEventListener("pointerdown", scatter);
    rebuild();
    let mounted = true;
    document.fonts?.ready.then(() => { if (mounted) rebuild(); });
    return () => {
      mounted = false;
      resize.disconnect();
      theme.disconnect();
      intersection.disconnect();
      heading.removeEventListener("pointermove", move);
      heading.removeEventListener("pointerleave", leave);
      heading.removeEventListener("pointerdown", scatter);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [children]);

  return (
    <h1 ref={headingRef} className="relative font-serif text-4xl font-bold leading-tight tracking-tight text-primary md:font-sans md:text-6xl md:font-semibold md:uppercase">
      <span className={ready ? "opacity-0" : ""}>{children}</span>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute -left-10 -top-10" style={{ visibility: ready ? "visible" : "hidden" }} />
    </h1>
  );
}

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
            <ParticleHeading>Let's Work Together.</ParticleHeading>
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
          <PlatformMatrix email={EMAIL} />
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

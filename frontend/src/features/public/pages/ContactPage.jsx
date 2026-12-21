import React from "react";
import { Link } from "react-router-dom";
import { Icon } from "../../../design-system/atoms/Icon.jsx";

const contactChannels = [
  {
    icon: "mail",
    number: "01 / EMAIL",
    title: "Gmail",
    description: "Email me directly for technical consultation & projects.",
    value: "abu.fazal@example.com",
    href: "mailto:abu.fazal@example.com",
    action: "Send Email"
  },
  {
    icon: "message",
    number: "02 / CHAT",
    title: "WhatsApp",
    description: "Start a direct conversation for fast discussions.",
    value: "+91 [Phone Configured / On Request]",
    href: "https://wa.me/",
    action: "Message on WhatsApp"
  },
  {
    icon: "externalLink",
    number: "03 / NETWORK",
    title: "LinkedIn",
    description: "Professional networking, career history, and updates.",
    value: "linkedin.com/in/abufazal",
    href: "https://linkedin.com/in/abufazal",
    action: "Visit Profile"
  },
  {
    icon: "github",
    number: "04 / CODE",
    title: "GitHub",
    description: "Explore open source repositories, architecture & code.",
    value: "github.com/abufazal",
    href: "https://github.com/abufazal",
    action: "Explore Repositories"
  },
  {
    icon: "camera_alt",
    number: "05 / SOCIAL",
    title: "Instagram",
    description: "Follow design thoughts, tech education & behind-the-scenes.",
    value: "@abufazal.dev",
    href: "https://instagram.com",
    action: "Follow & Connect"
  },
  {
    icon: "work",
    number: "06 / FREELANCE",
    title: "Fiverr",
    description: "Hire me for freelance architecture, full-stack MVPs & audits.",
    value: "fiverr.com/abufazal",
    href: "https://fiverr.com",
    action: "Hire Me"
  }
];

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-body-md text-body-md text-on-surface antialiased">
      <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md border-b border-outline-variant">
        <div className="h-16 max-w-7xl mx-auto px-margin flex items-center justify-between">
          <Link to="/" className="font-headline-sm tracking-tight text-primary font-semibold">
            Abu Fazal
          </Link>
          <nav className="hidden md:flex items-center gap-space-lg">
            <Link to="/" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/about" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">
              About
            </Link>
            <Link to="/work" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">
              Work
            </Link>
            <Link to="/journal" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">
              Journal
            </Link>
            <Link to="/contact" className="transition-colors bg-primary text-on-primary font-semibold px-space-sm py-space-xs rounded">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-space-md">
            <button
              aria-label="Toggle Theme"
              className="w-8 h-8 rounded-full border border-outline flex items-center justify-center hover:bg-surface-variant text-on-surface transition-colors"
            >
              <Icon name="dark_mode" size={16} />
            </button>
            <div className="relative group">
              <button
                aria-label="User Profile"
                className="w-8 h-8 rounded-full bg-primary flex items-center justify-center cursor-pointer hover:bg-surface-variant hover:text-on-surface transition-colors"
              >
                <Icon name="person" size={18} className="text-on-primary" />
              </button>
              <div className="hidden group-hover:block hover:block absolute right-0 top-full mt-space-xs w-48 bg-surface-container-lowest border border-outline-variant rounded-xl p-space-sm z-50">
                <div className="px-space-sm py-space-xs border-b border-outline-variant mb-space-xs">
                  <p className="text-code-sm text-on-surface-variant">Profile</p>
                  <p className="font-code-sm text-on-surface">/login</p>
                </div>
                <hr className="border-outline-variant mb-space-xs" />
                <a href="/admin" className="block px-space-sm py-space-sm text-on-surface-variant hover:bg-surface-variant hover:text-primary rounded-lg font-code-sm">
                  Admin Dashboard
                </a>
                <a href="/login" className="block px-space-sm py-space-sm text-on-surface-variant hover:bg-surface-variant hover:text-primary rounded-lg font-code-sm">
                  Sign Out
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-16">
        {/* Contact Hero */}
        <section className="w-full px-margin py-space-xl bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto flex flex-col gap-space-lg">
            <div className="flex flex-wrap items-center justify-between gap-space-sm pb-space-sm border-b border-surface-container-high">
              <span className="font-code-sm text-code-sm text-secondary uppercase tracking-widest">
                // ARCHIVE 01-24 // DIRECT TRANSMISSION &amp; ENQUIRIES
              </span>
              <div className="inline-flex items-center gap-space-xs font-code-sm text-code-sm text-primary bg-surface-container-low px-space-sm py-1 rounded-DEFAULT">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span>[SYS.LOC] NEW DELHI, INDIA • [STATUS] AVAILABLE FOR SELECT CONTRACTS &amp; FREELANCE</span>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-end pt-space-md">
              <div className="lg:col-span-8 space-y-space-md">
                <h1 className="font-display-xl text-display-xl text-primary tracking-tight uppercase">
                  Let's Work Together.
                </h1>
                <p className="font-body-lg text-body-lg text-secondary max-w-2xl">
                  Have a project idea, business inquiry, collaboration opportunity, or just want to connect? I'd love to hear from you.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-space-sm lg:items-end justify-end">
                <a href="#contact-form" className="inline-flex items-center justify-center gap-space-xs px-space-lg py-3 bg-primary text-on-primary font-code-md text-code-md uppercase tracking-wider hover:bg-neutral-800 transition-colors w-full sm:w-auto text-center">
                  <span>Send an Enquiry</span>
                  <Icon name="arrow_downward" size={16} />
                </a>
                <button onClick={() => navigator.clipboard.writeText("abu.fazal@example.com")} className="inline-flex items-center justify-center gap-space-xs px-space-lg py-3 bg-surface-container-low text-primary font-code-md text-code-md uppercase tracking-wider hover:bg-surface-container-high transition-colors w-full sm:w-auto">
                  <Icon name="content_copy" size={16} />
                  <span className="btn-label">Copy abu.fazal@example.com</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Direct Contact Information */}
        <section className="w-full px-margin py-space-xl bg-surface">
          <div className="max-w-7xl mx-auto space-y-space-lg">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-xs pb-space-sm border-b border-surface-container-high">
              <div>
                <span className="font-code-sm text-code-sm text-secondary uppercase tracking-widest">
                  // SECTION 03 — DIRECT CHANNELS
                </span>
                <h2 className="font-headline-lg text-headline-lg text-primary uppercase mt-1">Platform Matrix</h2>
              </div>
              <span className="font-code-sm text-code-sm text-secondary">7 ACTIVE TRANSMISSION NODES</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter">
              {contactChannels.map((channel) => (
                <div key={channel.title} className="bg-surface-container-lowest p-space-md flex flex-col justify-between h-full group hover:bg-surface-container-low transition-colors">
                  <div className="space-y-space-sm">
                    <div className="flex items-center justify-between text-secondary group-hover:text-primary">
                      <Icon name={channel.icon} className="w-6 h-6 fill-current" />
                      <span className="font-code-sm text-code-sm text-secondary">{channel.number}</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-primary">{channel.title}</h3>
                    <p className="font-body-sm text-body-sm text-secondary">{channel.description}</p>
                    <div className="font-code-sm text-code-sm text-primary truncate pt-space-xs font-semibold">
                      {channel.value}
                    </div>
                  </div>
                  <div className="pt-space-md mt-space-md border-t border-surface-container-high">
                    <a href={channel.href} target={channel.href.startsWith("http") ? "_blank" : undefined} rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined} className="inline-flex items-center justify-between w-full font-code-sm text-code-sm text-primary uppercase tracking-wider group-hover:underline">
                      <span>{channel.action}</span>
                      <Icon name="north_east" size={14} />
                    </a>
                  </div>
                </div>
              ))}
              <div className="bg-surface-container-lowest p-space-md flex flex-col justify-between h-full group hover:bg-surface-container-low transition-colors md:col-span-2 lg:col-span-1">
                <div className="space-y-space-sm">
                  <div className="flex items-center justify-between text-secondary group-hover:text-primary">
                    <Icon name="folder_special" className="text-[24px]" />
                    <span className="font-code-sm text-code-sm text-secondary">07 / ARCHIVE</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-primary">Portfolio / Archive</h3>
                  <p className="font-body-sm text-body-sm text-secondary">Explore deep case studies, engineering specs &amp; live systems.</p>
                  <div className="font-code-sm text-code-sm text-primary truncate pt-space-xs font-semibold">/work</div>
                </div>
                <div className="pt-space-md mt-space-md border-t border-surface-container-high">
                  <a href="/work" className="inline-flex items-center justify-between w-full font-code-sm text-code-sm text-primary uppercase tracking-wider group-hover:underline">
                    <span>Explore My Work</span>
                    <Icon name="north_east" size={14} />
                  </a>
                </div>
              </div>
              <div className="bg-primary text-on-primary p-space-md flex flex-col justify-between h-full">
                <div className="space-y-space-xs">
                  <span className="font-code-sm text-code-sm text-primary-fixed-dim uppercase tracking-wider">
                    // RESPONSE SLA
                  </span>
                  <p className="font-headline-sm text-headline-sm text-on-primary">≤ 24 Business Hours</p>
                  <p className="font-body-sm text-body-sm text-primary-fixed-dim">
                    All direct queries routed through verified channels receive prioritized response handling.
                  </p>
                </div>
                <div className="pt-space-md font-code-sm text-code-sm text-primary-fixed-dim flex items-center gap-space-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-surface-container-lowest" />
                  <span>ENCRYPTED DIRECT DISPATCH</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact / Enquiry Form */}
        <section className="w-full px-margin py-space-2xl bg-surface-container-lowest scroll-mt-20" id="contact-form">
          <div className="max-w-4xl mx-auto space-y-space-xl">
            <div className="text-center space-y-space-xs">
              <span className="font-code-sm text-code-sm text-secondary uppercase tracking-widest">
                // SECTION 04 — PROJECT TRANSMISSION &amp; ENQUIRY FORM
              </span>
              <h2 className="font-display-lg text-display-lg text-primary tracking-tight uppercase">
                Initiate Transmission
              </h2>
              <p className="font-body-lg text-body-lg text-secondary max-w-xl mx-auto">
                Fill out the form below with your project scope, timeline, and specifications. Every submission is reviewed within 24 business hours.
              </p>
            </div>
            <div className="hidden p-space-md bg-surface-container-low text-primary flex items-start gap-space-sm" id="form-feedback-success">
              <Icon name="check_circle" className="text-primary text-[20px] shrink-0 mt-0.5" />
              <div>
                <p className="font-headline-sm text-headline-sm">Transmission received.</p>
                <p className="font-body-sm text-body-sm text-secondary">
                  I will review your requirements and respond within 24 business hours. Direct copy dispatched to your email.
                </p>
              </div>
            </div>
            <form className="space-y-space-lg" id="enquiry-form" onSubmit={(e) => {
              e.preventDefault();
              document.getElementById("form-feedback-success")?.classList.remove("hidden");
              e.target.reset();
            }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                <div className="space-y-space-xs">
                  <label className="flex items-center justify-between font-code-sm text-code-sm uppercase tracking-wider text-primary" htmlFor="name">
                    <span>Full Name</span>
                    <span className="text-secondary">[REQUIRED]</span>
                  </label>
                  <input id="name" placeholder="Jane Doe" required type="text" className="w-full px-space-md py-3 bg-surface text-primary font-body-md text-body-md border-0 focus:outline-none focus:bg-surface-container-low transition-colors" />
                </div>
                <div className="space-y-space-xs">
                  <label className="flex items-center justify-between font-code-sm text-code-sm uppercase tracking-wider text-primary" htmlFor="email">
                    <span>Email Address</span>
                    <span className="text-secondary">[REQUIRED]</span>
                  </label>
                  <input id="email" placeholder="jane@example.com" required type="email" className="w-full px-space-md py-3 bg-surface text-primary font-body-md text-body-md border-0 focus:outline-none focus:bg-surface-container-low transition-colors" />
                </div>
                <div className="space-y-space-xs">
                  <label className="flex items-center justify-between font-code-sm text-code-sm uppercase tracking-wider text-primary" htmlFor="phone">
                    <span>Phone Number</span>
                    <span className="text-secondary">[OPTIONAL]</span>
                  </label>
                  <input id="phone" placeholder="+1 (555) 000-0000" type="tel" className="w-full px-space-md py-3 bg-surface text-primary font-body-md text-body-md border-0 focus:outline-none focus:bg-surface-container-low transition-colors" />
                </div>
                <div className="space-y-space-xs">
                  <label className="flex items-center justify-between font-code-sm text-code-sm uppercase tracking-wider text-primary" htmlFor="subject">
                    <span>Subject</span>
                    <span className="text-secondary">[REQUIRED]</span>
                  </label>
                  <input id="subject" placeholder="New SaaS Architecture / Freelance Inquiry" required type="text" className="w-full px-space-md py-3 bg-surface text-primary font-body-md text-body-md border-0 focus:outline-none focus:bg-surface-container-low transition-colors" />
                </div>
                <div className="space-y-space-xs">
                  <label className="flex items-center justify-between font-code-sm text-code-sm uppercase tracking-wider text-primary" htmlFor="inquiry-type">
                    <span>Inquiry Type</span>
                    <span className="text-secondary">[SELECT]</span>
                  </label>
                  <select id="inquiry-type" className="w-full px-space-md py-3 bg-surface text-primary font-body-md text-body-md border-0 focus:outline-none focus:bg-surface-container-low transition-colors appearance-none cursor-pointer">
                    <option value="freelance">Freelance Project</option>
                    <option value="website">Website Development</option>
                    <option value="collaboration">Collaboration</option>
                    <option value="business">Business Inquiry</option>
                    <option value="general">General Query</option>
                  </select>
                </div>
                <div className="space-y-space-xs">
                  <label className="flex items-center justify-between font-code-sm text-code-sm uppercase tracking-wider text-primary" htmlFor="budget">
                    <span>Project Budget</span>
                    <span className="text-secondary">[OPTIONAL]</span>
                  </label>
                  <select id="budget" className="w-full px-space-md py-3 bg-surface text-primary font-body-md text-body-md border-0 focus:outline-none focus:bg-surface-container-low transition-colors appearance-none cursor-pointer">
                    <option value="under5k">&lt; $5,000 USD</option>
                    <option value="5k-15k">$5,000 — $15,000 USD</option>
                    <option value="15k-30k">$15,000 — $30,000 USD</option>
                    <option value="30k+">$30,000+ USD</option>
                  </select>
                </div>
              </div>
              <div className="space-y-space-xs">
                <label className="flex items-center justify-between font-code-sm text-code-sm uppercase tracking-wider text-primary" htmlFor="message">
                  <span>Message / Scope Brief</span>
                  <span className="text-secondary">[REQUIRED]</span>
                </label>
                <textarea id="message" placeholder="Tell me about your technical objectives, stack preferences, timeline, and deliverables..." required rows="5" className="w-full px-space-md py-3 bg-surface text-primary font-body-md text-body-md border-0 focus:outline-none focus:bg-surface-container-low transition-colors resize-y" />
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-xs">
                <p className="font-body-sm text-body-sm text-secondary flex items-center gap-space-xs">
                  <Icon name="lock" size={16} />
                  <span>Privacy Notice: Your information is strictly confidential. NDA available upon request.</span>
                </p>
                <button type="submit" className="w-full sm:w-auto px-space-xl py-3.5 bg-primary text-on-primary font-code-md text-code-md uppercase tracking-wider hover:bg-neutral-800 transition-colors flex items-center justify-center gap-space-xs">
                  <span>Send Message</span>
                  <Icon name="arrow_forward" size={16} />
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Location & Embedded Map */}
        <section className="w-full px-margin py-space-xl bg-surface">
          <div className="max-w-7xl mx-auto space-y-space-lg">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-xs pb-space-sm border-b border-surface-container-high">
              <div>
                <span className="font-code-sm text-code-sm text-secondary uppercase tracking-widest">
                  // SECTION 05 — BASE LOCATION
                </span>
                <h2 className="font-headline-lg text-headline-lg text-primary uppercase mt-1">Find Me Here</h2>
              </div>
              <p className="font-body-md text-body-md text-secondary">Operating globally with core base located in New Delhi, India.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
              <div className="lg:col-span-4 bg-surface-container-lowest p-space-lg flex flex-col justify-between gap-space-lg">
                <div className="space-y-space-md">
                  <div>
                    <span className="font-code-sm text-code-sm text-secondary uppercase tracking-wider">City &amp; Region</span>
                    <p className="font-headline-sm text-headline-sm text-primary mt-1">New Delhi, India [SYS.LOC]</p>
                    <p className="font-code-sm text-code-sm text-secondary mt-0.5">28.6139° N, 77.2090° E</p>
                  </div>
                  <div className="pt-space-md border-t border-surface-container-high">
                    <span className="font-code-sm text-code-sm text-secondary uppercase tracking-wider">Timezone &amp; Sync</span>
                    <p className="font-body-md text-body-md text-primary mt-1">IST (UTC+5:30)</p>
                    <p className="font-body-sm text-body-sm text-secondary">Active Collaboration Window: 09:00 — 19:00 IST</p>
                  </div>
                  <div className="pt-space-md border-t border-surface-container-high">
                    <span className="font-code-sm text-code-sm text-secondary uppercase tracking-wider">Operating Scope</span>
                    <p className="font-body-md text-body-md text-primary mt-1">Available for Remote Worldwide Contracts &amp; On-site Consulting</p>
                  </div>
                </div>
                <div className="pt-space-md border-t border-surface-container-high">
                  <a href="https://maps.google.com/?q=New+Delhi,+India" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-space-xs font-code-md text-code-md text-primary uppercase tracking-wider hover:underline">
                    <span>Get Directions</span>
                    <Icon name="north_east" size={16} />
                  </a>
                </div>
              </div>
              <div className="lg:col-span-8 bg-surface-container-low min-h-[360px] relative overflow-hidden flex flex-col justify-between p-space-md">
                <svg className="absolute inset-0 w-full h-full text-surface-container-high" height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern height="40" id="grid-pattern" patternUnits="userSpaceOnUse" width="40">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeOpacity={0.6} strokeWidth={1} />
                    </pattern>
                  </defs>
                  <rect fill="url(#grid-pattern)" height="100%" width="100%" />
                  <line stroke="currentColor" strokeDasharray="4,4" strokeWidth={1.5} x1="0" x2="100%" y1="50%" y2="50%" />
                  <line stroke="currentColor" strokeDasharray="4,4" strokeWidth={1.5} x1="50%" x2="50%" y1="0" y2="100%" />
                </svg>
                <div className="relative z-10 flex items-center justify-between font-code-sm text-code-sm text-secondary bg-surface-container-lowest/80 backdrop-blur-sm px-space-md py-space-xs">
                  <span>GRID SYSTEM: EPSG 4326 // NEW DELHI</span>
                  <span>ZOOM: 12.4x</span>
                </div>
                <div className="relative z-10 flex flex-col items-center justify-center my-auto py-space-xl">
                  <div className="relative flex items-center justify-center">
                    <span className="w-24 h-24 rounded-full border border-primary/20 animate-ping absolute" />
                    <span className="w-16 h-16 rounded-full border border-primary/40 absolute" />
                    <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md">
                      <Icon name="location_on" size={16} />
                    </div>
                  </div>
                  <div className="mt-space-sm bg-surface-container-lowest px-space-md py-1 shadow-sm text-center">
                    <p className="font-headline-sm text-headline-sm text-primary">NEW DELHI</p>
                    <p className="font-code-sm text-code-sm text-secondary">28.6139° N, 77.2090° E</p>
                  </div>
                </div>
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-space-sm font-code-sm text-code-sm text-secondary bg-surface-container-lowest/80 backdrop-blur-sm px-space-md py-space-xs">
                  <span>LAT: 28°36'49.8" N • LON: 77°12'32.4" E</span>
                  <span className="uppercase">SIGNAL STATUS: ACTIVE 24/7</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Availability / Collaboration CTA */}
        <section className="w-full px-margin py-space-2xl bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto">
            <div className="bg-primary text-on-primary p-space-xl lg:p-space-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
                <div className="lg:col-span-8 space-y-space-md">
                  <div className="inline-flex items-center gap-space-xs font-code-sm text-code-sm text-primary-fixed-dim uppercase tracking-widest">
                    <span className="w-2 h-2 rounded-full bg-surface-container-lowest" />
                    <span>// SECTION 06 — COLLABORATION DISPATCH</span>
                  </div>
                  <h2 className="font-display-xl text-display-xl text-on-primary tracking-tight uppercase">
                    Have Something in Mind?
                  </h2>
                  <p className="font-body-lg text-body-lg text-primary-fixed-dim max-w-xl">
                    Let's discuss your ideas and turn them into something meaningful.
                  </p>
                  <div className="pt-space-xs font-code-sm text-code-sm text-primary-fixed-dim">
                    ● CURRENT AVAILABILITY: ACCEPTING Q3/Q4 ENGAGEMENTS
                  </div>
                </div>
                <div className="lg:col-span-4 flex flex-col gap-space-sm justify-center">
                  <a href="#contact-form" className="inline-flex items-center justify-center gap-space-xs px-space-lg py-4 bg-surface-container-lowest text-primary font-code-md text-code-md uppercase tracking-wider hover:bg-surface-container-high transition-colors text-center">
                    <span>Start a Project</span>
                    <Icon name="arrow_forward" size={16} />
                  </a>
                  <a href="mailto:abu.fazal@example.com" className="inline-flex items-center justify-center gap-space-xs px-space-lg py-4 bg-transparent text-on-primary border border-surface-container-high/40 font-code-md text-code-md uppercase tracking-wider hover:bg-surface-container-highest/20 transition-colors text-center">
                    <span>Contact Me</span>
                    <Icon name="mail" size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-surface-container-high bg-surface-container-lowest py-space-xl px-margin text-on-surface">
        <div className="max-w-7xl mx-auto flex flex-col space-y-space-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter">
            <div className="lg:col-span-4 space-y-space-sm">
              <div className="font-headline-sm text-headline-sm uppercase tracking-tight text-primary font-semibold">Abu Fazal</div>
              <p className="font-code-sm text-code-sm text-secondary uppercase tracking-wider">Full Stack Developer | MERN Stack Developer | Tech Educator</p>
              <p className="font-body-sm text-body-sm text-secondary max-w-sm">Building digital experiences through web development, creative problem-solving and technology education.</p>
              <div className="inline-flex items-center gap-space-xs font-code-sm text-code-sm text-primary pt-space-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="tracking-wider">NEW DELHI, INDIA • AVAILABLE FOR SELECT CONTRACTS</span>
              </div>
            </div>
            <div className="lg:col-span-2 md:col-span-1 space-y-space-sm">
              <span className="font-code-sm text-code-sm tracking-widest text-secondary uppercase font-semibold block">QUICK LINKS</span>
              <ul className="space-y-space-xs font-body-sm text-body-sm text-secondary">
                <li><Link to="/" className="hover:text-primary transition-colors block">Home</Link></li>
                <li><Link to="/about" className="hover:text-primary transition-colors block">About</Link></li>
                <li><Link to="/work" className="hover:text-primary transition-colors block">Work / Projects</Link></li>
                <li><Link to="/journal" className="hover:text-primary transition-colors block">Journal</Link></li>
                <li><Link to="/contact" className="hover:text-primary transition-colors block">Contact</Link></li>
              </ul>
            </div>
            <div className="lg:col-span-3 md:col-span-1 space-y-space-sm">
              <span className="font-code-sm text-code-sm tracking-widest text-secondary uppercase font-semibold block">NETWORK &amp; PROFILES</span>
              <ul className="space-y-space-xs font-body-sm text-body-sm text-secondary">
                <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary underline transition-colors block">GitHub</a></li>
                <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary underline transition-colors block">LinkedIn</a></li>
                <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary underline transition-colors block">Instagram</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center text-body-sm text-on-surface-variant gap-space-sm pt-space-lg border-t border-outline-variant">
            <span>© 2024 Editorial Architecture. All rights reserved.</span>
            <div className="flex gap-space-md text-code-sm uppercase tracking-wider">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary underline transition-colors">GitHub</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary underline transition-colors">LinkedIn</a>
              <a href="#" target="_blank" className="hover:text-primary underline transition-colors">Instagram</a>
              <a href="#" className="hover:text-primary underline transition-colors">Back to Top</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React from "react";
import { Icon } from "../../../design-system/atoms/Icon.jsx";

const pillars = [
  {
    number: "PILLAR_01",
    title: "Full-Stack Architecture",
    description: "Architecting robust, scalable web systems from database schema design to pixel-perfect client interfaces. Expertise in React, Next.js, Node.js, and high-throughput PostgreSQL databases.",
    icon: "code",
    outcome: "Scalable Systems"
  },
  {
    number: "PILLAR_02",
    title: "Freelance Builder",
    description: "Partnering with ambitious startups and enterprises to ship production-ready products rapidly. Focusing on clean codebases, robust CI/CD pipelines, and exceptional user experiences.",
    icon: "zap",
    outcome: "Rapid Delivery"
  },
  {
    number: "PILLAR_03",
    title: "Technical Educator",
    description: "Demystifying advanced software concepts for developers globally. Conducting workshops, authoring technical deep-dives, and leading instruction at Jamia Academy.",
    icon: "bookmark",
    outcome: "Mentorship & Growth"
  }
];

const skillGroups = [
  { title: "Frontend", items: ["TypeScript / JavaScript", "React & Next.js", "Tailwind CSS", "HTML5 / Web APIs"] },
  { title: "Backend", items: ["Node.js / Express", "Python / FastAPI", "GraphQL & REST APIs", "Microservices"] },
  { title: "Database & Infra", items: ["PostgreSQL / Prisma", "Redis / Caching", "Docker & Kubernetes", "AWS / Vercel / CI/CD"] },
  { title: "Methodologies", items: ["Clean Architecture", "Test-Driven Development", "Performance Optimization", "Technical Writing"] }
];

const growthAreas = [
  { label: "CURRENT FOCUS", title: "Distributed Systems", description: "Deep diving into consensus algorithms, event-driven architectures, and high-availability database replication strategies." },
  { label: "EXPLORATION", title: "Rust & WebAssembly", description: "Building memory-safe systems components and exploring client-side compute acceleration using Rust compiled to Wasm." },
  { label: "COMMUNITY", title: "Open Source Mentorship", description: "Contributing to tooling ecosystems and guiding junior developers through first-time open source pull requests." }
];

export default function AboutPage() {
  return (
    <div className="w-full bg-surface pt-16 text-on-surface">
      <section className="mx-auto w-full max-w-7xl border-b border-outline-variant px-margin pb-space-lg pt-space-xl">
        <div className="flex flex-col items-start justify-between gap-space-lg md:flex-row md:items-end">
          <div className="max-w-3xl">
            <div className="mb-space-sm font-code-sm uppercase tracking-widest text-on-surface-variant">ABOUT ARCHITECTURE // ABU FAZAL</div>
            <h1 className="font-display-xl tracking-tighter text-primary">Senior Full-Stack Engineer &amp; Technical Educator.</h1>
          </div>
          <div className="hidden max-w-xs text-right font-code-md text-on-surface-variant md:block">
            [SYS.LOC] NEW DELHI, INDIA<br />
            [STATUS] AVAILABLE FOR SELECT CONTRACTS
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl border-b border-outline-variant px-margin py-space-xl">
        <div className="grid grid-cols-1 items-center gap-space-lg md:grid-cols-12">
          <div className="flex flex-col gap-space-md md:col-span-5">
            <div className="font-code-sm text-on-surface-variant">01 // PERSONAL INTRODUCTION</div>
            <h2 className="font-headline-lg text-primary">Building resilient digital infrastructure with meticulous attention to form and function.</h2>
            <p className="font-body-lg text-on-surface-variant">I am Abu Fazal, an engineer bridging the gap between uncompromising software architecture and thoughtful editorial design. My work spans enterprise-grade full-stack applications, high-performance web systems, and mentoring the next generation of developers at Jamia Academy.</p>
            <a href="#contact" className="mt-space-sm inline-flex items-center gap-space-sm bg-primary px-space-lg py-space-md font-headline-sm text-on-primary transition-colors hover:bg-surface-variant hover:text-on-surface">
              Get in Touch <Icon name="arrow_forward" size={18} />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-space-md md:col-span-7">
            <img className="aspect-[4/5] w-full rounded-lg border border-outline-variant object-cover" alt="Abu Fazal in a minimalist architectural studio" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMEF38V27XM0gnH19g_M5ZEtwOjQpHntSfQ_zPjMV9KfOhmQpYQ-CiPLKUBkOeSco_9iXyVF4TwbxS5RH6NcEglGVY6WXrlOda4MmjmVnUTS4nUcJ0qMoVCilD83So2iz_FX4HSpfHwPk6FTSjZgNSSNXVejX9jgPlHrRK_ZCkQOzqdBb1oaKWMuB3C7pecCvKT24tE65be3BSAFYibAirhbstFdhclvAdQdO4sT8" />
            <img className="mt-space-xl aspect-[4/5] w-full rounded-lg border border-outline-variant object-cover" alt="Developer workstation with monitors and a mechanical keyboard" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCV4P3_aOGTGtuXbUm4_w3VOaqTaeUqmPL1JjqnQp-7YRK_ZM-jXwk1p8tyO74UO7qw3xkU_PP-wxwasA2XiPo4-xBAsdYNwp9ekY2ml15swMvIWfOnl7Iux1UdGXc3mtRTi1BR46iiNFd668JDI6AlvuFHSQzCXxiYl5G4i7QzPAoBqQmeHn1dm3kbiXVT_ci7PnaWId1U3wCg8m30bDwCSoPVy1yJrMATEvCuT4c" />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl border-b border-outline-variant px-margin py-space-xl">
        <div className="mb-space-xl flex flex-col items-start justify-between gap-space-md md:flex-row md:items-end">
          <div>
            <div className="mb-space-sm font-code-sm text-on-surface-variant">02 // CORE PILLARS</div>
            <h2 className="font-headline-lg text-primary">Who I Am &amp; Focus Areas</h2>
          </div>
          <div className="font-code-md text-on-surface-variant">[MANIFESTO] SIMPLICITY IS THE ULTIMATE SOPHISTICATION</div>
        </div>
        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-3">
          {pillars.map((pillar) => (
            <article key={pillar.number} className="flex flex-col justify-between rounded-lg border border-outline-variant bg-surface-container-low p-space-lg">
              <div>
                <div className="mb-space-md font-code-sm text-on-surface-variant">{pillar.number}</div>
                <h3 className="mb-space-sm font-headline-md text-primary">{pillar.title}</h3>
                <p className="font-body-md text-on-surface-variant">{pillar.description}</p>
              </div>
              <div className="mt-space-xl flex items-center gap-space-xs font-code-sm text-primary">
                <Icon name={pillar.icon} size={16} />
                <span>{pillar.outcome}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl border-b border-outline-variant px-margin py-space-xl">
        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="mb-space-sm font-code-sm text-on-surface-variant">03 // PEDAGOGY</div>
            <h2 className="font-headline-lg text-primary">Jamia Academy Experience</h2>
            <p className="mt-space-md font-body-md text-on-surface-variant">Shaping the engineering mindset of aspiring developers through structured curriculum design, live code reviews, and architectural masterclasses.</p>
          </div>
          <article className="rounded-lg border border-outline-variant bg-surface-container-lowest p-space-lg md:col-span-8">
            <div className="mb-space-sm flex flex-col items-start justify-between gap-space-sm sm:flex-row">
              <div>
                <h3 className="font-headline-sm text-primary">Lead Technical Instructor</h3>
                <div className="font-code-sm text-on-surface-variant">Jamia Academy // New Delhi</div>
              </div>
              <div className="rounded bg-surface-variant px-space-sm py-space-xs font-code-sm">2021 — PRESENT</div>
            </div>
            <p className="mt-space-md font-body-md text-on-surface-variant">Designed and executed comprehensive full-stack development bootcamps covering modern JavaScript, system design, data structures, and enterprise software engineering practices. Mentored over 300+ students to successful placements in tech roles.</p>
            <div className="mt-space-lg flex flex-wrap gap-space-sm">
              {["Curriculum Design", "System Architecture", "Code Reviews", "Live Workshops"].map((item) => <span key={item} className="rounded border border-outline-variant px-space-sm py-space-xs font-code-sm">{item}</span>)}
            </div>
          </article>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl border-b border-outline-variant px-margin py-space-xl">
        <div className="mb-space-xl flex flex-col items-start justify-between gap-space-md md:flex-row md:items-end">
          <div>
            <div className="mb-space-sm font-code-sm text-on-surface-variant">04 // STACK MATRIX</div>
            <h2 className="font-headline-lg text-primary">Skills &amp; Technologies</h2>
          </div>
          <div className="font-code-md text-on-surface-variant">[TOOLING] TESTED &amp; PRODUCTION-PROVEN</div>
        </div>
        <div className="grid grid-cols-1 gap-space-lg sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <section key={group.title} className="rounded-lg border border-outline-variant p-space-lg">
              <h3 className="mb-space-md border-b border-outline-variant pb-space-sm font-headline-sm text-primary">{group.title}</h3>
              <ul className="flex flex-col gap-space-sm font-code-md text-on-surface-variant">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl border-b border-outline-variant px-margin py-space-xl">
        <div className="grid grid-cols-1 items-center gap-space-lg md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="mb-space-sm font-code-sm text-on-surface-variant">05 // ETHOS</div>
            <h2 className="mb-space-md font-headline-lg text-primary">Development Philosophy</h2>
            <p className="mb-space-md font-body-lg text-on-surface-variant">Great software is not merely about making things work; it is about crafting systems that remain maintainable, understandable, and robust as they scale.</p>
            <p className="font-body-md text-on-surface-variant">I advocate for strict typing, minimal dependencies, relentless performance auditing, and codebases designed with empathy for the next engineer who reads them.</p>
          </div>
          <blockquote className="flex flex-col justify-between rounded-lg bg-primary p-space-xl text-on-primary md:col-span-6">
            <div className="mb-space-lg font-code-sm tracking-widest">QUOTE // ARCHITECTURAL STANCE</div>
            <p className="mb-space-xl font-headline-md italic">“Simplicity is prerequisite for reliability. Strip away the superfluous until only the absolute necessary architecture remains.”</p>
            <footer className="font-code-sm">— Abu Fazal</footer>
          </blockquote>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl border-b border-outline-variant px-margin py-space-xl">
        <div className="mb-space-xl flex flex-col items-start justify-between gap-space-md md:flex-row md:items-end">
          <div>
            <div className="mb-space-sm font-code-sm text-on-surface-variant">06 // CONTINUOUS EVOLUTION</div>
            <h2 className="font-headline-lg text-primary">Learning &amp; Growth</h2>
          </div>
          <div className="font-code-md text-on-surface-variant">[R&amp;D] EXPLORING SYSTEM FRONTIERS</div>
        </div>
        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-3">
          {growthAreas.map((area) => (
            <article key={area.title} className="rounded-lg border border-outline-variant bg-surface-container-low p-space-lg">
              <div className="mb-space-sm font-code-sm text-on-surface-variant">{area.label}</div>
              <h3 className="mb-space-sm font-headline-sm text-primary">{area.title}</h3>
              <p className="font-body-md text-on-surface-variant">{area.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto w-full max-w-7xl px-margin py-space-2xl text-center">
        <div className="mx-auto flex max-w-2xl flex-col items-center">
          <div className="mb-space-sm font-code-sm text-on-surface-variant">07 // INITIATE DIALOGUE</div>
          <h2 className="mb-space-md font-display-lg text-primary">Let's build something exceptional together.</h2>
          <p className="mb-space-xl font-body-lg text-on-surface-variant">Whether you have a complex engineering challenge, need freelance development leadership, or want to discuss technical education.</p>
          <a href="mailto:abu.fazal@example.com" className="inline-flex items-center gap-space-sm bg-primary px-space-xl py-space-md font-headline-sm text-on-primary transition-colors hover:bg-surface-variant hover:text-on-surface">
            abu.fazal@example.com <Icon name="mail" size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}

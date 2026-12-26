import React from "react";
import { ElasticDivider } from "../../../design-system/atoms/Divider.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { FlipTextReveal } from "../../../design-system/atoms/Text.jsx";
import { TiltCard } from "../../../design-system/atoms/TiltCard.jsx";
import { FanCardDeck } from "../../../design-system/molecules/FanCardDeck.jsx";
import { ScrollCardDeck } from "../../../components/ui/card-hover-effect.jsx";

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

const HERO_IMAGES = {
  desktop: [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDMEF38V27XM0gnH19g_M5ZEtwOjQpHntSfQ_zPjMV9KfOhmQpYQ-CiPLKUBkOeSco_9iXyVF4TwbxS5RH6NcEglGVY6WXrlOda4MmjmVnUTS4nUcJ0qMoVCilD83So2iz_FX4HSpfHwPk6FTSjZgNSSNXVejX9jgPlHrRK_ZCkQOzqdBb1oaKWMuB3C7pecCvKT24tE65be3BSAFYibAirhbstFdhclvAdQdO4sT8",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCV4P3_aOGTGtuXbUm4_w3VOaqTaeUqmPL1JjqnQp-7YRK_ZM-jXwk1p8tyO74UO7qw3xkU_PP-wxwasA2XiPo4-xBAsdYNwp9ekY2ml15swMvIWfOnl7Iux1UdGXc3mtRTi1BR46iiNFd668JDI6AlvuFHSQzCXxiYl5G4i7QzPAoBqQmeHn1dm3kbiXVT_ci7PnaWId1U3wCg8m30bDwCSoPVy1yJrMATEvCuT4c"
  ],
  mobile: [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAsdEcZnnSJ8wvMIer1hd-ZwVHJFkRObiLt-6_gtD4vzt0ee6wg3qv2z4pYcTHhb9swjZ8uplgdvfA6z--MfFsocyx1WLDIVA63m5sq_H3jX6go6X8457iHC_HALM2tuA5iEGbazE2g6Jynpsf00YD2aWKrefN9KpTB23Lgp3RkH-RSFSD2wippDOFJ2oZ5LBxldkSGyelrHLhLwjpcmAaU6ZRiQFl6z1sUJTpLdNY",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD20bZBZI81viXNbdwjBtAu1JZoGHrYD_p68GcxWbPb-XRVi5xogeHxN3fBV0mVDSGTjzmrAi7A1rpw95UxGuFV3VbQ_4V4sddTJR0cXg3OF1L-m4RuvDGLAk6_GREAJuCjMRJHo6wKUoJz1tKAEbGo9ANyVSxJ8u1hmNPRyoHvq0JLdKkg71KL4WimdVEAr2jptPUTTD2zM7Hq25G2a7GXKcB6_bNbsi5pvjtVZh4"
  ]
};

export default function AboutPage() {
  return (
    <div className="w-full bg-surface pt-16 text-on-surface">
      <section className="relative mx-auto w-full max-w-7xl px-margin py-space-xl md:min-h-[572px] md:py-12">
        <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-4">
          <div className="flex flex-col items-start md:col-span-5 md:pr-6">
            <FlipTextReveal as="h1" mode="chars" duration={0.95} delay={0.18} stagger={0.022} ease="expo.out" triggerOnScroll={false} className="mb-10 font-headline-lg text-primary md:hidden">
              Building resilient digital infrastructure with meticulous attention to form and function.
            </FlipTextReveal>
            <FlipTextReveal as="h2" mode="chars" duration={0.98} delay={0.18} stagger={0.022} ease="expo.out" triggerOnScroll={false} className="mb-5 hidden font-serif text-base leading-relaxed text-primary md:block">
              Building resilient digital infrastructure with meticulous attention to form and function.
            </FlipTextReveal>
            <FlipTextReveal as="p" mode="words" duration={0.88} delay={0.36} stagger={0.018} ease="power4.out" triggerOnScroll={false} className="font-body-lg text-on-surface-variant">
              I am Abu Fazal, an engineer bridging the gap between uncompromising software architecture and thoughtful editorial design. My work spans enterprise-grade full-stack applications, high-performance web systems, and mentoring the next generation of developers at Jamia Academy.
            </FlipTextReveal>
            <a href="#contact" className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-primary px-6 py-3 font-serif text-base text-on-primary transition-colors hover:bg-surface-variant hover:text-on-surface md:mt-6 md:w-auto">
              Get in Touch <Icon name="arrow_forward" size={18} />
            </a>
          </div>
          <div className="grid grid-cols-1 gap-4 md:col-span-7 md:grid-cols-2">
            <picture className="block">
              <source media="(max-width: 767px)" srcSet={HERO_IMAGES.mobile[0]} />
              <img className="aspect-[4/3] w-full rounded border border-outline-variant object-cover md:aspect-[4/5]" alt="Monochrome view of Abu Fazal's workspace" src={HERO_IMAGES.desktop[0]} fetchPriority="high" />
            </picture>
            <picture className="block md:mt-12">
              <source media="(max-width: 767px)" srcSet={HERO_IMAGES.mobile[1]} />
              <img className="aspect-[4/3] w-full rounded border border-outline-variant object-cover md:aspect-[4/5]" alt="Developer workstation with monitors and a mechanical keyboard" src={HERO_IMAGES.desktop[1]} />
            </picture>
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section className="relative mx-auto w-full max-w-7xl bg-surface-container-low px-margin py-space-xl md:bg-surface">
        <div className="mb-space-xl flex flex-col items-start justify-between gap-space-md md:flex-row md:items-end">
          <div>
            <FlipTextReveal as="h2" mode="chars" duration={0.95} delay={0.16} ease="expo.out" className="font-headline-lg text-primary">
              Who I Am &amp; Focus Areas
            </FlipTextReveal>
          </div>
        </div>
        <FanCardDeck>
          {pillars.map((pillar) => (
            <div key={pillar.number} className="flex h-full flex-col p-6">
              <div className="mb-space-sm font-code-sm text-on-surface-variant">{pillar.number}</div>
              <h3 className="mb-space-sm font-headline-md text-primary">{pillar.title}</h3>
              <p className="font-body-md text-on-surface-variant">{pillar.description}</p>
              <div className="mt-auto flex items-center gap-space-xs pt-space-md font-code-sm text-primary">
                <Icon name={pillar.icon} size={16} />
                <span>{pillar.outcome}</span>
              </div>
            </div>
          ))}
        </FanCardDeck>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section className="relative mx-auto w-full max-w-7xl px-margin py-space-xl">
        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-12">
          <div className="md:col-span-4">
            <FlipTextReveal as="h2" mode="chars" duration={0.95} delay={0.16} ease="expo.out" className="font-headline-lg text-primary">
              Jamia Academy Experience
            </FlipTextReveal>
            <FlipTextReveal as="p" mode="words" duration={0.88} delay={0.28} ease="power4.out" className="mt-space-md font-body-md text-on-surface-variant">
              Shaping the engineering mindset of aspiring developers through structured curriculum design, live code reviews, and architectural masterclasses.
            </FlipTextReveal>
          </div>
          <TiltCard>
            <article className="rounded-lg border border-outline-variant bg-surface-container-low p-space-lg md:col-span-8 md:bg-surface-container-lowest">
              <div className="mb-space-sm flex flex-col items-start justify-between gap-space-sm sm:flex-row">
                <div>
                  <h3 className="font-headline-sm text-primary">Lead Technical Instructor</h3>
                  <div className="font-code-sm text-on-surface-variant">Jamia Academy // New Delhi</div>
                </div>
                <div className="rounded bg-surface-variant px-space-sm py-space-xs font-code-sm">2021 � PRESENT</div>
              </div>
              <p className="mt-space-md font-body-md text-on-surface-variant">
                Designed and executed comprehensive full-stack development bootcamps covering modern JavaScript, system design, data structures, and enterprise software engineering practices. Mentored over 300+ students to successful placements in tech roles.
              </p>
              <div className="mt-space-lg flex flex-wrap gap-space-sm">
                {["Curriculum Design", "System Architecture", "Code Reviews", "Live Workshops"].map((item) => <span key={item} className="rounded border border-outline-variant px-space-sm py-space-xs font-code-sm">{item}</span>)}
              </div>
            </article>
          </TiltCard>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section className="relative mx-auto w-full max-w-7xl bg-surface-container-low px-margin py-space-xl md:bg-surface">
        <div className="mb-space-xl flex flex-col items-start justify-between gap-space-md md:flex-row md:items-end">
          <div>
            <FlipTextReveal as="h2" mode="chars" duration={0.95} delay={0.16} ease="expo.out" className="font-headline-lg text-primary">
              Skills &amp; Technologies
            </FlipTextReveal>
          </div>
        </div>
        <ScrollCardDeck
          items={skillGroups}
          cardClassName="rounded-xl border border-outline-variant bg-surface-container-lowest"
          renderItem={(group) => (
            <section className="skills-deck-content">
              <div className="relative mb-space-md pb-space-sm">
                <h3 className="font-headline-sm text-primary">{group.title}</h3>
                <ElasticDivider variant="border" position="bottom" />
              </div>
              <ul className="flex flex-col gap-space-sm font-code-md text-on-surface-variant">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          )}
        />
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section className="relative mx-auto w-full max-w-7xl bg-surface-container-low px-margin py-space-xl md:bg-surface">
        <div className="grid grid-cols-1 items-center gap-space-lg md:grid-cols-12">
          <div className="md:col-span-6">
            <FlipTextReveal as="h2" mode="chars" duration={0.95} delay={0.16} ease="expo.out" className="mb-space-md font-headline-lg text-primary">
              Development Philosophy
            </FlipTextReveal>
            <FlipTextReveal as="p" mode="words" duration={0.88} delay={0.28} ease="power4.out" className="mb-space-md font-body-lg text-on-surface-variant">
              Great software is not merely about making things work; it is about crafting systems that remain maintainable, understandable, and robust as they scale.
            </FlipTextReveal>
            <FlipTextReveal as="p" mode="words" duration={0.88} delay={0.36} ease="power4.out" className="font-body-md text-on-surface-variant">
              I advocate for strict typing, minimal dependencies, relentless performance auditing, and codebases designed with empathy for the next engineer who reads them.
            </FlipTextReveal>
          </div>
          <TiltCard>
            <blockquote className="flex flex-col justify-between rounded-lg bg-primary p-space-xl text-on-primary md:col-span-6">
              <div className="mb-space-lg font-code-sm tracking-widest">QUOTE // ARCHITECTURAL STANCE</div>
              <FlipTextReveal as="p" mode="words" duration={0.94} delay={0.26} stagger={0.022} ease="expo.out" className="editorial-accent mb-space-xl font-headline-md">
                �Simplicity is prerequisite for reliability. Strip away the superfluous until only the absolute necessary architecture remains.�
              </FlipTextReveal>
              <footer className="font-code-sm">� Abu Fazal</footer>
            </blockquote>
          </TiltCard>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section className="relative mx-auto w-full max-w-7xl px-margin py-space-xl">
        <div className="mb-space-xl flex flex-col items-start justify-between gap-space-md md:flex-row md:items-end">
          <div>
            <FlipTextReveal as="h2" mode="chars" duration={0.95} delay={0.16} ease="expo.out" className="font-headline-lg text-primary">
              Learning &amp; Growth
            </FlipTextReveal>
          </div>
        </div>
        <FanCardDeck>
          {growthAreas.map((area) => (
            <div key={area.title} className="flex h-full flex-col p-6">
              <div className="mb-space-sm font-code-sm text-on-surface-variant">{area.label}</div>
              <h3 className="mb-space-sm font-headline-sm text-primary">{area.title}</h3>
              <p className="font-body-md text-on-surface-variant">{area.description}</p>
            </div>
          ))}
        </FanCardDeck>

        <ElasticDivider variant="border" position="bottom" />
      </section>
      <section id="contact" className="mx-auto w-full max-w-7xl px-margin py-space-2xl text-center">
        <div className="mx-auto flex max-w-2xl flex-col items-center">
          <FlipTextReveal as="h2" mode="chars" duration={0.98} delay={0.16} ease="expo.out" className="mb-space-md font-display-lg text-primary">
            Let's build something exceptional together.
          </FlipTextReveal>
          <FlipTextReveal as="p" mode="words" duration={0.88} delay={0.28} ease="power4.out" className="mb-space-xl font-body-lg text-on-surface-variant">
            Whether you have a complex engineering challenge, need freelance development leadership, or want to discuss technical education.
          </FlipTextReveal>
          <a href="mailto:abu.fazal@example.com" className="inline-flex items-center gap-space-sm bg-primary px-space-xl py-space-md font-headline-sm text-on-primary transition-colors hover:bg-surface-variant hover:text-on-surface">
            abu.fazal@example.com <Icon name="mail" size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}


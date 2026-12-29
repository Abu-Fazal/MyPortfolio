import React from "react";
import { useThemeStore } from "../../../shared/store/index.js";
import { PageSEO, PERSON, SITE_URL } from "../../../shared/components/PageSEO.jsx";
import { ElasticDivider } from "../../../design-system/atoms/Divider.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { FlipTextReveal } from "../../../design-system/atoms/Text.jsx";
import { TiltCard } from "../../../design-system/atoms/TiltCard.jsx";
import { FanCardDeck } from "../../../design-system/molecules/FanCardDeck.jsx";
import { Animated3DCard } from "../../../design-system/molecules/Animated3DCard.jsx";
import { ScrollCardDeck } from "../../../components/ui/card-hover-effect.jsx";
import { ElectricBorder } from "../../../design-system/atoms/ElectricBorder.jsx";

const pillars = [
  {
    number: "PILLAR_01",
    title: "Full Stack Development",
    description: "Building end-to-end web applications with React, Node.js, Express, MongoDB and Mongoose, from responsive interfaces and REST APIs to database integration.",
    icon: "code",
    outcome: "Full Stack & MERN"
  },
  {
    number: "PILLAR_02",
    title: "Freelance Builder",
    description: "Working on freelance projects such as Sabr Studio and Jamia Academy, with a focus on planning, UI/UX, implementation, testing and deployment.",
    icon: "zap",
    outcome: "Practical Delivery"
  },
  {
    number: "PILLAR_03",
    title: "Tech Educator",
    description: "Teaching computer fundamentals and web development at Jamia Academy, helping learners understand programming concepts and build practical web projects.",
    icon: "bookmark",
    outcome: "Teaching & Learning"
  }
];

const skillGroups = [
  { title: "Core Web", icon: "code", items: ["HTML", "CSS", "JavaScript"] },
  { title: "Frontend", icon: "layout", items: ["React", "Responsive UI Development", "Tailwind CSS", "Framer Motion"] },
  { title: "Backend & Database", icon: "database", items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "Mongoose"] },
  {
    title: "Tools, Deployment & AI",
    icon: "settings",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Figma",
      "Vercel",
      "Netlify",
      "Hostinger",
      "Prompt Engineering",
      "AI-Assisted Coding",
      "Vibe Coding"
    ]
  }
];

const growthAreas = [
  {
    label: "CURRENT FOCUS",
    icon: "target",
    title: "Data Structures & Algorithms",
    description: "Strengthening problem-solving fundamentals with regular DSA practice and clear, step-by-step reasoning."
  },
  {
    label: "EXPLORATION",
    icon: "layers",
    title: "System Design & Full-Stack",
    description: "Learning how applications, APIs, databases and data flows work together while continuing to build full-stack projects."
  },
  {
    label: "LEARNING",
    icon: "sparkles",
    title: "Prompt Engineering & Teaching",
    description: "Exploring AI-assisted development and AI tools while improving communication and teaching skills."
  }
];

const cardThemes = ["primary", "secondary", "accent"];

const HERO_IMAGES = {
  desktop: ["/projects/sabr-studio-desktop.png", "/projects/jamia-academy-desktop.png"],
  mobile: ["/projects/sabr-studio-mobile.png", "/projects/jamia-academy-mobile.png"]
};

export default function AboutPage() {
  const theme = useThemeStore((state) => state.theme);
  const borderTheme = theme === "dark" ? "dark" : "light";
  return (
    <div className="w-full bg-surface pt-16 text-on-surface">
      <PageSEO title="About Abu Fazal | Developer & Tech Educator" path="/about" structuredData={{ "@context": "https://schema.org", "@type": "ProfilePage", name: "About Abu Fazal", url: `${SITE_URL}/about`, mainEntity: PERSON }} />
      <section className="relative mx-auto w-full max-w-7xl px-margin py-space-xl md:min-h-[572px] md:py-12">
        <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-4">
          <div className="flex flex-col items-start md:col-span-5 md:pr-6">
            <FlipTextReveal as="h1" mode="chars" duration={0.95} delay={0.18} stagger={0.022} ease="expo.out" triggerOnScroll={false} className="mb-10 font-headline-lg text-primary md:hidden">
              Full Stack Developer, Freelance Builder, and Tech Educator.
            </FlipTextReveal>
            <FlipTextReveal as="h2" mode="chars" duration={0.98} delay={0.18} stagger={0.022} ease="expo.out" triggerOnScroll={false} className="mb-5 hidden font-serif text-base leading-relaxed text-primary md:block">
              Full Stack Developer, Freelance Builder, and Tech Educator.
            </FlipTextReveal>
            <FlipTextReveal as="p" mode="words" duration={0.88} delay={0.36} stagger={0.018} ease="power4.out" triggerOnScroll={false} className="font-body-lg text-on-surface-variant">
              I'm Abu Fazal. I build web applications, work on freelance projects, and explore AI-assisted development to turn ideas into practical digital experiences. I also teach computer fundamentals and web development offline at Jamia Academy.
            </FlipTextReveal>
            <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row md:mt-6 md:w-auto">
              <a href="#contact" className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-primary px-6 py-3 font-serif text-base text-on-primary transition-colors hover:bg-surface-variant hover:text-on-surface md:w-auto">
                Get in Touch <Icon name="arrow_forward" size={18} />
              </a>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 w-full items-center justify-center gap-2 border border-outline px-6 py-3 font-serif text-base text-on-surface transition-colors hover:bg-surface-variant md:w-auto">
                <Icon name="fileText" size={18} /> View Resume
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:col-span-7 md:grid-cols-2">
            <picture className="block">
              <source media="(max-width: 767px)" srcSet={HERO_IMAGES.mobile[0]} />
              <img className="aspect-[4/3] w-full rounded border border-outline-variant object-cover md:aspect-[4/5]" alt="Sabr Studio website homepage" src={HERO_IMAGES.desktop[0]} fetchPriority="high" />
            </picture>
            <picture className="block md:mt-12">
              <source media="(max-width: 767px)" srcSet={HERO_IMAGES.mobile[1]} />
              <img className="aspect-[4/3] w-full rounded border border-outline-variant object-cover md:aspect-[4/5]" alt="Jamia Academy website homepage" src={HERO_IMAGES.desktop[1]} />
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
        <FanCardDeck plain tilt={false}>
          {pillars.map((pillar, index) => (
            <Animated3DCard
              key={pillar.number}
              eyebrow={pillar.number}
              title={pillar.title}
              description={pillar.description}
              icon={<Icon name={pillar.icon} size={24} />}
              footer={pillar.outcome}
              theme={cardThemes[index % cardThemes.length]}
              variant="premium"
            />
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
              Teaching computer fundamentals and web development, helping learners understand programming concepts and build practical web projects.
            </FlipTextReveal>
          </div>
          <TiltCard>
            <div className="h-full md:col-span-8">
              <ElectricBorder borderRadius={16} theme={borderTheme} className="flex h-full">
                <article className="h-full w-full rounded-lg border border-outline-variant bg-surface-container-low p-space-lg md:bg-surface-container-lowest">
                  <div className="mb-space-sm flex flex-col items-start justify-between gap-space-sm sm:flex-row">
                    <div>
                      <h3 className="font-headline-sm text-primary">Tech Educator / Web Development Instructor</h3>
                      <div className="font-code-sm text-on-surface-variant">Jamia Academy</div>
                    </div>
                    <div className="rounded bg-surface-variant px-space-sm py-space-xs font-code-sm">DATES: TO CONFIRM</div>
                  </div>
                  <p className="mt-space-md font-body-md text-on-surface-variant">
                    I teach Basic and Advanced Computer Concepts, Web Development, HTML, CSS, JavaScript, and Practical Website Development at Jamia Academy. My focus is on clear explanations and practical website building.
                  </p>
                  <div className="mt-space-lg flex flex-wrap gap-space-sm">
                    {["Basic Computer Concepts", "Advanced Computer Concepts", "Web Development", "HTML", "CSS", "JavaScript", "Practical Website Development"].map((item) => <span key={item} className="rounded border border-outline-variant px-space-sm py-space-xs font-code-sm">{item}</span>)}
                  </div>
                </article>
              </ElectricBorder>
            </div>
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
          className="skills-card-deck"
          bare
          renderItem={(group, index) => (
            <Animated3DCard
              title={group.title}
              icon={<Icon name={group.icon} size={24} />}
              items={group.items}
              footer={`${group.items.length} Skills`}
              theme={cardThemes[(index + 1) % cardThemes.length]}
              variant="premium"
              size="sm"
            />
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
              Great software starts with understanding the problem before writing code. I focus on planning, UI/UX, implementation, testing and deployment so each project stays practical and maintainable.
            </FlipTextReveal>
            <FlipTextReveal as="p" mode="words" duration={0.88} delay={0.36} ease="power4.out" className="font-body-md text-on-surface-variant">
              I also use AI-assisted development as part of my workflow, while keeping decisions clear and verifying the result.
            </FlipTextReveal>
          </div>
          <TiltCard>
            <div className="h-full md:col-span-6">
              <ElectricBorder borderRadius={16} theme={borderTheme} className="flex h-full">
                <blockquote className="flex h-full w-full flex-col justify-between rounded-[16px] border border-border-subtle bg-surface p-space-xl text-text shadow-[var(--card-shadow-feature)]">
                  <div className="mb-space-lg font-code-sm tracking-widest text-accent">WORKING PHILOSOPHY</div>
                  <FlipTextReveal as="p" mode="words" duration={0.94} delay={0.26} stagger={0.022} ease="expo.out" className="editorial-accent mb-space-xl font-headline-md text-text">
                    “Understand deeply. Plan thoughtfully. Build intentionally. Test carefully. Deploy responsibly.”
                  </FlipTextReveal>
                  <footer className="font-code-sm text-text-muted">— Abu Fazal</footer>
                </blockquote>
              </ElectricBorder>
            </div>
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
        <FanCardDeck plain tilt={false}>
          {growthAreas.map((area, index) => (
            <Animated3DCard
              key={area.title}
              eyebrow={area.label}
              title={area.title}
              description={area.description}
              icon={<Icon name={area.icon} size={24} />}
              theme={cardThemes[(index + 2) % cardThemes.length]}
              variant="premium"
              size="xl"
            />
          ))}
        </FanCardDeck>

        <ElasticDivider variant="border" position="bottom" />
      </section>
      <section id="contact" className="mx-auto w-full max-w-7xl px-margin py-space-2xl text-center">
        <div className="mx-auto flex max-w-2xl flex-col items-center">
          <FlipTextReveal as="h2" mode="chars" duration={0.98} delay={0.16} ease="expo.out" className="mb-space-md font-display-lg text-primary">
            Let's build something practical together.
          </FlipTextReveal>
          <FlipTextReveal as="p" mode="words" duration={0.88} delay={0.28} ease="power4.out" className="mb-space-xl font-body-lg text-on-surface-variant">
            Have a web project, freelance collaboration, or teaching enquiry? Let's connect and discuss the next steps.
          </FlipTextReveal>
          <a href="mailto:abufazal460@gmail.com" className="inline-flex items-center gap-space-sm bg-primary px-space-xl py-space-md font-headline-sm text-on-primary transition-colors hover:bg-surface-variant hover:text-on-surface">
            abufazal460@gmail.com <Icon name="mail" size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}


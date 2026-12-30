import React, { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useThemeStore } from "../../../shared/store/index.js";
import { PageSEO, PERSON, SITE_URL } from "../../../shared/components/PageSEO.jsx";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
import { ElasticDivider } from "../../../design-system/atoms/Divider.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { FlipTextReveal } from "../../../design-system/atoms/Text.jsx";
import { TiltCard } from "../../../design-system/atoms/TiltCard.jsx";
import { FanCardDeck } from "../../../design-system/molecules/FanCardDeck.jsx";
import { Animated3DCard } from "../../../design-system/molecules/Animated3DCard.jsx";
import { ScrollCardDeck } from "../../../components/ui/card-hover-effect.jsx";
import { Highlight } from "../../../components/ui/hero-highlight.jsx";
import { ElectricBorder } from "../../../design-system/atoms/ElectricBorder.jsx";
import { SplitScrollReveal } from "../../../design-system/atoms/SplitScrollReveal.jsx";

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

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function AboutPage() {
  const theme = useThemeStore((state) => state.theme);
  const borderTheme = theme === "dark" ? "dark" : "light";
  const heroImagesRef = useRef(null);
  const heroSecondImgRef = useRef(null);

  useBrowserLayoutEffect(() => {
    const container = heroImagesRef.current;
    const secondImg = heroSecondImgRef.current;
    if (!container || !secondImg || typeof window === "undefined") return undefined;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px)",
        mobile: "(max-width: 767px)",
        reduced: "(prefers-reduced-motion: reduce)"
      },
      (context) => {
        const { desktop, reduced } = context.conditions;

        if (reduced) {
          gsap.set(secondImg, { clearProps: "all" });
          return;
        }

        const heroSection = container.closest("section") || container;

        gsap.fromTo(
          secondImg,
          desktop
            ? { xPercent: -55, y: -68 }
            : { xPercent: 0, y: -150 },
          {
            xPercent: 0,
            y: 0,
            ease: "power3.out",
            force3D: true,
            scrollTrigger: desktop
              ? {
                  trigger: heroSection,
                  start: "top 64px",
                  end: "+=220",
                  scrub: 0.5,
                  invalidateOnRefresh: true
                }
              : {
                  trigger: container,
                  start: "top 75%",
                  end: "center 55%",
                  scrub: 0.5,
                  invalidateOnRefresh: true
                }
          }
        );
      },
      container
    );

    return () => mm.revert();
  }, []);
  return (
    <div className="about-page-bg w-full pt-16 text-text">
      <PageSEO title="About Abu Fazal | Developer & Tech Educator" path="/about" structuredData={{ "@context": "https://schema.org", "@type": "ProfilePage", name: "About Abu Fazal", url: `${SITE_URL}/about`, mainEntity: PERSON }} />
      <section className="relative mx-auto w-full max-w-7xl px-margin py-space-xl md:min-h-[572px] md:py-12">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14 lg:gap-20">
          <div className="flex flex-col items-start">
            <FlipTextReveal as="h1" mode="chars" duration={0.95} delay={0.18} stagger={0.022} ease="expo.out" triggerOnScroll={false} className="mb-8 font-headline-lg !leading-[1.05] text-accent md:mb-5 md:font-serif md:text-base md:!leading-[1.05]">
              Full Stack Developer, Freelance Builder, and Tech Educator.
            </FlipTextReveal>
            <p data-no-split className="relative isolate font-body-lg text-text-secondary">
              <Highlight lineByLine>
                I'm Abu Fazal. I build web applications, work on freelance projects, and explore AI-assisted development
              </Highlight>{" "}
              to turn ideas into practical digital experiences. I also teach computer fundamentals and web development offline at Jamia Academy.
            </p>
            <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-6 md:w-auto md:gap-4">
              <ThemeCtaButton
                href="#contact"
                variant="primary"
                size="lg"
                label="Get in Touch"
                className="w-full sm:w-auto"
                data-no-reveal
              />
              <ThemeCtaButton
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                variant="inverse"
                size="lg"
                label="View Resume"
                className="w-full sm:w-auto"
                data-no-reveal
              />
            </div>
          </div>
          <div ref={heroImagesRef} data-no-reveal className="relative grid grid-cols-1 gap-4 pt-0 md:mt-16 md:grid-cols-2 md:pb-16 md:pt-0">
            <div className="relative z-10 hover:z-30 focus-within:z-30">
              <div className="group transition-transform duration-500 ease-out hover:-translate-y-1.5">
                <ElectricBorder borderRadius={18} theme={borderTheme} className="block rounded-[18px]">
                  <div className="rounded-[18px] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--accent)_78%,transparent),color-mix(in_srgb,var(--accent-2)_65%,transparent),color-mix(in_srgb,var(--accent-3)_78%,transparent))] p-[2px] shadow-[var(--card-shadow-feature)] transition-shadow duration-500 ease-out group-hover:shadow-[var(--card-shadow-hover)]">
                    <picture className="relative block overflow-hidden rounded-[16px] bg-surface ring-1 ring-inset ring-white/15">
                      <source media="(max-width: 767px)" srcSet={HERO_IMAGES.mobile[0]} />
                      <img className="block aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] md:aspect-[4/5]" alt="Sabr Studio website homepage" src={HERO_IMAGES.desktop[0]} fetchPriority="high" />
                      <span aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(115deg,transparent_25%,var(--card-shine-color)_50%,transparent_75%)] opacity-45 transition-transform duration-700 ease-out group-hover:translate-x-full" />
                    </picture>
                  </div>
                </ElectricBorder>
              </div>
            </div>
            <div ref={heroSecondImgRef} className="relative z-20 will-change-transform md:mt-12">
              <div className="group transition-transform duration-500 ease-out hover:-translate-y-1.5">
                <ElectricBorder borderRadius={18} theme={borderTheme} className="block rounded-[18px]">
                  <div className="rounded-[18px] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--accent)_78%,transparent),color-mix(in_srgb,var(--accent-2)_65%,transparent),color-mix(in_srgb,var(--accent-3)_78%,transparent))] p-[2px] shadow-[var(--card-shadow-feature)] transition-shadow duration-500 ease-out group-hover:shadow-[var(--card-shadow-hover)]">
                    <picture className="relative block overflow-hidden rounded-[16px] bg-surface ring-1 ring-inset ring-white/15">
                      <source media="(max-width: 767px)" srcSet={HERO_IMAGES.mobile[1]} />
                      <img className="block aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] md:aspect-[4/5]" alt="Jamia Academy website homepage" src={HERO_IMAGES.desktop[1]} />
                      <span aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(115deg,transparent_25%,var(--card-shine-color)_50%,transparent_75%)] opacity-45 transition-transform duration-700 ease-out group-hover:translate-x-full" />
                    </picture>
                  </div>
                </ElectricBorder>
              </div>
            </div>
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section className="relative mx-auto w-full max-w-7xl px-margin py-space-xl">
        <div className="mb-space-xl flex flex-col items-start justify-between gap-space-md md:flex-row md:items-end">
          <div>
            <FlipTextReveal as="h2" mode="chars" duration={0.95} delay={0.16} ease="expo.out" className="font-headline-lg text-accent">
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
              showStatusDot={false}
            />
          ))}
        </FanCardDeck>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <SplitScrollReveal className="relative mx-auto w-full max-w-7xl px-margin py-space-xl">
        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-12">
          <div data-split-left className="md:col-span-4">
            <h2 data-split-item className="font-headline-lg text-accent">
              Jamia Academy Experience
            </h2>
            <p data-split-item className="mt-space-md font-body-md text-text-secondary">
              Teaching computer fundamentals and web development, helping learners understand programming concepts and build practical web projects.
            </p>
          </div>
          <div data-split-right className="h-full md:col-span-8">
            <TiltCard>
              <div className="h-full">
                <ElectricBorder borderRadius={16} theme={borderTheme} className="flex h-full">
                  <article className="theme-card h-full w-full rounded-[16px] p-space-lg">
                    <div className="relative z-[2] mb-space-sm flex flex-col items-start justify-between gap-space-sm sm:flex-row">
                      <div>
                        <h3 className="theme-gradient-text font-headline-sm">Tech Educator / Web Development Instructor</h3>
                        <div className="font-code-sm text-text-muted">Jamia Academy</div>
                      </div>
                      <div className="rounded-full border border-border-subtle bg-surface-raised px-space-3 py-space-xs font-code-sm text-text">DATES: TO CONFIRM</div>
                    </div>
                    <p className="relative z-[2] mt-space-md font-body-md text-text-secondary">
                      I teach Basic and Advanced Computer Concepts, Web Development, HTML, CSS, JavaScript, and Practical Website Development at Jamia Academy. My focus is on clear explanations and practical website building.
                    </p>
                    <div className="relative z-[2] mt-space-lg flex flex-wrap gap-space-sm">
                      {["Basic Computer Concepts", "Advanced Computer Concepts", "Web Development", "HTML", "CSS", "JavaScript", "Practical Website Development"].map((item) => <span key={item} className="rounded-full border border-border-subtle bg-surface-raised px-space-3 py-space-xs font-code-sm text-text">{item}</span>)}
                    </div>
                  </article>
                </ElectricBorder>
              </div>
            </TiltCard>
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </SplitScrollReveal>

      <section className="relative mx-auto w-full max-w-7xl px-margin py-space-xl">
        <div className="mb-space-xl flex flex-col items-start justify-between gap-space-md md:flex-row md:items-end">
          <div>
            <FlipTextReveal as="h2" mode="chars" duration={0.95} delay={0.16} ease="expo.out" className="font-headline-lg text-accent">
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
              showStatusDot={false}
            />
          )}
        />
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <SplitScrollReveal className="relative mx-auto w-full max-w-7xl px-margin py-space-xl">
        <div className="grid grid-cols-1 items-center gap-space-lg md:grid-cols-12">
          <div data-split-left className="md:col-span-6">
            <h2 data-split-item className="mb-space-md font-headline-lg text-accent">
              Development Philosophy
            </h2>
            <p data-split-item className="mb-space-md font-body-lg text-text-secondary">
              Great software starts with understanding the problem before writing code. I focus on planning, UI/UX, implementation, testing and deployment so each project stays practical and maintainable.
            </p>
            <p data-split-item className="font-body-md text-text-secondary">
              I also use AI-assisted development as part of my workflow, while keeping decisions clear and verifying the result.
            </p>
          </div>
          <div data-split-right className="h-full md:col-span-6">
            <TiltCard>
              <div className="h-full">
                <ElectricBorder borderRadius={16} theme={borderTheme} className="flex h-full">
                  <blockquote className="theme-card flex h-full w-full flex-col justify-between rounded-[16px] p-space-xl">
                    <div className="relative z-[2] mb-space-lg font-code-sm tracking-widest text-accent">WORKING PHILOSOPHY</div>
                    <p className="editorial-accent relative z-[2] mb-space-xl font-headline-md text-text">
                      “Understand deeply. Plan thoughtfully. Build intentionally. Test carefully. Deploy responsibly.”
                    </p>
                    <footer className="relative z-[2] font-code-sm text-text-muted">— Abu Fazal</footer>
                  </blockquote>
                </ElectricBorder>
              </div>
            </TiltCard>
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </SplitScrollReveal>

      <section className="relative mx-auto w-full max-w-7xl px-margin py-space-xl">
        <div className="mb-space-xl flex flex-col items-start justify-between gap-space-md md:flex-row md:items-end">
          <div>
            <FlipTextReveal as="h2" mode="chars" duration={0.95} delay={0.16} ease="expo.out" className="font-headline-lg text-accent">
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
              showStatusDot={false}
            />
          ))}
        </FanCardDeck>

        <ElasticDivider variant="border" position="bottom" />
      </section>
      <section id="contact" className="mx-auto w-full max-w-7xl px-margin py-space-2xl text-center">
        <div className="theme-card theme-card--feature mx-auto flex max-w-3xl flex-col items-center px-6 py-12 md:px-12 md:py-16">
          <FlipTextReveal as="h2" mode="chars" duration={0.98} delay={0.16} ease="expo.out" className="relative z-[2] mb-space-md font-display-lg text-accent">
            Let's build something practical together.
          </FlipTextReveal>
          <FlipTextReveal as="p" mode="words" duration={0.88} delay={0.28} ease="power4.out" className="relative z-[2] mb-space-xl font-body-lg text-text-secondary">
            Have a web project, freelance collaboration, or teaching enquiry? Let's connect and discuss the next steps.
          </FlipTextReveal>
          <ThemeCtaButton
            href="mailto:abufazal460@gmail.com"
            variant="transparent"
            size="lg"
            label="abufazal460@gmail.com"
            className="relative z-[2] w-full sm:w-auto"
            data-no-reveal
          />
        </div>
      </section>
    </div>
  );
}


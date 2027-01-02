import React, { useEffect, useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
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
import TrueFocus from "../../../components/ui/TrueFocus.jsx";
import { ElectricBorder } from "../../../design-system/atoms/ElectricBorder.jsx";
import { SplitScrollReveal } from "../../../design-system/atoms/SplitScrollReveal.jsx";

const pillars = [
  {
    number: "PILLAR_01",
    title: "Full Stack Development",
    description: "Building end-to-end web applications with React, Node.js, Express, MongoDB and Mongoose, from responsive interfaces and REST APIs to database integration.",
    icon: "code",
    outcome: "Full Stack & MERN",
    image: "/pillar-01.png",
    imageTone: "dark"
  },
  {
    number: "PILLAR_02",
    title: "Freelance Builder",
    description: "Working on freelance projects such as Sabr Studio and Jamia Academy, with a focus on planning, UI/UX, implementation, testing and deployment.",
    icon: "zap",
    outcome: "Practical Delivery",
    image: "/pillar-02.png",
    imageTone: "light"
  },
  {
    number: "PILLAR_03",
    title: "Tech Educator",
    description: "Teaching computer fundamentals and web development at Jamia Academy, helping learners understand programming concepts and build practical web projects.",
    icon: "bookmark",
    outcome: "Teaching & Learning",
    image: "/pillar-03.png",
    imageTone: "dark"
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
    description: "Strengthening problem-solving fundamentals with regular DSA practice and clear, step-by-step reasoning.",
    image: "/growth-01.png",
    imageTone: "dark"
  },
  {
    label: "EXPLORATION",
    icon: "layers",
    title: "System Design & Full-Stack",
    description: "Learning how applications, APIs, databases and data flows work together while continuing to build full-stack projects.",
    image: "/growth-02.png",
    imageTone: "light"
  },
  {
    label: "LEARNING",
    icon: "sparkles",
    title: "Prompt Engineering & Teaching",
    description: "Exploring AI-assisted development and AI tools while improving communication and teaching skills.",
    image: "/growth-03.png",
    imageTone: "dark"
  }
];

const cardThemes = ["primary", "secondary", "accent"];

const HERO_IMAGES = {
  desktop: ["/projects/sabr-studio-desktop.png", "/projects/jamia-academy-desktop.png"],
  mobile: ["/projects/sabr-studio-mobile.png", "/projects/jamia-academy-mobile.png"]
};

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function handleHeroCardPointerMove(event) {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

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
      <section className="about-hero-section relative mx-auto w-full px-4 py-8 sm:px-6 sm:py-10 md:min-h-[572px] md:px-10 md:py-12 lg:px-12 2xl:px-16">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14 lg:gap-20 2xl:gap-24">
          <div className="about-hero-stage flex min-w-0 flex-col items-start">
            <div className="about-hero-eyebrow-row">
              <span className="about-hero-badge">
                <span className="about-hero-badge__bar" aria-hidden="true" />
                <span>About Abu Fazal</span>
              </span>
              <span className="about-hero-loc-pill">
                <Icon name="globe" size={12} />
                <span>Delhi, India</span>
              </span>
            </div>
            <div className="about-hero-heading-wrap">
              <h1 className="sr-only">
                Full Stack Developer, Freelance Builder, Tech Educator.
              </h1>
              <div className="w-full" data-no-reveal>
                <TrueFocus
                  sentence="Full Stack Developer,|Freelance Builder,|Tech Educator."
                  separator="|"
                  focusStyle="brackets"
                  easing="smooth"
                  order="sequential"
                  blurAmount={3.2}
                  focusScale={1.03}
                  unfocusedOpacity={0.56}
                  borderColor="var(--accent)"
                  glowColor="var(--accent-2)"
                  cornerSize={13}
                  borderWidth={2.5}
                  frameGap={6}
                  animationDuration={0.5}
                  pauseBetweenAnimations={1.35}
                  className="about-hero-true-focus"
                  wordClassName="about-hero-true-focus__word theme-gradient-text"
                />
              </div>
              <span className="about-hero-heading-rail" aria-hidden="true" />
            </div>
            <div
              className="about-hero-card"
              onPointerMove={handleHeroCardPointerMove}
            >
              <span className="about-hero-card__grid" aria-hidden="true" />
              <span className="about-hero-card__spot" aria-hidden="true" />
              <div className="relative z-[2]">
                <p data-no-split className="about-hero-lead relative isolate">
                  <Highlight lineByLine>
                    I'm Abu Fazal. I build web applications, work on freelance projects, and explore AI-assisted development
                  </Highlight>{" "}
                  to turn ideas into practical digital experiences. I also teach computer fundamentals and web development offline at{" "}
                  <span className="about-hero-academy">Jamia Academy</span>.
                </p>
                <div className="about-hero-card__divider" aria-hidden="true" />
                <div className="about-hero-chips">
                  <span className="about-hero-chip" data-tone="0">
                    <span className="about-hero-chip__icon" aria-hidden="true">
                      <Icon name="code" size={13} />
                    </span>
                    <span>Full-Stack &amp; MERN</span>
                  </span>
                  <span className="about-hero-chip" data-tone="1">
                    <span className="about-hero-chip__icon" aria-hidden="true">
                      <Icon name="zap" size={13} />
                    </span>
                    <span>Freelance Delivery</span>
                  </span>
                  <span className="about-hero-chip" data-tone="2">
                    <span className="about-hero-chip__icon" aria-hidden="true">
                      <Icon name="bookmark" size={13} />
                    </span>
                    <span>Jamia Academy Educator</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-7 md:w-auto md:gap-4">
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
          <div className="about-sec-head" data-tone="0">
            <span className="about-sec-eyebrow">
              <span className="about-sec-eyebrow__bar" aria-hidden="true" />
              <span>01 · Core Pillars</span>
            </span>
            <FlipTextReveal
              as="h2"
              mode="chars"
              duration={0.95}
              delay={0.16}
              ease="expo.out"
              className="theme-gradient-text about-sec-title"
            >
              Who I Am &amp; Focus Areas
            </FlipTextReveal>
            <span className="about-sec-rail" aria-hidden="true" />
          </div>
          <span className="about-sec-meta" data-tone="0">
            <Icon name="layers" size={13} />
            <span>{pillars.length} Focus Pillars</span>
          </span>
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
              image={pillar.image}
              imageTone={pillar.imageTone}
              theme={cardThemes[index % cardThemes.length]}
              variant="premium"
              size="xl"
              showStatusDot={false}
            />
          ))}
        </FanCardDeck>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <SplitScrollReveal className="relative mx-auto w-full max-w-7xl px-margin py-space-xl">
        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-12">
          <div data-split-left className="flex flex-col justify-center gap-5 md:col-span-4">
            <div data-split-item className="about-sec-head" data-tone="1">
              <span className="about-sec-eyebrow">
                <span className="about-sec-eyebrow__bar" aria-hidden="true" />
                <span>02 · Teaching &amp; Mentorship</span>
              </span>
              <h2 data-no-split className="theme-gradient-text about-sec-title about-sec-title--split">
                Jamia Academy Experience
              </h2>
              <span className="about-sec-rail" aria-hidden="true" />
            </div>
            <div
              data-split-item
              data-tone="1"
              className="about-sec-card"
              onPointerMove={handleHeroCardPointerMove}
            >
              <span className="about-sec-card__grid" aria-hidden="true" />
              <span className="about-sec-card__spot" aria-hidden="true" />
              <div className="relative z-[2]">
                <p className="about-sec-lead">
                  Teaching{" "}
                  <span className="about-sec-mark about-sec-mark--a">computer fundamentals</span> and{" "}
                  <span className="about-sec-mark about-sec-mark--b">web development</span>, helping learners understand{" "}
                  <span className="about-sec-mark about-sec-mark--c">programming concepts</span> and build{" "}
                  <span className="about-sec-mark about-sec-mark--a">practical web projects</span>.
                </p>
                <div className="about-sec-card__divider" aria-hidden="true" />
                <div className="about-sec-pills">
                  <span className="about-sec-pill" data-tone="1">Offline Classes</span>
                  <span className="about-sec-pill" data-tone="2">Hands-on Projects</span>
                </div>
              </div>
            </div>
          </div>
          <div data-split-right className="h-full md:col-span-8">
            <TiltCard>
              <div className="h-full">
                <ElectricBorder borderRadius={16} theme={borderTheme} className="flex h-full">
                  <article className="group relative h-full w-full overflow-hidden rounded-[16px] border border-white/15 bg-neutral-950 p-space-lg text-white shadow-[var(--card-shadow-feature)]">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[16px]">
                      <img
                        src="/jamia-experience.png"
                        alt=""
                        className="block h-full w-full object-cover object-[78%_52%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        style={{
                          WebkitMaskImage:
                            "radial-gradient(circle at 96% 92%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 4.5%, rgba(0,0,0,1) 8%)",
                          maskImage:
                            "radial-gradient(circle at 96% 92%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 4.5%, rgba(0,0,0,1) 8%)"
                        }}
                        loading="lazy"
                      />
                    </div>
                    <div className="relative z-[2] mb-space-sm">
                      <h3 className="!font-heading !text-[clamp(1.25rem,2vw,1.65rem)] !font-bold !leading-snug text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                        Tech Educator / Web Development Instructor
                      </h3>
                      <div className="mt-1 font-code-sm uppercase tracking-wider text-sky-300 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">Jamia Academy</div>
                    </div>
                    <p className="relative z-[2] mt-space-md max-w-[52ch] font-body-md leading-relaxed text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                      I teach Basic and Advanced Computer Concepts, Web Development, HTML, CSS, JavaScript, and Practical Website Development at Jamia Academy. My focus is on clear explanations and practical website building.
                    </p>
                    <div className="relative z-[2] mt-space-lg flex flex-wrap gap-space-sm">
                      {["Basic Computer Concepts", "Advanced Computer Concepts", "Web Development", "HTML", "CSS", "JavaScript", "Practical Website Development"].map((item) => <span key={item} className="rounded-full border border-white/15 bg-white/10 px-space-3 py-space-xs font-code-sm text-white/90 backdrop-blur-sm">{item}</span>)}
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
          <div className="about-sec-head" data-tone="2">
            <span className="about-sec-eyebrow">
              <span className="about-sec-eyebrow__bar" aria-hidden="true" />
              <span>03 · Technical Toolkit</span>
            </span>
            <FlipTextReveal
              as="h2"
              mode="chars"
              duration={0.95}
              delay={0.16}
              ease="expo.out"
              className="theme-gradient-text about-sec-title"
            >
              Skills &amp; Technologies
            </FlipTextReveal>
            <span className="about-sec-rail" aria-hidden="true" />
          </div>
          <span className="about-sec-meta" data-tone="2">
            <Icon name="code" size={13} />
            <span>{skillGroups.length} Skill Domains</span>
          </span>
        </div>
        <ScrollCardDeck
          items={skillGroups}
          className="skills-card-deck"
          bare
          renderItem={(group, index) => (
            <article
              data-tone={index % 4}
              className="skill-showcase-card"
              onPointerMove={(event) => {
                if (event.pointerType === "touch") return;
                const rect = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
                event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
              }}
            >
              <span aria-hidden="true" className="skill-showcase-card__spot" />
              <div className="relative z-[2] flex items-center justify-between gap-space-3">
                <span className="skill-showcase-card__icon" aria-hidden="true">
                  <Icon name={group.icon} size={24} />
                </span>
                <span className="skill-showcase-card__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="relative z-[2] flex flex-1 flex-col gap-space-4">
                <h3 className="!font-heading !text-[clamp(1.25rem,1.8vw,1.5rem)] !font-bold !leading-snug !tracking-[-0.02em] text-text">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="skill-showcase-card__pill">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative z-[2] flex flex-col gap-3">
                <span aria-hidden="true" className="skill-showcase-card__divider" />
                <div className="flex items-center justify-between">
                  <span className="skill-showcase-card__count">
                    {group.items.length} Skills
                  </span>
                </div>
              </div>
            </article>
          )}
        />
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <SplitScrollReveal className="relative mx-auto w-full max-w-7xl px-margin py-space-xl">
        <div className="grid grid-cols-1 items-center gap-space-lg md:grid-cols-12">
          <div data-split-left className="flex flex-col gap-5 md:col-span-6">
            <div data-split-item className="about-sec-head" data-tone="0">
              <span className="about-sec-eyebrow">
                <span className="about-sec-eyebrow__bar" aria-hidden="true" />
                <span>04 · Engineering Mindset</span>
              </span>
              <h2 data-no-split className="theme-gradient-text about-sec-title about-sec-title--split">
                Development Philosophy
              </h2>
              <span className="about-sec-rail" aria-hidden="true" />
            </div>
            <div
              data-split-item
              data-tone="0"
              className="about-sec-card"
              onPointerMove={handleHeroCardPointerMove}
            >
              <span className="about-sec-card__grid" aria-hidden="true" />
              <span className="about-sec-card__spot" aria-hidden="true" />
              <div className="relative z-[2]">
                <p className="about-sec-lead">
                  Great software starts with{" "}
                  <span className="about-sec-mark about-sec-mark--a">understanding the problem</span> before writing code. I focus on{" "}
                  <span className="about-sec-mark about-sec-mark--b">planning, UI/UX, implementation, testing and deployment</span>{" "}
                  so each project stays practical and maintainable.
                </p>
                <div className="about-sec-card__divider" aria-hidden="true" />
                <p className="about-sec-secondary">
                  I also use{" "}
                  <span className="about-sec-mark about-sec-mark--c">AI-assisted development</span> as part of my workflow, while{" "}
                  <span className="about-sec-mark about-sec-mark--a">keeping decisions clear and verifying the result</span>.
                </p>
                <div className="about-sec-pills mt-4">
                  <span className="about-sec-pill" data-tone="0">Problem First</span>
                  <span className="about-sec-pill" data-tone="1">Maintainable Craft</span>
                  <span className="about-sec-pill" data-tone="2">Verified AI Workflow</span>
                </div>
              </div>
            </div>
          </div>
          <div data-split-right className="h-full md:col-span-6">
            <TiltCard>
              <div className="h-full">
                <ElectricBorder borderRadius={16} theme={borderTheme} className="flex h-full">
                  <blockquote className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[16px] border border-white/15 bg-neutral-950 p-space-xl text-white shadow-[var(--card-shadow-feature)]">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[16px]">
                      <img
                        src="/philosophy.png"
                        alt=""
                        className="block h-full w-full object-cover object-[76%_52%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        style={{
                          WebkitMaskImage:
                            "radial-gradient(circle at 96% 92%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 4.5%, rgba(0,0,0,1) 8%)",
                          maskImage:
                            "radial-gradient(circle at 96% 92%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 4.5%, rgba(0,0,0,1) 8%)"
                        }}
                        loading="lazy"
                      />
                    </div>
                    <div className="relative z-[2] mb-space-lg font-code-sm uppercase tracking-widest text-sky-300 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">WORKING PHILOSOPHY</div>
                    <p className="editorial-accent relative z-[2] mb-space-xl max-w-[26ch] font-headline-md text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                      “Understand deeply. Plan thoughtfully. Build intentionally. Test carefully. Deploy responsibly.”
                    </p>
                    <footer className="relative z-[2] font-code-sm text-white/80 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">— Abu Fazal</footer>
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
          <div className="about-sec-head" data-tone="1">
            <span className="about-sec-eyebrow">
              <span className="about-sec-eyebrow__bar" aria-hidden="true" />
              <span>05 · Continuous Evolution</span>
            </span>
            <FlipTextReveal
              as="h2"
              mode="chars"
              duration={0.95}
              delay={0.16}
              ease="expo.out"
              className="theme-gradient-text about-sec-title"
            >
              Learning &amp; Growth
            </FlipTextReveal>
            <span className="about-sec-rail" aria-hidden="true" />
          </div>
          <span className="about-sec-meta" data-tone="1">
            <Icon name="sparkles" size={13} />
            <span>{growthAreas.length} Active Tracks</span>
          </span>
        </div>
        <FanCardDeck plain tilt={false}>
          {growthAreas.map((area, index) => (
            <Animated3DCard
              key={area.title}
              eyebrow={area.label}
              title={area.title}
              description={area.description}
              icon={<Icon name={area.icon} size={24} />}
              image={area.image}
              imageTone={area.imageTone}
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
        <div
          className="about-cta-stage mx-auto flex max-w-5xl flex-col items-center px-6 py-14 sm:px-10 md:px-16 md:py-20"
          onPointerMove={(event) => {
            if (event.pointerType === "touch") return;
            const rect = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
            event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
          }}
        >
          <span aria-hidden="true" className="about-cta-stage__grid" />
          <span aria-hidden="true" className="about-cta-stage__spot" />

          <span className="about-cta-stage__badge relative z-[2] mb-space-md">
            Open for Collaboration
          </span>

          <FlipTextReveal
            as="h2"
            mode="chars"
            duration={0.98}
            delay={0.16}
            ease="expo.out"
            className="theme-gradient-text relative z-[2] mb-space-md max-w-3xl pb-[0.12em] !font-heading !text-[clamp(2rem,4.6vw,3.5rem)] !font-bold !leading-[1.2] !tracking-[-0.03em]"
          >
            Let's build something practical together.
          </FlipTextReveal>

          <FlipTextReveal
            as="p"
            mode="words"
            duration={0.88}
            delay={0.28}
            ease="power4.out"
            className="relative z-[2] mb-space-xl max-w-xl font-body-lg leading-relaxed text-text-secondary"
          >
            Have a web project, freelance collaboration, or teaching enquiry? Let's connect and discuss the next steps.
          </FlipTextReveal>

          <div className="relative z-[2] flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
            <ThemeCtaButton
              href="mailto:abufazal460@gmail.com"
              variant="primary"
              size="lg"
              label="abufazal460@gmail.com"
              className="w-full sm:w-auto"
              data-no-reveal
            />
            <ThemeCtaButton
              as={Link}
              to="/contact"
              variant="inverse"
              size="lg"
              label="Start a Conversation"
              className="w-full sm:w-auto"
              data-no-reveal
            />
          </div>

          <div className="relative z-[2] mt-10 flex flex-wrap items-center justify-center gap-2 border-t border-border-subtle pt-6">
            <span className="about-cta-stage__tag">Full-Stack Web Apps</span>
            <span className="about-cta-stage__tag">Freelance Projects</span>
            <span className="about-cta-stage__tag">Tech Education</span>
          </div>
        </div>
      </section>
    </div>
  );
}


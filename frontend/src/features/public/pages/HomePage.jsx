import React, { useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import TechText from "../../../design-system/atoms/TechText.jsx";
import { EnquiryForm } from "../../../design-system/organisms/EnquiryForm.jsx";
import { RaindropShader } from "../../../components/ui/raindrop-shader.jsx";
import Lanyard from "../../../components/ui/Lanyard.jsx";
import lanyardPlaceholder from "../../../assets/lanyard-placeholder.svg";

const lanyardPhotos = import.meta.glob("../../../assets/lanyard-front.{png,jpg,jpeg,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default"
});
const lanyardPhoto = Object.values(lanyardPhotos)[0] || lanyardPlaceholder;
const subscribeDesktop = (notify) => {
  const media = window.matchMedia("(min-width: 768px)");
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};
const isDesktop = () => window.matchMedia("(min-width: 768px)").matches;
const serverDesktop = () => false;

const PROJECTS = [
  {
    id: "sabr-studio",
    client: "SABR STUDIO",
    category: "FULL STACK / MERN",
    title: "Design System & E-Commerce Architecture",
    description: "A high-performance digital flagship for an independent architectural practice, featuring custom headless CMS integration, instantaneous page transitions, and an optimized MongoDB backend.",
    technologies: "React • Node.js • Tailwind",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdgfzM6rhg042LRjqXY0Y3fK7YEbf_rrU8vX_5O1Ir_dchvDaPvLGG3vJAmaKIMV0lyKcTYkv1G5XF4jRNGCLvOET2alarmPumFTegQjHBgEm4W2jdB7BGC3OBE925M94LjCAjSwlNcplKHAMeLCVfFPxawQxoWvNQsl-nBtCstGPoFnyWavwgAiAZDmLVJebb4dHD2HwwUSj8z_0kQsxWUQoKrWOs654QOm_CgyY"
  },
  {
    id: "jamia-academy",
    client: "JAMIA ACADEMY",
    category: "EDTECH / AI PLATFORM",
    title: "Next-Gen EdTech Learning Ecosystem",
    description: "A comprehensive learning platform serving thousands of students globally, integrating automated code evaluation sandboxes, AI-powered tutoring prompts, and ultra-low latency video streaming.",
    technologies: "Next.js • TypeScript • GraphQL",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBOgLfKefgPMjBgevLBTMqQKzMizYJeUbII9OCKOX9i8sYlrFRBkUjrR4O9DalDqpPIePZpUFe1nIWg921yZjLkXcnVM8aas4xV_W_7Hyi9qkgUUX_1nV_rH-b7UwGAcGIXYaYvRLD3oKAvMde8hz35ALLSS6Drgbu4VgBsuJJD3uCQHgrm8N_HJ6UmHq8pcMD3ciupJSRMwp4zoDTuet7JgokLtkcqXr8YY8Bhqs"
  }
];

const TECHNOLOGY_GROUPS = [
  { title: "01 / FRONTEND ENGINEERING", items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "HTML5 / CSS3", "Redux Toolkit"] },
  { title: "02 / BACKEND & DATABASES", items: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "GraphQL", "REST APIs"] },
  { title: "03 / TOOLS, AI & DEVOPS", items: ["Git / GitHub", "Docker", "AWS / Vercel", "OpenAI API", "CI/CD Pipelines", "Jest / Testing"] }
];

const SERVICES = [
  { title: "Full Stack Development", description: "Building resilient, end-to-end web applications using the MERN stack and modern cloud infrastructure." },
  { title: "Freelance Building", description: "Partnering with ambitious founders and agencies to deliver production-ready MVPs and custom software." },
  { title: "Tech Education", description: "Authoring technical curricula, conducting live workshops, and mentoring developers to master modern web stacks." },
  { title: "AI Integration", description: "Leveraging LLMs and AI-driven tooling to accelerate development velocity and build intelligent features." }
];

const JOURNAL_ARTICLES = [
  {
    date: "OCTOBER 14, 2024 / 5 MIN READ",
    title: "Scaling Node.js Microservices Under Heavy Load",
    excerpt: "Practical strategies for optimizing memory management, event loop performance, and database indexing in production Node environments."
  },
  {
    date: "SEPTEMBER 28, 2024 / 7 MIN READ",
    title: "The AI-Powered Developer Workflow in 2024",
    excerpt: "How integrating LLM copilots and custom prompt pipelines has transformed daily engineering velocity without compromising code quality."
  },
  {
    date: "SEPTEMBER 12, 2024 / 4 MIN READ",
    title: "Why Brutalist UI Design Dominates Modern Portfolios",
    excerpt: "An exploration of monochromatic contrast, raw typography, and structural whitespace in modern web design systems."
  }
];

const PROFILE_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuBoQVUMP9Lgcz6tVzl2B1oTXAEglTp0Sa6tu2qIeQ1jbaXGkKAqiT24Zt2vfYut61spgrzxWBPhAUceWiTaR-Rn2gBMQv-DfDCMnFOVrW1DXcyagJyYZLwM2cjH3TC5GBXhjqdovqj_CW62IHz-cVKAYeHzHGHmOHMuTln6Eyw9elWzSc5Ecbj3yTYQyotGS2QSzqYO1sakSpPCzL21-H4eCu3Mu090eBApucWooKM";
const HERO_GARDEN_IMAGE = "https://assets.aceternity.com/components/garden.webp";
const HERO_GARDEN_POSTER = "https://assets.aceternity.com/components/garden-still.webp";

function SectionHeading({ eyebrow, title, action }) {
  return (
    <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between md:mb-10">
      <div>
        {eyebrow ? <p className="mb-2 font-code-sm uppercase tracking-widest text-on-surface-variant">{eyebrow}</p> : null}
        <h2 className="font-serif text-2xl font-semibold uppercase tracking-tight text-on-surface md:text-3xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export default function HomePage() {
  const showLanyard = useSyncExternalStore(subscribeDesktop, isDesktop, serverDesktop);
  return (
    <div className="w-full bg-background text-on-surface">
      <section id="hero" className="relative isolate mx-auto w-full max-w-[1600px] overflow-hidden bg-background px-6 pb-8 pt-16 sm:px-8 md:flex md:min-h-[620px] md:flex-col md:justify-center md:pb-8 md:pt-24 lg:min-h-[700px]">
        <RaindropShader
          src={HERO_GARDEN_IMAGE}
          poster={HERO_GARDEN_POSTER}
          density={0.7}
          dropSize={1.6}
          fallSpeed={0.8}
          trailLength={0.5}
          refraction={1}
          highlight={0.6}
          frostBlur={22}
          frostHaze={0.12}
          tintColor={{ r: 0.02, g: 0.03, b: 0.06 }}
          tintAmount={0.28}
          imageFit="contain"
          className="pointer-events-none absolute inset-0 z-0 bg-background"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-background/55 via-background/20 to-transparent dark:from-black/40 dark:via-black/15 dark:to-transparent" />
        </RaindropShader>

        {showLanyard && (
          <div className="absolute inset-0 z-[1]" aria-label="Interactive Abu Fazal lanyard badge">
            <Lanyard
              frontImage={lanyardPhoto}
              backImage={lanyardPhoto}
              cardColor="#ffffff"
              strapColor="#242424"
              size={0.65}
              strapLength={0.5}
              anchor="right"
            />
          </div>
        )}
        <div className="relative z-10 min-w-0 md:w-[56%]">
          <h1 aria-label="Abu Fazal" className="font-heading text-primary">
            <span aria-hidden="true" className="flex flex-col md:hidden">
              {['ABU', 'FAZAL.'].map((word) => (
                <span key={word} className="block h-[1.15em] w-full">
                  <TechText
                    text={word}
                    fontFamily={'"Helvetica", "Helvetica Neue", sans-serif'}
                    fontWeight={700}
                    fontSize={112}
                    letterSpacing={-0.02}
                    strokeWidth={1.1}
                    align="left"
                    color="currentColor"
                    accentColor="var(--color-secondary)"
                    reveal="letter"
                    selection={false}
                    labels={false}
                    guides={false}
                    draggable
                    clickKick
                  />
                </span>
              ))}
            </span>
            <span aria-hidden="true" className="hidden h-[1.15em] w-full md:block">
              <TechText
                text="ABU FAZAL."
                fontFamily={'"Helvetica", "Helvetica Neue", sans-serif'}
                fontWeight={700}
                fontSize={112}
                letterSpacing={-0.02}
                strokeWidth={1.1}
                align="left"
                color="currentColor"
                accentColor="var(--color-secondary)"
                reveal="letter"
                selection={false}
                labels={false}
                guides={false}
                draggable
                clickKick
              />
            </span>
          </h1>
          <p className="mt-5 max-w-[790px] font-serif text-base font-semibold leading-snug text-on-surface-variant md:mt-5 md:text-[clamp(1.5rem,2.35vw,1.875rem)]">
            Full Stack Developer, MERN Stack Specialist, Freelance Builder, Tech Educator, and AI-Powered Developer crafting high-performance web architecture.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-16 md:gap-4">
            <a href="#work" className="inline-flex min-h-12 items-center justify-center bg-primary px-6 py-3 font-serif text-sm uppercase tracking-wide text-on-primary transition-colors hover:bg-surface-variant hover:text-on-surface md:min-h-14 md:px-7">
              View My Work
            </a>
            <a href="#enquiry" className="inline-flex min-h-12 items-center justify-center border border-on-surface px-6 py-3 font-serif text-sm uppercase tracking-wide text-on-surface transition-colors hover:bg-primary hover:text-on-primary md:min-h-14 md:px-7">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      <section id="intro" className="border-b border-outline-variant bg-surface-container-low px-6 py-12 sm:px-8 md:py-20">
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          <h2 className="font-serif text-2xl font-semibold leading-tight text-primary md:col-span-4 md:self-center md:text-3xl">
            Engineering digital rigor with absolute clarity.
          </h2>
          <div className="md:col-span-8">
            <p className="font-body-md leading-relaxed text-on-surface-variant md:text-base">
              I am a senior full-stack developer and technical educator who bridges the gap between deep systems architecture and immaculate front-end execution. Specializing in the MERN stack and modern TypeScript ecosystems, I build scalable web applications that prioritize performance, maintainability, and brutalist design clarity.
            </p>
            <p className="mt-4 font-body-md leading-relaxed text-on-surface-variant md:text-base">
              Whether architecting high-throughput SaaS backends, mentoring aspiring engineers, or integrating state-of-the-art AI workflows, my approach is rooted in uncompromising standards and meticulous craftsmanship.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-outline-variant pt-4 sm:grid-cols-3 sm:gap-4 md:mt-6 md:grid-cols-3">
              {[
                ["06+", "Years Experience"],
                ["40+", "Projects Shipped"],
                ["15k+", "Students Taught"]
              ].map(([value, label]) => (
                <div key={label} className="border border-outline-variant bg-background p-4 md:border-0 md:bg-transparent md:p-0">
                  <div data-home-reveal className="font-serif text-lg text-primary">{value}</div>
                  <div data-home-reveal className="mt-1 font-code-sm uppercase text-on-surface-variant">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="px-6 py-14 sm:px-8 md:py-20">
        <div className="mx-auto w-full max-w-[1600px]">
          <SectionHeading title="Selected Case Studies" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
            {PROJECTS.map((project) => (
              <article key={project.id} className="flex min-w-0 flex-col border border-outline-variant bg-background">
                <img src={project.image} alt={`${project.client} project interface`} loading="lazy" decoding="async" className="aspect-[16/9] w-full border-b border-outline-variant object-cover" />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span data-home-reveal className="font-code-sm uppercase tracking-wider text-on-surface-variant">{project.client}</span>
                    <span data-home-reveal className="bg-surface-container-high px-2 py-1 font-code-sm uppercase text-on-surface-variant">{project.category}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-primary md:text-2xl">{project.title}</h3>
                  <p className="mt-3 flex-1 font-body-md leading-relaxed text-on-surface-variant">{project.description}</p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant pt-4">
                    <span data-home-reveal className="font-code-sm text-on-surface-variant">{project.technologies}</span>
                    <Link to="/work" className="inline-flex items-center gap-1 font-code-sm font-semibold uppercase text-primary underline underline-offset-4 hover:text-on-surface-variant">
                      Explore Case <Icon name="arrow_forward" size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


      <section id="skills" className="border-y border-outline-variant bg-surface-container-low px-6 py-14 sm:px-8 md:py-20">
        <div className="mx-auto w-full max-w-[1600px]">
          <SectionHeading title="Technical Arsenal" />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
            {TECHNOLOGY_GROUPS.map((group) => (
              <article key={group.title} className="border border-outline-variant bg-background p-5 sm:p-6">
                <h3 className="border-b border-outline-variant pb-3 font-serif text-base uppercase text-on-surface">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => <span data-home-reveal key={item} className="border border-outline-variant px-2 py-1 font-body-sm text-on-surface-variant">{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


      <section id="services" className="px-6 py-14 sm:px-8 md:py-20">
        <div className="mx-auto w-full max-w-[1600px]">
          <SectionHeading title="What I Do" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
            {SERVICES.map((service, index) => (
              <article key={service.title} className="min-h-52 border border-outline-variant bg-background p-5 sm:p-6">
              <div data-home-reveal className="font-code-sm text-on-surface-variant">0{index + 1}</div>
                <h3 className="mt-5 font-serif text-base text-primary">{service.title}</h3>
                <p className="mt-3 font-body-md leading-relaxed text-on-surface-variant">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>


      <section id="about" className="border-y border-outline-variant bg-surface-container-low px-6 py-12 sm:px-8 md:py-20">
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-10">
          <img src={PROFILE_IMAGE} alt="Abu Fazal working at a software development desk" loading="lazy" decoding="async" className="aspect-[2/1] w-full border border-outline-variant object-cover grayscale md:col-span-5 md:aspect-[3/2]" />
          <div className="md:col-span-7">
            <h2 className="font-serif text-2xl font-semibold uppercase leading-tight text-primary md:text-3xl">Driven by code, grounded in purpose.</h2>
            <p className="mt-5 font-body-md leading-relaxed text-on-surface-variant md:text-base">
              My journey in software engineering is defined by continuous curiosity and rigorous discipline. I believe that exceptional code is not merely functional. It is readable, robust, and designed to scale seamlessly.
            </p>
            <p className="mt-4 font-body-md leading-relaxed text-on-surface-variant md:text-base">
              When I am not writing code or mentoring students, you can find me studying system design patterns, contributing to open-source repositories, or writing about the intersection of AI and web architecture.
            </p>
            <Link to="/about" className="mt-6 inline-flex items-center gap-2 font-serif text-sm font-semibold uppercase text-primary underline underline-offset-4 hover:text-on-surface-variant">
              Read Full Bio <Icon name="arrow_forward" size={15} />
            </Link>
          </div>
        </div>
      </section>


      <section id="journal" className="px-6 py-14 sm:px-8 md:py-20">
        <div className="mx-auto w-full max-w-[1600px]">
          <SectionHeading
            title="Thoughts & Writings"
            action={<Link to="/journal" className="w-fit font-code-sm uppercase text-on-surface underline underline-offset-4 hover:text-on-surface-variant">View All Articles</Link>}
          />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
            {JOURNAL_ARTICLES.map((article) => (
              <article key={article.title} className="flex flex-col border border-outline-variant bg-background p-5 sm:p-6">
                <p className="font-code-sm uppercase text-on-surface-variant">{article.date}</p>
                <h3 className="mt-3 font-serif text-base leading-snug text-primary">{article.title}</h3>
                <p className="mt-3 flex-1 font-body-md leading-relaxed text-on-surface-variant">{article.excerpt}</p>
                <Link to="/journal" className="mt-5 w-fit font-code-sm font-semibold uppercase text-primary underline underline-offset-4 hover:text-on-surface-variant">Read Article →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>


      <section className="bg-primary px-6 py-12 text-on-primary md:px-8 md:py-20">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center text-center">
          <h2 className="max-w-4xl font-serif text-2xl font-semibold uppercase leading-tight text-on-primary md:text-5xl">
            Let's build something exceptional together.
          </h2>
          <p className="mt-5 max-w-2xl font-body-md leading-relaxed text-on-primary/70 md:text-base">
            Currently accepting select freelance contracts, engineering advisory roles, and technical workshops. Let's discuss your next project.
          </p>
          <div className="mt-7 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:justify-center">
            <a href="mailto:abufazal460@gmail.com" className="inline-flex min-h-12 flex-1 items-center justify-center bg-background px-5 py-3 font-serif text-sm uppercase text-primary transition-colors hover:bg-surface-variant md:flex-none">
              abufazal460@gmail.com
            </a>
            <a href="https://linkedin.com/in/abufazal" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 flex-1 items-center justify-center border border-on-primary px-5 py-3 font-serif text-sm uppercase text-on-primary transition-colors hover:bg-background hover:text-primary md:flex-none">
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>


      <section id="enquiry" className="px-6 py-8 sm:px-8 md:py-16">
        <div className="mx-auto w-full max-w-4xl">
          <div className="mb-5 border-b border-outline-variant pb-4 md:mb-8 md:pb-5">
            <h2 className="font-serif text-sm font-semibold uppercase tracking-wide text-primary md:text-3xl md:tracking-normal">Project Transmission</h2>
          </div>
          <EnquiryForm
            source="home"
            pageUrl={typeof window !== "undefined" ? window.location.href : ""}
            showSubject={false}
            subjectDefaultValue="Portfolio project enquiry"
            labels={{ name: "Your Name", email: "Email Address", message: "Project Details" }}
            messagePlaceholder="Tell me about your timeline and technical scope..."
            submitLabel="Send Transmission"
            formClassName="!gap-4 md:!gap-5 [&>div:first-child]:!gap-4 [&_input]:!h-[50px] [&_input]:!rounded-none [&_input]:!border-outline-variant [&_input]:!bg-surface-container-low [&_input]:!px-4 [&_input]:!py-3 md:[&_input]:!h-14 md:[&_input]:!py-4 [&_textarea]:!min-h-[108px] [&_textarea]:!resize-none [&_textarea]:!rounded-none [&_textarea]:!border-outline-variant [&_textarea]:!bg-surface-container-low [&_textarea]:!px-4 [&_textarea]:!py-3 [&_label]:!font-serif [&_label]:!text-[11px] [&_label]:!uppercase [&_label]:!tracking-wide"
            submitButtonClassName="!min-h-[50px] !rounded-none !font-serif !text-sm !font-normal !bg-primary !text-on-primary !border-primary uppercase tracking-wide w-full sm:w-[294px] md:!min-h-[58px]"
          />
        </div>
      </section>

    </div>
  );
}

import React from "react";
import { Link } from "react-router-dom";
import { Icon } from "../../../design-system/atoms/Icon.jsx";

const PROJECTS = [
  {
    id: "sabr-studio",
    title: "SABR STUDIO",
    subtitle: "FULL STACK / MERN",
    category: "React • Node.js • Tailwind",
    description:
      "A high-performance digital flagship for an independent architectural practice, featuring custom headless CMS integration, instantaneous page transitions, and an optimized MongoDB backend.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCrJvFBqoDz2KQp6FfPIQnthi2bpwV8qIBFjhsqZb8c3itsZKQ5N1FddWKKmhiQusIs4vklXDbJA9jxVVjiC2l708k5kW_MJ7S6DKLSA9NZMP0AlpLeMtkxc_qDIJ_3iQ4f4l_y1pTrgmxGqZ49ltcy5x08th0Dwa7DHMDfFbDIkCrjLxfZ9qNWEYPVV3T_AIcLbEc7FawpPiy3c2dK4xT0kbNp0mcWvP_UWbUmSL8",
    imageAlt: "Sabr Studio minimalist dark mode UI mockup"
  }
];

const JOURNAL_ARTICLES = [
  {
    date: "OCTOBER 14, 2024 / 5 MIN READ",
    title: "Scaling Node.js Microservices Under Heavy Load",
    excerpt:
      "Practical strategies for optimizing memory management, event loop performance, and database indexing in production Node environments."
  },
  {
    date: "SEPTEMBER 28, 2024 / 7 MIN READ",
    title: "The AI-Powered Developer Workflow in 2024",
    excerpt:
      "How integrating LLM copilots and custom prompt pipelines has transformed daily engineering velocity without compromising code quality."
  },
  {
    date: "SEPTEMBER 12, 2024 / 4 MIN READ",
    title: "Why Brutalist UI Design Dominates Modern Portfolios",
    excerpt:
      "An exploration of monochromatic contrast, raw typography, and structural whitespace in modern web design systems."
  }
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-surface text-on-surface">
      <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md border-b border-outline-variant">
        <div className="h-16 max-w-7xl mx-auto px-margin flex items-center justify-between">
          <div className="font-headline-sm tracking-tight text-primary font-semibold">
            <Link to="/" className="hover:text-on-surface-variant transition-colors">
              Abu Fazal
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-space-lg">
            <Link to="/" className="bg-primary text-on-primary font-semibold transition-colors" aria-current="page">
              Portfolio
            </Link>
            <Link to="/about" className="text-body-md text-on-surface-variant hover:text-on-surface transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-body-md text-on-surface-variant hover:text-on-surface transition-colors">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-space-sm">
            <button
              aria-label="Toggle dark mode"
              className="w-8 h-8 rounded-full border border-outline flex items-center justify-center hover:bg-surface-variant text-on-surface transition-colors"
              onClick={() => document.documentElement.classList.toggle("dark")}
            >
              <Icon name="dark_mode" size={16} />
            </button>
            <button
              aria-label="Profile"
              className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary hover:bg-surface-variant hover:text-on-surface transition-colors"
            >
              <Icon name="person" size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className="fixed inset-0 z-50 bg-surface transform translate-x-full transition-transform duration-300 flex flex-col p-margin md:hidden" id="mobile-menu-drawer">
        <div className="flex justify-between items-center pb-space-lg border-b border-outline-variant">
          <span className="font-headline-sm text-primary">NAVIGATION</span>
          <button
            id="close-drawer"
            className="w-10 h-10 rounded-full border border-outline flex items-center justify-center text-on-surface"
            onClick={() => document.getElementById("mobile-menu-drawer")?.classList.add("translate-x-full")}
          >
            <Icon name="close" size={20} />
          </button>
        </div>
        <nav className="flex flex-col gap-space-md py-space-xl">
          <Link to="/" className="text-headline-md font-headline-md text-primary font-semibold transition-colors">
            Home
          </Link>
          <Link to="/about" className="text-headline-md font-headline-md text-on-surface hover:text-primary transition-colors">
            About
          </Link>
          <Link to="/work" className="text-headline-md font-headline-md text-on-surface hover:text-primary transition-colors">
            Work
          </Link>
          <Link to="/journal" className="text-headline-md font-headline-md text-on-surface hover:text-primary transition-colors">
            Journal
          </Link>
          <Link to="/contact" className="text-headline-md font-headline-md text-on-surface hover:text-primary transition-colors">
            Contact
          </Link>
          <button
            className="text-left text-headline-md font-headline-md text-on-surface hover:text-primary transition-colors flex items-center justify-between pt-space-md border-t border-outline-variant"
            onClick={() => document.documentElement.classList.toggle("dark")}
          >
            <span>Toggle Theme</span>
            <Icon name="dark_mode" size={20} />
          </button>
        </nav>
        <div className="mt-auto pt-space-lg border-t border-outline-variant text-code-md text-on-surface-variant">
          Abu Fazal — Full Stack Developer &amp; MERN Architect
        </div>
      </div>

      <main className="pt-16 flex-1">
        {/* Section 02 — Hero */}
        <section className="px-margin py-space-xl flex flex-col gap-space-lg" id="hero">
          <div className="font-code-sm text-on-surface-variant uppercase tracking-widest">
            // SECTION 02 — HERO / PORTFOLIO PROFILE
          </div>
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center gap-space-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-code-sm text-on-surface-variant uppercase tracking-widest">
                AVAILABLE FOR SELECTIVE FREELANCE &amp; CONTRACT ROLES
              </span>
            </div>
            <div className="font-code-sm text-on-surface-variant uppercase tracking-widest">
              BASED IN NEW DELHI, IN / GLOBAL REMOTE
            </div>
          </div>
          <h1 className="font-display-xl text-primary tracking-tight">
            ABU<br />FAZAL.
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-xl">
            Full Stack Developer, MERN Stack Specialist, Freelance Builder, Tech Educator, and AI-Powered Developer crafting high-performance web architecture.
          </p>
          <div className="flex flex-col sm:flex-row gap-space-md pt-space-xs">
            <a href="#work" className="px-space-lg py-space-md bg-primary text-on-primary font-headline-sm rounded-lg text-center hover:bg-surface-variant hover:text-on-surface transition-colors uppercase tracking-tight">
              VIEW MY WORK
            </a>
            <a href="#contact" className="px-space-lg py-space-md border border-outline text-on-surface font-headline-sm rounded-lg text-center hover:bg-primary hover:text-on-primary transition-colors uppercase tracking-tight">
              CONTACT ME
            </a>
          </div>
          <div className="flex items-center gap-space-md font-code-sm text-on-surface-variant">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary uppercase">
              GITHUB
            </a>
            <span>/</span>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary uppercase">
              LINKEDIN
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-xs pt-space-md border-t border-outline-variant font-code-sm text-on-surface-variant">
            <div className="py-0.5">[01] FULL STACK ARCHITECTURE</div>
            <div className="py-0.5">[02] MERN &amp; NEXT.JS ECOSYSTEM</div>
            <div className="py-0.5">[03] AI-ASSISTED ENGINEERING</div>
            <div className="py-0.5">[04] TECHNICAL EDUCATION</div>
          </div>
        </section>

        {/* Section 03 — Introduction */}
        <section className="px-margin py-space-xl border-t border-outline-variant flex flex-col gap-space-md" id="intro">
          <div className="font-code-sm text-on-surface-variant uppercase tracking-widest">
            // SECTION 03 — INTRODUCTION
          </div>
          <h2 className="font-headline-lg text-on-surface">
            Engineering digital rigor with absolute clarity.
          </h2>
          <p className="font-body-md text-on-surface-variant leading-relaxed">
            I am a senior full-stack developer and technical educator who bridges the gap between deep systems architecture and immaculate front-end execution. Specializing in the MERN stack and modern TypeScript ecosystems, I build scalable web applications that prioritize performance, maintainability, and brutalist design clarity. Whether architecting high-throughput SaaS backends, mentoring aspiring engineers, or integrating state-of-the-art AI workflows, my approach is rooted in uncompromising standards and meticulous craftsmanship.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md pt-space-md">
            <div className="p-space-md bg-surface-container-low rounded-lg border border-outline-variant">
              <div className="font-display-lg text-primary">06+</div>
              <div className="font-code-sm text-on-surface-variant mt-space-xs uppercase">YEARS EXPERIENCE</div>
            </div>
            <div className="p-space-md bg-surface-container-low rounded-lg border border-outline-variant">
              <div className="font-display-lg text-primary">40+</div>
              <div className="font-code-sm text-on-surface-variant mt-space-xs uppercase">PROJECTS SHIPPED</div>
            </div>
            <div className="p-space-md bg-surface-container-low rounded-lg border border-outline-variant">
              <div className="font-display-lg text-primary">15k+</div>
              <div className="font-code-sm text-on-surface-variant mt-space-xs uppercase">STUDENTS TAUGHT</div>
            </div>
          </div>
        </section>

        {/* Section 04 — Featured Work */}
        <section className="px-margin py-space-xl border-t border-outline-variant flex flex-col gap-space-lg" id="work">
          <div className="flex flex-col gap-space-xs">
            <div className="flex justify-between items-end">
              <div className="font-code-sm text-on-surface-variant uppercase tracking-widest">
                // SECTION 04 — FEATURED WORK
              </div>
              <span className="font-code-sm text-on-surface-variant uppercase">[PRODUCTION GRADE SYSTEMS]</span>
            </div>
            <div className="font-headline-sm text-primary uppercase">SELECTED CASE STUDIES</div>
          </div>
          <div className="flex flex-col bg-surface-container-low rounded-xl border border-outline-variant overflow-hidden">
            {PROJECTS.map((project) => (
              <React.Fragment key={project.id}>
                <div className="w-full h-48 bg-cover bg-center border-b border-outline-variant last:border-0" style={{ backgroundImage: `url(${project.image})` }}></div>
                <div className="p-space-lg flex flex-col gap-space-md">
                <div className="flex justify-between items-center">
                  <span className="font-headline-sm text-primary font-semibold">{project.title}</span>
                  <span className="font-code-sm px-space-sm py-space-xs bg-surface-variant rounded text-on-surface uppercase">
                    {project.subtitle}
                  </span>
                </div>
                <div className="font-headline-sm text-on-surface">{project.title}</div>
                <p className="font-body-sm text-on-surface-variant">{project.description}</p>
                <div className="flex items-center justify-between pt-space-xs flex-wrap gap-space-sm">
                  <div className="font-code-sm text-on-surface-variant">{project.category}</div>
                  <a href="#" className="inline-flex items-center gap-space-xs font-code-sm text-primary font-semibold uppercase hover:underline">
                    Explore Case <Icon name="arrow_forward" size={14} />
                  </a>
                </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* Section 05 — Skills & Technologies */}
        <section className="px-margin py-space-xl border-t border-outline-variant flex flex-col gap-space-lg" id="skills">
          <div className="flex flex-col gap-space-xs">
            <div className="font-code-sm text-on-surface-variant uppercase tracking-widest">
              // SECTION 05 — SKILLS &amp; TECHNOLOGIES
            </div>
            <h2 className="font-headline-lg text-on-surface">TECHNICAL ARSENAL</h2>
          </div>
          <div className="flex flex-col gap-space-md">
            <div className="p-space-md bg-surface-container-low border border-outline-variant rounded-lg flex flex-col gap-space-sm">
              <span className="font-headline-sm text-primary">01 / Frontend Engineering</span>
              <div className="flex flex-wrap gap-space-xs">
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">React.js</span>
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">Next.js</span>
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">TypeScript</span>
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">Tailwind CSS</span>
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">HTML5 / CSS3</span>
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">Redux Toolkit</span>
              </div>
            </div>
            <div className="p-space-md bg-surface-container-low border border-outline-variant rounded-lg flex flex-col gap-space-sm">
              <span className="font-headline-sm text-primary">02 / Backend &amp; Databases</span>
              <div className="flex flex-wrap gap-space-xs">
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">Node.js</span>
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">Express.js</span>
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">MongoDB</span>
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">PostgreSQL</span>
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">GraphQL</span>
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">REST APIs</span>
              </div>
            </div>
            <div className="p-space-md bg-surface-container-low border border-outline-variant rounded-lg flex flex-col gap-space-sm">
              <span className="font-headline-sm text-primary">03 / Tools, AI &amp; DevOps</span>
              <div className="flex flex-wrap gap-space-xs">
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">Git / GitHub</span>
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">Docker</span>
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">AWS / Vercel</span>
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">OpenAI API</span>
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">CI/CD Pipelines</span>
                <span className="font-code-sm px-space-xs py-0.5 bg-surface text-on-surface border border-outline-variant rounded">Jest / Testing</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 06 — What I Do */}
        <section className="px-margin py-space-xl border-t border-outline-variant flex flex-col gap-space-lg" id="services">
          <div className="flex flex-col gap-space-xs">
            <div className="font-code-sm text-on-surface-variant uppercase tracking-widest">
              // SECTION 06 — CORE CAPABILITIES
            </div>
            <h2 className="font-headline-lg text-on-surface uppercase">WHAT I DO</h2>
          </div>
          <div className="flex flex-col gap-space-md">
            <div className="p-space-lg bg-surface-container-low border border-outline-variant rounded-lg flex flex-col gap-space-sm">
              <div className="font-code-sm text-on-surface-variant">01 / DEVELOPMENT</div>
              <h3 className="font-headline-sm text-primary">Full Stack Development</h3>
              <p className="font-body-sm text-on-surface-variant">
                Building resilient, end-to-end web applications using the MERN stack and modern cloud infrastructure.
              </p>
            </div>
            <div className="p-space-lg bg-surface-container-low border border-outline-variant rounded-lg flex flex-col gap-space-sm">
              <div className="font-code-sm text-on-surface-variant">02 / FREELANCE</div>
              <h3 className="font-headline-sm text-primary">Freelance Building</h3>
              <p className="font-body-sm text-on-surface-variant">
                Partnering with ambitious founders and agencies to deliver production-ready MVPs and custom software.
              </p>
            </div>
            <div className="p-space-lg bg-surface-container-low border border-outline-variant rounded-lg flex flex-col gap-space-sm">
              <div className="font-code-sm text-on-surface-variant">03 / EDUCATION</div>
              <h3 className="font-headline-sm text-primary">Tech Education</h3>
              <p className="font-body-sm text-on-surface-variant">
                Authoring technical curricula, conducting live workshops, and mentoring developers to master modern web stacks.
              </p>
            </div>
            <div className="p-space-lg bg-surface-container-low border border-outline-variant rounded-lg flex flex-col gap-space-sm">
              <div className="font-code-sm text-on-surface-variant">04 / AI WORKFLOWS</div>
              <h3 className="font-headline-sm text-primary">AI Integration</h3>
              <p className="font-body-sm text-on-surface-variant">
                Leveraging LLMs and AI-driven tooling to accelerate development velocity and build intelligent features.
              </p>
            </div>
          </div>
        </section>

        {/* Section 07 — About Preview */}
        <section className="px-margin py-space-xl border-t border-outline-variant flex flex-col gap-space-lg" id="about">
          <div className="font-code-sm text-on-surface-variant uppercase tracking-widest">
            // SECTION 07 — ABOUT PREVIEW
          </div>
          <div className="flex flex-col gap-space-md">
            <div className="w-full h-48 rounded-xl bg-surface-container-low border border-outline-variant flex items-center justify-center">
              <Icon name="person" size={48} className="text-on-surface-variant" />
            </div>
            <h2 className="font-headline-lg text-on-surface uppercase">DRIVEN BY CODE, GROUNDED IN PURPOSE.</h2>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              My journey in software engineering is defined by continuous curiosity and rigorous discipline. I believe that exceptional code is not merely functional—it is readable, robust, and designed to scale seamlessly. When I'm not writing code or mentoring students, you can find me studying system design patterns, contributing to open-source repositories, or writing about the intersection of AI and web architecture.
            </p>
            <div className="pt-space-sm">
              <a href="#" className="inline-flex items-center gap-space-sm font-headline-sm text-primary hover:underline uppercase">
                <span>READ FULL BIO -&gt;</span>
              </a>
            </div>
          </div>
        </section>

        {/* Section 08 — Latest Journal */}
        <section className="px-margin py-space-xl border-t border-outline-variant flex flex-col gap-space-lg" id="journal">
          <div className="flex flex-col gap-space-xs">
            <div className="flex justify-between items-end">
              <div className="font-code-sm text-on-surface-variant uppercase tracking-widest">
                // SECTION 08 — LATEST JOURNAL
              </div>
              <span className="font-code-sm text-on-surface-variant uppercase">[VIEW ALL ARTICLES]</span>
            </div>
            <h2 className="font-headline-lg text-on-surface uppercase">THOUGHTS &amp; WRITINGS</h2>
          </div>
          <div className="flex flex-col gap-space-md">
            {JOURNAL_ARTICLES.map((article) => (
              <article key={article.title} className="p-space-lg bg-surface-container-low border border-outline-variant rounded-lg flex flex-col gap-space-sm">
                <div className="font-code-sm text-on-surface-variant uppercase">{article.date}</div>
                <h3 className="font-headline-sm text-on-surface">{article.title}</h3>
                <p className="font-body-sm text-on-surface-variant">{article.excerpt}</p>
                <a href="#" className="font-code-sm text-primary font-semibold uppercase hover:underline pt-space-xs">
                  READ ARTICLE -&gt;
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Section 09 — Contact CTA */}
        <section className="px-margin py-space-xl border-t border-outline-variant flex flex-col gap-space-lg" id="contact">
          <div className="font-code-sm text-on-surface-variant uppercase tracking-widest">
            // SECTION 09 — CONTACT CTA
          </div>
          <h2 className="font-headline-lg text-on-surface uppercase">LET'S BUILD SOMETHING EXCEPTIONAL TOGETHER.</h2>
          <p className="font-body-md text-on-surface-variant leading-relaxed">
            Currently accepting select freelance contracts, engineering advisory roles, and technical workshops. Let's discuss your next project.
          </p>
          <div className="flex flex-col sm:flex-row gap-space-md pt-space-xs">
            <a href="mailto:abu@example.com" className="px-space-lg py-space-md bg-primary text-on-primary font-headline-sm rounded-lg text-center hover:bg-surface-variant hover:text-on-surface transition-colors uppercase tracking-tight">
              ABU@EXAMPLE.COM
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="px-space-lg py-space-md border border-outline text-on-surface font-headline-sm rounded-lg text-center hover:bg-primary hover:text-on-primary transition-colors uppercase tracking-tight">
              CONNECT ON LINKEDIN
            </a>
          </div>
        </section>

        {/* Section 10 — Project Enquiry */}
        <section className="px-margin py-space-xl border-t border-outline-variant flex flex-col gap-space-lg" id="enquiry">
          <div className="flex flex-col gap-space-xs">
            <div className="flex justify-between items-end">
              <div className="font-code-sm text-on-surface-variant uppercase tracking-widest">
                // SECTION 10 — PROJECT ENQUIRY
              </div>
              <span className="font-code-sm text-on-surface-variant uppercase">DIRECT LINE // AVAILABLE Q4 / Q1</span>
            </div>
            <h2 className="font-headline-lg text-on-surface uppercase">PROJECT TRANSMISSION</h2>
          </div>
          <form className="flex flex-col gap-space-md" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-space-xs">
              <label className="font-code-sm text-on-surface-variant uppercase">YOUR NAME</label>
              <input id="enquiry-name" placeholder="Jane Doe" type="text" required className="p-space-md bg-surface-container-low border border-outline-variant rounded-lg font-body-md text-on-surface focus:border-primary outline-none" />
            </div>
            <div className="flex flex-col gap-space-xs">
              <label className="font-code-sm text-on-surface-variant uppercase">EMAIL ADDRESS</label>
              <input id="enquiry-email" placeholder="jane@example.com" type="email" required className="p-space-md bg-surface-container-low border border-outline-variant rounded-lg font-body-md text-on-surface focus:border-primary outline-none" />
            </div>
            <div className="flex flex-col gap-space-xs">
              <label className="font-code-sm text-on-surface-variant uppercase">PROJECT DETAILS</label>
              <textarea id="enquiry-details" placeholder="Tell me about your timeline and technical scope..." rows="5" required className="p-space-md bg-surface-container-low border border-outline-variant rounded-lg font-body-md text-on-surface focus:border-primary outline-none" />
            </div>
            <div className="flex justify-start pt-space-sm">
              <button type="submit" className="px-space-xl py-space-md bg-primary text-on-primary font-headline-sm rounded-lg hover:bg-surface-variant hover:text-on-surface transition-colors uppercase tracking-tight border border-primary flex items-center gap-space-sm">
                <span>SEND TRANSMISSION</span>
                <Icon name="arrow_forward" size={16} />
              </button>
            </div>
          </form>
        </section>
      </main>

      <footer className="w-full bg-[#FFFFFF] border-t border-[#E5E5E5] text-[#000000] px-margin py-space-xl">
        <div className="max-w-7xl mx-auto flex flex-col gap-space-lg">
          <div className="flex flex-col">
            <div className="font-serif text-[18px] font-bold text-black mb-1">Abu Fazal</div>
            <div className="text-[11px] uppercase tracking-wider font-mono text-[#666666] mb-2">
              FULL STACK DEVELOPER | MERN STACK DEVELOPER | TECH EDUCATOR
            </div>
            <p className="text-[12px] text-[#666666] leading-relaxed mb-3 max-w-xl">
              Building digital experiences through web development, creative problem-solving and technology education.
            </p>
            <div className="text-[10px] font-mono text-[#888888] mb-6 tracking-wide">
              NEW DELHI, INDIA • AVAILABLE FOR SELECT CONTRACTS
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-lg pt-space-sm border-t border-[#E5E5E5]">
            <div className="flex flex-col">
              <span className="text-[11px] font-mono font-semibold text-black uppercase mb-3">QUICK LINKS</span>
              <div className="flex flex-col gap-2 text-[12px] text-[#666666]">
                <Link to="/" className="hover:text-black transition-colors">Home</Link>
                <Link to="/about" className="hover:text-black transition-colors">About</Link>
                <Link to="/work" className="hover:text-black transition-colors">Work / Projects</Link>
                <Link to="/journal" className="hover:text-black transition-colors">Journal</Link>
                <Link to="/contact" className="hover:text-black transition-colors">Contact</Link>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-mono font-semibold text-black uppercase mb-3">NETWORK &amp; PROFILES</span>
              <div className="flex flex-col gap-2 text-[12px] text-[#666666]">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors inline-flex items-center gap-2">
                  <span>GitHub</span>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors inline-flex items-center gap-2">
                  <span>LinkedIn</span>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors inline-flex items-center gap-2">
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

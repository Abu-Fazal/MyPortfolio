import React from "react";
import { Link } from "react-router-dom";
import { Icon } from "../../../design-system/atoms/Icon.jsx";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-surface text-on-surface">
      <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md border-b border-outline-variant">
        <div className="h-16 max-w-7xl mx-auto px-margin flex items-center justify-between">
          <Link to="/" className="font-headline-sm tracking-tight text-primary font-semibold">
            Abu Fazal
          </Link>
          <nav className="hidden md:flex items-center gap-space-lg">
            <Link to="/" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/about" className="transition-colors bg-primary text-on-primary font-semibold px-space-sm py-space-xs rounded">
              About
            </Link>
            <Link to="/work" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">
              Work
            </Link>
            <Link to="/journal" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">
              Journal
            </Link>
            <Link to="/contact" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">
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
                className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary hover:bg-surface-variant hover:text-on-surface transition-colors"
              >
                <Icon name="person" size={18} className="text-on-primary" />
              </button>
              <div className="hidden group-hover:block hover:block absolute right-0 mt-space-sm w-48 bg-surface-container-lowest border border-outline-variant rounded shadow-lg p-space-sm z-50">
                <div className="px-space-sm py-space-xs font-code-sm text-on-surface">
                  Profile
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
        {/* About Hero */}
        <section className="w-full px-margin pt-space-xl pb-space-lg max-w-7xl mx-auto border-b border-outline-variant">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-space-lg">
            <div className="max-w-3xl">
              <div className="font-code-sm uppercase tracking-widest text-on-surface-variant mb-space-sm">
                ABOUT ARCHITECTURE // ABU FAZAL
              </div>
              <h1 className="font-display-xl text-primary tracking-tighter">
                Senior Full-Stack Engineer &amp; Technical Educator.
              </h1>
            </div>
            <div className="font-code-md text-on-surface-variant max-w-xs text-right hidden md:block">
              <span className="block">[SYS.LOC] NEW DELHI, INDIA</span>
              <span className="block">[STATUS] AVAILABLE FOR SELECT CONTRACTS</span>
            </div>
          </div>
        </section>

        {/* Personal Introduction & Photo Mosaic */}
        <section className="w-full px-margin py-space-xl max-w-7xl mx-auto border-b border-outline-variant">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-space-lg items-center">
            <div className="md:col-span-5 flex flex-col gap-space-md">
              <div className="font-code-sm text-on-surface-variant">
                01 // PERSONAL INTRODUCTION
              </div>
              <h2 className="font-headline-lg text-primary">
                Building resilient digital infrastructure with meticulous attention to form and function.
              </h2>
              <p className="font-body-lg text-on-surface-variant">
                I am Abu Fazal, an engineer bridging the gap between uncompromising software architecture and thoughtful editorial design. My work spans enterprise-grade full-stack applications, high-performance web systems, and mentoring the next generation of developers at Jamia Academy.
              </p>
              <div className="flex gap-space-md mt-space-sm">
                <a href="#contact" className="bg-primary text-on-primary px-space-lg py-space-md font-headline-sm hover:bg-surface-variant hover:text-on-surface transition-colors inline-flex items-center gap-space-sm">
                  <span>Get in Touch</span>
                  <Icon name="arrow_forward" size={18} />
                </a>
              </div>
            </div>
            <div className="md:col-span-7 grid grid-cols-2 gap-space-md">
              <div className="aspect-[4/5] bg-cover bg-center rounded-lg border border-outline-variant" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDMEF38V27XM0gnH19g_M5ZEtwOjQpHntSfQ_zPjMV9KfOhmQpYQ-CiPLKUBkOeSco_9iXyVF4TwbxS5RH6NcEglGVY6WXrlOda4MmjmVnUTS4nUcJ0qMoVCilD83So2iz_FX4HSpfHwPk6FTSjZgNSSNXVejX9jgPlHrRK_ZCkQOzqdBb1oaKWMuB3C7pecCvKT24tE65be3BSAFYibAirhbstFdhclvAdQdO4sT8')" }}></div>
              <div className="aspect-[4/5] bg-cover bg-center rounded-lg border border-outline-variant mt-space-xl" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCV4P3_aOGTGtuXbUm4_w3VOaqTaeUqmPL1JjqnQp-7YRK_ZM-jXwk1p8tyO74UO7qw3xkU_PP-wxwasA2XiPo4-xBAsdYNwp9ekY2ml15swMvIWfOnl7Iux1UdGXc3mtRTi1BR46iiNFd668JDI6AlvuFHSQzCXxiYl5G4i7QzPAoBqQmeHn1dm3kbiXVT_ci7PnaWId1U3wCg8m30bDwCSoPVy1yJrMATEvCuT4c')" }}></div>
            </div>
          </div>
        </section>

        {/* Who I Am & Development Focus */}
        <section className="w-full px-margin py-space-xl max-w-7xl mx-auto border-b border-outline-variant">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-space-xl">
            <div>
              <div className="font-code-sm text-on-surface-variant mb-space-sm">
                02 // CORE PILLARS
              </div>
              <h2 className="font-headline-lg text-primary">Who I Am &amp; Focus Areas</h2>
            </div>
            <div className="font-code-md text-on-surface-variant">
              [MANIFESTO] SIMPLICITY IS THE ULTIMATE SOPHISTICATION
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            <div className="bg-surface-container-low border border-outline-variant p-space-lg flex flex-col justify-between rounded-lg">
              <div>
                <div className="font-code-sm text-on-surface-variant mb-space-md">PILLAR_01</div>
                <h3 className="font-headline-md text-primary mb-space-sm">Full-Stack Architecture</h3>
                <p className="font-body-md text-on-surface-variant">
                  Architecting robust, scalable web systems from database schema design to pixel-perfect client interfaces. Expertise in React, Next.js, Node.js, and high-throughput PostgreSQL databases.
                </p>
              </div>
              <div className="mt-space-xl font-code-sm text-primary flex items-center gap-space-xs">
                <Icon name="code" size={16} />
                <span>Scalable Systems</span>
              </div>
            </div>
            <div className="bg-surface-container-low border border-outline-variant p-space-lg flex flex-col justify-between rounded-lg">
              <div>
                <div className="font-code-sm text-on-surface-variant mb-space-md">PILLAR_02</div>
                <h3 className="font-headline-md text-primary mb-space-sm">Freelance Builder</h3>
                <p className="font-body-md text-on-surface-variant">
                  Partnering with ambitious startups and enterprises to ship production-ready products rapidly. Focusing on clean codebases, robust CI/CD pipelines, and exceptional user experiences.
                </p>
              </div>
              <div className="mt-space-xl font-code-sm text-primary flex items-center gap-space-xs">
                <Icon name="bolt" size={16} />
                <span>Rapid Delivery</span>
              </div>
            </div>
            <div className="bg-surface-container-low border border-outline-variant p-space-lg flex flex-col justify-between rounded-lg">
              <div>
                <div className="font-code-sm text-on-surface-variant mb-space-md">PILLAR_03</div>
                <h3 className="font-headline-md text-primary mb-space-sm">Technical Educator</h3>
                <p className="font-body-md text-on-surface-variant">
                  Demystifying advanced software concepts for developers globally. Conducting workshops, authoring technical deep-dives, and leading instruction at Jamia Academy.
                </p>
              </div>
              <div className="mt-space-xl font-code-sm text-primary flex items-center gap-space-xs">
                <Icon name="school" size={16} />
                <span>Mentorship &amp; Growth</span>
              </div>
            </div>
          </div>
        </section>

        {/* Teaching Experience — Jamia Academy */}
        <section className="w-full px-margin py-space-xl max-w-7xl mx-auto border-b border-outline-variant">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-space-lg">
            <div className="md:col-span-4">
              <div className="font-code-sm text-on-surface-variant mb-space-sm">
                03 // PEDAGOGY
              </div>
              <h2 className="font-headline-lg text-primary">Jamia Academy Experience</h2>
              <p className="font-body-md text-on-surface-variant mt-space-md">
                Shaping the engineering mindset of aspiring developers through structured curriculum design, live code reviews, and architectural masterclasses.
              </p>
            </div>
            <div className="md:col-span-8 flex flex-col gap-space-md">
              <div className="border border-outline-variant p-space-lg bg-surface-container-lowest rounded-lg">
                <div className="flex justify-between items-start mb-space-sm">
                  <div>
                    <h3 className="font-headline-sm text-primary">Lead Technical Instructor</h3>
                    <div className="font-code-sm text-on-surface-variant">Jamia Academy // New Delhi</div>
                  </div>
                  <div className="font-code-sm bg-surface-variant px-space-sm py-space-xs rounded">
                    2021 — PRESENT
                  </div>
                </div>
                <p className="font-body-md text-on-surface-variant mt-space-md">
                  Designed and executed comprehensive full-stack development bootcamps covering modern JavaScript, system design, data structures, and enterprise software engineering practices. Mentored over 300+ students to successful placements in tech roles.
                </p>
                <div className="flex flex-wrap gap-space-sm mt-space-lg">
                  <span className="font-code-sm border border-outline-variant px-space-sm py-space-xs rounded">Curriculum Design</span>
                  <span className="font-code-sm border border-outline-variant px-space-sm py-space-xs rounded">System Architecture</span>
                  <span className="font-code-sm border border-outline-variant px-space-sm py-space-xs rounded">Code Reviews</span>
                  <span className="font-code-sm border border-outline-variant px-space-sm py-space-xs rounded">Live Workshops</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills & Technologies */}
        <section className="w-full px-margin py-space-xl max-w-7xl mx-auto border-b border-outline-variant">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-space-xl">
            <div>
              <div className="font-code-sm text-on-surface-variant mb-space-sm">
                04 // STACK MATRIX
              </div>
              <h2 className="font-headline-lg text-primary">Skills &amp; Technologies</h2>
            </div>
            <div className="font-code-md text-on-surface-variant">
              [TOOLING] TESTED &amp; PRODUCTION-PROVEN
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-space-lg">
            <div className="border border-outline-variant p-space-lg rounded-lg">
              <h3 className="font-headline-sm text-primary mb-space-md pb-space-sm border-b border-outline-variant">
                Frontend
              </h3>
              <ul className="flex flex-col gap-space-sm font-code-md text-on-surface-variant">
                <li>TypeScript / JavaScript</li>
                <li>React &amp; Next.js</li>
                <li>Tailwind CSS</li>
                <li>HTML5 / Web APIs</li>
              </ul>
            </div>
            <div className="border border-outline-variant p-space-lg rounded-lg">
              <h3 className="font-headline-sm text-primary mb-space-md pb-space-sm border-b border-outline-variant">
                Backend
              </h3>
              <ul className="flex flex-col gap-space-sm font-code-md text-on-surface-variant">
                <li>Node.js / Express</li>
                <li>Python / FastAPI</li>
                <li>GraphQL &amp; REST APIs</li>
                <li>Microservices</li>
              </ul>
            </div>
            <div className="border border-outline-variant p-space-lg rounded-lg">
              <h3 className="font-headline-sm text-primary mb-space-md pb-space-sm border-b border-outline-variant">
                Database &amp; Infra
              </h3>
              <ul className="flex flex-col gap-space-sm font-code-md text-on-surface-variant">
                <li>PostgreSQL / Prisma</li>
                <li>Redis / Caching</li>
                <li>Docker &amp; Kubernetes</li>
                <li>AWS / Vercel / CI/CD</li>
              </ul>
            </div>
            <div className="border border-outline-variant p-space-lg rounded-lg">
              <h3 className="font-headline-sm text-primary mb-space-md pb-space-sm border-b border-outline-variant">
                Methodologies
              </h3>
              <ul className="flex flex-col gap-space-sm font-code-md text-on-surface-variant">
                <li>Clean Architecture</li>
                <li>Test-Driven Development</li>
                <li>Performance Optimization</li>
                <li>Technical Writing</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Development Philosophy */}
        <section className="w-full px-margin py-space-xl max-w-7xl mx-auto border-b border-outline-variant">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-space-lg items-center">
            <div className="md:col-span-6">
              <div className="font-code-sm text-on-surface-variant mb-space-sm">
                05 // ETHOS
              </div>
              <h2 className="font-headline-lg text-primary mb-space-md">Development Philosophy</h2>
              <p className="font-body-lg text-on-surface-variant mb-space-md">
                Great software is not merely about making things work; it is about crafting systems that remain maintainable, understandable, and robust as they scale.
              </p>
              <p className="font-body-md text-on-surface-variant">
                I advocate for strict typing, minimal dependencies, relentless performance auditing, and codebases designed with empathy for the next engineer who reads them.
              </p>
            </div>
            <div className="md:col-span-6 bg-primary text-on-primary p-space-xl rounded-lg flex flex-col justify-between">
              <div className="font-code-sm tracking-widest text-on-primary-container mb-space-lg">
                QUOTE // ARCHITECTURAL STANCE
              </div>
              <blockquote className="font-headline-md italic mb-space-xl">
                “Simplicity is prerequisite for reliability. Strip away the superfluous until only the absolute necessary architecture remains.”
              </blockquote>
              <div className="font-code-sm">— Abu Fazal</div>
            </div>
          </div>
        </section>

        {/* Learning & Growth */}
        <section className="w-full px-margin py-space-xl max-w-7xl mx-auto border-b border-outline-variant">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-space-xl">
            <div>
              <div className="font-code-sm text-on-surface-variant mb-space-sm">
                06 // CONTINUOUS EVOLUTION
              </div>
              <h2 className="font-headline-lg text-primary">Learning &amp; Growth</h2>
            </div>
            <div className="font-code-md text-on-surface-variant">
              [R&amp;D] EXPLORING SYSTEM FRONTIERS
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            <div className="border border-outline-variant p-space-lg rounded-lg bg-surface-container-low">
              <div className="font-code-sm text-on-surface-variant mb-space-sm">CURRENT FOCUS</div>
              <h3 className="font-headline-sm text-primary mb-space-sm">Distributed Systems</h3>
              <p className="font-body-md text-on-surface-variant">
                Deep diving into consensus algorithms, event-driven architectures, and high-availability database replication strategies.
              </p>
            </div>
            <div className="border border-outline-variant p-space-lg rounded-lg bg-surface-container-low">
              <div className="font-code-sm text-on-surface-variant mb-space-sm">EXPLORATION</div>
              <h3 className="font-headline-sm text-primary mb-space-sm">Rust &amp; WebAssembly</h3>
              <p className="font-body-md text-on-surface-variant">
                Building memory-safe systems components and exploring client-side compute acceleration using Rust compiled to Wasm.
              </p>
            </div>
            <div className="border border-outline-variant p-space-lg rounded-lg bg-surface-container-low">
              <div className="font-code-sm text-on-surface-variant mb-space-sm">COMMUNITY</div>
              <h3 className="font-headline-sm text-primary mb-space-sm">Open Source Mentorship</h3>
              <p className="font-body-md text-on-surface-variant">
                Contributing to tooling ecosystems and guiding junior developers through first-time open source pull requests.
              </p>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="w-full px-margin py-space-2xl max-w-7xl mx-auto text-center" id="contact">
          <div className="max-w-2xl mx-auto flex flex-col items-center">
            <div className="font-code-sm text-on-surface-variant mb-space-sm">
              07 // INITIATE DIALOGUE
            </div>
            <h2 className="font-display-lg text-primary mb-space-md">
              Let's build something exceptional together.
            </h2>
            <p className="font-body-lg text-on-surface-variant mb-space-xl">
              Whether you have a complex engineering challenge, need freelance development leadership, or want to discuss technical education.
            </p>
            <a href="mailto:abu.fazal@example.com" className="bg-primary text-on-primary px-space-xl py-space-md font-headline-sm hover:bg-surface-variant hover:text-on-surface transition-colors inline-flex items-center gap-space-sm">
              <span>abu.fazal@example.com</span>
              <Icon name="mail" size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer className="w-full bg-surface-container-lowest border-t border-outline-variant py-space-xl px-margin">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-space-lg mb-space-xl">
            <div className="md:col-span-5 flex flex-col gap-space-sm">
              <h3 className="font-headline-lg text-primary font-semibold">Abu Fazal</h3>
              <p className="font-code-sm uppercase tracking-widest text-on-surface-variant">
                FULL STACK DEVELOPER | MERN STACK DEVELOPER | TECH EDUCATOR
              </p>
              <p className="font-body-md text-on-surface-variant max-w-sm mt-space-xs">
                Building digital experiences through web development, creative problem-solving and technology education.
              </p>
              <div className="flex items-center gap-space-xs font-code-sm text-on-surface-variant mt-space-sm">
                <span className="w-2 h-2 rounded-full bg-primary inline-block" />
                <span>NEW DELHI, INDIA • AVAILABLE FOR SELECT CONTRACTS</span>
              </div>
            </div>
            <div className="md:col-span-2 flex flex-col gap-space-sm">
              <h4 className="font-code-sm uppercase tracking-widest text-primary font-semibold mb-space-xs">
                QUICK LINKS
              </h4>
              <ul className="flex flex-col gap-space-xs font-body-md text-on-surface-variant">
                <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-primary transition-colors">About</Link></li>
                <li><Link to="/work" className="hover:text-primary transition-colors">Work / Projects</Link></li>
                <li><Link to="/journal" className="hover:text-primary transition-colors">Journal</Link></li>
                <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div className="md:col-span-2 flex flex-col gap-space-sm">
              <h4 className="font-code-sm uppercase tracking-widest text-primary font-semibold mb-space-xs">
                NETWORK &amp; PROFILES
              </h4>
              <ul className="flex flex-col gap-space-xs font-body-md text-on-surface-variant">
                <li>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors inline-flex items-center gap-1">
                    GitHub <Icon name="arrow_right" size={14} />
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors inline-flex items-center gap-1">
                    LinkedIn <Icon name="arrow_right" size={14} />
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center text-body-sm text-on-surface-variant gap-space-sm pt-space-lg border-t border-outline-variant">
            <span>© 2024 Editorial Architecture. All rights reserved.</span>
            <div className="flex gap-space-md text-code-sm uppercase tracking-wider">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary underline transition-colors">
                GitHub
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary underline transition-colors">
                LinkedIn
              </a>
              <a href="#" target="_blank" className="hover:text-primary underline transition-colors">
                Instagram
              </a>
              <a href="#" className="hover:text-primary underline transition-colors">
                Back to Top
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

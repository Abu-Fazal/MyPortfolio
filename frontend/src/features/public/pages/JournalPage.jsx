import React from "react";
import { Link } from "react-router-dom";
import { Icon } from "../../../design-system/atoms/Icon.jsx";

const CATEGORIES = [
  { label: "All Articles", value: "all" },
  { label: "Architecture", value: "architecture" },
  { label: "React & Node", value: "react-node" },
  { label: "Career & Freelancing", value: "career-freelancing" },
  { label: "DevOps", value: "devops" }
];

const ARTICLES = [
  {
    slug: "microservices-vs-monolith",
    title: "Microservices vs Monolith: Choosing the Right Path in 2025",
    category: "Architecture",
    date: "Oct 18, 2024",
    readTime: "5 min read",
    excerpt:
      "A pragmatic evaluation of when to break down your monolith and when distributed systems introduce unnecessary complexity.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD1SxW3Mvpg7MK645M52pLJwdXlIUK7-4E84w8Osu1qepkdeIX514rsfcXujnEcukVtV9sN6oXl2Im4pKtB4FLmJ1c02otXRF-2oAQZAdm-dvwUA27jH411N2JwPQYli377ry0-Vj-A3kKDHs6j08vEFWfsFLcuOTZVkvKNHCl2KF_sYy9dH8wnIY3CwyAFC5rZso3AGY2JBU5KgqaNPm2omBq-ptwFY3E0YZUDxQU",
    imageAlt:
      "Abstract code blocks floating over dark metallic background, sharp crisp typography, high contrast monochrome editorial design."
  },
  {
    slug: "react-server-components",
    title: "Mastering React Server Components & Streaming SSR",
    category: "React & Node",
    date: "Oct 12, 2024",
    readTime: "6 min read",
    excerpt:
      "Deep dive into zero-bundle-size components, suspense boundaries, and streaming data effectively in modern web applications.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAOKpqo2XwHBtrTkuNlIaTAQwvRA1vsBTVfCpTeRIppzKKKt1GcQJYyU7rdPdQ7fsKPFE7yhvDg_9sMcjDl9iFBu1_N3mRGs8OrY7zMS6DkSYmTiOO3KAdvC2aDGUDxNb0LUG2benqheJPgvxuWK9KHuAE4tID5kVc34U7MYwRlqEZ-eguugjlOQKRwIYvJOh0uiGMQJX1qcK0oj9u0xchAG7rtu95qFR4gQbbQ_K4",
    imageAlt:
      "Minimalist desk setup with mechanical keyboard, wireframe schematics on screen, monochrome high contrast photography."
  },
  {
    slug: "zero-downtime-deployments",
    title: "Zero-Downtime Deployments with Docker and GitHub Actions",
    category: "DevOps",
    date: "Sep 29, 2024",
    readTime: "4 min read",
    excerpt:
      "Automating CI/CD pipelines for Node.js backends with rolling updates and robust health checks.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAX8-9wD--9KUzQhwE7rtFysXakK00D_f6Lpqsls1tOLNcZMqNmVOQ8obRCZPbOAhBcXiRa8-z6Ml9HunWl-KiZAqSKue1ZJg2SrpZz6zOPL8e6xo6eVyxxu1ETqzwhtZQmdvetXKRj6vUs54BJyYqu0AiGja_UQjNy5qiqQsn-QxDNbJUb068E32Fxw8fkum_jlW2sbfm9P50cmTKCMEUshbSr-xfyrQmgkZ8ftD0",
    imageAlt:
      "Monochrome urban grid map with glowing intersection nodes, abstract data routing, high fashion technical layout."
  },
  {
    slug: "scaling-as-solo-freelancer",
    title: "Scaling as a Solo Freelance Developer: Systems & Contracts",
    category: "Career & Freelancing",
    date: "Sep 15, 2024",
    readTime: "7 min read",
    excerpt:
      "How to transition from hourly billing to value-based pricing, manage client expectations, and automate your workflow.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDiLOuO0-XDmdNDEzKfRZP2qlBi9208UuE_v4Q-jSbPmS9HCvJ-fB83T2xXFDRjhcjFkHeL9gxrmWTmBo1T2OJZqlWzJ6JYutoRD2fCeXxUFQSAh3CKY_JuLz0c3wFJhWd-moDjQV5FMTbadlg3VvkOH80CnTgY0oup9lIo_KOC_1JsVy-m3fglJNQObrDiN1GxmNiLUGp1hm2sMdaij_echZBAVP4BmtumY6nWTpg",
    imageAlt:
      "Minimalist contract and laptop on dark wood table, harsh architectural lighting, black and white editorial photography."
  },
  {
    slug: "optimizing-mongodb-pipelines",
    title: "Optimizing MongoDB Aggregation Pipelines for High Throughput",
    category: "Architecture",
    date: "Sep 02, 2024",
    readTime: "5 min read",
    excerpt:
      "Techniques for indexing, stage ordering, and memory management to process millions of documents without hitting limits.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBLTUgAzYJ0t4dNlOV0AFNCvyea_-doFOvd3K5isoa9g7qnBHgHKGnuDtYXrQAyv4cbVjgqOhj8U92g-ohSpgmTTBsNkpAc8zSqTF20n1vh9aBIj_Zx5PNt7TL6adUfYJffpb6QVuBu0en0oE_vzioROY3BEdpQQ0-JzZ0fqGjCfRYPTUWauniod_bmkNfoAfnmrr1C2Upf2dmpHiyR6YrZ8edXoDfdi6SA0p-OpQE",
    imageAlt:
      "Complex database query plan visualization rendered in monochrome wireframe graph, clean architectural graphic."
  },
  {
    slug: "state-management-2025",
    title: "State Management in 2025: Context, Zustand, or Server State?",
    category: "React & Node",
    date: "Aug 21, 2024",
    readTime: "4 min read",
    excerpt:
      "A practical breakdown of when to reach for global client state vs server caches like TanStack Query.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAZYk9jt8LALz0WcpxEwmJ2K4w4rttMdG44vaX0-C7EkKGatuYA6YeRT14lA_k88tA0nHWWUigdACnqi480OH_T8Zn4doskgVHhANxs0Refr4fwXJpBjXoI4bcJWjXVeHxWWoGdyQDYwPQ6tvclkY34bGIxkdMTuB2fnKVnGqrgNKNnpLabGKnsY4_xPBrfICqwJaYbTWPSQm8WcfdPYlX5jMENgDk2f9EyHGsvLaw",
    imageAlt:
      "Abstract geometric art representing clean code principles, strict grids, and high contrast typography."
  }
];

export default function JournalPage() {
  return (
    <div className="flex flex-col min-h-screen bg-surface text-on-surface">
      <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md border-b border-outline-variant">
        <div className="h-16 max-w-7xl mx-auto px-margin flex items-center justify-between">
          <Link to="/" className="font-headline-sm tracking-tight text-primary">
            PORTFOLIO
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
            <Link to="/journal" className="transition-colors bg-primary text-on-primary font-semibold">
              Journal
            </Link>
            <Link to="/contact" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">
              Contact
            </Link>
            <Link to="/login" className="text-body-md text-on-surface-variant hover:text-primary transition-colors">
              Login
            </Link>
          </nav>
          <div className="flex items-center gap-space-md">
            <button
              aria-label="Toggle Theme"
              className="w-8 h-8 rounded-full border border-outline flex items-center justify-center hover:bg-surface-variant text-on-surface transition-colors"
            >
              <Icon name="dark_mode" size={16} />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Icon name="person" size={18} className="text-on-primary" />
            </div>
          </div>
        </div>
      </header>

      <main className="pt-16">
        <div className="flex flex-col w-full bg-surface text-on-surface">
          {/* Journal Hero */}
          <section className="w-full max-w-7xl mx-auto px-margin pt-space-xl pb-space-lg flex flex-col items-start border-b border-outline-variant">
            <div className="flex items-center gap-space-sm mb-space-sm">
              <span className="w-2 h-2 bg-primary" />
              <span className="font-code-sm uppercase tracking-wider text-on-surface-variant">Journal</span>
            </div>
            <h1 className="font-display-lg text-primary mb-space-md max-w-3xl">
              Thoughts, Insights &amp; Ideas
            </h1>
            <p className="font-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
              A curated collection of technical explorations, architectural deep-dives, developer experiences, and learnings from building production-grade web applications.
            </p>
          </section>

          {/* Category Navigation, Search and Filters */}
          <section className="w-full max-w-7xl mx-auto px-margin pb-space-lg">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-space-md pb-space-lg border-b border-outline-variant">
              <div className="flex flex-wrap items-center gap-space-sm">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.value}
                    className={`px-space-md py-2 rounded-full font-code-sm uppercase tracking-wider transition-colors ${
                      cat.value === "all"
                        ? "bg-primary text-on-primary"
                        : "bg-surface-container hover:bg-surface-variant text-on-surface"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-space-md w-full lg:w-auto">
                <div className="relative flex-1 lg:w-64">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-outline">
                    <Icon name="search" size={18} />
                  </span>
                  <input
                    placeholder="Search articles..."
                    type="text"
                    className="w-full pl-10 pr-space-md py-2 bg-surface border border-outline-variant rounded text-body-md text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <select className="px-space-md py-2 bg-surface border border-outline-variant rounded font-code-sm text-on-surface focus:outline-none focus:border-primary">
                  <option>Sort: Latest</option>
                  <option>Sort: Oldest</option>
                </select>
              </div>
            </div>
          </section>

          {/* All Articles Grid */}
          <section className="w-full max-w-7xl mx-auto px-margin py-space-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
              {ARTICLES.map((article) => (
                <article
                  key={article.slug}
                  className="flex flex-col justify-between bg-surface-container-low rounded-lg overflow-hidden border border-outline-variant hover:border-outline transition-colors group"
                >
                  <div>
                    <div className="h-48 w-full overflow-hidden relative">
                      <div className="bg-cover bg-center w-full h-full group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: `url(${article.image})` }}></div>
                      <span className="absolute top-3 left-3 bg-surface text-primary px-space-xs py-0.5 font-code-sm uppercase tracking-wider rounded border border-outline-variant">
                        {article.category}
                      </span>
                    </div>
                    <div className="p-space-md space-y-space-sm">
                      <div className="flex items-center gap-space-sm font-code-sm text-on-surface-variant">
                        <span>{article.date}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-headline-sm text-primary group-hover:underline">
                        {article.title}
                      </h3>
                      <p className="font-body-sm text-on-surface-variant line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="p-space-md pt-0">
                    <a href={`/journal/${article.slug}`} className="inline-flex items-center gap-space-xs font-code-sm text-primary font-semibold hover:underline">
                      Read Article
                      <Icon name="arrow_forward" size={14} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Pagination */}
          <section className="w-full max-w-7xl mx-auto px-margin py-space-lg flex justify-center items-center">
            <nav className="flex items-center gap-space-sm">
              <button className="px-space-md py-2 rounded border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary transition-colors font-code-sm disabled:opacity-50" disabled>
                Previous
              </button>
              <button className="w-10 h-10 rounded bg-primary text-on-primary font-code-sm flex items-center justify-center font-semibold">
                1
              </button>
              <button className="w-10 h-10 rounded border border-outline-variant hover:border-primary text-on-surface font-code-sm flex items-center justify-center transition-colors">
                2
              </button>
              <button className="w-10 h-10 rounded border border-outline-variant hover:border-primary text-on-surface font-code-sm flex items-center justify-center transition-colors">
                3
              </button>
              <button className="px-space-md py-2 rounded border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-colors font-code-sm">
                Next
              </button>
            </nav>
          </section>

          {/* Newsletter Subscription Box */}
          <section className="w-full max-w-7xl mx-auto px-margin py-space-xl">
            <div className="bg-primary text-on-primary p-space-2xl rounded-xl flex flex-col md:flex-row justify-between items-center gap-space-xl">
              <div className="space-y-space-sm max-w-xl">
                <div className="font-code-sm uppercase tracking-wider text-on-primary-container">Newsletter</div>
                <h2 className="font-headline-lg text-on-primary">Get engineering insights delivered directly.</h2>
                <p className="font-body-md text-on-primary-container">
                  No spam, just deep technical articles, architectural patterns, and production learnings bi-weekly.
                </p>
              </div>
              <form className="flex flex-col sm:flex-row gap-space-sm w-full md:w-auto">
                <input
                  placeholder="Enter your email address"
                  type="email"
                  className="px-space-md py-3 bg-surface-container text-on-surface rounded font-body-md w-full sm:w-80 focus:outline-none"
                />
                <button className="px-space-lg py-3 bg-surface text-primary font-code-sm uppercase tracking-wider rounded font-semibold hover:bg-surface-variant transition-colors whitespace-nowrap" type="submit">
                  Subscribe
                </button>
              </form>
            </div>
          </section>
        </div>
      </main>

      <footer className="w-full bg-surface-container-low border-t border-outline-variant py-space-xl">
        <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-lg">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-space-lg border-b border-outline-variant gap-space-md">
            <div>
              <div className="font-headline-sm tracking-tight text-primary uppercase">Abu Fazal</div>
              <div className="text-code-sm text-on-surface-variant uppercase tracking-wider">
                Full Stack Developer • MERN Architect • Freelance Builder
              </div>
            </div>
            <div className="flex flex-wrap gap-space-md text-body-sm">
              <Link to="/" className="hover:text-primary transition-colors text-on-surface">Home</Link>
              <Link to="/about" className="hover:text-primary transition-colors text-on-surface-variant">About</Link>
              <Link to="/work" className="hover:text-primary transition-colors text-on-surface-variant">Work</Link>
              <Link to="/journal" className="hover:text-primary transition-colors text-on-surface-variant">Journal</Link>
              <Link to="/contact" className="hover:text-primary transition-colors text-on-surface-variant">Contact</Link>
              <Link to="/login" className="hover:text-primary transition-colors text-on-surface-variant">Login</Link>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center text-body-sm text-on-surface-variant gap-space-sm">
            <span>© 2024 Editorial Architecture. All rights reserved.</span>
            <div className="flex gap-space-md text-code-sm uppercase tracking-wider">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-on-surface underline transition-colors">GitHub</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-on-surface underline transition-colors">LinkedIn</a>
              <a href="#" target="_blank" className="hover:text-on-surface underline transition-colors">Instagram</a>
              <a href="#" className="hover:text-on-surface underline transition-colors">Back to Top</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ElasticDivider } from "../../../design-system/atoms/Divider.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { ParticleHeading } from "../../../design-system/atoms/TechText.jsx";

const CATEGORIES = [
  { label: "All Articles", value: "all" },
  { label: "Architecture", value: "Architecture" },
  { label: "React & Node", value: "React & Node" },
  { label: "Career & Freelancing", value: "Career & Freelancing" },
  { label: "DevOps", value: "DevOps" }
];

export function toArticleSlug(value = "") {
  return String(value)
    .toLowerCase()
    .trim()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const ARTICLES = [
  {
    slug: "microservices-vs-monolith",
    title: "Microservices vs Monolith: Choosing the Right Path in 2025",
    category: "Architecture",
    date: "Oct 18, 2024",
    dateValue: "2024-10-18",
    readTime: "5 min read",
    excerpt: "A pragmatic evaluation of when to break down your monolith and when distributed systems introduce unnecessary complexity.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1SxW3Mvpg7MK645M52pLJwdXlIUK7-4E84w8Osu1qepkdeIX514rsfcXujnEcukVtV9sN6oXl2Im4pKtB4FLmJ1c02otXRF-2oAQZAdm-dvwUA27jH411N2JwPQYli377ry0-Vj-A3kKDHs6j08vEFWfsFLcuOTZVkvKNHCl2KF_sYy9dH8wnIY3CwyAFC5rZso3AGY2JBU5KgqaNPm2omBq-ptwFY3E0YZUDxQU",
    mobileImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Laptop screen displaying code for a microservices architecture article",
    content: `
      <h2>Why This Choice Still Matters</h2>
      <p>Every growing product eventually hits an architectural crossroads: keep refining a well-structured monolith or split capabilities into independent microservices. The right answer depends far more on team size, deployment maturity, and failure tolerance than on industry hype.</p>
      <h2>When a Modular Monolith Wins</h2>
      <p>A modular monolith gives you clear domain boundaries inside a single codebase and deployment pipeline. You get fast local development, simple transactional integrity, and straightforward debugging without paying the network tax.</p>
      <ul>
        <li>Early-stage products iterating rapidly on core features</li>
        <li>Small engineering teams without dedicated platform operations</li>
        <li>Workloads where ACID transactions across domains are critical</li>
      </ul>
      <h2>When Microservices Make Sense</h2>
      <p>Splitting a service pays off when a specific boundary has genuinely independent scaling requirements, distinct compliance rules, or separate release cadences owned by autonomous teams.</p>
      <blockquote>Start modular, measure bottlenecks in production, and extract services only when the operational trade-off is justified by real constraints.</blockquote>
      <h2>Practical Migration Checklist</h2>
      <h3>1. Establish Observability First</h3>
      <p>Before extracting any service, ensure structured logging, request tracing, and health checks are reliable across your system.</p>
      <h3>2. Own Data Boundaries Cleanly</h3>
      <p>Shared databases between services erase most benefits of independence. Define explicit API contracts and ownership from day one.</p>
    `
  },
  {
    slug: "react-server-components",
    title: "Mastering React Server Components & Streaming SSR",
    category: "React & Node",
    date: "Oct 12, 2024",
    dateValue: "2024-10-12",
    readTime: "6 min read",
    excerpt: "Deep dive into zero-bundle-size components, suspense boundaries, and streaming data effectively in modern web applications.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOKpqo2XwHBtrTkuNlIaTAQwvRA1vsBTVfCpTeRIppzKKKt1GcQJYyU7rdPdQ7fsKPFE7yhvDg_9sMcjDl9iFBu1_N3mRGs8OrY7zMS6DkSYmTiOO3KAdvC2aDGUDxNb0LUG2benqheJPgvxuWK9KHuAE4tID5kVc34U7MYwRlqEZ-eguugjlOQKRwIYvJOh0uiGMQJX1qcK0oj9u0xchAG7rtu95qFR4gQbbQ_K4",
    mobileImage: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
    imageAlt: "UX wireframe sketch illustrating React interface components",
    content: `
      <h2>Understanding React Server Components</h2>
      <p>React Server Components (RSC) move rendering and heavy data-fetching logic onto the server while sending only the serialized UI output to the browser. Heavy dependencies used strictly for formatting, markdown parsing, or database queries stay completely out of the client bundle.</p>
      <h2>Pairing Server Components with Client Interactivity</h2>
      <p>Not every component needs browser state. Keeping layout shells, content sections, and data loaders on the server lets you isolate interactivity inside focused leaf components.</p>
      <ul>
        <li>Fetch data directly closer to its source without waterfall chains</li>
        <li>Keep bundle sizes lean as application complexity grows</li>
        <li>Reserve client bundles for interactive controls, forms, and animations</li>
      </ul>
      <h2>Streaming SSR with Suspense Boundaries</h2>
      <p>Streaming lets the server send critical page structure immediately while slower sections resolve independently inside <code>&lt;Suspense&gt;</code> boundaries. Users see meaningful UI faster instead of staring at a blank screen waiting on the slowest query.</p>
      <h3>Designing Thoughtful Fallbacks</h3>
      <p>Match skeleton dimensions to the final content layout to avoid disruptive layout shifts when streamed chunks arrive.</p>
      <blockquote>The best performance optimization is often shipping less JavaScript to the browser in the first place.</blockquote>
      <h2>Key Takeaways for Production Apps</h2>
      <p>Measure client bundle impact, colocate data fetching with the components that need it, and place suspense boundaries intentionally so fast content never gets blocked by slower secondary panels.</p>
    `
  },
  {
    slug: "zero-downtime-deployments",
    title: "Zero-Downtime Deployments with Docker and GitHub Actions",
    category: "DevOps",
    date: "Sep 29, 2024",
    dateValue: "2024-09-29",
    readTime: "4 min read",
    excerpt: "Automating CI/CD pipelines for Node.js backends with rolling updates and robust health checks.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAX8-9wD--9KUzQhwE7rtFysXakK00D_f6Lpqsls1tOLNcZMqNmVOQ8obRCZPbOAhBcXiRa8-z6Ml9HunWl-KiZAqSKue1ZJg2SrpZz6zOPL8e6xo6eVyxxu1ETqzwhtZQmdvetXKRj6vUs54BJyYqu0AiGja_UQjNy5qiqQsn-QxDNbJUb068E32Fxw8fkum_jlW2sbfm9P50cmTKCMEUshbSr-xfyrQmgkZ8ftD0",
    mobileImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Colorful abstract gradient representing cloud deployment pipelines",
    content: `
      <h2>Building Confidence Into Every Release</h2>
      <p>Shipping frequently only feels safe when deployments never interrupt active users. Combining immutable Docker images, automated CI verification, and reverse-proxy health checks removes downtime from routine releases.</p>
      <h2>Structuring the CI/CD Pipeline</h2>
      <p>A dependable GitHub Actions workflow runs lint checks, automated tests, and production builds before pushing a versioned container image to your registry.</p>
      <ul>
        <li>Pin base images and lock dependency installs for reproducible builds</li>
        <li>Expose a lightweight <code>/api/health</code> endpoint that verifies service readiness</li>
        <li>Wait for the new container to pass health checks before shifting traffic</li>
      </ul>
      <h2>Graceful Shutdown in Node.js</h2>
      <p>Listen for <code>SIGTERM</code> so your server stops accepting new requests, lets in-flight requests finish, and cleanly closes database connections before exiting.</p>
      <blockquote>Zero-downtime deployment is less about fancy tooling and more about predictable health checks and graceful shutdowns.</blockquote>
    `
  },
  {
    slug: "scaling-as-solo-freelancer",
    title: "Scaling as a Solo Freelance Developer: Systems & Contracts",
    category: "Career & Freelancing",
    date: "Sep 15, 2024",
    dateValue: "2024-09-15",
    readTime: "7 min read",
    excerpt: "How to transition from hourly billing to value-based pricing, manage client expectations, and automate your workflow.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDiLOuO0-XDmdNDEzKfRZP2qlBi9208UuE_v4Q-jSbPmS9HCvJ-fB83T2xXFDRjhcjFkHeL9gxrmWTmBo1T2OJZqlWzJ6JYutoRD2fCeXxUFQSAh3CKY_JuLz0c3wFJhWd-moDjQV5FMTbadlg3VvkOH80CnTgY0oup9lIo_KOC_1JsVy-m3fglJNQObrDiN1GxmNiLUGp1hm2sMdaij_echZBAVP4BmtumY6nWTpg",
    mobileImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Developer working at a laptop on a bright desk",
    content: `
      <h2>Moving Beyond Trading Hours for Money</h2>
      <p>As a solo developer, your calendar has a hard ceiling. Sustainable growth comes from repeatable discovery systems, clear project scoping, and pricing anchored to business outcomes rather than raw hours logged.</p>
      <h2>Writing Clear Scope &amp; Contracts</h2>
      <p>Most client friction starts from ambiguity. Define deliverables, revision limits, milestone payment dates, and ownership terms in plain language before writing the first line of code.</p>
      <ul>
        <li>Separate discovery and architecture from full implementation</li>
        <li>Document out-of-scope requests with quick change-order estimates</li>
        <li>Share predictable weekly progress updates to build lasting trust</li>
      </ul>
      <h2>Automating Your Admin Work</h2>
      <p>Reuse starter templates for proposals, onboarding checklists, and invoices so the majority of your weekly energy stays focused on engineering and client communication.</p>
    `
  },
  {
    slug: "optimizing-mongodb-pipelines",
    title: "Optimizing MongoDB Aggregation Pipelines for High Throughput",
    category: "Architecture",
    date: "Sep 02, 2024",
    dateValue: "2024-09-02",
    readTime: "5 min read",
    excerpt: "Techniques for indexing, stage ordering, and memory management to process millions of documents without hitting limits.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBLTUgAzYJ0t4dNlOV0AFNCvyea_-doFOvd3K5isoa9g7qnBHgHKGnuDtYXrQAyv4cbVjgqOhj8U92g-ohSpgmTTBsNkpAc8zSqTF20n1vh9aBIj_Zx5PNt7TL6adUfYJffpb6QVuBu0en0oE_vzioROY3BEdpQQ0-JzZ0fqGjCfRYPTUWauniod_bmkNfoAfnmrr1C2Upf2dmpHiyR6YrZ8edXoDfdi6SA0p-OpQE",
    mobileImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Server racks representing database performance and scaling",
    content: `
      <h2>Start by Shrinking the Working Set</h2>
      <p>MongoDB aggregation pipelines perform best when early stages discard unnecessary documents and fields. Always place selective <code>$match</code> and <code>$project</code> stages near the front of your pipeline so indexes can do the heavy lifting.</p>
      <h2>Stage Ordering Best Practices</h2>
      <ul>
        <li>Filter with indexed fields using <code>$match</code> before <code>$lookup</code> or <code>$group</code></li>
        <li>Project only the fields downstream stages truly require</li>
        <li>Sort on indexed fields early to avoid in-memory sort caps</li>
      </ul>
      <h2>Inspecting Real Execution Plans</h2>
      <p>Run <code>explain("executionStats")</code> against representative data volumes to spot full collection scans, inefficient lookups, and excessive memory usage before traffic spikes hit production.</p>
      <blockquote>Good indexing turns expensive multi-second aggregations into predictable millisecond queries.</blockquote>
    `
  },
  {
    slug: "state-management-2025",
    title: "State Management in 2025: Context, Zustand, or Server State?",
    category: "React & Node",
    date: "Aug 21, 2024",
    dateValue: "2024-08-21",
    readTime: "4 min read",
    excerpt: "A practical breakdown of when to reach for global client state vs server caches like TanStack Query.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZYk9jt8LALz0WcpxEwmJ2K4w4rttMdG44vaX0-C7EkKGatuYA6YeRT14lA_k88tA0nHWWUigdACnqi480OH_T8Zn4doskgVHhANxs0Refr4fwXJpBjXoI4bcJWjXVeHxWWoGdyQDYwPQ6tvclkY34bGIxkdMTuB2fnKVnGqrgNKNnpLabGKnsY4_xPBrfICqwJaYbTWPSQm8WcfdPYlX5jMENgDk2f9EyHGsvLaw",
    mobileImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Laptop showing a clean digital design article",
    content: `
      <h2>Separate Server State from Client State</h2>
      <p>Most React state complexity disappears once you stop storing remote API data inside global client stores. Server state belongs in a dedicated cache with built-in loading states, deduplication, and invalidation like TanStack Query.</p>
      <h2>Choosing the Right Tool</h2>
      <ul>
        <li><strong>Local state (<code>useState</code>):</strong> UI toggles, draft form values, and component-scoped interactions</li>
        <li><strong>React Context:</strong> Low-frequency app configuration such as theme or current locale</li>
        <li><strong>Zustand:</strong> Shared interactive client state that updates often without unnecessary provider nesting</li>
        <li><strong>TanStack Query:</strong> Remote fetching, caching, background refresh, and mutation synchronization</li>
      </ul>
      <blockquote>The simplest state architecture puts every piece of data in the smallest tool built for its lifecycle.</blockquote>
    `
  }
];

export function findSampleArticleBySlug(slug) {
  const normalized = toArticleSlug(slug);
  if (!normalized) return null;
  const article = ARTICLES.find((item) => toArticleSlug(item.slug || item.title) === normalized);
  if (!article) return null;

  return {
    _id: article.slug,
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    content: article.content,
    publishedAt: article.dateValue,
    createdAt: article.dateValue,
    categoryId: { name: article.category },
    authorId: { name: "Abu Fazal" },
    coverImage: {
      url: article.image,
      alt: article.imageAlt || article.title
    },
    likesCount: 0,
    commentsCount: 0,
    isSample: true
  };
}

export function getSampleRelatedArticles(slug, limit = 3) {
  const normalized = toArticleSlug(slug);
  return ARTICLES
    .filter((item) => toArticleSlug(item.slug || item.title) !== normalized)
    .slice(0, limit)
    .map((item) => ({
      _id: item.slug,
      slug: item.slug,
      title: item.title,
      excerpt: item.excerpt,
      publishedAt: item.dateValue,
      categoryId: { name: item.category }
    }));
}

export default function JournalPage() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("latest");
  const [subscribed, setSubscribed] = useState(false);

  const articles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return ARTICLES
      .filter((article) => category === "all" || article.category === category)
      .filter((article) => !normalizedQuery || `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(normalizedQuery))
      .sort((first, second) => sortOrder === "latest" ? second.dateValue.localeCompare(first.dateValue) : first.dateValue.localeCompare(second.dateValue));
  }, [category, query, sortOrder]);

  function handleSubscribe(event) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    if (typeof email !== "string" || !email.trim()) return;
    setSubscribed(true);
    window.location.href = `mailto:abufazal460@gmail.com?subject=${encodeURIComponent("Journal newsletter subscription")}&body=${encodeURIComponent(`Please add ${email.trim()} to the journal newsletter.`)}`;
  }

  return (
    <main className="w-full bg-surface pt-16 text-on-surface">
      <section className="relative px-6 pb-6 pt-12 sm:px-8 md:pb-6 md:pt-20">
        <div className="mx-auto max-w-7xl">
          <ParticleHeading>Thoughts, Insights &amp; Ideas</ParticleHeading>
          <p className="mt-4 max-w-2xl font-body-lg leading-relaxed text-on-surface-variant md:mt-5">
            A curated collection of technical explorations, architectural deep-dives, developer experiences, and learnings from building production-grade web applications.
          </p>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section className="relative px-6 py-2 sm:px-8 md:pb-20 md:pt-2">
        <div className="relative z-[2] mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
          <div className="flex min-w-0 gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0" role="group" aria-label="Filter journal articles">
            {CATEGORIES.map((item) => (
              <button key={item.value} type="button" onClick={() => setCategory(item.value)} aria-pressed={category === item.value} className={`shrink-0 rounded-full px-3 py-2 font-code-sm uppercase tracking-wider transition-colors md:px-4 md:text-sm ${category === item.value ? "bg-primary text-on-primary" : "bg-surface-container text-on-surface hover:bg-surface-variant"}`}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex w-full shrink-0 items-center gap-2 md:w-auto md:gap-4">
            <label className="relative min-w-0 flex-1 md:w-64 md:flex-none">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-on-surface-variant"><Icon name="search" size={17} /></span>
              <span className="sr-only">Search articles</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search articles..." type="search" className="h-11 w-full border border-outline-variant bg-surface px-10 pr-3 font-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none" />
            </label>
            <label className="shrink-0">
              <span className="sr-only">Sort articles</span>
              <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} className="h-11 border border-outline-variant bg-surface px-3 font-code-sm text-on-surface focus:border-primary focus:outline-none">
                <option value="latest">Sort: Latest</option>
                <option value="oldest">Sort: Oldest</option>
              </select>
            </label>
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section className="px-6 py-6 sm:px-8 md:py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {articles.map((article) => (
            <article key={article.slug} className="group flex flex-col overflow-hidden rounded-xl bg-surface-container-low p-4 transition-colors hover:ring-1 hover:ring-outline-variant md:rounded border border-outline-variant md:p-0">
              <Link to={`/journal/${article.slug}`} className="relative mb-3 block aspect-[3/2] overflow-hidden rounded-lg md:mb-0 md:aspect-[2/1] md:rounded-none">
                <picture className="block h-full w-full">
                  <source media="(max-width: 767px)" srcSet={article.mobileImage} />
                  <img src={article.image} alt={article.imageAlt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </picture>
                <span className="absolute left-3 top-3 hidden bg-surface px-2 py-1 font-code-sm uppercase tracking-wider text-primary md:inline-flex">{article.category}</span>
              </Link>
              <div className="flex flex-1 flex-col gap-2 md:p-4">
                <div className="flex flex-wrap items-center gap-2 font-code-sm text-on-surface-variant">
                <span className="bg-surface-container px-2 py-1 font-body text-sm text-on-surface md:hidden">{article.category}</span>
                  <span className="md:normal-case">{article.date}</span><span aria-hidden="true">·</span><span>{article.readTime}</span>
                </div>
                <h2 className="font-serif text-base font-semibold leading-snug text-primary group-hover:underline">{article.title}</h2>
                <p className="flex-1 font-body-md leading-relaxed text-on-surface-variant">{article.excerpt}</p>
                <Link to={`/journal/${article.slug}`} className="mt-1 inline-flex w-fit items-center gap-2 font-serif text-sm font-semibold uppercase text-primary hover:underline">
                  Read Article <Icon name="arrow_forward" size={14} />
                </Link>
              </div>
            </article>
          ))}
          {articles.length === 0 ? <p className="col-span-full py-12 text-center font-body-md text-on-surface-variant">No articles match this search.</p> : null}
        </div>
      </section>

      <section className="px-6 pb-4 sm:px-8 md:pb-6">
        <nav aria-label="Article pages" className="mx-auto flex max-w-7xl items-center justify-center gap-2 font-code-sm">
          <button type="button" disabled className="hidden min-h-10 border border-outline-variant px-4 text-on-surface-variant disabled:opacity-50 md:inline-flex">Previous</button>
          <button type="button" aria-current="page" className="flex h-10 w-10 items-center justify-center bg-primary font-semibold text-on-primary">1</button>
          <button type="button" disabled className="hidden h-10 w-10 items-center justify-center border border-outline-variant text-on-surface opacity-50 md:flex">2</button>
          <button type="button" disabled className="hidden h-10 w-10 items-center justify-center border border-outline-variant text-on-surface opacity-50 md:flex">3</button>
          <span className="px-4 text-on-surface-variant md:hidden">Page 1 of 1</span>
          <button type="button" disabled className="hidden min-h-10 border border-outline-variant px-4 text-on-surface disabled:opacity-50 md:inline-flex">Next</button>
        </nav>
      </section>

      <section className="px-6 py-8 sm:px-8 md:py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-xl bg-primary p-6 text-on-primary md:flex-row md:items-center md:justify-between md:gap-10 md:p-12">
          <div className="max-w-xl">
            <p className="mb-2 font-code-sm uppercase tracking-wider text-on-primary/70">Newsletter</p>
            <h2 className="font-serif text-lg font-semibold text-on-primary md:text-2xl">Get engineering insights delivered directly.</h2>
            <p className="mt-2 font-body-md leading-relaxed text-on-primary/70">No spam, just deep technical articles, architectural patterns, and production learnings bi-weekly.</p>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full flex-col gap-2 sm:flex-row md:max-w-xl md:flex-1">
            <label htmlFor="journal-newsletter-email" className="sr-only">Email address</label>
            <input id="journal-newsletter-email" name="email" placeholder="Enter your email address" type="email" required className="h-12 min-w-0 flex-1 bg-surface-container px-4 font-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none" />
            <button type="submit" className="h-12 bg-surface px-6 font-code-sm font-semibold uppercase tracking-wider text-primary transition-colors hover:bg-surface-variant">{subscribed ? "Subscribe" : "Subscribe"}</button>
          </form>
        </div>
      </section>
    </main>
  );
}

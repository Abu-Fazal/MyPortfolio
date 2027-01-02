import React, { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
import { ElasticDivider } from "../../../design-system/atoms/Divider.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { ParticleHeading } from "../../../design-system/atoms/TechText.jsx";
import { Pagination } from "../../../design-system/molecules/Pagination.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import { contentApi } from "../../../services/api/content.api.js";

const JOURNAL_PAGE_SIZE = 3;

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
    slug: "my-web-development-journey",
    title: "Meri Web Development Journey: HTML Se Full-Stack Tak",
    category: "Learning Journey",
    date: "Dec 27, 2026",
    dateValue: "2026-12-27",
    readTime: "5 min read",
    excerpt: "Kaise HTML aur CSS se shuru hokar frontend, full-stack development, APIs aur databases ko samajhne tak ka safar aage badha.",
    image: "/journal/my-web-development-journey.svg",
    imageAlt: "Cover illustration for Meri Web Development Journey: HTML Se Full-Stack Tak",
    content: `
      <h2>Shuruaat: HTML Aur CSS Se</h2>
      <p>Meri web development journey ki shuruaat HTML aur CSS se hui. Pehle maine dekha ki ek simple page kaise banaya jata hai — headings, paragraphs, links aur images se structure kaise banta hai, aur CSS se usko layout aur style kaise diya jata hai.</p>
      <p>Shuru me chhoti-chhoti cheezein practice karna sabse zyada useful lagi: ek personal profile page, ek simple landing page, aur responsive layout ko mobile aur desktop dono par test karna.</p>
      <h2>Frontend Se Full-Stack Tak</h2>
      <p>Jaise-jaise basics clear hue, JavaScript aur phir React ki taraf interest badha. Components, props aur state ko samajhne ke baad ye clear ho gaya ki UI ko chhote reusable parts me kaise todte hain.</p>
      <p>Phir curiosity hui ki data aata kahan se hai. Isi curiosity ne Node.js, Express.js, MongoDB aur Mongoose tak pahunchaya — API kaise banti hai, database me data kaise store hota hai, aur frontend usse kaise connect hota hai.</p>
      <ul>
        <li>HTML aur CSS se structure aur responsive layout</li>
        <li>JavaScript se interactivity</li>
        <li>React se component-based UI</li>
        <li>Node.js, Express aur MongoDB se backend aur database</li>
      </ul>
      <h2>Abhi Kya Seekh Raha Hoon</h2>
      <p>Abhi main Data Structures &amp; Algorithms, System Design, full-stack development aur AI-assisted development par focus kar raha hoon. Saath hi teaching aur communication skills par bhi kaam kar raha hoon.</p>
      <blockquote>Understand deeply. Plan thoughtfully. Build intentionally. Test carefully. Deploy responsibly.</blockquote>
      <h2>Aage Ka Plan</h2>
      <p>Mera goal simple hai: concepts ko aur gehra samajhna, chhote practical projects banana, aur jo seekha hai usko simple language me share karna.</p>
    `
  },
  {
    slug: "html-css-javascript-foundations",
    title: "HTML, CSS Aur JavaScript: Web Ki Foundation",
    category: "Web Development",
    date: "Dec 24, 2026",
    dateValue: "2026-12-24",
    readTime: "5 min read",
    excerpt: "Web development ke teen core pillars ko simple language me samajhiye aur ek chhote practice project se shuru kijiye.",
    image: "/journal/html-css-javascript-foundations.svg",
    imageAlt: "Cover illustration for HTML, CSS Aur JavaScript: Web Ki Foundation",
    content: `
      <h2>Web Ki Teen Buniyad</h2>
      <p>HTML, CSS aur JavaScript web development ke teen core pillars hain. Inko alag-alag samajhna zaroori hai:</p>
      <ul>
        <li><strong>HTML</strong> page ka structure aur meaning define karta hai — headings, paragraphs, lists, links, images aur forms.</li>
        <li><strong>CSS</strong> presentation sambhalta hai — colors, spacing, typography, layout aur responsive design.</li>
        <li><strong>JavaScript</strong> behaviour add karta hai — clicks, form validation, animations aur API se data fetch karna.</li>
      </ul>
      <h2>HTML: Sahi Element Chuno</h2>
      <p>Semantic elements jaise header, nav, main, section aur footer use karne se markup padhna easy hota hai aur accessibility bhi better hoti hai.</p>
      <pre><code>&lt;main&gt;
  &lt;h1&gt;My First Page&lt;/h1&gt;
  &lt;p&gt;Hello, world.&lt;/p&gt;
  &lt;a href="/about"&gt;About&lt;/a&gt;
&lt;/main&gt;</code></pre>
      <h2>CSS: Layout Aur Responsive Design</h2>
      <p>Box model clear hone ke baad Flexbox aur CSS Grid seekhna sabse useful hota hai. Mobile-first styles likhein aur zaroorat ke hisaab se wider screens ke liye breakpoints add karein. Relative units jaise rem typography aur spacing ke liye achhe hote hain.</p>
      <h2>JavaScript: Interactivity</h2>
      <p>Variables, functions, arrays, objects aur events se shuru karein. Jab API se data aaye, to loading aur error states ko explicitly handle karein.</p>
      <pre><code>const button = document.querySelector("button");
button.addEventListener("click", () =&gt; {
  console.log("Button clicked");
});</code></pre>
      <h2>Practice Project</h2>
      <p>Ek personal profile page banayein jisme heading, short bio, skills ki list aur contact link ho. CSS se responsive layout banayein aur JavaScript se light/dark theme toggle karein.</p>
      <blockquote>Web development ki foundation strong karne ka sabse achha tarika hai chhote projects ko baar-baar banana aur improve karna.</blockquote>
    `
  },
  {
    slug: "mern-stack-overview",
    title: "MERN Stack Explained: React Se MongoDB Tak",
    category: "MERN Stack",
    date: "Dec 20, 2026",
    dateValue: "2026-12-20",
    readTime: "6 min read",
    excerpt: "MongoDB, Express, React aur Node.js kaise milkar ek full-stack application banate hain, iska practical overview.",
    image: "/journal/mern-stack-overview.svg",
    imageAlt: "Cover illustration for MERN Stack Explained: React Se MongoDB Tak",
    content: `
      <h2>MERN Kya Hai?</h2>
      <p>MERN ka matlab hai MongoDB, Express.js, React aur Node.js. Ye chaar technologies milkar ek full-stack application banati hain:</p>
      <ul>
        <li><strong>MongoDB</strong> database hai jahan data documents ke roop me store hota hai.</li>
        <li><strong>Express.js</strong> Node.js ke upar API routes aur middleware banata hai.</li>
        <li><strong>React</strong> browser me component-based user interface banata hai.</li>
        <li><strong>Node.js</strong> JavaScript ko server par run karta hai.</li>
      </ul>
      <h2>Application Ke Teen Hissa</h2>
      <p>Ek full-stack app me teen clear boundaries hoti hain: database, API aur client. Inhe alag rakhna debugging aur deployment ko simple banata hai.</p>
      <h2>React Frontend</h2>
      <p>React me UI chhote components me divide hoti hai. Props se data upar se neeche jata hai, state component ke andar change hone wala data track karta hai, aur effects API requests jaise external kaam handle karte hain.</p>
      <pre><code>function ProjectCard({ title, summary }) {
  return (
    &lt;article&gt;
      &lt;h3&gt;{title}&lt;/h3&gt;
      &lt;p&gt;{summary}&lt;/p&gt;
    &lt;/article&gt;
  );
}</code></pre>
      <h2>Express Aur Node.js API</h2>
      <p>Express me routes aur middleware define karna straightforward hota hai. Achhi API consistent response shape deti hai aur database ko touch karne se pehle input validate karti hai.</p>
      <ul>
        <li>Routes ko feature ke hisaab se group karein</li>
        <li>Request body aur query parameters validate karein</li>
        <li>Success, validation error aur missing resource ke liye sahi HTTP status codes use karein</li>
        <li>Secrets aur connection strings environment variables me rakhein</li>
      </ul>
      <h2>MongoDB Aur Mongoose</h2>
      <p>Mongoose schemas, validation aur helpful query methods provide karta hai. Fields ko carefully define karein aur public API me sirf zaroori data return karein.</p>
      <h2>Sab Kaise Connect Hota Hai?</h2>
      <p>React client Express API ko call karta hai, API request validate karke Mongoose ke through data read ya write karti hai, aur JSON response return karti hai. Frontend me ek hi API client module rakhein taaki base URL, headers aur error handling consistent rahein.</p>
      <blockquote>Start with a clear plan, build in small reviewable steps, and test each layer before moving on.</blockquote>
    `
  },
  {
    slug: "prompt-engineering-ai-assisted-coding",
    title: "Prompt Engineering Aur AI-Assisted Coding",
    category: "AI-Assisted Development",
    date: "Dec 16, 2026",
    dateValue: "2026-12-16",
    readTime: "5 min read",
    excerpt: "AI ko clear instructions kaise dein, generated code ko kaise review karein aur debugging me AI ka useful use kaise karein.",
    image: "/journal/prompt-engineering-ai-assisted-coding.svg",
    imageAlt: "Cover illustration for Prompt Engineering Aur AI-Assisted Coding",
    content: `
      <h2>Prompt Engineering Kya Hai?</h2>
      <p>Prompt engineering ka matlab hai AI ko clear, specific aur useful instructions dena taaki output ko verify karna easy ho. Vague request se vague answer milta hai; specific request ke result check karna aasan hota hai.</p>
      <h2>Achhe Prompt Ke Elements</h2>
      <ul>
        <li><strong>Goal:</strong> aap exactly kya banana ya solve karna chahte hain</li>
        <li><strong>Context:</strong> framework, existing patterns, relevant files aur error message</li>
        <li><strong>Constraints:</strong> kya change nahi hona chahiye aur kaunsi libraries allowed hain</li>
        <li><strong>Output format:</strong> code, explanation ya step-by-step plan</li>
      </ul>
      <h2>AI-Assisted Coding Workflow</h2>
      <p>Main AI ko draft aur exploration ke liye use karta hoon. Generated code ko blindly paste karne ke bajaye line by line padhna, edge cases check karna aur project conventions ke saath match karna zaroori hai.</p>
      <ul>
        <li>Ek time par ek focused change maangein</li>
        <li>Error message aur reproduction steps prompt me include karein</li>
        <li>Har change ke baad test karein</li>
        <li>Secrets, API keys ya private user data kabhi prompt me na daalein</li>
      </ul>
      <h2>Debugging Me AI Ka Use</h2>
      <p>Debugging prompt me batayein ki aap kya expect kar rahe the, actually kya hua, exact error kya hai, aur aapne kya try kiya. Pehle likely causes poochein, phir ek-ek hypothesis test karein.</p>
      <blockquote>AI-assisted development works best when you can explain and verify the result.</blockquote>
    `
  },
  {
    slug: "teaching-web-development-jamia-academy",
    title: "Teaching Web Development At Jamia Academy",
    category: "Teaching",
    date: "Dec 12, 2026",
    dateValue: "2026-12-12",
    readTime: "4 min read",
    excerpt: "Jamia Academy me computer fundamentals aur web development padhane ke approach, topics aur practical teaching learnings.",
    image: "/journal/teaching-web-development-jamia-academy.svg",
    imageAlt: "Cover illustration for Teaching Web Development At Jamia Academy",
    content: `
      <h2>Jamia Academy Me Teaching</h2>
      <p>Main Jamia Academy me computer fundamentals aur web development padhata hoon. Teaching areas me Basic Computer Concepts, Advanced Computer Concepts, Web Development, HTML, CSS, JavaScript aur Practical Website Development shamil hain.</p>
      <h2>Kaise Padhata Hoon</h2>
      <p>Mera focus simple explanations par hai. Concepts ko real examples ke saath jodna aur learners ko khud code likhkar practice karne dena sabse effective lagta hai.</p>
      <ul>
        <li>Pehle concept clear karna, phir chhota example dikhana</li>
        <li>Har topic ke baad hands-on practice karana</li>
        <li>Questions ko encourage karna aur step-by-step debug karna</li>
        <li>Practical website projects se confidence build karna</li>
      </ul>
      <h2>Computer Fundamentals Se Web Development Tak</h2>
      <p>Basic aur advanced computer concepts learners ke liye foundation banate hain. Uske baad HTML aur CSS se page structure aur styling aati hai, JavaScript se interactivity, aur Practical Website Development me poora chhota project banaya jata hai.</p>
      <h2>Teaching Se Sikha</h2>
      <p>Teaching ne mujhe concepts ko aur simple language me samjhane ki practice di hai. Jab kisi learner ko koi topic samajh aata hai, to usse apne basics bhi strong hote hain.</p>
      <blockquote>Teaching computer fundamentals and web development, helping learners understand programming concepts and build practical web projects.</blockquote>
    `
  },
  {
    slug: "mongodb-mongoose-basics",
    title: "MongoDB Aur Mongoose: Schema Se CRUD Tak",
    category: "MERN Stack",
    date: "Dec 8, 2026",
    dateValue: "2026-12-08",
    readTime: "5 min read",
    excerpt: "MongoDB documents, Mongoose schema aur model, aur create, read, update, delete operations ke practical examples.",
    image: "/journal/mongodb-mongoose-basics.svg",
    imageAlt: "Cover illustration for MongoDB Aur Mongoose: Schema Se CRUD Tak",
    content: `
      <h2>MongoDB Basics</h2>
      <p>MongoDB ek document database hai. Data collections me documents ke roop me store hota hai, aur documents JSON jaise structure rakhte hain. Relational database ke tables aur rows ki jagah yahan collections aur documents hote hain.</p>
      <h2>Mongoose Schema Aur Model</h2>
      <p>Mongoose MongoDB ke liye schema define karna easy banata hai. Schema fields, types, required constraints aur defaults batata hai, aur model us schema ka compiled version hota hai jise queries ke liye use karte hain.</p>
      <pre><code>const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: String
}, { timestamps: true });

const Note = mongoose.model("Note", noteSchema);</code></pre>
      <h2>CRUD Operations</h2>
      <ul>
        <li><strong>Create:</strong> <code>Model.create()</code> ya <code>new Model().save()</code></li>
        <li><strong>Read:</strong> <code>find()</code>, <code>findOne()</code>, <code>findById()</code></li>
        <li><strong>Update:</strong> <code>findByIdAndUpdate()</code></li>
        <li><strong>Delete:</strong> <code>findByIdAndDelete()</code></li>
      </ul>
      <pre><code>const note = await Note.create({ title: "JS Notes", slug: "js-notes" });
const list = await Note.find();
await Note.findByIdAndUpdate(note._id, { content: "Updated" });</code></pre>
      <h2>Practical Tips</h2>
      <p>Connection string environment variable me rakhein, public APIs me sirf zaroori fields return karein, aur database errors ko handle karein. Production me indexes aur validation zaroor test karein.</p>
      <blockquote>Good schemas and clear validation make database code easier to maintain as an application grows.</blockquote>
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

function formatArticleDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

function getArticleCategoryName(article) {
  if (!article) return "";
  if (article.categoryId && typeof article.categoryId === "object" && article.categoryId.name) {
    return article.categoryId.name;
  }
  return article.category || "";
}

function getArticleCategorySlug(article) {
  if (!article) return "";
  if (article.categoryId && typeof article.categoryId === "object" && article.categoryId.slug) {
    return article.categoryId.slug;
  }
  return toArticleSlug(getArticleCategoryName(article));
}

export function getFallbackJournalArticles() {
  return ARTICLES.map((article, index) => ({
    _id: article.slug,
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    content: article.content,
    publishedAt: article.dateValue,
    createdAt: article.dateValue,
    postType: "article",
    categoryId: {
      name: article.category,
      slug: toArticleSlug(article.category)
    },
    authorId: { name: "Abu Fazal" },
    coverImage: {
      url: article.image,
      alt: article.imageAlt || article.title
    },
    readingTime: Number.parseInt(article.readTime, 10) || 5,
    likesCount: 0,
    commentsCount: 0,
    isFeatured: index === 0,
    isSample: true
  }));
}

function toArticleCard(article) {
  if (!article) return null;
  const slug = article.slug || toArticleSlug(article.title);
  return {
    ...article,
    slug,
    href: `/journal/${slug}`,
    categoryName: getArticleCategoryName(article) || "Journal",
    categorySlug: getArticleCategorySlug(article),
    image: article.coverImage?.url || article.image || "",
    imageAlt: article.coverImage?.alt || article.imageAlt || article.title,
    dateLabel: article.date || formatArticleDate(article.publishedAt || article.createdAt),
    readTimeLabel: article.readTime || `${article.readingTime || 1} min read`
  };
}

const FALLBACK_CATEGORIES = Array.from(
  ARTICLES.reduce((map, article) => {
    const slug = toArticleSlug(article.category);
    if (!map.has(slug)) map.set(slug, { name: article.category, slug });
    return map;
  }, new Map()).values()
);

function handleJournalCardPointerMove(event) {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export default function JournalPage() {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("latest");
  const [newsletterStatus, setNewsletterStatus] = useState("");
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);

  const activeCategory = category === "all" ? "" : category;
  const trimmedQuery = query.trim();
  const hasActiveFilters = Boolean(activeCategory || trimmedQuery);

  const categoriesQuery = useQuery({
    queryKey: ["journal-categories", "public", "journal"],
    queryFn: async () => (await contentApi.listCategories()).data.data.items || [],
    staleTime: 5 * 60 * 1000,
    retry: false
  });

  const availabilityQuery = useQuery({
    queryKey: ["journal", "availability"],
    queryFn: async () => (await contentApi.listJournal({ page: 1, limit: 1 })).data.data,
    staleTime: 5 * 60 * 1000,
    retry: false
  });

  const journalQuery = useQuery({
    queryKey: ["journal", "list", { page, category: activeCategory, q: trimmedQuery }],
    queryFn: async () =>
      (
        await contentApi.listJournal({
          page,
          limit: JOURNAL_PAGE_SIZE,
          category: activeCategory || undefined,
          q: trimmedQuery || undefined
        })
      ).data.data,
    placeholderData: (previousData) => previousData,
    retry: false
  });

  const featuredQuery = useQuery({
    queryKey: ["journal", "featured"],
    queryFn: async () => {
      const items = (await contentApi.listJournal({ page: 1, limit: 1, featured: "true" })).data.data.items || [];
      return items[0] || null;
    },
    staleTime: 5 * 60 * 1000,
    retry: false
  });

  const apiCategories = useMemo(
    () =>
      (categoriesQuery.data || [])
        .filter((item) => item?.isActive !== false && item?.scope !== "project")
        .map((item) => ({
          name: item.name,
          slug: item.slug || toArticleSlug(item.name)
        })),
    [categoriesQuery.data]
  );
  const categories = apiCategories.length > 0 ? apiCategories : FALLBACK_CATEGORIES;

  const useFallback =
    journalQuery.isError ||
    (availabilityQuery.isSuccess && (availabilityQuery.data?.meta?.total ?? 0) === 0);

  const fallbackArticles = useMemo(() => {
    const normalizedQuery = trimmedQuery.toLowerCase();
    return getFallbackJournalArticles()
      .filter((article) => !activeCategory || getArticleCategorySlug(article) === activeCategory)
      .filter(
        (article) =>
          !normalizedQuery ||
          `${article.title} ${article.excerpt} ${getArticleCategoryName(article)}`
            .toLowerCase()
            .includes(normalizedQuery)
      )
      .sort((first, second) =>
        sortOrder === "latest"
          ? String(second.publishedAt).localeCompare(String(first.publishedAt))
          : String(first.publishedAt).localeCompare(String(second.publishedAt))
      );
  }, [activeCategory, trimmedQuery, sortOrder]);

  const fallbackTotalPages = Math.max(1, Math.ceil(fallbackArticles.length / JOURNAL_PAGE_SIZE));
  const fallbackCurrentPage = Math.min(page, fallbackTotalPages);
  const fallbackPageItems = fallbackArticles.slice(
    (fallbackCurrentPage - 1) * JOURNAL_PAGE_SIZE,
    fallbackCurrentPage * JOURNAL_PAGE_SIZE
  );

  const apiItems = useMemo(() => {
    const items = [...(journalQuery.data?.items || [])];
    if (sortOrder === "oldest") {
      items.sort(
        (first, second) =>
          new Date(first.publishedAt || first.createdAt || 0).getTime() -
          new Date(second.publishedAt || second.createdAt || 0).getTime()
      );
    }
    return items;
  }, [journalQuery.data, sortOrder]);

  const displayedItems = (useFallback ? fallbackPageItems : apiItems)
    .map(toArticleCard)
    .filter(Boolean);

  const meta = useFallback
    ? {
        page: fallbackCurrentPage,
        totalPages: fallbackTotalPages,
        total: fallbackArticles.length
      }
    : journalQuery.data?.meta || { page, totalPages: 0, total: 0 };

  const featuredArticle = useMemo(() => {
    if (hasActiveFilters) return null;
    if (useFallback) return toArticleCard(getFallbackJournalArticles()[0]);
    if (featuredQuery.data) return toArticleCard(featuredQuery.data);
    return toArticleCard(journalQuery.data?.items?.[0] || null);
  }, [featuredQuery.data, hasActiveFilters, journalQuery.data, useFallback]);

  const reducedMotion = useReducedMotion();
  const isLoading = journalQuery.isLoading && !useFallback;
  const isFiltering = hasActiveFilters || sortOrder !== "latest";
  const filterKey = `${category}-${sortOrder}-${meta?.page ?? page}-${query.trim().toLowerCase()}`;

  function updateCategory(nextCategory) {
    setCategory(nextCategory);
    setPage(1);
  }

  function updateQuery(nextQuery) {
    setQuery(nextQuery);
    setPage(1);
  }

  function updateSortOrder(nextSortOrder) {
    setSortOrder(nextSortOrder);
    setPage(1);
  }

  function clearFilters() {
    setCategory("all");
    setQuery("");
    setSortOrder("latest");
    setPage(1);
  }

  async function handleSubscribe(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = new FormData(form).get("email");
    if (typeof email !== "string" || !email.trim()) return;
    setNewsletterSubmitting(true);
    setNewsletterStatus("");
    try {
      await contentApi.subscribeToJournal(email.trim());
      setNewsletterStatus("Check your inbox for a confirmation link.");
      form.reset();
    } catch (error) {
      setNewsletterStatus(error?.message || "Unable to subscribe right now.");
    } finally {
      setNewsletterSubmitting(false);
    }
  }

  return (
    <div className="about-page-bg w-full pt-16 text-text">
      <section className="relative px-6 pb-6 pt-12 sm:px-8 md:pb-6 md:pt-20">
        <div className="about-hero-stage mx-auto max-w-7xl flex flex-col items-start">
          <div className="about-hero-eyebrow-row">
            <span className="about-hero-badge">
              <span className="about-hero-badge__bar" aria-hidden="true" />
              <span>Engineering Journal</span>
            </span>
            <span className="about-hero-loc-pill">
              <Icon name="bookmark" size={12} />
              <span>
                {meta?.total > 0 ? meta.total : ARTICLES.length}{" "}
                {(meta?.total > 0 ? meta.total : ARTICLES.length) === 1 ? "Article" : "Articles"}
              </span>
            </span>
          </div>
          <div className="about-hero-heading-wrap w-full">
            <ParticleHeading className="relative font-serif text-3xl font-bold leading-tight tracking-tight text-primary sm:text-4xl md:font-sans md:text-5xl md:font-semibold md:uppercase lg:text-6xl">
              Thoughts, Insights &amp; Ideas
            </ParticleHeading>
            <span className="about-hero-heading-rail" aria-hidden="true" />
          </div>
          <div
            data-tone="0"
            className="about-sec-card mt-6 max-w-3xl"
            onPointerMove={handleJournalCardPointerMove}
          >
            <span className="about-sec-card__grid" aria-hidden="true" />
            <span className="about-sec-card__spot" aria-hidden="true" />
            <div className="relative z-[2]">
              <p className="about-sec-lead">
                Notes from my{" "}
                <span className="about-sec-mark about-sec-mark--a">learning journey</span>,{" "}
                <span className="about-sec-mark about-sec-mark--b">web development fundamentals</span>, the{" "}
                <span className="about-sec-mark about-sec-mark--c">MERN stack</span>,{" "}
                <span className="about-sec-mark about-sec-mark--a">AI-assisted development</span> and teaching web development at{" "}
                <span className="about-sec-mark about-sec-mark--b">Jamia Academy</span>.
              </p>
              <div className="about-sec-card__divider" aria-hidden="true" />
              <div className="about-sec-pills">
                <span className="about-sec-pill" data-tone="0">MERN &amp; Web Dev</span>
                <span className="about-sec-pill" data-tone="1">AI-Assisted Coding</span>
                <span className="about-sec-pill" data-tone="2">Teaching Notes</span>
              </div>
            </div>
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      {featuredArticle ? (
        <section className="px-6 pb-4 pt-8 sm:px-8 md:pb-8 md:pt-10" aria-labelledby="featured-article-title">
          <div className="mx-auto max-w-7xl">
            <div className="home-sec-header mb-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div className="about-sec-head" data-tone="0">
                <span className="about-sec-eyebrow">
                  <span className="about-sec-eyebrow__bar" aria-hidden="true" />
                  <span>01 · Featured Read</span>
                </span>
                <h2 data-no-split className="theme-gradient-text about-sec-title">
                  Featured Story
                </h2>
                <span className="about-sec-rail" aria-hidden="true" />
                <p className="home-sec-subtitle">
                  Start with a highlighted article exploring practical engineering, full-stack systems, and teaching notes.
                </p>
              </div>
              <span className="about-sec-meta" data-tone="0">
                <Icon name="sparkles" size={13} />
                <span>{featuredArticle.categoryName}</span>
              </span>
            </div>
            <article className="theme-card theme-card--feature group grid md:grid-cols-2">
              <Link
                to={featuredArticle.href}
                className="relative z-[2] block aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[320px]"
              >
                {featuredArticle.image ? (
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.imageAlt}
                    fetchPriority="high"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-surface-raised">
                    <Icon name="imageOff" size={32} />
                  </div>
                )}
                <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 font-code-sm uppercase tracking-wider text-on-accent">
                  Featured Article
                </span>
              </Link>
              <div className="relative z-[2] flex flex-col justify-center gap-3 p-5 md:p-8">
                <div className="flex flex-wrap items-center gap-2 font-code-sm uppercase tracking-wide text-text-muted">
                  <span>{featuredArticle.categoryName}</span>
                  {featuredArticle.dateLabel ? <><span aria-hidden="true">·</span><span>{featuredArticle.dateLabel}</span></> : null}
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.readTimeLabel}</span>
                </div>
                <h2
                  id="featured-article-title"
                  className="theme-gradient-text font-serif text-2xl font-semibold leading-tight md:text-3xl"
                >
                  <Link to={featuredArticle.href} className="hover:underline">
                    {featuredArticle.title}
                  </Link>
                </h2>
                <p className="font-body-md leading-relaxed text-text-secondary">
                  {featuredArticle.excerpt}
                </p>
                <ThemeCtaButton
                  as={Link}
                  to={featuredArticle.href}
                  variant="primary"
                  size="md"
                  label="Read Featured Article"
                  className="mt-1 w-fit"
                  data-no-reveal
                />
              </div>
            </article>
          </div>
        </section>
      ) : null}

      <section className="relative px-6 py-4 sm:px-8 md:pb-8 md:pt-4">
        <div className="home-sec-header mx-auto mb-6 flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="about-sec-head" data-tone="2">
            <span className="about-sec-eyebrow">
              <span className="about-sec-eyebrow__bar" aria-hidden="true" />
              <span>02 · Article Archive</span>
            </span>
            <h2 data-no-split className="theme-gradient-text about-sec-title">
              Latest Articles &amp; Notes
            </h2>
            <span className="about-sec-rail" aria-hidden="true" />
            <p className="home-sec-subtitle">
              Filter by topic, search keywords, or sort chronologically to explore full-stack guides and study write-ups.
            </p>
          </div>
          <span className="about-sec-meta" data-tone="2" role="status" aria-live="polite">
            <Icon name="fileText" size={13} />
            <span>
              Showing {displayedItems.length} of {meta?.total ?? displayedItems.length}{" "}
              {(meta?.total ?? displayedItems.length) === 1 ? "article" : "articles"}
            </span>
          </span>
        </div>
        <div className="relative z-[2] mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <div
            className="flex min-w-0 flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter journal articles by category"
          >
            {[{ slug: "all", name: "All Articles" }, ...categories].map((item) => {
              const isSelected = category === item.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  data-no-cursor-ring=""
                  onClick={() => updateCategory(item.slug)}
                  aria-pressed={isSelected}
                  className={`relative inline-flex shrink-0 items-center justify-center rounded-full px-3.5 py-2 font-code-sm text-xs uppercase tracking-wider transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-4 sm:text-sm ${
                    isSelected
                      ? "font-semibold text-on-accent"
                      : "border border-border-subtle bg-surface-raised text-text-secondary hover:border-accent/60 hover:text-text"
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="journal-category-pill"
                      aria-hidden="true"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 32, mass: 0.85 }
                      }
                      className="pointer-events-none absolute inset-0 rounded-full border border-accent bg-accent shadow-md ring-2 ring-accent/30"
                    />
                  ) : null}
                  <span className="relative z-10">{item.name}</span>
                </button>
              );
            })}
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3 lg:w-auto lg:shrink-0">
            <label className="relative min-w-0 flex-1 sm:w-64 lg:flex-none">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-text-muted">
                <Icon name="search" size={17} />
              </span>
              <span className="sr-only">Search articles</span>
              <input
                value={query}
                onChange={(event) => updateQuery(event.target.value)}
                placeholder="Search articles..."
                type="search"
                aria-label="Search articles"
                className="h-11 w-full rounded-[10px] border border-border-strong bg-surface pl-10 pr-3 font-body-md text-text placeholder:text-text-muted focus:border-accent focus:outline-none"
              />
            </label>
            <label className="relative block w-full shrink-0 sm:w-44">
              <span className="sr-only">Sort articles</span>
              <select
                value={sortOrder}
                onChange={(event) => updateSortOrder(event.target.value)}
                aria-label="Sort articles"
                className="h-11 w-full cursor-pointer appearance-none rounded-[10px] border border-border-strong bg-surface pl-3.5 pr-10 font-code-sm text-text focus:border-accent focus:outline-none"
              >
                <option value="latest">Sort: Latest</option>
                <option value="oldest">Sort: Oldest</option>
              </select>
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-text-muted">
                <Icon name="chevronDown" size={17} />
              </span>
            </label>
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section className="px-6 py-6 sm:px-8 md:py-10">
        {isLoading ? (
          <div className="mx-auto max-w-7xl">
            <StateCard state="loading" title="Loading journal" description="Fetching articles from the journal." />
          </div>
        ) : displayedItems.length === 0 ? (
          <div className="mx-auto max-w-7xl">
            <StateCard
              state="empty"
              title={isFiltering ? "No matching articles" : "No articles yet"}
              description={
                isFiltering
                  ? "No articles match your search or category filter. Try a different keyword or clear the filters."
                  : "Published journal articles will appear here."
              }
              actionLabel={isFiltering ? "Clear filters" : undefined}
              onAction={isFiltering ? clearFilters : undefined}
            />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={filterKey}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3"
              aria-busy={journalQuery.isFetching ? "true" : undefined}
            >
              {displayedItems.map((article, index) => (
                <motion.article
                  key={article._id || article.slug}
                  initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.4,
                          delay: index * 0.065,
                          ease: [0.22, 1, 0.36, 1]
                        }
                  }
                  className="theme-card group flex flex-col rounded-[16px] p-4 md:p-0"
                >
                <Link
                  to={article.href}
                  className="relative z-[2] mb-3 block aspect-[3/2] overflow-hidden rounded-lg md:mb-0 md:aspect-[2/1] md:rounded-none"
                >
                  {article.image ? (
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-surface-raised">
                      <Icon name="imageOff" size={28} />
                    </div>
                  )}
                  <span className="absolute left-3 top-3 hidden rounded-full border border-border-subtle bg-surface/90 px-2.5 py-1 font-code-sm uppercase tracking-wider text-accent md:inline-flex">
                    {article.categoryName}
                  </span>
                </Link>
                <div className="relative z-[2] flex flex-1 flex-col gap-2 md:p-4">
                  <div className="flex flex-wrap items-center gap-2 font-code-sm text-text-muted">
                    <span className="rounded-full bg-surface-raised px-2 py-1 font-body text-sm text-text md:hidden">
                      {article.categoryName}
                    </span>
                    {article.dateLabel ? <span className="md:normal-case">{article.dateLabel}</span> : null}
                    <span aria-hidden="true">·</span>
                    <span>{article.readTimeLabel}</span>
                  </div>
                  <h2 className="font-serif text-base font-semibold leading-snug text-text group-hover:underline">
                    <Link to={article.href}>{article.title}</Link>
                  </h2>
                  <p className="flex-1 font-body-md leading-relaxed text-text-secondary">
                    {article.excerpt}
                  </p>
                  <ThemeCtaButton
                    as={Link}
                    to={article.href}
                    variant="inverse"
                    size="sm"
                    label="Read Article"
                    className="mt-2 w-fit"
                    data-no-reveal
                  />
                </div>
              </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </section>

      <section className="px-6 pb-4 sm:px-8 md:pb-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4">
          <p className="font-code-sm uppercase tracking-wide text-on-surface-variant">
            Showing {displayedItems.length} of {meta?.total ?? displayedItems.length} articles
            {useFallback && !isLoading ? " · initial journal collection" : ""}
          </p>
          <Pagination
            page={meta?.page ?? 1}
            totalPages={meta?.totalPages ?? 1}
            onPageChange={(nextPage) => setPage(nextPage)}
          />
        </div>
      </section>

      <section className="px-6 py-8 sm:px-8 md:py-12" aria-labelledby="journal-resources-title">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="about-sec-head" data-tone="1">
              <span className="about-sec-eyebrow">
                <span className="about-sec-eyebrow__bar" aria-hidden="true" />
                <span>03 · Learning Resources</span>
              </span>
              <h2
                id="journal-resources-title"
                data-no-split
                className="theme-gradient-text about-sec-title"
              >
                Books &amp; Notes
              </h2>
              <span className="about-sec-rail" aria-hidden="true" />
            </div>
            <div
              data-tone="1"
              className="about-sec-card lg:max-w-xl"
              onPointerMove={handleJournalCardPointerMove}
            >
              <span className="about-sec-card__grid" aria-hidden="true" />
              <span className="about-sec-card__spot" aria-hidden="true" />
              <div className="relative z-[2]">
                <p className="about-sec-lead">
                  Read free{" "}
                  <span className="about-sec-mark about-sec-mark--a">Books</span> and{" "}
                  <span className="about-sec-mark about-sec-mark--b">Hinglish study notes</span> online, or download their{" "}
                  <span className="about-sec-mark about-sec-mark--c">PDFs</span> for offline practice.
                </p>
                <div className="about-sec-card__divider" aria-hidden="true" />
                <div className="about-sec-pills">
                  <span className="about-sec-pill" data-tone="1">Free Online Reading</span>
                  <span className="about-sec-pill" data-tone="2">Offline PDFs</span>
                </div>
              </div>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <article className="theme-card flex flex-col gap-3 rounded-[16px] p-5 md:p-6">
              <div className="relative z-[2] flex items-center gap-2 text-accent">
                <Icon name="bookmark" size={18} />
                <p className="font-code-sm uppercase tracking-wide">Books</p>
              </div>
              <h3 className="relative z-[2] font-serif text-xl font-semibold text-text">
                Programming Books
              </h3>
              <p className="relative z-[2] flex-1 font-body-md leading-relaxed text-text-secondary">
                Practical programming guides with free online reading and PDF downloads, plus
                details and Table of Contents previews for paid titles.
              </p>
              <div className="relative z-[2] flex flex-wrap gap-2">
                <ThemeCtaButton
                  as={Link}
                  to="/books"
                  variant="primary"
                  size="md"
                  label="Browse Books"
                  data-no-reveal
                />
              </div>
            </article>
            <article className="theme-card flex flex-col gap-3 rounded-[16px] p-5 md:p-6">
              <div className="relative z-[2] flex items-center gap-2 text-accent">
                <Icon name="fileText" size={18} />
                <p className="font-code-sm uppercase tracking-wide">Notes</p>
              </div>
              <h3 className="relative z-[2] font-serif text-xl font-semibold text-text">
                Hinglish Study Notes
              </h3>
              <p className="relative z-[2] flex-1 font-body-md leading-relaxed text-text-secondary">
                Topic-wise Hinglish notes covering web development fundamentals, React, MongoDB and
                more, with online reading and downloadable PDFs.
              </p>
              <div className="relative z-[2] flex flex-wrap gap-2">
                <ThemeCtaButton
                  as={Link}
                  to="/notes"
                  variant="inverse"
                  size="md"
                  label="Browse Notes"
                  data-no-reveal
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="px-6 py-10 sm:px-8 md:py-16">
        <div
          className="about-cta-stage mx-auto max-w-7xl px-6 py-10 sm:px-8 md:px-12 md:py-14"
          onPointerMove={handleJournalCardPointerMove}
        >
          <span className="about-cta-stage__grid" aria-hidden="true" />
          <span className="about-cta-stage__spot" aria-hidden="true" />
          <div className="relative z-[2] flex flex-col gap-7 md:flex-row md:items-center md:justify-between md:gap-12">
            <div className="max-w-xl">
              <div className="about-sec-head" data-tone="0">
                <span className="about-cta-stage__badge">04 · Journal Updates</span>
                <h2 data-no-split className="theme-gradient-text about-sec-title mt-3 pb-[0.12em]">
                  Get journal updates by email.
                </h2>
                <span className="about-sec-rail" aria-hidden="true" />
              </div>
              <p className="about-sec-lead mt-4">
                Occasional notes on{" "}
                <span className="about-sec-mark about-sec-mark--a">web development</span>, the{" "}
                <span className="about-sec-mark about-sec-mark--b">MERN stack</span>,{" "}
                <span className="about-sec-mark about-sec-mark--c">AI-assisted development</span> and teaching.{" "}
                <span className="about-sec-mark about-sec-mark--a">No spam.</span>
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="about-cta-stage__tag">Web Dev Notes</span>
                <span className="about-cta-stage__tag">MERN Guides</span>
                <span className="about-cta-stage__tag">AI Workflows</span>
              </div>
            </div>
            <div className="w-full md:max-w-xl md:flex-1">
              <form
                onSubmit={handleSubscribe}
                className="flex w-full flex-col gap-3 rounded-[18px] border border-outline-variant bg-surface p-2.5 sm:flex-row sm:items-center"
              >
                <label htmlFor="journal-newsletter-email" className="sr-only">Email address</label>
                <input
                  id="journal-newsletter-email"
                  name="email"
                  placeholder="Enter your email address"
                  type="email"
                  required
                  className="h-12 min-w-0 flex-1 rounded-[12px] border border-border-subtle bg-surface-raised px-4 font-body-md text-text placeholder:text-text-muted focus:border-accent focus:outline-none"
                />
                <ThemeCtaButton
                  type="submit"
                  loading={newsletterSubmitting}
                  variant="primary"
                  size="md"
                  label="Subscribe"
                  className="w-full shrink-0 sm:w-auto"
                  data-no-reveal
                />
              </form>
              {newsletterStatus ? (
                <p role="status" className="mt-3 font-body-sm font-medium text-accent">
                  {newsletterStatus}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

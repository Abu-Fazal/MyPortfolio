import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ElasticDivider } from "../../../design-system/atoms/Divider.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { ParticleHeading } from "../../../design-system/atoms/TechText.jsx";

const CATEGORIES = [
  { label: "All Articles", value: "all" },
  { label: "Learning Journey", value: "Learning Journey" },
  { label: "Web Development", value: "Web Development" },
  { label: "MERN Stack", value: "MERN Stack" },
  { label: "AI-Assisted Development", value: "AI-Assisted Development" },
  { label: "Teaching", value: "Teaching" }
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
            Notes from my learning journey, web development fundamentals, the MERN stack, AI-assisted development and teaching web development at Jamia Academy.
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
                <img src={article.image} alt={article.imageAlt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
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
        <p className="mx-auto max-w-7xl font-code-sm uppercase tracking-wide text-on-surface-variant">
          Showing {articles.length} of {ARTICLES.length} articles
        </p>
      </section>

      <section className="px-6 py-8 sm:px-8 md:py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-xl bg-primary p-6 text-on-primary md:flex-row md:items-center md:justify-between md:gap-10 md:p-12">
          <div className="max-w-xl">
            <p className="mb-2 font-code-sm uppercase tracking-wider text-on-primary/70">Journal Updates</p>
            <h2 className="font-serif text-lg font-semibold text-on-primary md:text-2xl">Get journal updates by email.</h2>
            <p className="mt-2 font-body-md leading-relaxed text-on-primary/70">Occasional notes on web development, the MERN stack, AI-assisted development and teaching. No spam.</p>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full flex-col gap-2 sm:flex-row md:max-w-xl md:flex-1">
            <label htmlFor="journal-newsletter-email" className="sr-only">Email address</label>
            <input id="journal-newsletter-email" name="email" placeholder="Enter your email address" type="email" required className="h-12 min-w-0 flex-1 bg-surface-container px-4 font-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none" />
            <button type="submit" className="h-12 bg-surface px-6 font-code-sm font-semibold uppercase tracking-wider text-primary transition-colors hover:bg-surface-variant">{subscribed ? "Email Draft Opened" : "Subscribe"}</button>
          </form>
        </div>
      </section>
    </main>
  );
}

const PUBLISHED_AT = "2026-12-27T00:00:00.000Z";

export const INITIAL_BOOKS = [
  {
    _id: "initial-book-web-development-foundations",
    slug: "web-development-foundations",
    title: "Web Development Foundations",
    author: "Abu Fazal",
    description:
      "A practical beginner-friendly guide to HTML structure, CSS layout and responsive design, and JavaScript interactivity.",
    category: "Web Development",
    accessType: "free",
    tableOfContents: [
      "1. How the Web Works",
      "2. HTML: Structure and Meaning",
      "3. CSS: Layout and Responsive Design",
      "4. JavaScript: Interactivity",
      "5. Practice Project",
      "6. Next Steps"
    ],
    coverImage: {
      url: "/resources/books/web-development-foundations.svg",
      alt: "Web Development Foundations book cover"
    },
    pdfUrl: "/resources/books/web-development-foundations.pdf",
    fileType: "PDF",
    fileSize: "7.3 KB",
    status: "published",
    isFeatured: true,
    publishedAt: PUBLISHED_AT,
    isInitialResource: true
  },
  {
    _id: "initial-book-mern-stack-starter-guide",
    slug: "mern-stack-starter-guide",
    title: "MERN Stack Starter Guide",
    author: "Abu Fazal",
    description:
      "An introductory guide to the MERN stack covering React components, Express APIs, MongoDB models and how the pieces connect.",
    category: "Full Stack",
    accessType: "free",
    tableOfContents: [
      "1. What is the MERN Stack?",
      "2. React Frontend",
      "3. Node.js and Express API",
      "4. MongoDB and Mongoose",
      "5. Connecting the Pieces",
      "6. Deployment Checklist"
    ],
    coverImage: {
      url: "/resources/books/mern-stack-starter-guide.svg",
      alt: "MERN Stack Starter Guide book cover"
    },
    pdfUrl: "/resources/books/mern-stack-starter-guide.pdf",
    fileType: "PDF",
    fileSize: "7.8 KB",
    status: "published",
    isFeatured: true,
    publishedAt: PUBLISHED_AT,
    isInitialResource: true
  },
  {
    _id: "initial-book-prompt-engineering-for-developers",
    slug: "prompt-engineering-for-developers",
    title: "Prompt Engineering for Developers",
    author: "Abu Fazal",
    description:
      "Practical notes on writing clear prompts, providing useful context, reviewing AI output and using AI tools responsibly in development.",
    category: "AI-Assisted Development",
    accessType: "free",
    tableOfContents: [
      "1. Prompting Basics",
      "2. Giving Context",
      "3. Reviewing AI Output",
      "4. Debugging with AI",
      "5. Good Practices"
    ],
    coverImage: {
      url: "/resources/books/prompt-engineering-for-developers.svg",
      alt: "Prompt Engineering for Developers book cover"
    },
    pdfUrl: "/resources/books/prompt-engineering-for-developers.pdf",
    fileType: "PDF",
    fileSize: "5.4 KB",
    status: "published",
    isFeatured: false,
    publishedAt: PUBLISHED_AT,
    isInitialResource: true
  }
];

export const INITIAL_NOTES = [
  {
    _id: "initial-note-javascript-basics",
    slug: "javascript-basics-hinglish-notes",
    title: "JavaScript Basics - Hinglish Notes",
    subject: "JavaScript",
    topic: "Variables, Functions & Loops",
    author: "Abu Fazal",
    description:
      "JavaScript ke basic concepts simple Hinglish me: variables, data types, functions, conditions aur loops ke practical examples.",
    category: "Web Development",
    accessType: "free",
    tableOfContents: [
      "Variables aur Data Types",
      "Functions",
      "Conditions aur Loops",
      "Practice"
    ],
    coverImage: {
      url: "/resources/notes/javascript-basics-hinglish-notes.svg",
      alt: "JavaScript Basics Hinglish Notes cover"
    },
    pdfUrl: "/resources/notes/javascript-basics-hinglish-notes.pdf",
    fileType: "PDF",
    fileSize: "5.0 KB",
    contentHtml: `
      <h2>Variables aur Data Types</h2>
      <p>JavaScript me variable banane ke liye <code>let</code>, <code>const</code> ya <code>var</code> use hota hai. Aaj ke code me <code>let</code> aur <code>const</code> prefer karein: <code>const</code> un values ke liye jo change nahi hoti, aur <code>let</code> un values ke liye jo baad me update hoti hain.</p>
      <p>Common data types hain string, number, boolean, null, undefined, object aur array. Type samajhna zaroori hai kyunki comparison aur calculations me isi se behaviour decide hota hai.</p>
      <pre><code>const name = "Abu";
let score = 0;
const skills = ["HTML", "CSS", "JavaScript"];
score = score + 10;</code></pre>
      <h2>Functions</h2>
      <p>Function reusable code ka block hota hai. Aap function declaration ya arrow function use kar sakte hain. Parameters input hote hain aur return value output deta hai.</p>
      <p>Chhote, single-purpose functions likhna code ko test karna aur samajhna easy banata hai.</p>
      <pre><code>function add(a, b) {
  return a + b;
}

const greet = (name) =&gt; "Hello, " + name;</code></pre>
      <h2>Conditions aur Loops</h2>
      <p><code>if</code> / <code>else</code> se conditions check hoti hain. Array ke har item par kaam karne ke liye <code>for...of</code>, <code>map</code>, <code>filter</code> ya <code>forEach</code> use kar sakte hain.</p>
      <p>Loop me tab tak rukna chahiye jab tak condition false na ho jaye; warna infinite loop ho sakta hai.</p>
      <pre><code>const numbers = [1, 2, 3, 4];
const doubled = numbers.map((n) =&gt; n * 2);
const even = numbers.filter((n) =&gt; n % 2 === 0);</code></pre>
      <h2>Practice</h2>
      <p>Ek chhota program likhein jo student ke marks array se average nikaale aur bataye ki student pass hai ya fail. Isme variables, function, loop aur condition ka use karein.</p>
    `,
    status: "published",
    isFeatured: true,
    publishedAt: PUBLISHED_AT,
    isInitialResource: true
  },
  {
    _id: "initial-note-react-fundamentals",
    slug: "react-fundamentals-hinglish-notes",
    title: "React Fundamentals - Hinglish Notes",
    subject: "React",
    topic: "Components, Props & State",
    author: "Abu Fazal",
    description:
      "React ke fundamentals Hinglish me: components, props, state, events aur lists ke saath practical examples.",
    category: "Frontend",
    accessType: "free",
    tableOfContents: [
      "Components",
      "Props",
      "State aur Events",
      "Lists aur Keys",
      "Practice"
    ],
    coverImage: {
      url: "/resources/notes/react-fundamentals-hinglish-notes.svg",
      alt: "React Fundamentals Hinglish Notes cover"
    },
    pdfUrl: "/resources/notes/react-fundamentals-hinglish-notes.pdf",
    fileType: "PDF",
    fileSize: "5.3 KB",
    contentHtml: `
      <h2>Components</h2>
      <p>React me UI chhote components me divide hoti hai. Har component ek function hota hai jo JSX return karta hai. Component ka naam Capital letter se start hota hai.</p>
      <p>Ek accha component ek clear kaam karta hai aur reusable hota hai, jaise <code>Button</code>, <code>Card</code> ya <code>ProjectList</code>.</p>
      <pre><code>function Welcome({ name }) {
  return &lt;h2&gt;Hello, {name}&lt;/h2&gt;;
}</code></pre>
      <h2>Props</h2>
      <p>Props parent component se child component me data bhejne ka tarika hai. Props read-only hote hain; child unhe change nahi karta.</p>
      <p>Agar same component ko different data ke saath use karna ho, to props best option hai.</p>
      <h2>State aur Events</h2>
      <p>State component ke andar change hone wala data hai. <code>useState</code> hook se state banate hain aur setter function se update karte hain.</p>
      <p>Button click, input change jaise events par handler function call hota hai. State update hone par React UI ko re-render karta hai.</p>
      <pre><code>import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return (
    &lt;button onClick={() =&gt; setCount(count + 1)}&gt;
      Count: {count}
    &lt;/button&gt;
  );
}</code></pre>
      <h2>Lists aur Keys</h2>
      <p>Array ko UI me dikhane ke liye <code>map</code> use karte hain. Har item ko stable <code>key</code> dena chahiye, jaise item ka id, taaki React updates ko efficiently track kar sake.</p>
      <pre><code>const projects = [{ id: 1, title: "Sabr Studio" }];
projects.map((project) =&gt; &lt;li key={project.id}&gt;{project.title}&lt;/li&gt;);</code></pre>
      <h2>Practice</h2>
      <p>Ek todo list banayein jisme input se naya item add ho, item complete mark ho sake aur list empty hone par message dikhe. Isse state, events aur lists ki practice ho jayegi.</p>
    `,
    status: "published",
    isFeatured: false,
    publishedAt: PUBLISHED_AT,
    isInitialResource: true
  },
  {
    _id: "initial-note-mongodb-mongoose",
    slug: "mongodb-mongoose-hinglish-notes",
    title: "MongoDB & Mongoose - Hinglish Notes",
    subject: "MongoDB",
    topic: "Schema, Model & CRUD",
    author: "Abu Fazal",
    description:
      "MongoDB aur Mongoose ke basics Hinglish me: collection, document, schema, model aur CRUD operations ke examples.",
    category: "Database",
    accessType: "free",
    tableOfContents: [
      "MongoDB Basics",
      "Mongoose Schema aur Model",
      "CRUD Operations",
      "Practical Tips"
    ],
    coverImage: {
      url: "/resources/notes/mongodb-mongoose-hinglish-notes.svg",
      alt: "MongoDB and Mongoose Hinglish Notes cover"
    },
    pdfUrl: "/resources/notes/mongodb-mongoose-hinglish-notes.pdf",
    fileType: "PDF",
    fileSize: "4.9 KB",
    contentHtml: `
      <h2>MongoDB Basics</h2>
      <p>MongoDB ek document database hai. Data collection me documents ke roop me store hota hai, aur documents JSON jaisa structure rakhte hain.</p>
      <p>Relational database ki tarah tables aur rows ki jagah yahan collections aur documents hote hain. Har document me alag fields ho sakte hain, lekin consistent structure rakhna better hai.</p>
      <h2>Mongoose Schema aur Model</h2>
      <p>Mongoose MongoDB ke liye schema define karne ka easy tarika deta hai. Schema fields, types, required constraints aur defaults batata hai. Model schema ka compiled version hota hai jise query ke liye use karte hain.</p>
      <pre><code>const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: String
}, { timestamps: true });

const Note = mongoose.model("Note", noteSchema);</code></pre>
      <h2>CRUD Operations</h2>
      <p>Create ke liye <code>new Model()</code> ke baad <code>save()</code> ya <code>Model.create()</code> use hota hai. Read ke liye <code>find</code>, <code>findOne</code> aur <code>findById</code> hote hain. Update ke liye <code>findByIdAndUpdate</code> aur delete ke liye <code>findByIdAndDelete</code> use hota hai.</p>
      <pre><code>const note = await Note.create({ title: "JS Notes", slug: "js-notes" });
const list = await Note.find();
await Note.findByIdAndUpdate(note._id, { content: "Updated" });</code></pre>
      <h2>Practical Tips</h2>
      <p>Public APIs me sirf zaroori fields return karein aur database errors ko handle karein. Connection string environment variable me rakhein. Production me indexes aur validation ko zaroor test karein.</p>
    `,
    status: "published",
    isFeatured: false,
    publishedAt: PUBLISHED_AT,
    isInitialResource: true
  }
];

function normalizeQuery(value) {
  return String(value || "").trim().toLowerCase();
}

function toFilterSlug(value) {
  return normalizeQuery(value).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function matchesFilters(item, { q, accessType, category }, searchFields) {
  const normalizedQuery = normalizeQuery(q);
  if (accessType && item.accessType !== accessType) return false;
  if (category && item.category !== category && toFilterSlug(item.category) !== toFilterSlug(category)) return false;
  if (!normalizedQuery) return true;
  return searchFields.some((field) => String(item[field] || "").toLowerCase().includes(normalizedQuery));
}

function paginate(items, page = 1, limit = 9) {
  const safePage = Math.max(1, Number(page) || 1);
  const totalPages = Math.max(1, Math.ceil(items.length / limit));
  const currentPage = Math.min(safePage, totalPages);
  const start = (currentPage - 1) * limit;
  return {
    items: items.slice(start, start + limit),
    meta: {
      page: currentPage,
      limit,
      total: items.length,
      totalPages
    }
  };
}

export function listInitialBooks({ page, q, accessType, category } = {}) {
  const filtered = INITIAL_BOOKS.filter((book) =>
    matchesFilters(book, { q, accessType, category }, ["title", "author", "description", "category"])
  );
  return paginate(filtered, page, 9);
}

export function findInitialBookBySlug(slug) {
  return INITIAL_BOOKS.find((book) => book.slug === slug) || null;
}

export function getInitialBookCategories() {
  return Array.from(new Set(INITIAL_BOOKS.map((book) => book.category))).map((name) => ({
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  }));
}

export function listInitialNotes({ page, q, accessType, category } = {}) {
  const filtered = INITIAL_NOTES.filter((note) =>
    matchesFilters(note, { q, accessType, category }, ["title", "subject", "topic", "description", "category"])
  );
  return paginate(filtered, page, 9);
}

export function findInitialNoteBySlug(slug) {
  return INITIAL_NOTES.find((note) => note.slug === slug) || null;
}

export function getInitialNoteCategories() {
  return Array.from(new Set(INITIAL_NOTES.map((note) => note.category))).map((name) => ({
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  }));
}

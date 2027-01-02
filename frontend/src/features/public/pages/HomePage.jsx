import React, { Suspense, lazy, memo, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { SiReact, SiNodedotjs, SiTailwindcss, SiMongodb, SiGithub, SiJavascript, SiExpress, SiGit, SiVercel, SiFigma } from "react-icons/si";
import { Link } from "react-router-dom";
import { useThemeStore } from "../../../shared/store/index.js";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
import { ElasticDivider } from "../../../design-system/atoms/Divider.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { SplitScrollReveal } from "../../../design-system/atoms/SplitScrollReveal.jsx";
import TechText from "../../../design-system/atoms/TechText.jsx";
import { ToolStack } from "../../../design-system/molecules/ToolStack.jsx";
import { EnquiryForm } from "../../../design-system/organisms/EnquiryForm.jsx";
import { CardHoverEffect, FaqAccordion, ScrollWordText, TestimonialCards } from "../../../design-system/organisms/ContactCardHoverEffect.jsx";
import { ExpandableGallery, ScrollCardAccordion } from "../../../components/ui/card-hover-effect.jsx";
import { Highlight } from "../../../components/ui/hero-highlight.jsx";
import { RaindropShader } from "../../../components/ui/raindrop-shader.jsx";
import TrueFocus from "../../../components/ui/TrueFocus.jsx";
import lanyardPlaceholder from "../../../assets/lanyard-placeholder.svg";

const Lanyard = lazy(() => import("../../../components/ui/Lanyard.jsx"));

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

const HOME_FAQ = [
  { id: "services", question: "What services do you offer?", answer: ["I build full-stack web applications with React, Node.js, Express, MongoDB and Mongoose, develop responsive interfaces and REST APIs, explore AI-assisted development, and teach computer fundamentals and web development."] },
  { id: "process", question: "What does your project process look like?", answer: ["We start by discussing your goals, users and scope. I then plan the work, build in reviewable stages and test the finished experience before handover."] },
  { id: "stack", question: "Which technologies do you work with?", answer: ["My core stack includes HTML, CSS, JavaScript, React, Tailwind CSS, Node.js, Express, MongoDB and Mongoose. I choose supporting tools based on the needs of each project."] },
  { id: "timeline", question: "How long does a typical project take?", answer: ["The timeline depends on the scope and integrations. After an initial discussion, I can outline milestones and share an estimated schedule."] },
  { id: "remote", question: "Do you work with remote clients?", answer: ["Yes, remote collaboration can be arranged. We can agree on a communication schedule and regular progress reviews before starting."] },
  { id: "contact", question: "How can I get started with a project?", answer: ["Use the enquiry form below to share your idea, goals and expected timeline. I can review the details and discuss the next steps with you."] }
];

// These are the original, clearly labeled sample cards from the GitHub version.
const HOME_TESTIMONIALS = [
  { id: "sample-1", name: "Founder name", role: "Founder", company: "Jamia Academy", quote: "The team brought a clear structure to our product and made the development process easy to follow from the first discussion." },
  { id: "sample-2", name: "Founder name", role: "Founder", company: "Sabr Studio", quote: "The final experience was fast, thoughtful, and easy to maintain. Communication stayed clear throughout the project." },
  { id: "sample-3", name: "Client name", role: "Project Lead", company: "Unite for Nation", quote: "Our ideas were translated into a polished interface with careful attention to the details that matter to our users." },
  { id: "sample-4", name: "Client name", role: "Product Lead", company: "Product Team", quote: "The technical guidance helped us make confident decisions and gave our team a solid foundation for the next phase." },
  { id: "sample-5", name: "Client name", role: "Project Lead", company: "Education Team", quote: "We appreciated the collaborative approach, consistent updates, and the focus on delivering a reliable product." }
];

const TOOL_STACK_ITEMS = [
  { name: "React", role: "Frontend library", icon: <SiReact />, tone: "react" },
  { name: "JavaScript", role: "Language", icon: <SiJavascript />, tone: "js" },
  { name: "Node.js", role: "Runtime", icon: <SiNodedotjs />, tone: "node" },
  { name: "Express", role: "Backend framework", icon: <SiExpress />, tone: "express" },
  { name: "Tailwind CSS", role: "Styling", icon: <SiTailwindcss />, tone: "tailwind" },
  { name: "MongoDB", role: "Database", icon: <SiMongodb />, tone: "mongodb" },
  { summary: true, value: "20+", name: "Tools in total", role: "Across my stack" }
];

const PROJECTS = [
  {
    id: "sabr-studio",
    client: "SABR STUDIO",
    category: "FREELANCE PROJECT / INTERIOR DESIGN & RETAIL PLATFORM",
    title: "Sabr Studio",
    description: "Interior design and architecture platform featuring project showcases, retail products, cart and checkout, customer accounts, enquiry management and an admin dashboard.",
    technologies: "React • Vite • Tailwind CSS • Node.js • Express • MongoDB",
    image: "/projects/sabr-studio-desktop.png"
  },
  {
    id: "jamia-academy",
    client: "JAMIA ACADEMY",
    category: "FREELANCE PROJECT / EDUCATIONAL WEBSITE",
    title: "Jamia Academy",
    description: "Educational website for a computer and skills training institute with a course catalogue, course details, WhatsApp enquiry, gallery, contact page and SEO foundations.",
    technologies: "React • Vite • Tailwind CSS • Framer Motion • GSAP",
    image: "/projects/jamia-academy-desktop.png"
  },
  {
    id: "unite-for-nation",
    client: "UNITE FOR NATION",
    category: "HUMAN RIGHTS / ORGANIZATION WEBSITE",
    title: "Unite for Nation",
    description: "Web presence for a human rights organization including informational pages, a fieldwork gallery, contact options and donation functionality.",
    technologies: "React • Vite • Framer Motion • Lenis • JavaScript",
    image: "/projects/unite-for-nation-desktop.png"
  }
];

const TECHNOLOGY_GROUPS = [
  {
    title: "01 / FRONTEND",
    image: "/2.png",
    summary: "Crafting responsive, accessible interfaces with smooth motion, clean component architecture, and mobile-first layouts across every screen size.",
    highlights: [
      "Mobile-first responsive layouts",
      "Reusable React component systems",
      "Smooth motion & micro-interactions"
    ],
    focusNote: "Clarity, speed & cross-device polish",
    items: ["HTML", "CSS", "JavaScript", "React", "Responsive UI", "Tailwind CSS", "Framer Motion"]
  },
  {
    title: "02 / BACKEND",
    image: "/1.png",
    summary: "Building structured server-side logic and reliable REST APIs that connect interfaces smoothly with validation, authentication, and clean data flows.",
    highlights: [
      "RESTful API design & routing",
      "Node.js & Express architecture",
      "Validation & clean error handling"
    ],
    focusNote: "Reliable endpoints & maintainable APIs",
    items: ["Node.js", "Express.js", "REST APIs"]
  },
  {
    title: "03 / DATABASE",
    image: "/3.png",
    summary: "Designing flexible schemas, efficient queries, and dependable data persistence with document databases, caching layers, and modern ORM workflows.",
    highlights: [
      "Schema modeling & relationships",
      "MongoDB & Mongoose querying",
      "Caching & search foundations"
    ],
    focusNote: "Structured models & data integrity",
    items: ["MongoDB", "Mongoose", "Redis", "Prisma", "Elasticsearch"]
  },
  {
    title: "04 / TOOLS, DEPLOYMENT & AI",
    image: "/4.png",
    summary: "Streamlining planning, version control, API testing, hosting, and faster iteration using modern developer tooling with AI-assisted workflows.",
    highlights: [
      "Git, GitHub & API testing",
      "Cloud hosting & deployment",
      "Prompt engineering & AI coding"
    ],
    focusNote: "Faster shipping with practical workflows",
    items: ["Git", "GitHub", "VS Code", "Postman", "Figma", "Vercel", "Netlify", "Hostinger", "Prompt Engineering", "AI-Assisted Coding", "Vibe Coding"]
  }
];

const TECH_GALLERY_ITEMS = TECHNOLOGY_GROUPS.map((group) => ({
  ...group,
  title: group.title.replace(/^\d+\s*\/\s*/, "")
}));

function renderTechnologyDescription(group) {
  return (
    <span className="expand-gallery__pills">
      {group.items.map((item) => <span key={item} className="expand-gallery__pill">{item}</span>)}
    </span>
  );
}

const TECH_LOGOS = [
  { node: <SiReact />, title: "React", href: "https://react.dev", hoverColor: "#0e9cb8" },
  { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", hoverColor: "#d4a600" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org", hoverColor: "#5FA04E" },
  { node: <SiExpress />, title: "Express", href: "https://expressjs.com", hoverColor: "currentColor" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com", hoverColor: "#06B6D4" },
  { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com", hoverColor: "#47A248" },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com", hoverColor: "#F05032" },
  { node: <SiGithub />, title: "GitHub", href: "https://github.com", hoverColor: "currentColor" },
  { node: <SiVercel />, title: "Vercel", href: "https://vercel.com", hoverColor: "currentColor" },
  { node: <SiFigma />, title: "Figma", href: "https://www.figma.com", hoverColor: "#F24E1E" }
];

const SERVICES = [
  { title: "Full Stack & MERN Development", description: "Building end-to-end web applications with React, Node.js, Express, MongoDB and Mongoose.", image: "/1.png" },
  { title: "Frontend & Responsive UI", description: "Creating responsive websites with clear interfaces, Tailwind CSS, Framer Motion and practical UI implementation.", image: "/2.png" },
  { title: "Backend APIs & Database Integration", description: "Developing REST APIs with Express.js and integrating MongoDB databases with Mongoose.", image: "/3.png" },
  { title: "AI-Assisted Development", description: "Using prompt engineering and AI-assisted coding tools as part of the development workflow.", image: "/4.png" },
  { title: "Technical Instruction", description: "Teaching computer fundamentals and web development, including HTML, CSS, JavaScript and practical website projects.", image: "/5.png" }
];

const JOURNAL_ARTICLES = [
  {
    slug: "my-web-development-journey",
    issue: "01",
    tone: 0,
    icon: "target",
    category: "Learning Journey",
    dateLabel: "Dec 27, 2026",
    readTime: "5 min read",
    topics: ["HTML & CSS", "React", "Full-Stack"],
    title: "Meri Web Development Journey: HTML Se Full-Stack Tak",
    excerpt: "Kaise HTML aur CSS se shuru hokar frontend, full-stack development, APIs aur databases ko samajhne tak ka safar aage badha."
  },
  {
    slug: "html-css-javascript-foundations",
    issue: "02",
    tone: 1,
    icon: "code2",
    category: "Web Development",
    dateLabel: "Dec 24, 2026",
    readTime: "5 min read",
    topics: ["Semantic HTML", "CSS Layout", "JavaScript"],
    title: "HTML, CSS Aur JavaScript: Web Ki Foundation",
    excerpt: "Web development ke teen core pillars ko simple language me samajhiye aur ek chhote practice project se shuru kijiye."
  },
  {
    slug: "mern-stack-overview",
    issue: "03",
    tone: 2,
    icon: "layers",
    category: "MERN Stack",
    dateLabel: "Dec 20, 2026",
    readTime: "6 min read",
    topics: ["MongoDB", "Express", "React & Node"],
    title: "MERN Stack Explained: React Se MongoDB Tak",
    excerpt: "MongoDB, Express, React aur Node.js kaise milkar ek full-stack application banate hain, iska practical overview."
  }
];

function handleJournalPointerMove(event) {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

const PROFILE_IMAGE = "/Tempersonal.png";
const HERO_GARDEN_IMAGE = "https://assets.aceternity.com/components/garden.webp";
const HERO_GARDEN_POSTER = "https://assets.aceternity.com/components/garden-still.webp";

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const SMOOTH_TAU = 0.25;
const GLIDE_TAU = 0.8;
const DRAG_THRESHOLD = 6;
const MAX_FLING = 4000;
const INTRO_TIME = 0.7;
const INTRO_STAGGER = 0.45;
const HALF_SQRT_PI = Math.sqrt(Math.PI) / 2;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const toCssLength = value => (typeof value === 'number' ? `${value}px` : (value ?? undefined));

const erf = x => {
  const a = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * a);
  const y =
    1 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
  return x < 0 ? -y : y;
};

const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const easeOut = t => 1 - Math.pow(1 - t, 3);

const smootherstep = t => t * t * t * (t * (t * 6 - 15) + 10);

const fadeMask = (size, vertical) => {
  const span = clamp(size, 0, 0.5) * 100;
  if (span <= 0) return undefined;
  const stops = [];
  for (let i = 0; i <= 12; i++) {
    stops.push(`rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${((span * i) / 12).toFixed(3)}%`);
  }
  for (let i = 12; i >= 0; i--) {
    stops.push(`rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${(100 - (span * i) / 12).toFixed(3)}%`);
  }
  return `linear-gradient(${vertical ? 'to bottom' : 'to right'}, ${stops.join(', ')})`;
};

const rotationMatrix = (degX, degY) => {
  const a = (degX * Math.PI) / 180;
  const b = (degY * Math.PI) / 180;
  const ca = Math.cos(a);
  const sa = Math.sin(a);
  const cb = Math.cos(b);
  const sb = Math.sin(b);
  return [cb, 0, sb, sa * sb, ca, -sa * cb, -ca * sb, sa, ca * cb];
};

const unproject = (m, depth, sx, sy) => {
  const den = m[8] * depth - m[2] * sx - m[5] * sy;
  if (den <= 1e-6) return null;
  const t = (m[8] * depth) / den;
  if (t <= 0) return null;
  const qx = t * sx;
  const qy = t * sy;
  const qz = depth * (1 - t);
  return [m[0] * qx + m[3] * qy + m[6] * qz, m[1] * qx + m[4] * qy + m[7] * qz];
};

const project = (m, depth, px, py) => {
  const k = depth / (depth - (m[6] * px + m[7] * py));
  return [(m[0] * px + m[1] * py) * k, (m[3] * px + m[4] * py) * k];
};

const createEngine = (root, track, config, setLayout) => {
  const query = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const st = {
    offset: 0,
    velocity: 0,
    period: 0,
    length: 0,
    box: [0, 0],
    items: [],
    snaps: [],
    pitch: 0,
    crossMax: 0,
    sizeMax: 0,
    tipMax: 0,
    geo: null,
    layout: { copies: 2, primary: 0 },
    hovered: false,
    focused: false,
    pointer: null,
    pointerInside: false,
    mag: 0,
    magU: 0,
    magReady: false,
    drag: null,
    glide: false,
    suppressUntil: 0,
    pressedAt: -1e9,
    move: null,
    hold: 0,
    seek: null,
    scrollVel: 0,
    scrollY: window.scrollY,
    scrollT: 0,
    visible: typeof IntersectionObserver === 'undefined',
    introStart: -1,
    introDone: !config.current.intro,
    itemMode: false,
    active: null,
    raf: 0,
    last: 0,
    reduced: !!query?.matches,
    destroyed: false
  };

  const collect = () => {
    const items = [];
    Array.from(track.children).forEach((list, copy) => {
      Array.from(list.children).forEach((el, index) => {
        items.push({
          el,
          copy,
          index,
          content: el.children[0] || null,
          tip: el.children[1] || null,
          center: 0,
          size: 0,
          cross: 0,
          t: '',
          o: '',
          v: '',
          z: '',
          s: '',
          p: ''
        });
      });
    });
    st.items = items;
    st.active = null;
  };

  const clearItems = () => {
    for (const it of st.items) {
      it.el.style.transform = '';
      it.el.style.opacity = '';
      it.el.style.visibility = '';
      it.el.style.zIndex = '';
      if (it.content) it.content.style.transform = '';
      if (it.tip) it.tip.style.transform = '';
      it.t = it.o = it.v = it.z = it.s = it.p = '';
    }
  };

  const geometry = () => {
    const cfg = config.current;
    const L = st.length;
    const P = st.period;
    const hc = st.crossMax;
    const w = st.sizeMax;
    const bend = clamp(cfg.bend, -1, 1);
    const geo = {
      mode: cfg.layout,
      shift: 0,
      uMin: -L / 2 - w,
      uMax: L / 2 + w,
      lead: 0,
      focus: clamp(cfg.focus, 0, 1) * 0.9,
      focusSigma: Math.max(40, L * 0.18),
      magnify: clamp(cfg.magnify, 0, 1),
      magSigma: Math.max(hc * 1.4, st.pitch * 1.1),
      amp: 0,
      k: 0,
      R: 0,
      sign: 1,
      limit: 0,
      C: 0,
      alpha: 0,
      depth: 0,
      pf: 1,
      tilted: false,
      tiltX: 0,
      tiltY: 0,
      m: [1, 0, 0, 0, 1, 0, 0, 0, 1],
      persp: 0
    };
    let pad = cfg.scaleOnHover ? hc * 0.1 : 0;
    const lens = (1 + geo.focus) * (1 + geo.magnify) - 1;
    if (geo.mode === 'wave') {
      geo.amp = bend * (hc * 0.6 + L * 0.035);
      geo.k = (2 * Math.PI) / Math.max(1, L / 1.25);
      pad += Math.abs(geo.amp) + (lens * hc) / 2 + hc * 0.08;
    } else if (geo.mode === 'arc' && Math.abs(bend) > 0.005) {
      const edge = Math.abs(bend) * (Math.PI / 4);
      const R = L / 2 / Math.sin(edge);
      const sag = R * (1 - Math.cos(edge));
      geo.R = R;
      geo.sign = Math.sign(bend);
      geo.shift = sag / 2;
      geo.limit = Math.PI * 0.6;
      const reach = R * Math.min(Math.PI / 2, Math.asin(Math.min(1, (L / 2 + w) / R))) + w;
      geo.uMin = -reach;
      geo.uMax = reach;
      pad += sag / 2 + (w / 2) * Math.sin(edge) + (lens * hc) / 2;
    } else if (geo.mode === 'orbit') {
      const R = Math.max(40, L * 0.43 - w * 0.2);
      const k = Math.max(1, Math.round((2 * Math.PI * R) / P));
      const alpha = Math.sign(bend) * Math.atan2(Math.abs(bend) * Math.max(hc * 2, R * 0.36), R);
      const depth = R * 5;
      const pf = depth / (depth - R * Math.cos(alpha));
      const pb = depth / (depth + R * Math.cos(alpha));
      const yf = R * Math.sin(alpha) * pf;
      const yb = -R * Math.sin(alpha) * pb;
      const grow = (1 + lens) * (cfg.scaleOnHover ? 1.2 : 1);
      const lo = Math.min(yf - (hc * pf * grow) / 2, yb - (hc * pb) / 2);
      const hi = Math.max(yf + (hc * pf * grow) / 2, yb + (hc * pb) / 2);
      geo.R = R;
      geo.C = k * P;
      geo.alpha = alpha;
      geo.depth = depth;
      geo.pf = pf;
      geo.shift = (lo + hi) / 2;
      geo.uMin = -geo.C / 2;
      geo.uMax = geo.C / 2;
      pad = Math.max(0, (hi - lo) / 2 - hc / 2);
    } else {
      pad += (lens * hc) / 2;
    }
    if (cfg.labels === 'hover') pad += cfg.vertical ? st.tipMax : hc * 0.2 + Math.max(11, hc * 0.26) * 1.3;
    const tx = clamp(cfg.tiltX, -60, 60);
    const ty = clamp(cfg.tiltY, -60, 60);
    if (Math.abs(tx) > 0.01 || Math.abs(ty) > 0.01) {
      geo.tilted = true;
      geo.tiltX = tx;
      geo.tiltY = ty;
      geo.m = rotationMatrix(tx, ty);
      geo.persp = Math.max(L, 480) * 1.3;
      const edge = L / 2 + w;
      const along = s => {
        const p = cfg.vertical ? unproject(geo.m, geo.persp, 0, s) : unproject(geo.m, geo.persp, s, 0);
        if (!p) return Math.sign(s) * L * 4;
        return clamp(cfg.vertical ? p[1] : p[0], -L * 4, L * 4);
      };
      const a = along(-edge);
      const b = along(edge);
      geo.uMin = Math.min(geo.uMin, a, b) - w;
      geo.uMax = Math.max(geo.uMax, a, b) + w;
      const band = hc / 2 + pad;
      let reach = band;
      for (const u of [a, b, 0]) {
        for (const v of [-band, band]) {
          const q = cfg.vertical ? project(geo.m, geo.persp, v, u) : project(geo.m, geo.persp, u, v);
          reach = Math.max(reach, Math.abs(cfg.vertical ? q[0] : q[1]));
        }
      }
      pad = reach - hc / 2;
    }
    const extra = cfg.links ? 2 : 0;
    geo.lead = (Math.max(0, Math.ceil((-geo.uMin - L / 2) / P)) + extra) * P;
    const copies = Math.max(2, Math.ceil((geo.uMax + L / 2 + geo.lead) / P) + 2 + (extra ? 1 : 0));
    const primary = Math.min(copies - 1, Math.floor((geo.lead + L / 2) / P));
    st.geo = geo;
    root.style.setProperty('--logoloop-pad', `${Math.ceil(pad)}px`);
    root.style.perspective = geo.tilted ? `${geo.persp}px` : '';
    track.style.transformOrigin = geo.tilted ? (cfg.vertical ? `50% ${L / 2}px` : `${L / 2}px 50%`) : '';
    if (copies !== st.layout.copies || primary !== st.layout.primary) {
      st.layout = { copies, primary };
      setLayout(st.layout);
    }
  };

  const measure = () => {
    const cfg = config.current;
    const lists = track.children;
    if (!lists.length || !st.items.length) {
      st.period = 0;
      return;
    }
    if (cfg.vertical) {
      const parentHeight = root.parentElement?.clientHeight ?? 0;
      if (parentHeight > 0 && root.style.height !== `${Math.ceil(parentHeight)}px`) {
        root.style.height = `${Math.ceil(parentHeight)}px`;
      }
    } else if (root.style.height) {
      root.style.height = '';
    }
    track.style.transform = 'none';
    clearItems();
    const rootRect = root.getBoundingClientRect();
    const k = root.offsetWidth ? rootRect.width / root.offsetWidth || 1 : 1;
    const trackRect = track.getBoundingClientRect();
    const origin = cfg.vertical ? trackRect.top : trackRect.left;
    let crossMax = 0;
    let sizeMax = 0;
    let tipMax = 0;
    for (const it of st.items) {
      const r = it.el.getBoundingClientRect();
      it.center = ((cfg.vertical ? r.top + r.height / 2 : r.left + r.width / 2) - origin) / k;
      it.size = (cfg.vertical ? r.height : r.width) / k;
      it.cross = (cfg.vertical ? r.width : r.height) / k;
      crossMax = Math.max(crossMax, it.cross);
      sizeMax = Math.max(sizeMax, it.size);
      if (it.tip && it.copy === 0) tipMax = Math.max(tipMax, it.tip.offsetWidth);
    }
    const a = lists[0].getBoundingClientRect();
    const b = lists[1] ? lists[1].getBoundingClientRect() : null;
    st.period = (b ? (cfg.vertical ? b.top - a.top : b.left - a.left) : cfg.vertical ? a.height : a.width) / k;
    const cs = getComputedStyle(root);
    st.box = [root.offsetWidth, root.offsetHeight];
    st.length = cfg.vertical
      ? root.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
      : root.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    st.crossMax = crossMax;
    st.sizeMax = sizeMax;
    st.tipMax = tipMax + crossMax * 0.25;
    const first = st.items.filter(it => it.copy === 0);
    st.pitch = first.length ? st.period / first.length : st.period;
    st.snaps = first.map(it => it.center);
    st.itemMode = false;
    if (st.period <= 0) return;
    geometry();
  };

  const pointerU = () => {
    const geo = st.geo;
    if (!st.pointer || !geo) return null;
    const cfg = config.current;
    let sx = st.pointer[0] - st.box[0] / 2;
    let sy = st.pointer[1] - st.box[1] / 2;
    if (geo.tilted) {
      const p = unproject(geo.m, geo.persp, sx, sy);
      if (!p) return null;
      sx = p[0];
      sy = p[1];
    }
    const s = cfg.vertical ? sy : sx;
    if (geo.mode === 'arc' && geo.R) return geo.R * Math.asin(clamp(s / geo.R, -1, 1));
    if (geo.mode === 'orbit') return Math.asin(clamp(s / (geo.R * geo.pf), -1, 1));
    return s;
  };

  const snapTarget = (from, dir) => {
    const P = st.period;
    const base = st.length / 2 + (st.geo?.lead ?? 0);
    let best = null;
    for (const c of st.snaps) {
      const s = c - base;
      const candidate = dir > 0 ? s + P * Math.ceil((from + 0.5 - s) / P) : s + P * Math.floor((from - 0.5 - s) / P);
      if (best === null || (dir > 0 ? candidate < best : candidate > best)) best = candidate;
    }
    return best ?? from;
  };

  const nearestSnap = value => {
    const P = st.period;
    const base = st.length / 2 + (st.geo?.lead ?? 0);
    let best = value;
    let dist = Infinity;
    for (const c of st.snaps) {
      const s = c - base;
      const candidate = s + P * Math.round((value - s) / P);
      if (Math.abs(candidate - value) < dist) {
        dist = Math.abs(candidate - value);
        best = candidate;
      }
    }
    return best;
  };

  const startMove = (target, duration) => {
    st.move = { from: st.offset, delta: target - st.offset, t: 0, dur: duration };
  };

  const stepTiming = speed => {
    const cycle = st.pitch / Math.max(1, Math.abs(speed));
    const move = clamp(cycle * 0.55, 0.35, 0.9);
    return { move, hold: Math.max(0.35, cycle - move) };
  };

  const write = (it, key, prop, value, target) => {
    if (it[key] !== value) {
      it[key] = value;
      target.style[prop] = value;
    }
  };

  const render = now => {
    const cfg = config.current;
    const geo = st.geo;
    const L = st.length;
    const half = L / 2;
    const T = -st.offset - geo.lead;
    const lineT = cfg.vertical
      ? `translate3d(0px, ${T.toFixed(2)}px, 0px)`
      : `translate3d(${T.toFixed(2)}px, 0px, 0px)`;
    track.style.transform = geo.tilted ? `rotateX(${geo.tiltX}deg) rotateY(${geo.tiltY}deg) ${lineT}` : lineT;
    const introRunning = st.introStart >= 0;
    const elapsed = introRunning ? (now - st.introStart) / 1000 : 0;
    const lensFocus = geo.mode === 'orbit' ? clamp(cfg.focus, 0, 1) * 0.9 : geo.focus;
    const lensMag = geo.magnify * st.mag;
    const cursorActive = lensMag > 0 && st.mag > 0.5 && geo.mode !== 'orbit';
    const wantsActive = cfg.focus > 0 || cfg.step || cursorActive;
    const needItems = geo.mode !== 'line' || lensFocus > 0 || lensMag > 0.0005 || introRunning;
    if (!needItems && st.itemMode) clearItems();
    st.itemMode = needItems;
    if (!needItems && !wantsActive) {
      if (st.active) {
        st.active.el.removeAttribute('data-active');
        st.active = null;
      }
      return;
    }
    let best = null;
    let bestDist = Infinity;
    for (const it of st.items) {
      const u = T + it.center - half;
      let x = u;
      let y = 0;
      let rot = 0;
      let scale = 1;
      let opacity = 1;
      let z = '';
      let hidden = false;
      let dist = Math.abs(u);
      if (geo.mode === 'orbit') {
        if (u < -geo.C / 2 || u >= geo.C / 2) {
          hidden = true;
        } else {
          const th = (2 * Math.PI * u) / geo.C;
          const Z = geo.R * Math.cos(th);
          const p = geo.depth / (geo.depth - Z * Math.cos(geo.alpha));
          x = geo.R * Math.sin(th) * p;
          y = Z * Math.sin(geo.alpha) * p - geo.shift;
          scale = p;
          if (lensFocus > 0) scale *= 1 + lensFocus * Math.exp(-((th / 0.55) ** 2));
          if (lensMag > 0) {
            const span = (geo.magSigma * 2 * Math.PI) / geo.C;
            scale *= 1 + lensMag * Math.max(0, Math.cos(th)) * Math.exp(-(((th - st.magU) / span) ** 2));
          }
          const facing = (Math.cos(th) + 1) / 2;
          opacity = 0.25 + 0.75 * facing * facing;
          z = String(Math.round(facing * 1000));
          dist = Math.cos(th) > 0 ? Math.abs(th) * geo.R : Infinity;
        }
      } else {
        let w = u;
        if (lensFocus > 0) {
          const kf = w / geo.focusSigma;
          scale *= 1 + lensFocus * Math.exp(-kf * kf);
          opacity *= 1 - 0.45 * lensFocus * (1 - Math.exp(-((u / (geo.focusSigma * 1.8)) ** 2)));
          w += lensFocus * geo.focusSigma * HALF_SQRT_PI * erf(kf);
        }
        const near = Math.abs(w - st.magU);
        if (lensMag > 0) {
          const km = (w - st.magU) / geo.magSigma;
          scale *= 1 + lensMag * Math.exp(-km * km);
          w += lensMag * geo.magSigma * HALF_SQRT_PI * erf(km);
        }
        x = w;
        if (geo.mode === 'wave') {
          y = geo.amp * Math.sin(geo.k * w);
          rot = (Math.atan(geo.amp * geo.k * Math.cos(geo.k * w)) * 90) / Math.PI;
        } else if (geo.mode === 'arc' && geo.R) {
          const phi = w / geo.R;
          if (Math.abs(phi) > geo.limit) hidden = true;
          x = geo.R * Math.sin(phi);
          y = geo.sign * (geo.R * (1 - Math.cos(phi)) - geo.shift);
          rot = (geo.sign * phi * 180) / Math.PI;
        }
        dist = cursorActive ? near : Math.abs(x);
      }
      if (introRunning && !hidden) {
        const pos = clamp((x + half) / Math.max(1, L), 0, 1);
        const e = easeOut(clamp((elapsed - pos * INTRO_STAGGER) / INTRO_TIME, 0, 1));
        opacity *= e;
        y += (1 - e) * 14;
      }
      if (wantsActive && !hidden && dist < bestDist) {
        bestDist = dist;
        best = it;
      }
      if (!needItems) continue;
      const along = x - u;
      const t = hidden
        ? ''
        : `${cfg.vertical ? `translate3d(${y.toFixed(2)}px, ${along.toFixed(2)}px, 0px)` : `translate3d(${along.toFixed(2)}px, ${y.toFixed(2)}px, 0px)`}${
            rot ? ` rotate(${(cfg.vertical ? -rot : rot).toFixed(2)}deg)` : ''
          }`;
      write(it, 't', 'transform', t, it.el);
      write(it, 'o', 'opacity', hidden ? '0' : opacity > 0.999 ? '' : opacity.toFixed(3), it.el);
      write(it, 'v', 'visibility', hidden ? 'hidden' : '', it.el);
      write(it, 'z', 'zIndex', z, it.el);
      if (it.content)
        write(it, 's', 'transform', Math.abs(scale - 1) < 0.0005 ? '' : `scale(${scale.toFixed(4)})`, it.content);
      if (it.tip) {
        const lift = ((scale - 1) * it.cross) / 2;
        write(
          it,
          'p',
          'transform',
          Math.abs(lift) < 0.05
            ? ''
            : cfg.vertical
              ? `translateX(${lift.toFixed(2)}px)`
              : `translateY(${lift.toFixed(2)}px)`,
          it.tip
        );
      }
    }
    const active = best && bestDist < Math.max(best.size, st.pitch) / 2 + 1 ? best : null;
    if (active !== st.active) {
      st.active?.el.removeAttribute('data-active');
      active?.el.setAttribute('data-active', '');
      st.active = active;
    }
  };

  const frame = now => {
    st.raf = 0;
    if (st.destroyed || !st.geo || st.period <= 0) return;
    const cfg = config.current;
    const dt = st.last ? clamp((now - st.last) / 1000, 0, 0.1) : 0;
    st.last = now;
    const P = st.period;
    let busy = false;
    if (st.introStart === -1 && !st.introDone && st.visible) {
      if (cfg.intro && !st.reduced) {
        st.introStart = now;
      } else {
        st.introDone = true;
      }
      root.removeAttribute('data-intro');
    }
    if (st.introStart >= 0) {
      if ((now - st.introStart) / 1000 >= INTRO_TIME + INTRO_STAGGER) {
        st.introStart = -2;
        st.introDone = true;
      } else {
        busy = true;
      }
    }
    const travel = Math.sign(cfg.speed) || 1;
    const paused = st.focused || (st.hovered && cfg.hoverValue !== undefined);
    const pausedSpeed = st.focused ? 0 : (cfg.hoverValue ?? 0);
    let target = st.reduced ? 0 : paused ? pausedSpeed * travel * cfg.dirSign : cfg.speed * cfg.dirSign;
    if (cfg.scrollBoost > 0 && !st.reduced) {
      st.scrollVel *= Math.exp(-dt / 0.18);
      if (Math.abs(st.scrollVel) > 1) busy = true;
      target += clamp(st.scrollVel * cfg.scrollBoost, -3000, 3000) * travel * cfg.dirSign;
    }
    if (st.drag?.active) {
      busy = true;
    } else if (st.seek) {
      st.seek.t = Math.min(1, st.seek.t + dt / st.seek.dur);
      st.offset = st.seek.from + st.seek.delta * easeInOut(st.seek.t);
      st.velocity = 0;
      if (st.seek.t >= 1) st.seek = null;
      busy = true;
    } else if (st.move) {
      st.move.t = Math.min(1, st.move.t + dt / st.move.dur);
      st.offset = st.move.from + st.move.delta * easeInOut(st.move.t);
      st.velocity = 0;
      busy = true;
      if (st.move.t >= 1) {
        st.move = null;
        st.hold = stepTiming(paused ? pausedSpeed : cfg.speed).hold;
      }
    } else if (cfg.step && !st.reduced) {
      const speed = paused ? pausedSpeed : cfg.speed;
      st.velocity = 0;
      if (speed) {
        busy = true;
        st.hold -= dt;
        if (st.hold <= 0) {
          const dir = Math.sign(speed) * cfg.dirSign;
          startMove(snapTarget(st.offset, dir), stepTiming(speed).move);
        }
      }
    } else {
      const tau = st.glide ? GLIDE_TAU : SMOOTH_TAU;
      st.velocity += (target - st.velocity) * (1 - Math.exp(-dt / tau));
      if (st.glide && Math.abs(st.velocity - target) < 2) st.glide = false;
      if (Math.abs(st.velocity - target) < 0.01) st.velocity = target;
      st.offset += st.velocity * dt;
      if (st.velocity !== 0 || target !== 0) busy = true;
    }
    if (!st.focused && !st.seek && !st.drag?.active) {
      const wrapped = ((st.offset % P) + P) % P;
      if (st.move) st.move.from += wrapped - st.offset;
      st.offset = wrapped;
    }
    const wantMag = cfg.magnify > 0 && st.pointerInside && !st.reduced ? 1 : 0;
    if (st.mag !== wantMag) {
      st.mag += (wantMag - st.mag) * (1 - Math.exp(-dt / (wantMag ? 0.12 : 0.25)));
      if (Math.abs(wantMag - st.mag) < 0.002) st.mag = wantMag;
      busy = true;
    }
    const pu = st.mag > 0 ? pointerU() : null;
    if (pu !== null) {
      if (!st.magReady) {
        st.magU = pu;
        st.magReady = true;
      }
      const next = st.magU + (pu - st.magU) * (1 - Math.exp(-dt / 0.06));
      if (Math.abs(next - pu) > 0.05) busy = true;
      st.magU = Math.abs(next - pu) > 0.05 ? next : pu;
    } else if (st.mag === 0) {
      st.magReady = false;
    }
    render(now);
    if (busy && st.visible && !st.destroyed) st.raf = requestAnimationFrame(frame);
  };

  const wake = () => {
    if (st.raf || st.destroyed || !st.visible) return;
    st.last = 0;
    st.raf = requestAnimationFrame(frame);
  };

  const local = e => {
    const r = root.getBoundingClientRect();
    const k = root.offsetWidth ? r.width / root.offsetWidth || 1 : 1;
    return [(e.clientX - r.left) / k, (e.clientY - r.top) / k];
  };

  const dragScale = () => {
    const geo = st.geo;
    if (!geo) return 1;
    if (geo.mode === 'orbit') return geo.C / (2 * Math.PI * geo.R * geo.pf);
    const pu = pointerU();
    if (pu === null || geo.focus <= 0) return 1;
    const kf = pu / geo.focusSigma;
    return 1 / (1 + geo.focus * Math.exp(-kf * kf));
  };

  const onEnter = e => {
    st.hovered = true;
    if (e.pointerType !== 'touch') {
      st.pointerInside = true;
      st.pointer = local(e);
    }
    wake();
  };

  const onLeave = () => {
    st.hovered = false;
    st.pointerInside = false;
    wake();
  };

  const onDown = e => {
    st.pressedAt = performance.now();
    if (!config.current.draggable || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const [x, y] = local(e);
    if (e.pointerType !== 'touch') st.pointer = [x, y];
    st.drag = { id: e.pointerId, x, y, active: false, samples: [], scale: dragScale(), anchor: 0, offset: 0 };
  };

  const onMove = e => {
    const cfg = config.current;
    if (e.pointerType !== 'touch') {
      st.pointer = local(e);
      st.pointerInside = true;
    }
    const d = st.drag;
    if (d && e.pointerId === d.id) {
      const [x, y] = local(e);
      const along = cfg.vertical ? y - d.y : x - d.x;
      const across = cfg.vertical ? x - d.x : y - d.y;
      if (!d.active) {
        if (Math.abs(along) < DRAG_THRESHOLD) return wake();
        if (Math.abs(across) > Math.abs(along)) {
          st.drag = null;
          return wake();
        }
        d.active = true;
        d.anchor = along;
        d.offset = st.offset;
        st.move = null;
        st.seek = null;
        st.glide = false;
        st.velocity = 0;
        try {
          root.setPointerCapture(e.pointerId);
        } catch {}
        root.setAttribute('data-dragging', '');
      }
      const next = d.offset - (along - d.anchor) * d.scale;
      const P = st.period || 1;
      st.offset = ((next % P) + P) % P;
      d.offset += st.offset - next;
      const now = performance.now();
      d.samples.push([now, along]);
      while (d.samples.length > 2 && now - d.samples[0][0] > 100) d.samples.shift();
    }
    wake();
  };

  const endDrag = (e, cancelled) => {
    const d = st.drag;
    if (!d || e.pointerId !== d.id) return;
    st.drag = null;
    if (!d.active) return;
    root.removeAttribute('data-dragging');
    try {
      root.releasePointerCapture(e.pointerId);
    } catch {}
    const cfg = config.current;
    const now = performance.now();
    st.suppressUntil = now + 400;
    let v = 0;
    const s = d.samples;
    if (!cancelled && s.length > 1) {
      const [t0, a0] = s[0];
      const [t1, a1] = s[s.length - 1];
      if (t1 > t0 && now - t1 < 80) v = clamp((-(a1 - a0) / (t1 - t0)) * 1000 * d.scale, -MAX_FLING, MAX_FLING);
    }
    if (cfg.step && !st.reduced) {
      const target = nearestSnap(st.offset + v * 0.35);
      startMove(target, clamp(0.3 + Math.abs(target - st.offset) / 1800, 0.3, 0.8));
      st.velocity = 0;
    } else {
      st.velocity = v;
      st.glide = Math.abs(v) > 30;
    }
    wake();
  };

  const onUp = e => endDrag(e, false);
  const onCancel = e => endDrag(e, true);

  const onClick = e => {
    if (performance.now() < st.suppressUntil) {
      e.preventDefault();
      e.stopPropagation();
      st.suppressUntil = 0;
    }
  };

  const onDragStart = e => {
    if (config.current.draggable) e.preventDefault();
  };

  const onFocusIn = e => {
    const target = e.target;
    if (performance.now() - st.pressedAt < 800) return;
    st.focused = true;
    const it = st.items.find(item => item.el.contains(target));
    if (it && st.geo) {
      const u = -st.offset - st.geo.lead + it.center - st.length / 2;
      const comfortable = st.geo.mode === 'orbit' ? 1 : Math.max(0, st.length / 2 - it.size);
      if (Math.abs(u) > comfortable) {
        st.move = null;
        st.seek = { from: st.offset, delta: u, t: 0, dur: clamp(0.35 + Math.abs(u) / 2000, 0.35, 0.8) };
      }
    }
    wake();
  };

  const onFocusOut = e => {
    if (root.contains(e.relatedTarget)) return;
    st.focused = false;
    wake();
  };

  const onRootScroll = () => {
    if (root.scrollLeft || root.scrollTop) {
      root.scrollLeft = 0;
      root.scrollTop = 0;
    }
  };

  const onScroll = () => {
    const now = performance.now();
    const y = window.scrollY;
    if (st.scrollT && now > st.scrollT) {
      const v = ((y - st.scrollY) / (now - st.scrollT)) * 1000;
      st.scrollVel += (clamp(v, -6000, 6000) - st.scrollVel) * 0.5;
    }
    st.scrollY = y;
    st.scrollT = now;
    if (config.current.scrollBoost > 0) wake();
  };

  const onMotion = () => {
    st.reduced = !!query?.matches;
    wake();
  };

  root.addEventListener('pointerenter', onEnter);
  root.addEventListener('pointerleave', onLeave);
  root.addEventListener('pointerdown', onDown);
  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerup', onUp);
  root.addEventListener('pointercancel', onCancel);
  root.addEventListener('lostpointercapture', onCancel);
  root.addEventListener('click', onClick, true);
  root.addEventListener('dragstart', onDragStart);
  root.addEventListener('focusin', onFocusIn);
  root.addEventListener('focusout', onFocusOut);
  root.addEventListener('scroll', onRootScroll);
  window.addEventListener('scroll', onScroll, { passive: true });
  query?.addEventListener?.('change', onMotion);

  let resizeObserver = null;
  const observed = new Set();
  const refresh = () => {
    collect();
    measure();
    if (resizeObserver) {
      const first = track.children[0];
      for (const el of [root, first]) {
        if (el && !observed.has(el)) {
          resizeObserver.observe(el);
          observed.add(el);
        }
      }
    }
    st.last = 0;
    if (st.raf) cancelAnimationFrame(st.raf);
    st.raf = 0;
    if (st.geo && st.period > 0) frame(performance.now());
  };

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      measure();
      if (st.geo && st.period > 0) render(performance.now());
      wake();
    });
  } else {
    window.addEventListener('resize', refresh);
  }

  let intersection = null;
  if (typeof IntersectionObserver !== 'undefined') {
    intersection = new IntersectionObserver(
      entries => {
        const entry = entries[entries.length - 1];
        st.visible = entry.isIntersecting;
        if (st.visible) wake();
      },
      { threshold: 0.1 }
    );
    intersection.observe(root);
  }

  const onVisibility = () => {
    if (!document.hidden) wake();
  };
  document.addEventListener('visibilitychange', onVisibility);

  const destroy = () => {
    st.destroyed = true;
    if (st.raf) cancelAnimationFrame(st.raf);
    root.removeEventListener('pointerenter', onEnter);
    root.removeEventListener('pointerleave', onLeave);
    root.removeEventListener('pointerdown', onDown);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerup', onUp);
    root.removeEventListener('pointercancel', onCancel);
    root.removeEventListener('lostpointercapture', onCancel);
    root.removeEventListener('click', onClick, true);
    root.removeEventListener('dragstart', onDragStart);
    root.removeEventListener('focusin', onFocusIn);
    root.removeEventListener('focusout', onFocusOut);
    root.removeEventListener('scroll', onRootScroll);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', refresh);
    document.removeEventListener('visibilitychange', onVisibility);
    query?.removeEventListener?.('change', onMotion);
    resizeObserver?.disconnect();
    intersection?.disconnect();
  };

  return { refresh, wake, destroy, state: st };
};

const LogoLoop = memo(
  ({
    logos,
    speed = 120,
    direction = 'left',
    width = '100%',
    logoHeight = 28,
    gap = 32,
    pauseOnHover,
    hoverSpeed,
    fadeOut = true,
    fadeOutWidth = 0.12,
    scaleOnHover = false,
    layout = 'line',
    bend = 0.5,
    focus = 0,
    magnify = 0,
    tiltX = 0,
    tiltY = 0,
    step = false,
    muted = 0,
    labels = 'none',
    draggable = true,
    scrollBoost = 0,
    intro = true,
    renderItem,
    ariaLabel = 'Partner logos',
    className,
    style
  }) => {
    const rootRef = useRef(null);
    const trackRef = useRef(null);
    const engineRef = useRef(null);
    const [{ copies, primary }, setLayout] = useState({ copies: 3, primary: 1 });
    const [introPending] = useState(intro);

    const vertical = direction === 'up' || direction === 'down';
    const config = useRef(null);
    config.current = {
      speed,
      dirSign: (vertical ? direction === 'up' : direction !== 'right') ? 1 : -1,
      hoverValue: hoverSpeed !== undefined ? hoverSpeed : pauseOnHover === false ? undefined : 0,
      vertical,
      layout,
      bend,
      focus,
      magnify,
      tiltX,
      tiltY,
      step,
      draggable,
      scrollBoost,
      intro,
      scaleOnHover,
      labels,
      links: logos.some(item => item.href)
    };

    useIsomorphicLayoutEffect(() => {
      const engine = createEngine(rootRef.current, trackRef.current, config, setLayout);
      engineRef.current = engine;
      return () => {
        engine.destroy();
        engineRef.current = null;
      };
    }, []);

    useIsomorphicLayoutEffect(() => {
      engineRef.current?.refresh();
    }, [
      copies,
      primary,
      logos,
      vertical,
      logoHeight,
      gap,
      labels,
      layout,
      bend,
      focus,
      magnify,
      tiltX,
      tiltY,
      scaleOnHover
    ]);

    useEffect(() => {
      engineRef.current?.wake();
    });

    const lists = useMemo(
      () =>
        Array.from({ length: copies }, (_, copyIndex) => {
          const isPrimary = copyIndex === primary;
          return (
            <ul className="logoloop__list" key={copyIndex} role="list" aria-hidden={isPrimary ? undefined : true}>
              {logos.map((item, itemIndex) => {
                const key = `${copyIndex}-${itemIndex}`;
                const isNode = 'node' in item;
                const visual = renderItem ? (
                  renderItem(item, key)
                ) : isNode ? (
                  <span className="logoloop__node" aria-hidden={!!item.href && !item.ariaLabel}>
                    {item.node}
                  </span>
                ) : (
                  <img
                    src={item.src}
                    srcSet={item.srcSet}
                    sizes={item.sizes}
                    width={item.width}
                    height={item.height}
                    alt={item.alt ?? ''}
                    title={item.title}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                );
                const text = (labels === 'inline' || labels === 'below') && item.title ? item.title : null;
                const inner = (
                  <>
                    {visual}
                    {text && (
                      <span className="logoloop__label" aria-hidden={!isNode && !!item.alt}>
                        {text}
                      </span>
                    )}
                  </>
                );
                const name = isNode ? (item.ariaLabel ?? item.title) : (item.alt ?? item.title);
                return (
                  <li
                    className="logoloop__item"
                    key={key}
                    role="listitem"
                    data-color={item.hoverColor ? '' : undefined}
                    style={item.hoverColor ? { '--logoloop-item-color': item.hoverColor } : undefined}
                  >
                    {item.href ? (
                      <a
                        className="logoloop__content"
                        href={item.href}
                        aria-label={name || 'logo link'}
                        target="_blank"
                        rel="noreferrer noopener"
                        draggable={false}
                        tabIndex={isPrimary ? undefined : -1}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="logoloop__content">{inner}</div>
                    )}
                    {labels === 'hover' && item.title && (
                      <span className="logoloop__tip" aria-hidden="true">
                        {item.title}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          );
        }),
      [copies, primary, logos, renderItem, labels]
    );

    const mask = fadeOut ? fadeMask(fadeOutWidth, vertical) : undefined;
    const amount = clamp(muted, 0, 1);

    const containerStyle = {
      width: vertical
        ? toCssLength(width) === '100%'
          ? undefined
          : toCssLength(width)
        : (toCssLength(width) ?? '100%'),
      '--logoloop-gap': `${gap}px`,
      '--logoloop-logoHeight': `${logoHeight}px`,
      ...(amount > 0 && {
        '--logoloop-gray': Math.min(1, amount * 2).toFixed(3),
        '--logoloop-dim': (1 - amount * 0.6).toFixed(3)
      }),
      ...(mask && { WebkitMaskImage: mask, maskImage: mask }),
      ...style
    };

    const rootClassName = [
      'logoloop',
      vertical ? 'logoloop--vertical' : 'logoloop--horizontal',
      scaleOnHover && 'logoloop--scale-hover',
      className
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div
        ref={rootRef}
        className={rootClassName}
        style={containerStyle}
        role="region"
        aria-label={ariaLabel}
        data-intro={introPending ? '' : undefined}
        data-draggable={draggable ? '' : undefined}
        data-muted={amount > 0 ? '' : undefined}
        data-labels={labels !== 'none' ? labels : undefined}
      >
        <div className="logoloop__track" ref={trackRef}>
          {lists}
        </div>
      </div>
    );
  }
);

LogoLoop.displayName = 'LogoLoop';

function HomeCaseStudies() {
  const stackRef = useRef(null);

  useLayoutEffect(() => {
    const stack = stackRef.current;
    if (!stack) return undefined;
    const cards = [...stack.querySelectorAll("[data-stack-card]")];
    if (cards.length < 2) return undefined;
    const shades = cards.map((card) => card.querySelector("[data-stack-shade]"));
    const slots = cards.map((card) => card.closest(".home-case-stack__slot"));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let stickyTops = slots.map((slot) => (slot ? parseFloat(window.getComputedStyle(slot).top) || 0 : 0));

    const resetCard = (card, index) => {
      card.style.transform = "";
      if (shades[index]) shades[index].style.opacity = "0";
    };

    const measure = () => {
      stickyTops = slots.map((slot) => (slot ? parseFloat(window.getComputedStyle(slot).top) || 0 : 0));
    };

    const update = () => {
      frame = 0;
      if (reduced.matches) {
        cards.forEach(resetCard);
        return;
      }
      const viewport = window.innerHeight;
      const stackRect = stack.getBoundingClientRect();
      if (stackRect.bottom < -120 || stackRect.top > viewport + 120) return;

      cards.forEach((card, index) => {
        const next = cards[index + 1];
        const shade = shades[index];
        if (!next) {
          resetCard(card, index);
          return;
        }
        const stickyTop = stickyTops[index + 1] || 0;
        const travel = Math.max(1, viewport - stickyTop);
        const progress = clamp((viewport - next.getBoundingClientRect().top) / travel, 0, 1);
        if (progress <= 0.001) {
          card.style.transform = "";
          if (shade) shade.style.opacity = "0";
        } else {
          const scale = (1 - progress * 0.06).toFixed(4);
          card.style.transform = `scale3d(${scale}, ${scale}, 1)`;
          if (shade) shade.style.opacity = (progress * 0.36).toFixed(3);
        }
      });
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    const handleResize = () => {
      measure();
      schedule();
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    reduced.addEventListener?.("change", schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", handleResize);
      reduced.removeEventListener?.("change", schedule);
      cards.forEach(resetCard);
    };
  }, []);

  if (!PROJECTS.length) return <p className="home-showcase__empty">No case studies available yet.</p>;
  return (
    <div className="home-showcase__content">
      <div ref={stackRef} className="home-showcase__stack home-case-stack">
        {PROJECTS.map((project, index) => (
          <div
            key={project.id}
            className="home-case-stack__slot"
            style={{ "--stack-index": index, zIndex: index + 1 }}
          >
            <article
              className={`home-showcase__card home-case-stack__card home-case-stack__card--${index % 4}`}
              data-stack-card
            >
              <div className="home-case-stack__shade" data-stack-shade aria-hidden="true" />
              <div className="home-showcase__body">
                <div className="home-showcase__meta">
                  <span className="home-showcase__index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="home-showcase__eyebrow">{project.client}</span>
                </div>
                <h3 className="home-showcase__title">{project.title}</h3>
                <p className="home-showcase__description">{project.description}</p>
                <div className="home-showcase__pill">
                  <span className="home-showcase__pill-arrow" aria-hidden="true">→</span>
                  <span>{project.technologies}</span>
                </div>
              </div>
              <div className="home-showcase__media">
                {project.image && (
                  <img
                    src={project.image}
                    alt={`${project.title} project interface`}
                    width="1080"
                    height="720"
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </div>
            </article>
          </div>
        ))}
      </div>
      <div className="home-showcase__actions">
        <ThemeCtaButton
          as={Link}
          to="/work"
          variant="primary"
          size="lg"
          label="View All Projects"
          className="w-full sm:w-auto"
          data-no-reveal
        />
      </div>
    </div>
  );
}

const TRANSMISSION_EMAIL = "abufazal460@gmail.com";

const TRANSMISSION_TOPICS = [
  {
    id: "fullstack",
    label: "Full-Stack App",
    subject: "Full-Stack Web App Enquiry",
    placeholder: "Tell me about the app features, users, preferred stack, and target timeline..."
  },
  {
    id: "freelance",
    label: "Freelance Website",
    subject: "Freelance Website Project Enquiry",
    placeholder: "Share your business goals, pages needed, design references, and launch date..."
  },
  {
    id: "ai",
    label: "AI Workflow",
    subject: "AI-Assisted Development Enquiry",
    placeholder: "Describe the workflow, automation, or AI feature you want to explore..."
  },
  {
    id: "teaching",
    label: "Tech Teaching",
    subject: "Teaching & Workshop Enquiry",
    placeholder: "Share the topics, audience level, schedule, or offline/remote format..."
  }
];

const TRANSMISSION_STEPS = [
  {
    num: "01",
    icon: "fileText",
    title: "Share Scope",
    detail: "Outline goals, pages or technical requirements."
  },
  {
    num: "02",
    icon: "code2",
    title: "Quick Review",
    detail: "I check feasibility, architecture & milestones."
  },
  {
    num: "03",
    icon: "mail",
    title: "Direct Reply",
    detail: "Clear next steps delivered straight by email."
  }
];

function HomeProjectTransmission() {
  const [selectedTopic, setSelectedTopic] = useState(TRANSMISSION_TOPICS[0].id);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const activeTopic =
    TRANSMISSION_TOPICS.find((item) => item.id === selectedTopic) || TRANSMISSION_TOPICS[0];

  function markCopied() {
    setCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
  }

  async function copyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(TRANSMISSION_EMAIL);
        markCopied();
        return;
      }
    } catch {
      // Fallback below handles restricted clipboard environments.
    }

    try {
      const helper = document.createElement("textarea");
      helper.value = TRANSMISSION_EMAIL;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      const didCopy = document.execCommand("copy");
      document.body.removeChild(helper);
      if (didCopy) {
        markCopied();
        return;
      }
    } catch {
      // Fall back to mailto below if copy is unavailable.
    }

    window.location.href = `mailto:${TRANSMISSION_EMAIL}`;
  }

  return (
    <section id="enquiry" className="home-band-bg px-6 py-12 sm:px-8 md:py-20">
      <div
        className="transmission-stage mx-auto w-full max-w-[1360px] p-5 sm:p-8 md:p-10 lg:p-12"
        onPointerMove={handleJournalPointerMove}
      >
        <span className="transmission-stage__grid" aria-hidden="true" />
        <span className="transmission-stage__spot" aria-hidden="true" />

        <div className="relative z-[2] grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          <div className="flex flex-col justify-between gap-7 lg:col-span-5">
            <div>
              <span className="about-cta-stage__badge">Direct Transmission</span>
              <h2 className="theme-gradient-text mt-4 pb-[0.12em] font-serif text-3xl font-bold uppercase !leading-[1.14] tracking-tight sm:text-4xl">
                Project Transmission
              </h2>
              <p className="mt-3 max-w-md font-body-md leading-relaxed text-text-secondary">
                Select a topic, share your brief, and send it straight over. Every enquiry goes directly to my inbox.
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                {TRANSMISSION_STEPS.map((step) => (
                  <div key={step.num} className="transmission-step">
                    <span className="transmission-step__icon" aria-hidden="true">
                      <Icon name={step.icon} size={16} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-heading text-sm font-bold text-text">{step.title}</span>
                        <span className="transmission-step__num">{step.num}</span>
                      </div>
                      <p className="mt-0.5 font-body-sm text-text-secondary">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={copyEmail}
                data-copied={copied ? "true" : "false"}
                aria-live="polite"
                className="transmission-email-card"
              >
                <span className="transmission-email-card__icon" aria-hidden="true">
                  <Icon name={copied ? "check" : "copy"} size={16} />
                </span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block font-code-sm uppercase tracking-wider text-text-muted">
                    {copied ? "Copied to clipboard" : "Direct Email (click to copy)"}
                  </span>
                  <span className="block truncate font-body-md font-semibold text-text">
                    {TRANSMISSION_EMAIL}
                  </span>
                </span>
                <span className="transmission-email-card__action" aria-hidden="true">
                  {copied ? "Copied" : "Copy"}
                </span>
              </button>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-1 text-xs font-medium text-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="globe" size={13} className="text-accent" />
                  <span>Delhi, India · Remote Friendly</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="sparkles" size={13} className="text-accent" />
                  <span>Projects &amp; Teaching</span>
                </span>
              </div>
            </div>
          </div>

          <div className="transmission-form-panel lg:col-span-7">
            <div className="transmission-form-panel__head">
              <div>
                <p className="font-heading text-base font-bold text-text">Brief Composer</p>
                <p className="mt-0.5 font-body-sm text-text-muted">
                  Pick a focus area to tailor your transmission.
                </p>
              </div>
              <span className="transmission-secure-pill">
                <Icon name="lock" size={12} />
                <span>Private &amp; Direct</span>
              </span>
            </div>

            <div
              className="mt-5 flex flex-wrap gap-2"
              role="radiogroup"
              aria-label="Project topic"
            >
              {TRANSMISSION_TOPICS.map((topic) => {
                const isSelected = topic.id === selectedTopic;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    data-active={isSelected ? "true" : "false"}
                    onClick={() => setSelectedTopic(topic.id)}
                    className="transmission-topic-chip"
                  >
                    <span>{topic.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="transmission-divider my-5" aria-hidden="true" />

            <div className="transmission-form">
              <EnquiryForm
                source="home"
                pageUrl={typeof window !== "undefined" ? window.location.href : ""}
                showSubject={false}
                subjectDefaultValue={activeTopic.subject}
                labels={{
                  name: "Your Name",
                  namePlaceholder: "Enter your full name",
                  email: "Email Address",
                  emailPlaceholder: "you@example.com",
                  message: "Project Details"
                }}
                messagePlaceholder={activeTopic.placeholder}
                submitLabel="Send Transmission"
                privacyNotice="Your details are used only to respond to this enquiry."
                useThemeCta
                submitButtonVariant="primary"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, subtitle, tone = 0, meta, action }) {
  return (
    <div className="home-sec-header mb-8 flex flex-col items-start justify-between gap-5 sm:mb-10 md:flex-row md:items-end">
      <div className="about-sec-head" data-tone={tone}>
        {eyebrow ? (
          <span className="about-sec-eyebrow">
            <span className="about-sec-eyebrow__bar" aria-hidden="true" />
            <span>{eyebrow}</span>
          </span>
        ) : null}
        <h2 data-no-split className="theme-gradient-text about-sec-title">
          {title}
        </h2>
        <span className="about-sec-rail" aria-hidden="true" />
        {subtitle ? <p className="home-sec-subtitle">{subtitle}</p> : null}
      </div>
      {action || meta ? (
        <div className="flex flex-wrap items-center gap-3">
          {meta ? (
            <span className="about-sec-meta" data-tone={tone}>
              {meta.icon ? <Icon name={meta.icon} size={13} /> : null}
              <span>{meta.label}</span>
            </span>
          ) : null}
          {action}
        </div>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  const showLanyard = useSyncExternalStore(subscribeDesktop, isDesktop, serverDesktop);
  const theme = useThemeStore((state) => state.theme);

  return (
    <div className="w-full bg-background text-on-surface">
      <section id="hero" className="relative isolate mx-auto flex min-h-screen min-h-[100svh] w-full max-w-[1600px] flex-col justify-center overflow-hidden bg-background px-6 py-24 sm:px-8 md:min-h-[620px] md:pb-12 md:pt-28 lg:min-h-[700px]">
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
          imageFit={showLanyard ? "contain" : "cover"}
          className="pointer-events-none absolute inset-0 z-0 bg-background"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-background/55 via-background/20 to-transparent dark:from-black/40 dark:via-black/15 dark:to-transparent" />
        </RaindropShader>

        {showLanyard && (
          <div className="absolute inset-0 z-[1]" aria-hidden="true">
            <Suspense fallback={null}>
              <Lanyard
                frontImage={lanyardPhoto}
                backImage={lanyardPhoto}
                cardColor={theme === "dark" ? "#16161B" : "#FFFFFF"}
                strapColor={theme === "dark" ? "#26262F" : "#1D1D1F"}
                size={0.65}
                strapLength={0.5}
                anchor="right"
              />
            </Suspense>
          </div>
        )}
        <div className="hero-content-stage relative z-10 flex min-w-0 flex-col gap-5 sm:gap-6 md:w-[56%] md:gap-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="hero-eyebrow-pill">
              <span className="hero-eyebrow-pill__bar" aria-hidden="true" />
              <span>Code · Craft · Mentorship</span>
            </span>
            {showLanyard && (
              <span className="hero-micro-hint" aria-hidden="true">
                <Icon name="sparkles" size={12} className="text-accent" />
                <span>Drag or click letters</span>
              </span>
            )}
          </div>

          <div className="hero-heading-stage">
            <h1 aria-label="Abu Fazal" className="font-heading text-text" data-no-reveal>
              <span className="sr-only">Abu Fazal</span>
              {showLanyard ? (
                <span aria-hidden="true" className="block h-[1.15em] w-full">
                  <TechText
                    text="ABU FAZAL."
                    fontFamily={'"Helvetica", "Helvetica Neue", sans-serif'}
                    fontWeight={700}
                    fontSize={112}
                    letterSpacing={-0.02}
                    strokeWidth={1.1}
                    align="left"
                    color="currentColor"
                    accentColor="currentColor"
                    themeGradient
                    reveal="letter"
                    selection
                    labels={false}
                    guides={false}
                    draggable
                    clickKick
                  />
                </span>
              ) : (
                <span aria-hidden="true" className="hero-mobile-title theme-gradient-text font-bold">
                  ABU FAZAL.
                </span>
              )}
            </h1>
            <span className="hero-heading-rail" aria-hidden="true" />
          </div>

          <div
            className="hero-lead-card max-w-[760px]"
            onPointerMove={handleJournalPointerMove}
          >
            <span className="hero-lead-card__topline" aria-hidden="true" />
            <span className="hero-lead-card__spot" aria-hidden="true" />
            <div className="relative z-[2]" data-no-reveal>
              <TrueFocus
                sentence="Full Stack Developer|Freelance Builder|Tech Educator"
                separator="|"
                focusStyle="brackets"
                easing="smooth"
                order="sequential"
                blurAmount={3.2}
                focusScale={1.04}
                unfocusedOpacity={0.58}
                borderColor="var(--hero-focus-bracket)"
                glowColor="var(--accent-2)"
                cornerSize={11}
                borderWidth={2.5}
                frameGap={5}
                animationDuration={0.5}
                pauseBetweenAnimations={1.35}
                className="hero-true-focus"
                wordClassName="hero-true-focus__word"
              />
            </div>
            <p className="hero-lead-text relative z-[2] mt-4 font-serif text-[1.02rem] font-medium leading-relaxed text-white sm:text-[1.1rem] md:text-[clamp(1.12rem,1.45vw,1.3rem)]">
              <span className="hero-lead-tail">
                Building practical web applications and exploring AI-assisted development — turning ideas into clean, scalable digital experiences.
              </span>
            </p>
            <div className="hero-lead-divider relative z-[2]" aria-hidden="true" />
            <div className="relative z-[2] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <span className="hero-role-chip">React &amp; MERN</span>
                <span className="hero-role-chip">Freelance Builds</span>
                <span className="hero-role-chip">AI-Assisted Dev</span>
              </div>
              <span className="hero-location-tag">
                <Icon name="globe" size={12} />
                <span>Delhi, India</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center md:gap-4 md:pt-3">
            <ThemeCtaButton
              href="#work"
              variant="transparent"
              size="lg"
              label="View My Work"
              className="w-full sm:w-auto"
              data-no-reveal
              data-no-cursor-ring
            />
            <ThemeCtaButton
              href="#enquiry"
              variant="inverse"
              size="lg"
              label="Contact Me"
              className="w-full sm:w-auto"
              data-no-reveal
            />
          </div>
        </div>
      </section>

      <section id="intro" className="relative bg-surface-container-low px-6 py-12 sm:px-8 md:py-20">
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
          <div className="intro-heading-block md:col-span-5 md:self-center">
            <span className="intro-heading-eyebrow">
              <span className="intro-heading-eyebrow__bar" aria-hidden="true" />
              <span>Introduction</span>
            </span>
            <h2 className="intro-heading-title" data-no-split>
              <span className="block">Turning ideas into</span>
              <span className="theme-gradient-text intro-heading-title__accent">
                practical digital
              </span>{" "}
              <span className="inline-block">
                experiences<span className="text-accent">.</span>
              </span>
            </h2>
            <p className="intro-heading-meta">
              Web Applications · Freelance Builds · Tech Education
            </p>
          </div>
          <div
            className="intro-story-card md:col-span-7"
            onPointerMove={handleJournalPointerMove}
          >
            <span className="intro-story-card__spot" aria-hidden="true" />
            <div className="relative z-[2]">
              <p data-no-split className="intro-story-lead">
                <Highlight>
                  I'm Abu Fazal, a Full Stack Developer, Freelance Builder, and Tech Educator.
                </Highlight>{" "}
                I build web applications, work on freelance projects, and explore AI-assisted development to turn ideas into practical digital experiences.
              </p>

              <div className="intro-story-divider" aria-hidden="true" />

              <p className="intro-story-secondary">
                I focus on <span className="intro-story-key">full-stack web development</span>,{" "}
                <span className="intro-story-key">MERN Stack applications</span>,{" "}
                <span className="intro-story-key">responsive frontend experiences</span>,{" "}
                <span className="intro-story-key">backend APIs</span>,{" "}
                <span className="intro-story-key">database integration</span>, and{" "}
                <span className="intro-story-key">AI-assisted development</span>. Alongside development, I teach web development and computer concepts at{" "}
                <span className="intro-story-key intro-story-key--accent">Jamia Academy</span>.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="intro-story-pill">Full-Stack</span>
                <span className="intro-story-pill">MERN Stack</span>
                <span className="intro-story-pill">Responsive UI</span>
                <span className="intro-story-pill">Backend APIs</span>
                <span className="intro-story-pill">AI Workflows</span>
                <span className="intro-story-pill">Tech Education</span>
              </div>

              <div className="relative mt-6 pt-4" data-no-reveal>
                <ElasticDivider variant="border" position="top" />
                <TrueFocus
                  items={[
                    { title: "Full Stack", subtitle: "Developer & Builder" },
                    { title: "Jamia Academy", subtitle: "Tech Educator" },
                    { title: "AI-Assisted", subtitle: "Development Workflow" }
                  ]}
                  focusStyle="brackets"
                  easing="smooth"
                  order="sequential"
                  blurAmount={2.5}
                  focusScale={1.03}
                  unfocusedOpacity={0.62}
                  borderColor="var(--accent)"
                  glowColor="var(--accent-2)"
                  cornerSize={14}
                  borderWidth={2.5}
                  frameGap={7}
                  animationDuration={0.55}
                  pauseBetweenAnimations={1.4}
                />
              </div>
            </div>
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section id="work" className="home-showcase" data-no-reveal>
        <div className="home-showcase__inner">
          <div className="home-showcase__header">
            <span className="about-hero-badge">
              <span className="about-hero-badge__bar" aria-hidden="true" />
              <span>01 · Featured Work</span>
            </span>
            <h2 className="home-showcase__heading" data-no-split>
              Selected <span className="home-showcase__heading-accent">Case Studies</span>
            </h2>
            <span className="home-showcase__rail" aria-hidden="true" />
            <p className="home-showcase__sub">
              Real-world freelance websites and full-stack builds crafted with clean UI, responsive layouts, and practical architecture.
            </p>
            <div className="home-showcase__tags">
              <span className="about-sec-pill" data-tone="0">{PROJECTS.length} Live Projects</span>
              <span className="about-sec-pill" data-tone="1">Full-Stack &amp; MERN</span>
              <span className="about-sec-pill" data-tone="2">Freelance Delivery</span>
            </div>
          </div>
          <HomeCaseStudies />
        </div>
      </section>

      <ScrollWordText text="Understand deeply. Plan thoughtfully. Build intentionally. Test carefully. Deploy responsibly." />

      <section id="skills" className="relative bg-surface-container-low px-6 py-14 sm:px-8 md:py-20">
        <ElasticDivider variant="border" position="top" />
        <div className="mx-auto w-full max-w-[1600px]">
          <SectionHeading
            eyebrow="02 · Technical Toolkit"
            title="Skills & Technologies"
            subtitle="Core languages, frameworks, databases, and AI-assisted tools I use to ship reliable web products."
            tone={2}
            meta={{ icon: "code", label: "20+ Tools · 4 Domains" }}
          />
          <div className="home-toolstack" data-no-reveal>
            <ToolStack items={TOOL_STACK_ITEMS} label="Tech stack" />
          </div>
          <div className="mt-8">
            <ExpandableGallery items={TECH_GALLERY_ITEMS} renderDescription={renderTechnologyDescription} itemLabel="technology" />
          </div>
          <div className="mt-6 text-on-surface-variant" data-no-reveal>
            <LogoLoop logos={TECH_LOGOS} speed={75} direction="left" logoHeight={30} gap={44} hoverSpeed={0} scaleOnHover labels="inline" ariaLabel="Technology logos" />
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>


      <section id="services" className="home-services" data-no-reveal>
        <div className="home-services__inner">
          <div className="home-services__intro">
            <div className="services-intro-head">
              <span className="intro-heading-eyebrow">
                <span className="intro-heading-eyebrow__bar" aria-hidden="true" />
                <span>Capabilities</span>
              </span>
              <h2 className="services-intro-title" data-no-split>
                <span className="theme-gradient-text">What I Do</span>
                <span className="text-accent">.</span>
              </h2>
              <span className="services-intro-rail" aria-hidden="true" />
            </div>
            <div
              className="services-intro-card"
              onPointerMove={handleJournalPointerMove}
            >
              <span className="services-intro-card__spot" aria-hidden="true" />
              <p className="services-intro-copy relative z-[2]">
                I build{" "}
                <span className="services-intro-mark services-intro-mark--a">digital products</span>,{" "}
                <span className="services-intro-mark services-intro-mark--b">websites</span> and{" "}
                <span className="services-intro-mark services-intro-mark--c">intelligent features</span>, and help developers grow through{" "}
                <span className="services-intro-mark services-intro-mark--a">practical technical education</span>.
              </p>
              <div className="relative z-[2] mt-4 flex flex-wrap gap-2">
                <span className="intro-story-pill">Full-Stack Builds</span>
                <span className="intro-story-pill">AI Integration</span>
                <span className="intro-story-pill">Technical Mentorship</span>
              </div>
            </div>
          </div>
          <ScrollCardAccordion items={SERVICES} />
        </div>
      </section>


      <SplitScrollReveal id="about" className="home-bio relative bg-surface-container-low px-6 py-12 sm:px-8 md:py-20">
        <ElasticDivider variant="border" position="top" />
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-10">
          <div
            data-split-left
            data-split-wipe
            className="home-bio__image relative aspect-[2/1] w-full overflow-hidden rounded-[16px] border border-outline-variant md:col-span-5 md:aspect-[3/2]"
          >
            <div data-split-move className="home-bio__move">
              <div className="home-bio__zoom">
                <div className="home-bio__crop">
                  <img
                    data-split-img
                    src={PROFILE_IMAGE}
                    alt="Developer working at a minimalist desk with laptop and warm lamp lighting"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_22%]"
                  />
                </div>
              </div>
            </div>
          </div>
          <div data-split-right className="home-bio__copy md:col-span-7">
            <div data-split-item className="mb-3">
              <span className="intro-heading-eyebrow">
                <span className="intro-heading-eyebrow__bar" aria-hidden="true" />
                <span>About Me</span>
              </span>
            </div>
            <h2 data-split-item data-no-split className="bio-heading-title">
              <span className="bio-heading-line">
                Driven by{" "}
                <span className="whitespace-nowrap">
                  <span className="theme-gradient-text bio-heading-word">code</span>,
                </span>
              </span>
              <span className="bio-heading-line">
                grounded in{" "}
                <span className="whitespace-nowrap">
                  <span className="theme-gradient-text bio-heading-word bio-heading-title__accent">
                    purpose
                  </span>
                  <span className="text-accent">.</span>
                </span>
              </span>
            </h2>
            <div
              data-split-item
              className="bio-story-card mt-5"
              onPointerMove={handleJournalPointerMove}
            >
              <span className="bio-story-card__spot" aria-hidden="true" />
              <div className="relative z-[2]">
                <p className="bio-story-lead">
                  My development journey began with{" "}
                  <span className="intro-story-key">HTML and CSS</span>, then gradually moved toward{" "}
                  <span className="intro-story-key">frontend and full-stack development</span>. I'm interested in understanding how{" "}
                  <span className="intro-story-key intro-story-key--accent">applications, APIs, databases and data flows</span>{" "}
                  work together.
                </p>
                <div className="intro-story-divider" aria-hidden="true" />
                <p className="intro-story-secondary">
                  Alongside <span className="intro-story-key">freelance development</span>, I teach{" "}
                  <span className="intro-story-key">computer fundamentals and web development</span> offline. I use{" "}
                  <span className="intro-story-key">AI-assisted development</span> as part of my workflow, with a focus on planning, UI/UX, implementation, testing and deployment.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="intro-story-pill">HTML → MERN</span>
                  <span className="intro-story-pill">Freelance &amp; Teaching</span>
                  <span className="intro-story-pill">AI-Assisted Workflow</span>
                </div>
              </div>
            </div>
            <div data-split-item className="mt-6 w-fit">
              <ThemeCtaButton
                as={Link}
                to="/about"
                variant="primary"
                size="md"
                label="Read Full Bio"
                data-no-reveal
              />
            </div>
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </SplitScrollReveal>


      <section id="journal" className="home-journal-section px-6 py-14 sm:px-8 md:py-20">
        <ElasticDivider variant="border" position="top" />
        <div className="mx-auto w-full max-w-[1600px]">
          <SectionHeading
            eyebrow="03 · Journal & Notes"
            title="Thoughts & Writings"
            subtitle="Practical notes on web fundamentals, the MERN stack, and lessons from building real-world projects."
            tone={1}
            action={
              <ThemeCtaButton
                as={Link}
                to="/journal"
                variant="transparent"
                size="sm"
                label="View All Articles"
                className="w-fit shrink-0"
                data-no-reveal
              />
            }
          />
          <CardHoverEffect
            items={JOURNAL_ARTICLES}
            bare
            highlightClassName="contact-card-highlight rounded-[32px] shadow-lg"
            className="-mx-2 grid-cols-1 gap-2 py-0 md:grid-cols-1 lg:grid-cols-3 lg:gap-3"
            renderItem={(article) => (
              <article
                data-tone={article.tone}
                className="journal-showcase-card"
                onPointerMove={handleJournalPointerMove}
              >
                <span className="journal-showcase-card__grid" aria-hidden="true" />
                <span className="journal-showcase-card__spot" aria-hidden="true" />
                <div className="relative z-[2] flex h-full flex-col">
                  <div className="journal-showcase-card__head">
                    <span className="journal-showcase-card__icon" aria-hidden="true">
                      <Icon name={article.icon} size={22} />
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="journal-showcase-card__category">{article.category}</span>
                      <span className="journal-showcase-card__issue" aria-hidden="true">{article.issue}</span>
                    </div>
                  </div>
                  <div className="journal-showcase-card__meta">
                    <span className="journal-showcase-card__meta-item">
                      <Icon name="calendar" size={13} />
                      <span>{article.dateLabel}</span>
                    </span>
                    <span className="journal-showcase-card__readtime">
                      <Icon name="clock" size={12} />
                      <span>{article.readTime}</span>
                    </span>
                  </div>
                  <h3 className="journal-showcase-card__title">{article.title}</h3>
                  <p className="journal-showcase-card__excerpt">{article.excerpt}</p>
                  <div className="journal-showcase-card__topics">
                    {article.topics.map((topic) => (
                      <span key={topic} className="journal-showcase-card__topic">
                        {topic}
                      </span>
                    ))}
                  </div>
                  <div className="journal-showcase-card__divider" aria-hidden="true" />
                  <div className="journal-showcase-card__footer">
                    <ThemeCtaButton
                      as={Link}
                      to={`/journal/${article.slug}`}
                      variant="inverse"
                      size="sm"
                      label="Read Article"
                      className="w-fit"
                      data-no-reveal
                    />
                    <span className="journal-showcase-card__label">Article {article.issue}</span>
                  </div>
                </div>
              </article>
            )}
          />
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>


      <TestimonialCards testimonials={HOME_TESTIMONIALS} />

      <FaqAccordion items={HOME_FAQ} />

      <section className="home-band-bg px-6 py-14 sm:px-8 md:py-24">
        <div
          className="about-cta-stage mx-auto flex w-full max-w-[1360px] flex-col items-center px-6 py-14 text-center sm:px-10 md:px-14 md:py-20"
          onPointerMove={handleJournalPointerMove}
        >
          <span className="about-cta-stage__grid" aria-hidden="true" />
          <span className="about-cta-stage__spot" aria-hidden="true" />
          <div className="relative z-[2] flex w-full flex-col items-center">
            <span className="about-cta-stage__badge">Open for Projects &amp; Teaching</span>
            <h2 className="theme-gradient-text mt-6 max-w-4xl pb-[0.14em] font-serif text-3xl font-bold uppercase !leading-[1.18] tracking-tight sm:text-4xl md:text-5xl">
              Let's build something exceptional together.
            </h2>
            <p className="mt-4 max-w-2xl font-body-md leading-relaxed text-text-secondary md:text-lg">
              Have a project idea, collaboration, or teaching enquiry? Let's connect and discuss the next steps.
            </p>
            <div className="mt-8 flex w-full max-w-2xl flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
              <ThemeCtaButton
                href="mailto:abufazal460@gmail.com"
                variant="primary"
                size="lg"
                label="abufazal460@gmail.com"
                className="w-full sm:w-auto"
                data-no-reveal
              />
              <ThemeCtaButton
                href="https://www.linkedin.com/in/abu-fazal-1950703a6/"
                target="_blank"
                rel="noopener noreferrer"
                variant="inverse"
                size="lg"
                label="Connect on LinkedIn"
                className="w-full sm:w-auto"
                data-no-reveal
              />
            </div>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5 border-t border-outline-variant pt-6">
              <span className="about-cta-stage__tag">Full-Stack Web Apps</span>
              <span className="about-cta-stage__tag">Freelance Builds</span>
              <span className="about-cta-stage__tag">Technical Instruction</span>
            </div>
          </div>
        </div>
      </section>


      <HomeProjectTransmission />

    </div>
  );
}

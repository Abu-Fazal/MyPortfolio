import React, { Children, memo, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { SiReact, SiNodedotjs, SiTailwindcss, SiMongodb, SiPostgresql, SiGraphql, SiDocker, SiGithub, SiJavascript, SiExpress } from "react-icons/si";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import TechText from "../../../design-system/atoms/TechText.jsx";
import { EnquiryForm } from "../../../design-system/organisms/EnquiryForm.jsx";
import { CardHoverEffect, FaqAccordion, TestimonialCards } from "../../../design-system/organisms/ContactCardHoverEffect.jsx";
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

const HOME_FAQ = [
  { id: "services", question: "What services do you offer?", answer: ["I build full-stack web applications, responsive interfaces, backend APIs and custom digital experiences. I also offer technical guidance and developer education."] },
  { id: "process", question: "What does your project process look like?", answer: ["We start by discussing your goals, users and scope. I then plan the architecture, build in reviewable stages and test the finished experience before handover."] },
  { id: "stack", question: "Which technologies do you work with?", answer: ["My usual stack includes React, JavaScript, Node.js, Express and MongoDB. I choose supporting tools based on the needs of each project."] },
  { id: "timeline", question: "How long does a typical project take?", answer: ["The timeline depends on the scope and integrations. After an initial discussion, I can outline milestones and share an estimated schedule."] },
  { id: "remote", question: "Do you work with remote clients?", answer: ["Yes, remote collaboration can be arranged. We can agree on a communication schedule and regular progress reviews before starting."] },
  { id: "contact", question: "How can I get started with a project?", answer: ["Use the enquiry form below to share your idea, goals and expected timeline. I can review the details and discuss the next steps with you."] }
];

// Replace these clearly marked samples with approved client testimonials.
const HOME_TESTIMONIALS = [
  { id: "sample-1", name: "Founder name", role: "Founder", company: "Jamia Academy", quote: "The team brought a clear structure to our product and made the development process easy to follow from the first discussion." },
  { id: "sample-2", name: "Founder name", role: "Founder", company: "Sabr Studio", quote: "The final experience was fast, thoughtful, and easy to maintain. Communication stayed clear throughout the project." },
  { id: "sample-3", name: "Client name", role: "Project Lead", company: "Unite for Nation", quote: "Our ideas were translated into a polished interface with careful attention to the details that matter to our users." },
  { id: "sample-4", name: "Client name", role: "Product Lead", company: "Product Team", quote: "The technical guidance helped us make confident decisions and gave our team a solid foundation for the next phase." },
  { id: "sample-5", name: "Client name", role: "Project Lead", company: "Education Team", quote: "We appreciated the collaborative approach, consistent updates, and the focus on delivering a reliable product." }
];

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
  },
  {
    id: "unite-for-nation",
    client: "UNITE FOR NATION",
    category: "CIVIC TECH",
    title: "Unite for Nation",
    description: "Nationwide civic mobilization and digital engagement infrastructure engineered for resilience, accessibility, and high concurrent throughput.",
    technologies: "Civic Tech",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQiR2ecQLUcP3jnLYOS2Nzgj7uFSFK8i0H-Gm8N9NhK19A9Xf933mbVP1HcqC4fHq26aGfNfYR1A1Kq8wWd6l47JPakv6oEST_QgLQaaPaDrEJvgj_nczi5_5BcFVCzRIZYkC_JIwbpQNZ6D2oAqxipfSYetdNyWPqjTxLfExzSPsW-nH4W6Nx2mgisSM9mmJ6ZZdl9nhDz7VLTzvCPfxrwcYG8vqvF1pm_tKu2zs"
  }
];

const TECHNOLOGY_GROUPS = [
  { title: "01 / FRONTEND ENGINEERING", items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "HTML5 / CSS3", "Redux Toolkit"] },
  { title: "02 / BACKEND & DATABASES", items: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "GraphQL", "REST APIs"] },
  { title: "03 / TOOLS, AI & DEVOPS", items: ["Git / GitHub", "Docker", "AWS / Vercel", "OpenAI API", "CI/CD Pipelines", "Jest / Testing"] }
];

const TECH_LOGOS = [
  { node: <SiReact />, title: "React", href: "https://react.dev", hoverColor: "#61DAFB" },
  { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", hoverColor: "#F7DF1E" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org", hoverColor: "#5FA04E" },
  { node: <SiExpress />, title: "Express", href: "https://expressjs.com", hoverColor: "#000000" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com", hoverColor: "#06B6D4" },
  { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com", hoverColor: "#47A248" },
  { node: <SiPostgresql />, title: "PostgreSQL", href: "https://www.postgresql.org", hoverColor: "#4169E1" },
  { node: <SiGraphql />, title: "GraphQL", href: "https://graphql.org", hoverColor: "#E10098" },
  { node: <SiDocker />, title: "Docker", href: "https://www.docker.com", hoverColor: "#2496ED" },
  { node: <SiGithub />, title: "GitHub", href: "https://github.com", hoverColor: "#181717" }
];

const SERVICES = [
  { title: "Full Stack Development", description: "Building resilient, end-to-end web applications using the MERN stack and modern cloud infrastructure." },
  { title: "Freelance Building", description: "Partnering with ambitious founders and agencies to deliver production-ready MVPs and custom software." },
  { title: "Tech Education", description: "Authoring technical curricula, conducting live workshops, and mentoring developers to master modern web stacks." },
  { title: "AI Integration", description: "Leveraging LLMs and AI-driven tooling to accelerate development velocity and build intelligent features." }
];

const subscribeGalleryDesktop = (notify) => {
  const media = window.matchMedia("(min-width: 1024px)");
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};
const isGalleryDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

function ServiceGallery() {
  const desktop = useSyncExternalStore(subscribeGalleryDesktop, isGalleryDesktop, serverDesktop);
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(null);
  const [expanded, setExpanded] = useState(0);
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const open = selected !== null;
  const transition = { duration: reduced ? 0 : 0.5, ease: "easeInOut" };
  const fade = { duration: reduced ? 0 : 0.3 };

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("button")?.focus();
    function onKey(event) {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") setSelected((i) => (i + 1) % SERVICES.length);
      if (event.key === "ArrowLeft") setSelected((i) => (i - 1 + SERVICES.length) % SERVICES.length);
      if (event.key === "Tab") {
        const buttons = Array.from(dialogRef.current?.querySelectorAll("button") || []);
        if (!buttons.length) return;
        if (event.shiftKey && document.activeElement === buttons[0]) {
          event.preventDefault();
          buttons[buttons.length - 1].focus();
        } else if (!event.shiftKey && document.activeElement === buttons[buttons.length - 1]) {
          event.preventDefault();
          buttons[0].focus();
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      openerRef.current?.focus();
    };
  }, [open]);

  function openDetails(index, event) {
    openerRef.current = event.currentTarget;
    setSelected(index);
  }

  return (
    <>
      <div className="flex w-full flex-col gap-3 lg:h-[clamp(300px,25vw,420px)] lg:flex-row lg:gap-2" onMouseLeave={() => setHovered(null)}>
        {SERVICES.map((service, index) => {
          const active = desktop ? hovered === index : expanded === index;
          return (
            <motion.article
              key={service.title}
              className="relative min-w-0 overflow-hidden rounded-xl border border-outline-variant bg-surface-container-low text-on-surface lg:flex"
              style={{ flex: desktop ? 1 : undefined }}
              animate={desktop ? { flex: hovered === null ? 1 : active ? 2 : 0.5 } : {}}
              transition={transition}
              onMouseEnter={() => { if (desktop) setHovered(index); }}
            >
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-primary"
                initial={false}
                animate={{ opacity: active ? 0.05 : 0 }}
                transition={fade}
              />
              <button
                type="button"
                className="relative flex w-full min-w-0 flex-col items-start gap-3 p-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary sm:p-6 lg:justify-between"
                aria-expanded={desktop ? undefined : active}
                onFocus={() => { if (desktop) setHovered(index); }}
                onClick={(event) => {
                  if (desktop) openDetails(index, event);
                  else setExpanded(active ? null : index);
                }}
              >
                <span className="font-code-sm text-on-surface-variant">0{index + 1}</span>
                <span className="font-serif text-lg font-semibold leading-tight text-primary lg:text-xl">{service.title}</span>
                {desktop && (
                  <motion.span
                    className="block font-body-md leading-relaxed text-on-surface-variant"
                    initial={false}
                    animate={{ opacity: active ? 1 : 0 }}
                    transition={fade}
                    aria-hidden={!active}
                  >
                    {service.description}
                  </motion.span>
                )}
              </button>
              {!desktop && (
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div
                      className="relative overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={transition}
                    >
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                        <p className="font-body-md leading-relaxed text-on-surface-variant">{service.description}</p>
                        <button type="button" className="mt-4 text-sm font-semibold text-primary underline underline-offset-4" onClick={(event) => openDetails(index, event)}>View details</button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </motion.article>
          );
        })}
      </div>
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              className="fixed inset-0 z-[300] flex items-center justify-center bg-black/70 p-4"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={fade}
              onClick={() => setSelected(null)}
            >
              <motion.div
                ref={dialogRef}
                role="dialog" aria-modal="true" aria-labelledby="service-dialog-title"
                className="w-full max-w-xl rounded-xl border border-outline-variant bg-background p-6 text-on-surface sm:p-8"
                initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} transition={fade}
                onClick={(event) => event.stopPropagation()}
              >
                <button type="button" className="ml-auto block text-sm text-on-surface-variant" onClick={() => setSelected(null)} aria-label="Close service details">Close ×</button>
                <AnimatePresence mode="wait">
                  <motion.div key={selected} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={fade}>
                    <h3 id="service-dialog-title" className="mt-4 font-serif text-2xl font-semibold text-primary">{SERVICES[selected].title}</h3>
                    <p className="mt-4 font-body-md leading-relaxed text-on-surface-variant">{SERVICES[selected].description}</p>
                  </motion.div>
                </AnimatePresence>
                <div className="mt-6 flex justify-between border-t border-outline-variant pt-4">
                  <button type="button" onClick={() => setSelected((i) => (i - 1 + SERVICES.length) % SERVICES.length)}>← Previous</button>
                  <button type="button" onClick={() => setSelected((i) => (i + 1) % SERVICES.length)}>Next →</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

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

function ScrollStack({ children }) {
  const stackRef = useRef(null);
  const items = Children.toArray(children);
  const count = items.length;
  const itemOrder = items.map((item) => item.key).join("|");
  const stackDistance = 24;

  useLayoutEffect(() => {
    const stack = stackRef.current;
    if (!stack) return undefined;
    const slots = Array.from(stack.querySelectorAll("[data-stack-slot]"));
    const cards = slots.map((slot) => slot.firstElementChild);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const reset = () => cards.forEach((card) => {
      card.style.transform = "";
      card.style.removeProperty("--scroll-stack-dim");
    });
    const update = () => {
      frame = 0;
      if (reducedMotion.matches) {
        reset();
        return;
      }
      const stackTop = window.innerHeight * 0.15;
      const tops = slots.map((slot) => slot.getBoundingClientRect().top);
      const heights = slots.map((slot) => slot.offsetHeight);
      const depths = slots.map(() => 0);
      let coveredDepth = 0;
      for (let next = slots.length - 1; next > 0; next -= 1) {
        const pinnedTop = stackTop + (next - 1) * stackDistance;
        const start = pinnedTop + heights[next - 1];
        const span = Math.max(1, heights[next - 1] - stackDistance);
        const cover = Math.min(1, Math.max(0, (start - tops[next]) / span));
        coveredDepth += cover;
        depths[next - 1] = coveredDepth;
      }
      cards.forEach((card, index) => {
        const depth = depths[index];
        const scale = Math.max(0.8, 1 - depth * 0.05);
        card.style.transform = depth < 0.0005 ? "" : `perspective(1200px) scale(${scale.toFixed(4)})`;
        card.style.setProperty("--scroll-stack-dim", (1 - Math.pow(0.8, depth)).toFixed(3));
      });
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(stack);
    slots.forEach((slot) => observer.observe(slot));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);
    update();
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
      reset();
    };
  }, [count, itemOrder]);

  return (
    <div ref={stackRef} className="home-case-stack">
      {items.map((item, index) => {
        const gap = 100 - (count - index) * stackDistance;
        return (
          <React.Fragment key={item.key ?? index}>
            {index > 0 && <div aria-hidden="true" className="home-case-stack__gap" style={{ height: Math.max(0, gap), marginTop: Math.min(0, gap) }} />}
            <div data-stack-slot className="home-case-stack__slot" style={{ "--stack-top": `calc(15vh + ${index * stackDistance}px)`, marginBottom: (count - 1 - index) * stackDistance, zIndex: index + 1 }}>
              <article className="home-case-stack__card overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest">
                {item}
                <span aria-hidden="true" className="home-case-stack__shade" />
              </article>
            </div>
          </React.Fragment>
        );
      })}
      {count > 1 && <div aria-hidden="true" className="home-case-stack__end" />}
    </div>
  );
}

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
  if (!PROJECTS.length) return <p className="font-body-md text-on-surface-variant">No case studies available yet.</p>;
  return (
    <ScrollStack>
      {PROJECTS.map((project) => (
        <div key={project.id} className="grid min-w-0 md:grid-cols-2">
          <div className="flex min-w-0 flex-col justify-center p-5 sm:p-8 lg:p-12">
            <span className="font-code-sm uppercase tracking-wider text-on-surface-variant">{project.client} / {project.category}</span>
            <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-primary md:text-2xl">{project.title}</h3>
            <p className="mt-3 font-body-md leading-relaxed text-on-surface-variant">{project.description}</p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant pt-4">
              <span className="font-code-sm text-on-surface-variant">{project.technologies}</span>
              <Link to="/work" className="inline-flex items-center gap-1 font-code-sm font-semibold uppercase text-primary underline underline-offset-4 hover:text-on-surface-variant">
                Explore Case <Icon name="arrow_forward" size={14} />
              </Link>
            </div>
          </div>
          {project.image && <img src={project.image} alt={`${project.client} project interface`} loading="lazy" decoding="async" className="aspect-[16/9] h-full w-full object-cover md:aspect-auto md:min-h-[320px]" />}
        </div>
      ))}
    </ScrollStack>
  );
}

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
          <HomeCaseStudies />
        </div>
      </section>


      <section id="skills" className="border-y border-outline-variant bg-surface-container-low px-6 py-14 sm:px-8 md:py-20">
        <div className="mx-auto w-full max-w-[1600px]">
          <SectionHeading title="Technical Arsenal" />
          <CardHoverEffect
            items={TECHNOLOGY_GROUPS}
            className="-mx-2 grid-cols-1 gap-1 py-0 md:grid-cols-1 lg:grid-cols-3 lg:gap-2"
            renderItem={(group) => (
              <article className="flex flex-col p-5 sm:p-6">
                <h3 className="border-b border-outline-variant pb-3 font-serif text-base uppercase text-on-surface">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => <span data-home-reveal key={item} className="border border-outline-variant px-2 py-1 font-body-sm text-on-surface-variant">{item}</span>)}
                </div>
              </article>
            )}
          />
          <div className="mt-6 text-on-surface-variant" data-no-reveal>
            <LogoLoop logos={TECH_LOGOS} speed={75} direction="left" logoHeight={30} gap={44} hoverSpeed={0} scaleOnHover labels="inline" ariaLabel="Technology logos" />
          </div>
        </div>
      </section>


      <section id="services" className="px-6 py-14 sm:px-8 md:py-20">
        <div className="mx-auto w-full max-w-[1600px]">
          <SectionHeading title="What I Do" />
          <ServiceGallery />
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
          <CardHoverEffect
            items={JOURNAL_ARTICLES}
            className="-mx-2 grid-cols-1 gap-1 py-0 md:grid-cols-1 lg:grid-cols-3 lg:gap-2"
            renderItem={(article) => (
              <article className="flex flex-col p-5 sm:p-6">
                <p className="font-code-sm uppercase text-on-surface-variant">{article.date}</p>
                <h3 className="mt-3 font-serif text-base leading-snug text-primary">{article.title}</h3>
                <p className="mt-3 flex-1 font-body-md leading-relaxed text-on-surface-variant">{article.excerpt}</p>
                <Link to="/journal" className="mt-5 w-fit font-code-sm font-semibold uppercase text-primary underline underline-offset-4 hover:text-on-surface-variant">Read Article →</Link>
              </article>
            )}
          />
        </div>
      </section>


      <TestimonialCards testimonials={HOME_TESTIMONIALS} />

      <FaqAccordion items={HOME_FAQ} />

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

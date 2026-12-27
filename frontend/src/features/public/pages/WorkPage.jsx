import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { ElasticDivider } from "../../../design-system/atoms/Divider.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { ParticleHeading } from "../../../design-system/atoms/TechText.jsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contentApi } from "../../../services/api/content.api.js";

gsap.registerPlugin(ScrollTrigger);

const FEATURE_IMAGE_DESKTOP = "https://lh3.googleusercontent.com/aida-public/AB6AXuCSM7Q-oiVcjst1g2Ay6B_W92eWQOiXveFLiluoOFBMYF92yzB4uqPwAveNH3jq0RlYHN-ciYYaeN7ebO1XWvVVELEKIuUVTXuL0Ah4DqP_Kp5Sv9k72ChTagt_3gVvozM7WwxhR7Tl3_iXbO3iBYeq0PtRe1jMuTDbUi8Qqf8UyuHUSpB5B0ZV11s31A8cCAKm9_tfe6khISYA9bZUxFLaj6sS4benAWGsOMxZCwA";
const FEATURE_IMAGE_MOBILE = "https://lh3.googleusercontent.com/aida-public/AB6AXuCV9H7DhOT2-kKRjMHptT_4RPcpVZwwBxabvUrupIqnXRHeeIphwreOdgqOZUaRlKo66drJ99xDMrhu0EA2juaUSkWEfk_EaE84l_Q-D0JNodP-478UlbGw3t85Uqa6-UpAlnZvEnw1aYvHgz5C2jH3GOOG9e7ooMlBOC6WMv-cv-6ggNnT7aGuCRFl_pGWGn4e9LdYzVnM0qOcQmODiSrwg6asDvRg8iYEoIr4euE";

export function toProjectSlug(value = "") {
  return String(value)
    .toLowerCase()
    .trim()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getProjectSlug(project) {
  return toProjectSlug(project?.slug || project?.title || project?.id || "");
}

export const sampleProjects = [
  {
    id: "sabr-studio",
    slug: "sabr-studio",
    title: "Sabr Studio",
    year: "2024",
    category: "sabr-studio",
    categoryName: "E-Commerce & Editorial",
    badge: "FEATURED",
    isFeatured: true,
    description: "Headless e-commerce platform with custom design system and lightning-fast edge rendering.",
    overview: "An ultra-minimalist digital flagship built for a contemporary design house. Engineered with a headless storefront architecture, modular design system tokens, and fast edge-rendered product experiences.",
    challenge: "Balancing expressive editorial storytelling and rich imagery with instant page transitions and high Lighthouse performance scores across mobile and desktop devices.",
    solution: "Designed a reusable component architecture paired with optimized media delivery, efficient data fetching, and clean separation between content authoring and storefront rendering.",
    features: [
      "Custom modular design system tailored for editorial commerce",
      "Fast edge-rendered catalog and product detail pages",
      "Responsive mobile-first media and storefront flows",
      "Scalable headless content management integration"
    ],
    technologies: ["React", "Node.js", "GraphQL", "Tailwind CSS", "Shopify Storefront API"],
    results: "Delivered a crisp, high-speed storefront experience achieving strong performance, accessibility, and maintainability benchmarks.",
    desktopImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcvt6A0PEjxcObUjilyjJU4cVZ9fX5-0jyO2r-8iBPxFqsmJxVj1J4geGvCJCbgi8KDh5vQPtNMmYFS9fut0TxTa3ZL6mphKPu-dpiXb6ToYEWeH-cVpyjIFXVvjE09sFNdsj2o0_pkAKQ8HanAqyjzIoAiQoxHMKMmOp9UeswDNyGl6oQLIESsb0gXaUs33jjFlmLWpfZ7LlDb_ok95QxbFn7FqXZC5oChLUIzTI",
    mobileImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcZIUlqRZDMl_CR8t1oMY4iNhbGWlWHyGWa8f6Ye1JMj16o2mogrYYw7w2sDjJLhqOjyVQHDR8hnB3XmiRIdcjmffxm4p6K0alIn7IgREQb9jev1E3fLTjFhPvKLzQyxc9kIE5NJYk7J8WhDtlCTc0FTGdLVuyrCA4-BNxDiZbn_Rh4lyhinnI9hFBTcFnBq8uiWGaGKMUGp25KyY5c0uazai0WqZu5VsWV5ABMcc"
  },
  {
    id: "jamia-academy",
    slug: "jamia-academy",
    title: "Jamia Academy",
    year: "2023",
    category: "jamia-academy",
    categoryName: "EdTech / LMS System",
    badge: "LMS SYSTEM",
    isFeatured: true,
    description: "Scalable learning management system built for high-throughput course delivery and interactive student portals.",
    overview: "A comprehensive EdTech platform built to streamline structured learning, course delivery, student progress tracking, and educator workflows in one unified interface.",
    challenge: "Providing an intuitive, distraction-free portal for both students and instructors while supporting scalable course modules, structured resources, and reliable content access.",
    solution: "Architected a full-stack learning management system with role-based dashboards, modular lesson delivery, responsive reading views, and clean API-driven content management.",
    features: [
      "Interactive student portal with structured course navigation",
      "High-throughput lesson and resource delivery workflow",
      "Responsive reading and learning interface across devices",
      "Educator-focused content organization and management"
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "GraphQL", "Tailwind CSS"],
    results: "Simplified course access for learners and reduced friction for instructors publishing structured educational content.",
    desktopImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAFIGYlJrXwCPFwYku3MLm0p2YON4y8aIGRydtaz-runhkGcpC0GSrK28Y_byt1YipHKcliiMEXGdsZl7D59QRPB08wzXsClT_M4p17zALodWFQW70VMYIHeZjKjG7uHyjrjktkWIbwUs__W_SMG5xJhNmQ_-k1GulUcK7VsQME0Q9UNeeBNstbmLmnvR-OCx2uU61DOFZCNimvzrEls6oXiIrPxKGxD5lWKU6rxRw",
    mobileImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEPztn0ujKiIHGrNbyZwqcvrBWYyqmGqcjLjK8BPPNIEC9B13ViYHO3ggAiVTrcb8Sf64j69IU6k8VhHu2J8b0qcYKvMBzb8bTRSnIZ2ckNLc36pllTpHNA08QIUhUBnYkcACy7yRKDvK5Snqf75Wfd0NqHQ7gi6dgGKVyjMaRo8osODpHn-f9ecAq41OSDzllPJXRX96YkkomLIOdSxhwDg4vS2VG18y7ssJ48KA"
  },
  {
    id: "vostok-protocol",
    slug: "vostok-protocol",
    title: "Vostok Protocol",
    year: "2023",
    category: "fullstack",
    categoryName: "FinTech",
    badge: "FINTECH",
    description: "Decentralized finance liquidity pool manager with real-time websocket order book integration.",
    overview: "A real-time financial analytics and liquidity monitoring interface engineered for crisp data hierarchy, fast streaming updates, and dependable usability under heavy market activity.",
    challenge: "Presenting high-frequency websocket order book updates cleanly without layout jitter, cognitive overload, or browser performance bottlenecks.",
    solution: "Built a disciplined state-synchronization pipeline with batched UI updates, scannable tabular layouts, and responsive controls tailored for active monitoring.",
    features: [
      "Real-time websocket order book and liquidity feed integration",
      "High-contrast, scannable dashboard layout for live metrics",
      "Efficient state batching for smooth rendering under frequent updates",
      "Responsive interface supporting desktop and tablet monitoring"
    ],
    technologies: ["React", "JavaScript", "WebSockets", "Node.js", "Tailwind CSS"],
    results: "Delivered low-latency data visualization with clear visual hierarchy across volatile market update intervals.",
    desktopImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQiR2ecQLUcP3jnLYOS2Nzgj7uFSFK8i0H-Gm8N9NhK19A9Xf933mbVP1HcqC4fHq26aGfNfYR1A1Kq8wWd6l47JPakv6oEST_QgLQaaPaDrEJvgj_nczi5_5BcFVCzRIZYkC_JIwbpQNZ6D2oAqxipfSYetdNyWPqjTxLfExzSPsW-nH4W6Nx2mgisSM9mmJ6ZZdl9nhDz7VLTzvCPfxrwcYG8vqvF1pm_tKu2zs",
    mobileImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4-iBhUv4OwFwmSH_YjZ4SSrupEfmLwj-nvSH6AKsEucJq7X0HCnU3AXaRpv5q8FrHXP7Ex8M8fA7dmFc3nDkh97c3T6Axu1xDnS0ac4CgEZZyBoX7sHpMWZduKmeMMB2JriqYsXvc8gjow0rS-UrrDV8Y2fQoAFRstrOZzLhh7FOpc2hDsN5lkzaqzWcaNfPeQoyefiK99esNBhAfL5zdUmWiP-69rZXLcU0oE-o"
  },
  {
    id: "kairo-headless-cms",
    slug: "kairo-headless-cms",
    title: "Kairo Headless CMS",
    year: "2022",
    category: "brand-react",
    categoryName: "Tooling & CMS",
    badge: "TOOLING",
    description: "Blazing fast editorial content management system designed for multi-channel publishing.",
    overview: "A lightweight headless CMS focused on structured authoring, reusable content schemas, and seamless multi-channel API delivery for modern web teams.",
    challenge: "Eliminating bulky editorial workflows while retaining strict schema validation, clean preview tooling, and reliable content distribution across channels.",
    solution: "Engineered a modular authoring dashboard backed by structured REST APIs, predictable content modeling, and fast static/edge consumption patterns.",
    features: [
      "Clean editorial workflow for drafting and publishing entries",
      "Structured content modeling for multi-channel reuse",
      "API-first delivery for web and mobile frontends",
      "Keyboard-friendly interface built for speed"
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "REST APIs"],
    results: "Streamlined editorial turnaround and enabled consistent publishing across multiple frontend surfaces.",
    desktopImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKNWR5W-ZSbDsK32PNOEl3ZlI8S7GoimWnJHftWppqSBZg2o0NRDXs5z5s6oNE_Srl33QWls1EvxzcwKgbNoQiS7Br4wLdIUd_Er7iz0vOjnHul-S6yf-vxl_oKNko0F7wejf1l9GfukErUmThLqsJY0nv7S2q6FdPvj4ZvEQ3Ar3PU01WR9R3Pr6sPwcUP0LeusKJmwh_iwsjw3cC9HQW9bhveslErn5JDMaN0qg",
    mobileImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_iTUKDlslFoNaFsTl_LWxENvIqUITqsxp4IxjjT7sNPIqJcD3MgiWLgDbTpp_bXDJRxDC2FyoIv5zjg0GMltQfgndIbrMtxsRXLGwGpY5caU6VTdBiE6qoh3Dz_K73twuPYiZtgtYe-0ir8u_5wgNhcsHgoEZ1GM8qOqMsnI0oxYfd51PLYPOf3t7W4rqMJ2DLevxzVDfNIUg5dMozPcncRE_fI2dtwBiUAJnuvk"
  },
  {
    id: "unite-for-nation",
    slug: "unite-for-nation",
    title: "Unite for Nation",
    year: "2024",
    category: "unite-for-nation",
    categoryName: "Civic Tech",
    badge: "CIVIC TECH",
    isFeatured: true,
    description: "Nationwide civic mobilization and digital engagement infrastructure engineered for resilience, accessibility, and high concurrent throughput.",
    overview: "A civic technology platform designed to connect communities, share initiatives transparently, and scale reliably during high-traffic engagement campaigns.",
    challenge: "Supporting broad public accessibility and high concurrent traffic while keeping navigation clear, lightweight, and reliable across varied network conditions.",
    solution: "Built an accessible, mobile-first architecture focused on resilient API endpoints, semantic markup, and fast progressive rendering.",
    features: [
      "Accessible public portal designed for broad device support",
      "High-concurrency friendly architecture and caching strategy",
      "Structured campaign and community engagement workflows",
      "Clear information hierarchy for rapid discovery"
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    results: "Created a dependable digital foundation capable of handling sustained public engagement with clarity and accessibility.",
    desktopImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQiR2ecQLUcP3jnLYOS2Nzgj7uFSFK8i0H-Gm8N9NhK19A9Xf933mbVP1HcqC4fHq26aGfNfYR1A1Kq8wWd6l47JPakv6oEST_QgLQaaPaDrEJvgj_nczi5_5BcFVCzRIZYkC_JIwbpQNZ6D2oAqxipfSYetdNyWPqjTxLfExzSPsW-nH4W6Nx2mgisSM9mmJ6ZZdl9nhDz7VLTzvCPfxrwcYG8vqvF1pm_tKu2zs",
    mobileImage: FEATURE_IMAGE_MOBILE
  },
  {
    id: "portfolio-analytics-dashboard",
    slug: "portfolio-analytics-dashboard",
    title: "Portfolio Analytics Dashboard",
    year: "2025",
    category: "analytics",
    categoryName: "Analytics",
    badge: "DEMO",
    description: "A sample analytics dashboard for tracking portfolio traffic, project engagement, and reporting in one interface.",
    overview: "A privacy-first reporting dashboard built to visualize key portfolio metrics, project click-through engagement, and content activity in a unified monochrome interface.",
    challenge: "Surfacing meaningful trends from portfolio engagement data without bloating the interface with noisy widgets or invasive third-party trackers.",
    solution: "Crafted a clean, modular dashboard with focused KPI summaries, filterable views, and accessible data presentation powered by lightweight API aggregations.",
    features: [
      "Unified overview of traffic and project engagement metrics",
      "Privacy-first aggregation without intrusive tracking scripts",
      "Responsive layout adapting cleanly from desktop to mobile",
      "Clear filtering and reporting snapshots"
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    results: "Provided clear operational visibility into portfolio performance while maintaining fast load times and clean visual focus.",
    desktopImage: FEATURE_IMAGE_DESKTOP,
    mobileImage: FEATURE_IMAGE_MOBILE
  }
];

export function findSampleProjectBySlug(slug) {
  const normalizedSlug = toProjectSlug(slug);
  if (!normalizedSlug) return null;
  const match = sampleProjects.find((project) => getProjectSlug(project) === normalizedSlug);
  if (!match) return null;

  return {
    _id: match.id,
    slug: getProjectSlug(match),
    title: match.title,
    shortDescription: match.description,
    overview: match.overview,
    challenge: match.challenge,
    solution: match.solution,
    features: match.features,
    technologies: match.technologies,
    results: match.results,
    year: match.year,
    category: { name: match.categoryName || match.badge || "Project" },
    isFeatured: Boolean(match.isFeatured),
    coverImage: {
      url: match.desktopImage,
      alt: `${match.title} project preview`
    },
    githubUrl: match.githubUrl || "",
    liveUrl: match.liveUrl || "",
    gallery: [],
    relatedProjects: sampleProjects
      .filter((item) => getProjectSlug(item) !== normalizedSlug)
      .slice(0, 3)
      .map((item) => ({
        _id: item.id,
        slug: getProjectSlug(item),
        title: item.title,
        shortDescription: item.description,
        category: { name: item.categoryName || item.badge || "Project" },
        isFeatured: Boolean(item.isFeatured),
        coverImage: {
          url: item.desktopImage,
          alt: `${item.title} project preview`
        },
        githubUrl: item.githubUrl || "",
        liveUrl: item.liveUrl || ""
      }))
  };
}

const demoProjects = sampleProjects.map((project) => ({
  ...project,
  slug: getProjectSlug(project),
  isSample: true
}));



function ProjectImage({ project }) {
  if (!project.desktopImage) return <div className="work-split-placeholder" aria-hidden="true">{project.title}</div>;
  return (
    <picture className="block h-full w-full">
      <source media="(max-width: 767px)" srcSet={project.mobileImage} />
      <img src={project.desktopImage} alt={`${project.title} project preview`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
    </picture>
  );
}

function WorkSplitSlider({ projects }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const triggerRef = useRef(null);
  const timelineRef = useRef(null);
  const currentRef = useRef(0);
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const count = projects.length;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);

  useLayoutEffect(() => {
    currentRef.current = 0;
    setIndex(0);
    return () => {
      timelineRef.current?.progress(1).kill();
      timelineRef.current = null;
    };
  }, [projects, reduced]);

  const go = useCallback((target, direction) => {
    const from = currentRef.current;
    const to = Math.max(0, Math.min(count - 1, target));
    if (from === to || count < 2) return;
    const d = direction || (to > from ? 1 : -1);
    timelineRef.current?.progress(1).kill();
    currentRef.current = to;
    setIndex(to);
    const stage = stageRef.current;
    if (!stage || reduced) return;
    const shots = stage.querySelectorAll("[data-split-shot]");
    const blocks = stage.querySelectorAll("[data-split-block]");
    const oldShot = shots[from];
    const newShot = shots[to];
    const oldBlock = blocks[from];
    const newBlock = blocks[to];
    if (!oldShot || !newShot || !oldBlock || !newBlock) return;
    const oldImage = oldShot.firstElementChild;
    const newImage = newShot.firstElementChild;
    const oldLines = oldBlock.querySelectorAll("[data-split-line]");
    const newLines = newBlock.querySelectorAll("[data-split-line]");
    gsap.set([oldShot, newShot, oldBlock, newBlock], { visibility: "visible" });
    gsap.set(oldShot, { zIndex: 1 });
    gsap.set(newShot, { zIndex: 2 });
    const done = () => {
      gsap.set([oldShot, newShot, oldBlock, newBlock], { clearProps: "visibility,zIndex,transform" });
      gsap.set([oldImage, newImage], { clearProps: "transform" });
      gsap.set([oldLines, newLines], { clearProps: "transform,opacity" });
    };
    const timeline = gsap.timeline({ onComplete: done });
    timeline.to(oldLines, { y: -38 * d, opacity: 0, duration: 0.42, ease: "power2.in", stagger: 0.045 }, 0);
    timeline.fromTo(newLines, { y: 46 * d, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.07 }, 0.3);
    timeline.fromTo(newShot, { yPercent: -100 * d }, { yPercent: 0, duration: 0.95, ease: "power3.inOut" }, 0.2);
    timeline.fromTo(oldShot, { yPercent: 0 }, { yPercent: 42 * d, duration: 0.95, ease: "power3.inOut" }, 0.2);
    timeline.fromTo(newImage, { rotation: -11 * d, scale: 1.34 }, { rotation: 0, scale: 1, duration: 1.35, ease: "power2.out" }, 0.22);
    timeline.to(oldImage, { rotation: 7 * d, scale: 1.12, duration: 0.95, ease: "power2.in" }, 0.2);
    timelineRef.current = timeline;
  }, [count, reduced]);

  useEffect(() => {
    if (!trackRef.current || !stageRef.current || count < 2 || reduced) return undefined;
    const stage = stageRef.current;
    const trigger = ScrollTrigger.create({
      trigger: trackRef.current,
      start: "top 64px",
      end: () => `+=${stage.offsetHeight * 0.7 * (count - 1)}`,
      invalidateOnRefresh: true,
      snap: { snapTo: 1 / (count - 1), duration: { min: 0.3, max: 0.8 }, delay: 0.08, ease: "power2.inOut" },
      onUpdate: (self) => {
        const next = Math.round(self.progress * (count - 1));
        go(next, self.direction > 0 ? 1 : -1);
      }
    });
    triggerRef.current = trigger;
    return () => {
      trigger.kill();
      triggerRef.current = null;
    };
  }, [count, go, projects, reduced]);

  function jump(target) {
    const next = Math.max(0, Math.min(count - 1, target));
    go(next);
    const trigger = triggerRef.current;
    if (trigger?.isActive && count > 1) {
      trigger.scroll(trigger.start + (next / (count - 1)) * (trigger.end - trigger.start));
    }
  }

  if (!count) return <p className="font-body-md text-on-surface-variant">No projects match this filter.</p>;
  return (
    <>
    <div ref={trackRef} data-no-reveal className="work-split-track" style={{ "--split-length": reduced ? 1 : 1 + Math.max(0, count - 1) * 0.7 }}>
      <section ref={stageRef} className="work-split-stage" role="region" aria-roledescription="carousel" aria-label="Project slider" tabIndex={0}
        onKeyDown={(event) => {
          if (!["ArrowUp", "ArrowLeft", "ArrowDown", "ArrowRight"].includes(event.key)) return;
          event.preventDefault();
          jump(currentRef.current + (["ArrowDown", "ArrowRight"].includes(event.key) ? 1 : -1));
        }}>
        <div className="work-split-media">
          {projects.map((project, i) => (
            <div key={project.id} data-split-shot data-active={i === index ? "true" : undefined} aria-hidden="true" className="work-split-shot">
              <div className="work-split-image"><ProjectImage project={project} /></div>
            </div>
          ))}
          <span className="work-split-brand">Abu Fazal</span>
          <span className="work-split-credit">Selected Works</span>
        </div>
        <div className="work-split-dots" aria-label="Choose a project">
          {projects.map((project, i) => (
            <button key={project.id} type="button" aria-label={project.title} aria-current={i === index ? "true" : undefined} onClick={() => jump(i)}>
              <img src={project.desktopImage} alt="" loading="lazy" />
            </button>
          ))}
        </div>
        <div className="work-split-panel">
          <div className="work-split-copy" aria-live="polite">
            {projects.map((project, i) => (
              <div key={project.id} data-split-block data-active={i === index ? "true" : undefined} aria-hidden={i !== index} className="work-split-block">
                <div className="work-split-count" data-split-line>{String(i + 1).padStart(2, "0")} <span /> {String(count).padStart(2, "0")}</div>
                <h3 className="work-split-title font-serif" data-split-line>{project.title}</h3>
                <p className="work-split-description" data-split-line>{project.description}</p>
                <div className="work-split-actions" data-split-line>
                  {[["GitHub", project.githubUrl], ["Live URL", project.liveUrl]].map(([label, href]) => href ? (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" tabIndex={i === index ? 0 : -1}>{label}</a>
                  ) : <button key={label} type="button" disabled title="Link not available">{label}</button>)}
                  <Link to={`/work/${getProjectSlug(project)}`} tabIndex={i === index ? 0 : -1}>View Project <Icon name="arrow_forward" size={14} /></Link>
                </div>
              </div>
            ))}
          </div>
          <div className="work-split-arrows">
            <button type="button" aria-label="Previous project" disabled={index === 0} onClick={() => jump(index - 1)}>↑</button>
            <button type="button" aria-label="Next project" disabled={index === count - 1} onClick={() => jump(index + 1)}>↓</button>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}

async function loadWorkProjects() {
  const items = [];
  let page = 1;
  let hasMore = true;
  while (hasMore) {
    const response = await contentApi.listProjects({ page, limit: 100 });
    const data = response.data;
    items.push(...(data.items || []));
    hasMore = Boolean(data.meta?.hasMore && data.items?.length);
    page += 1;
  }
  return items;
}

export default function WorkPage() {
  const projectQuery = useQuery({ queryKey: ["work-project-slider"], queryFn: loadWorkProjects });
  const projects = useMemo(() => {
    if (!projectQuery.data?.length) return demoProjects;
    return projectQuery.data.map((project) => {
      const slug = getProjectSlug(project);
      return {
        id: slug || project._id,
        slug,
        title: project.title,
        description: project.shortDescription,
        desktopImage: project.coverImage?.url || FEATURE_IMAGE_DESKTOP,
        mobileImage: project.coverImage?.url || FEATURE_IMAGE_MOBILE,
        githubUrl: project.githubUrl,
        liveUrl: project.liveUrl
      };
    });
  }, [projectQuery.data]);

  function handleContactSubmit(event) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    if (typeof email !== "string" || !email.trim()) return;
    window.location.href = `mailto:abufazal460@gmail.com?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(`Please contact me at ${email.trim()} about a project.`)}`;
  }

  return (
    <main className="w-full bg-surface pt-16 text-on-surface">
      <section className="relative px-6 pb-14 pt-10 sm:px-8 md:pb-20 md:pt-12">
        <div className="mx-auto max-w-7xl">
          <ParticleHeading>Selected Works &amp; Digital Architecture</ParticleHeading>
          <p className="mt-8 max-w-2xl font-body-md leading-relaxed text-on-surface-variant md:mt-6 md:text-base">
            A curated collection of full-stack systems, high-performance web applications, and editorial brand identities engineered with uncompromising precision.
          </p>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>


      <section className="relative bg-surface-container-lowest px-6 py-8 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-12 md:items-center md:gap-10">
          <div className="order-2 flex flex-col gap-3 md:order-1 md:col-span-7 md:gap-4">
            <h2 className="font-sans text-2xl font-semibold leading-tight text-primary md:font-serif md:text-4xl md:font-normal">
              Sabr Studio — E-Commerce &amp; Editorial Platform
            </h2>
            <p className="font-body-md leading-relaxed text-on-surface-variant md:text-base">
              An ultra-minimalist digital flagship built for a contemporary design house. Features headless Shopify architecture, custom WebGL product viewers, and blazing-fast edge rendering via Next.js.
            </p>
            <div className="hidden flex-wrap gap-2 md:flex">
              {["Next.js", "GraphQL", "Tailwind CSS", "Shopify Storefront API"].map((tag) => <span key={tag} className="border border-outline-variant px-2 py-1 font-code-sm text-on-surface-variant">{tag}</span>)}
            </div>
            <div className="hidden items-center gap-3 pt-2 md:flex">
              <Link to="/work/sabr-studio" className="inline-flex items-center gap-2 bg-primary px-5 py-3 font-semibold text-on-primary transition-colors hover:bg-surface-variant hover:text-on-surface">Explore Case Study <Icon name="arrow_forward" size={16} /></Link>
              <Link to="/work/sabr-studio" className="inline-flex items-center gap-2 border border-outline px-5 py-3 font-semibold text-on-surface transition-colors hover:bg-surface-variant">Live Preview <Icon name="externalLink" size={16} /></Link>
            </div>
            <div className="mt-1 flex items-center justify-between bg-surface-container-low px-3 py-2 font-code-sm uppercase tracking-wide text-on-surface md:hidden">
              <span>Performance</span><span className="font-semibold">100/100 | Lighthouse optimized</span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1.5 md:hidden">
              <Link to="/work/sabr-studio" className="flex min-h-11 items-center justify-center gap-1 bg-surface-container-low font-code-sm text-on-surface"><Icon name="code" size={14} /> GitHub</Link>
              <Link to="/work/sabr-studio" className="flex min-h-11 items-center justify-center gap-1 bg-surface-container-low font-code-sm text-on-surface"><Icon name="externalLink" size={14} /> Live URL</Link>
              <Link to="/work/sabr-studio" className="flex min-h-11 items-center justify-center gap-1 bg-primary font-code-sm text-on-primary"><Icon name="arrow_forward" size={14} /> View Project</Link>
            </div>
          </div>
          <Link to="/work/sabr-studio" className="group relative order-1 block aspect-[2/1] overflow-hidden rounded-xl border border-outline-variant md:order-2 md:col-span-5 md:aspect-[1.16/1]">
            <picture className="block h-full w-full">
              <source media="(max-width: 767px)" srcSet={FEATURE_IMAGE_MOBILE} />
              <img src={FEATURE_IMAGE_DESKTOP} alt="Minimal architectural interior featured by Sabr Studio" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" fetchPriority="high" />
            </picture>
            <div className="absolute inset-x-2 bottom-2 flex items-center justify-between bg-primary/85 px-2 py-1.5 font-code-sm uppercase tracking-widest text-on-primary md:hidden"><span>Flagship core</span><span>2024.01</span></div>
            <div className="absolute inset-x-4 bottom-4 hidden items-center justify-between border border-outline-variant bg-surface/90 p-3 backdrop-blur md:flex"><span className="font-code-sm text-on-surface">Performance: 100/100</span><span className="font-code-sm text-on-surface-variant">Lighthouse optimized</span></div>
          </Link>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section className="relative px-6 py-12 sm:px-8 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:gap-8">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-sans text-base font-semibold uppercase text-primary md:font-serif md:font-normal md:normal-case">All Systems &amp; Works</h2>
            <span className="font-code-sm text-on-surface-variant">Showing {projects.length} entries</span>
          </div>
          {!projectQuery.data?.length && <p role="status" className="font-body-sm text-on-surface-variant">Showing demo projects. {projectQuery.isError && <button type="button" onClick={() => projectQuery.refetch()} className="underline">Retry</button>}</p>}
          <WorkSplitSlider projects={projects} />
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section data-no-reveal className="relative bg-surface-container-low px-6 py-12 sm:px-8 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="flex flex-col gap-2 md:max-w-2xl">
            <h2 className="font-sans text-base font-semibold uppercase text-primary md:font-serif md:text-base md:font-normal md:normal-case">Engineered for Production Scale</h2>
            <p className="font-body-md leading-relaxed text-on-surface-variant">Need a custom technical breakdown or architectural consultation? Every repository comes with complete documentation, stress-test logs, and scalable CI/CD configuration pipelines.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:flex md:items-center">
            <div className="flex flex-col gap-2 bg-surface-container-lowest p-3 font-code-sm text-on-surface md:min-w-64">
              <div className="flex justify-between"><span>Average build SLA</span><span className="font-semibold">38.4s / Edge</span></div><div className="h-1.5 bg-surface-variant"><div className="h-full w-[92%] bg-primary" /></div>
              <div className="flex justify-between"><span>Unit &amp; E2E coverage</span><span className="font-semibold">98.2% Strict</span></div><div className="h-1.5 bg-surface-variant"><div className="h-full w-[98%] bg-primary" /></div>
            </div>
            <Link to="/contact" className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 font-code-sm font-semibold uppercase tracking-wide text-on-primary transition-colors hover:bg-surface-variant hover:text-on-surface md:whitespace-nowrap"><Icon name="settings" size={17} /> Request System Audit</Link>
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <section data-no-reveal className="px-6 py-16 sm:px-8 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-5">
          <h2 className="font-sans text-2xl font-semibold uppercase leading-tight text-primary md:max-w-3xl md:text-3xl">Let's build resilient software together.</h2>
          <p className="max-w-3xl font-body-md leading-relaxed text-on-surface-variant">Currently booking select engineering contracts and technical advisory roles for Q3/Q4.</p>
          <form onSubmit={handleContactSubmit} className="flex w-full max-w-xl flex-col gap-2 sm:flex-row">
            <label htmlFor="work-contact-email" className="sr-only">Your email address</label>
            <input id="work-contact-email" name="email" className="min-h-12 min-w-0 flex-1 border border-outline bg-surface-container-lowest px-4 text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none" placeholder="Enter your email address" type="email" required />
            <button type="submit" className="min-h-12 bg-primary px-6 font-code-sm font-semibold uppercase tracking-wide text-on-primary transition-colors hover:bg-surface-variant hover:text-on-surface">Initialize Contact</button>
          </form>
        </div>
      </section>
    </main>
  );
}

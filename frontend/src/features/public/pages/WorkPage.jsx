import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { ThemeCtaButton } from "../../../design-system/atoms/Button.jsx";
import { ElasticDivider } from "../../../design-system/atoms/Divider.jsx";
import { Icon } from "../../../design-system/atoms/Icon.jsx";
import { SplitScrollReveal } from "../../../design-system/atoms/SplitScrollReveal.jsx";
import { ParticleHeading } from "../../../design-system/atoms/TechText.jsx";
import { StateCard } from "../../../design-system/molecules/StateCard.jsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contentApi } from "../../../services/api/content.api.js";

gsap.registerPlugin(ScrollTrigger);

const FEATURE_IMAGE_DESKTOP = "/projects/sabr-studio-desktop.png";
const FEATURE_IMAGE_MOBILE = "/projects/sabr-studio-mobile.png";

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
    year: "",
    category: "sabr-studio",
    categoryName: "Interior Design / Architecture / Retail Platform",
    projectType: "Freelance Project",
    role: "",
    badge: "FEATURED",
    isFeatured: true,
    description: "Interior design and architecture platform with project showcases, retail products, cart and checkout, customer accounts, and an admin dashboard.",
    overview: "Sabr Studio is a freelance project built as an interior design and architecture platform. It combines a public project showcase and retail catalogue with enquiry, customer account and admin workflows.",
    challenge: "Presenting interior projects, retail products and service information in one consistent experience while supporting customer enquiries, shopping flows and an administrative dashboard.",
    solution: "Built a responsive React frontend with a Node.js and Express API, MongoDB and Mongoose data models, Cloudinary media management and Razorpay integration across project showcase, retail and admin flows.",
    features: [
      "Project showcase and project detail pages",
      "Retail products, categories and product detail pages",
      "Shopping cart and checkout",
      "Customer accounts",
      "Admin dashboard",
      "Enquiry management",
      "Media management",
      "Responsive interface"
    ],
    technologies: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Mongoose", "Framer Motion", "Cloudinary", "Razorpay"],
    results: "Live at sabrstudio.in. The platform brings project showcases, retail products, cart and checkout, customer accounts and admin management together in one responsive experience.",
    desktopImage: "/projects/sabr-studio-desktop.png",
    mobileImage: "/projects/sabr-studio-mobile.png",
    githubUrl: "https://github.com/Abu-Fazal/Sabr-Studio",
    liveUrl: "https://sabrstudio.in/",
    gallery: [
      { _id: "sabr-studio-projects", url: "/projects/sabr-studio-projects.png", alt: "Sabr Studio project showcase page" },
      { _id: "sabr-studio-retail", url: "/projects/sabr-studio-retail.png", alt: "Sabr Studio retail catalogue page" },
      { _id: "sabr-studio-product", url: "/projects/sabr-studio-product.png", alt: "Sabr Studio product detail page" },
      { _id: "sabr-studio-mobile", url: "/projects/sabr-studio-mobile.png", alt: "Sabr Studio mobile homepage" }
    ]
  },
  {
    id: "jamia-academy",
    slug: "jamia-academy",
    title: "Jamia Academy",
    year: "",
    category: "jamia-academy",
    categoryName: "Educational Website",
    projectType: "Freelance Project",
    role: "",
    badge: "EDUCATION",
    isFeatured: true,
    description: "Educational website for a computer and skills training institute with courses, learning facilities, gallery, contact details and WhatsApp enquiry.",
    overview: "Jamia Academy is a website project for a computer and skills training institute. It presents institute information, courses, learning facilities, contact details and a WhatsApp enquiry option.",
    challenge: "Organising institute information, course details, gallery content and enquiry options into a clear, responsive experience for prospective students.",
    solution: "Built a responsive React website with React Router, Tailwind CSS and motion libraries, covering the homepage, about page, course catalogue and details, gallery, contact page and SEO foundations.",
    features: [
      "Homepage and about page",
      "Course catalogue and course detail pages",
      "WhatsApp enquiry",
      "Gallery",
      "Contact page",
      "Responsive interface",
      "SEO foundations"
    ],
    technologies: ["React", "Vite", "React Router", "Tailwind CSS", "Framer Motion / Motion", "GSAP", "Git", "Vercel"],
    results: "Live at www.jamiaacademy.in. The website presents the institute's courses, facilities and contact options through a responsive interface with SEO foundations.",
    desktopImage: "/projects/jamia-academy-desktop.png",
    mobileImage: "/projects/jamia-academy-mobile.png",
    githubUrl: "https://github.com/Abu-Fazal/Jamia-Academy",
    liveUrl: "https://www.jamiaacademy.in/",
    gallery: [
      { _id: "jamia-academy-course", url: "/projects/jamia-academy-course.png", alt: "Jamia Academy course page" },
      { _id: "jamia-academy-about", url: "/projects/jamia-academy-about.png", alt: "Jamia Academy about page" },
      { _id: "jamia-academy-gallery", url: "/projects/jamia-academy-gallery.png", alt: "Jamia Academy gallery page" },
      { _id: "jamia-academy-mobile", url: "/projects/jamia-academy-mobile.png", alt: "Jamia Academy mobile homepage" }
    ]
  },
  {
    id: "unite-for-nation",
    slug: "unite-for-nation",
    title: "Unite for Nation",
    year: "",
    category: "unite-for-nation",
    categoryName: "Human Rights / Organization Website",
    projectType: "Organization Website",
    role: "Author",
    badge: "ORGANIZATION",
    isFeatured: false,
    description: "Web presence for a human rights organization featuring informational pages, a fieldwork gallery, contact options and donation functionality.",
    overview: "Unite for Nation is a web presence for a human rights organization, including informational pages, a fieldwork gallery, contact options and donation functionality. Role: Author.",
    challenge: "Giving the organization a clear public presence that can explain its work, show fieldwork through a gallery, and provide contact and donation paths.",
    solution: "Built with React, Vite, Framer Motion, Lenis and JavaScript, focusing on clear informational pages, a fieldwork gallery, and accessible contact and donation sections.",
    features: [
      "Informational pages about the organization",
      "Fieldwork gallery",
      "Contact options",
      "Donation functionality",
      "Motion and smooth scrolling with Framer Motion and Lenis"
    ],
    technologies: ["React", "Vite", "Framer Motion", "Lenis", "JavaScript"],
    results: "Live at unitefornation.com. The site provides a public web presence with organization information, a fieldwork gallery, contact options and donation functionality.",
    desktopImage: "/projects/unite-for-nation-desktop.png",
    mobileImage: "/projects/unite-for-nation-mobile.png",
    githubUrl: "https://github.com/Abu-Fazal/Unite-for-Nation",
    liveUrl: "https://unitefornation.com/",
    gallery: [
      { _id: "unite-for-nation-about", url: "/projects/unite-for-nation-about.png", alt: "Unite for Nation about page" },
      { _id: "unite-for-nation-gallery", url: "/projects/unite-for-nation-gallery.png", alt: "Unite for Nation fieldwork gallery" },
      { _id: "unite-for-nation-donate", url: "/projects/unite-for-nation-donate.png", alt: "Unite for Nation donation page" },
      { _id: "unite-for-nation-mobile", url: "/projects/unite-for-nation-mobile.png", alt: "Unite for Nation mobile homepage" }
    ]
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
    projectType: match.projectType || "Project",
    role: match.role || "",
    category: { name: match.categoryName || match.badge || "Project" },
    isFeatured: Boolean(match.isFeatured),
    coverImage: {
      url: match.desktopImage,
      alt: `${match.title} project preview`
    },
    githubUrl: match.githubUrl || "",
    liveUrl: match.liveUrl || "",
    gallery: match.gallery || [],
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

const fallbackProjects = sampleProjects.map((project) => {
  const categoryName = project.categoryName || project.badge || "Project";
  return {
    ...project,
    slug: getProjectSlug(project),
    categoryName,
    categorySlug: toProjectSlug(categoryName),
    isSample: true
  };
});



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

  if (!count) return null;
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
                <div className="flex flex-wrap gap-2.5 sm:gap-3" data-split-line>
                  {project.githubUrl ? (
                    <ThemeCtaButton
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="inverse"
                      size="sm"
                      label="GitHub"
                      tabIndex={i === index ? 0 : -1}
                      data-no-reveal
                    />
                  ) : (
                    <ThemeCtaButton
                      type="button"
                      variant="inverse"
                      size="sm"
                      label="GitHub"
                      disabled
                      title="Link not available"
                      data-no-reveal
                    />
                  )}
                  {project.liveUrl ? (
                    <ThemeCtaButton
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="transparent"
                      size="sm"
                      label="Live URL"
                      tabIndex={i === index ? 0 : -1}
                      data-no-reveal
                    />
                  ) : (
                    <ThemeCtaButton
                      type="button"
                      variant="transparent"
                      size="sm"
                      label="Live URL"
                      disabled
                      title="Link not available"
                      data-no-reveal
                    />
                  )}
                  <ThemeCtaButton
                    as={Link}
                    to={`/work/${getProjectSlug(project)}`}
                    variant="primary"
                    size="sm"
                    label="View Project"
                    tabIndex={i === index ? 0 : -1}
                    data-no-reveal
                  />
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

function handleWorkCardPointerMove(event) {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export default function WorkPage() {
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const projectQuery = useQuery({ queryKey: ["work-project-slider"], queryFn: loadWorkProjects });

  const projects = useMemo(() => {
    if (!projectQuery.data?.length) return fallbackProjects;
    return projectQuery.data.map((project) => {
      const slug = getProjectSlug(project);
      const categoryName =
        (typeof project.category === "object" ? project.category?.name : "") || "Project";
      const categorySlug = toProjectSlug(
        (typeof project.category === "object" ? project.category?.slug : "") || categoryName
      );
      return {
        id: slug || project._id,
        slug,
        title: project.title,
        description: project.shortDescription,
        categoryName,
        categorySlug,
        desktopImage: project.coverImage?.url || FEATURE_IMAGE_DESKTOP,
        mobileImage: project.coverImage?.url || FEATURE_IMAGE_MOBILE,
        githubUrl: project.githubUrl,
        liveUrl: project.liveUrl
      };
    });
  }, [projectQuery.data]);

  const categories = useMemo(() => {
    const map = new Map();
    projects.forEach((project) => {
      const value = project.categorySlug || toProjectSlug(project.categoryName || "Project");
      if (!map.has(value)) {
        map.set(value, { value, label: project.categoryName || "Project" });
      }
    });
    return Array.from(map.values());
  }, [projects]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const hasActiveFilters = categoryFilter !== "all" || Boolean(normalizedQuery);

  const filteredProjects = useMemo(() => {
    if (!hasActiveFilters) return projects;
    return projects.filter((project) => {
      const projectCategory =
        project.categorySlug || toProjectSlug(project.categoryName || "Project");
      const matchesCategory = categoryFilter === "all" || projectCategory === categoryFilter;
      const matchesTitle =
        !normalizedQuery || String(project.title || "").toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesTitle;
    });
  }, [categoryFilter, hasActiveFilters, normalizedQuery, projects]);

  function clearFilters() {
    setCategoryFilter("all");
    setSearchQuery("");
  }

  function handleContactSubmit(event) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    if (typeof email !== "string" || !email.trim()) return;
    window.location.href = `mailto:abufazal460@gmail.com?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(`Please contact me at ${email.trim()} about a project.`)}`;
  }

  return (
    <div className="about-page-bg w-full pt-16 text-text">
      <section className="relative px-6 pb-14 pt-10 sm:px-8 md:pb-20 md:pt-12">
        <div className="about-hero-stage mx-auto max-w-7xl flex flex-col items-start">
          <div className="about-hero-eyebrow-row">
            <span className="about-hero-badge">
              <span className="about-hero-badge__bar" aria-hidden="true" />
              <span>Portfolio Archive</span>
            </span>
            <span className="about-hero-loc-pill">
              <Icon name="layers" size={12} />
              <span>{projects.length} {projects.length === 1 ? "Case Study" : "Case Studies"}</span>
            </span>
          </div>
          <div className="about-hero-heading-wrap w-full">
            <ParticleHeading className="relative font-serif text-3xl font-bold leading-tight tracking-tight text-primary sm:text-4xl md:font-sans md:text-5xl md:font-semibold md:uppercase lg:text-6xl">
              Selected Works &amp; Case Studies
            </ParticleHeading>
            <span className="about-hero-heading-rail" aria-hidden="true" />
          </div>
          <div
            data-tone="0"
            className="about-sec-card mt-6 max-w-3xl"
            onPointerMove={handleWorkCardPointerMove}
          >
            <span className="about-sec-card__grid" aria-hidden="true" />
            <span className="about-sec-card__spot" aria-hidden="true" />
            <div className="relative z-[2]">
              <p className="about-sec-lead">
                Freelance projects and{" "}
                <span className="about-sec-mark about-sec-mark--a">web applications</span> I have built, with{" "}
                <span className="about-sec-mark about-sec-mark--b">live websites</span>,{" "}
                <span className="about-sec-mark about-sec-mark--c">source repositories</span>, real screenshots, features and{" "}
                <span className="about-sec-mark about-sec-mark--a">technology stacks</span>.
              </p>
              <div className="about-sec-card__divider" aria-hidden="true" />
              <div className="about-sec-pills">
                <span className="about-sec-pill" data-tone="0">Live Deployments</span>
                <span className="about-sec-pill" data-tone="1">Source Repositories</span>
                <span className="about-sec-pill" data-tone="2">Full-Stack Craft</span>
              </div>
            </div>
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>


      {!hasActiveFilters ? (
      <section className="relative px-6 py-8 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-12 md:items-center md:gap-10">
          <div className="order-2 flex flex-col gap-3 md:order-1 md:col-span-7 md:gap-4">
            <div className="about-sec-head" data-tone="0">
              <span className="about-sec-eyebrow">
                <span className="about-sec-eyebrow__bar" aria-hidden="true" />
                <span>01 · Featured Case Study</span>
              </span>
              <h2 data-no-split className="theme-gradient-text about-sec-title about-sec-title--split">
                Sabr Studio — Interior Design / Architecture / Retail Platform
              </h2>
              <span className="about-sec-rail" aria-hidden="true" />
            </div>
            <div
              data-tone="0"
              className="about-sec-card"
              onPointerMove={handleWorkCardPointerMove}
            >
              <span className="about-sec-card__grid" aria-hidden="true" />
              <span className="about-sec-card__spot" aria-hidden="true" />
              <div className="relative z-[2]">
                <p className="about-sec-lead">
                  A freelance project for an{" "}
                  <span className="about-sec-mark about-sec-mark--a">interior design &amp; architecture</span> platform featuring{" "}
                  <span className="about-sec-mark about-sec-mark--b">project showcases</span>, retail products and categories,{" "}
                  <span className="about-sec-mark about-sec-mark--c">cart and checkout</span>, customer accounts, enquiry management and an{" "}
                  <span className="about-sec-mark about-sec-mark--a">admin dashboard</span>.
                </p>
              </div>
            </div>
            <div className="hidden flex-wrap gap-2 md:flex">
              {["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Razorpay"].map((tag) => <span key={tag} className="rounded-full border border-border-subtle bg-surface-raised px-3 py-1 font-code-sm text-text">{tag}</span>)}
            </div>
            <div className="hidden flex-wrap items-center gap-3 pt-2 md:flex">
              <ThemeCtaButton
                as={Link}
                to="/work/sabr-studio"
                variant="primary"
                size="md"
                label="Explore Case Study"
                data-no-reveal
              />
              <ThemeCtaButton
                href="https://sabrstudio.in/"
                target="_blank"
                rel="noopener noreferrer"
                variant="inverse"
                size="md"
                label="Live Website"
                data-no-reveal
              />
            </div>
            <div className="mt-1 flex items-center justify-between rounded-[10px] border border-border-subtle bg-surface-raised px-3 py-2 font-code-sm uppercase tracking-wide text-text md:hidden">
              <span>Stack</span><span className="font-semibold">React · Node.js · MongoDB</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-2 md:hidden">
              <ThemeCtaButton
                href="https://github.com/Abu-Fazal/Sabr-Studio"
                target="_blank"
                rel="noopener noreferrer"
                variant="inverse"
                size="sm"
                label="GitHub"
                className="flex-1"
                data-no-reveal
              />
              <ThemeCtaButton
                href="https://sabrstudio.in/"
                target="_blank"
                rel="noopener noreferrer"
                variant="transparent"
                size="sm"
                label="Live URL"
                className="flex-1"
                data-no-reveal
              />
              <ThemeCtaButton
                as={Link}
                to="/work/sabr-studio"
                variant="primary"
                size="sm"
                label="View Project"
                className="w-full"
                data-no-reveal
              />
            </div>
          </div>
          <Link to="/work/sabr-studio" className="group relative order-1 block aspect-[2/1] overflow-hidden rounded-[24px] border border-border-subtle shadow-[var(--card-shadow-feature)] md:order-2 md:col-span-5 md:aspect-[1.16/1]">
            <picture className="block h-full w-full">
              <source media="(max-width: 767px)" srcSet={FEATURE_IMAGE_MOBILE} />
              <img src={FEATURE_IMAGE_DESKTOP} alt="Sabr Studio interior design and architecture platform homepage" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" fetchPriority="high" />
            </picture>
            <div className="absolute inset-x-2 bottom-2 flex items-center justify-between rounded-[10px] bg-accent/90 px-2 py-1.5 font-code-sm uppercase tracking-widest text-on-accent md:hidden"><span>Featured Project</span><span>sabrstudio.in</span></div>
            <div className="absolute inset-x-4 bottom-4 hidden items-center justify-between rounded-[12px] border border-border-subtle bg-surface/90 p-3 backdrop-blur md:flex"><span className="font-code-sm text-text">Live at sabrstudio.in</span><span className="font-code-sm text-text-secondary">React · Node.js · MongoDB</span></div>
          </Link>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>
      ) : null}

      <section className="relative px-6 py-12 sm:px-8 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:gap-8">
          <div className="home-sec-header flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="about-sec-head" data-tone="2">
              <span className="about-sec-eyebrow">
                <span className="about-sec-eyebrow__bar" aria-hidden="true" />
                <span>02 · Project Index</span>
              </span>
              <h2 data-no-split className="theme-gradient-text about-sec-title">
                All Projects
              </h2>
              <span className="about-sec-rail" aria-hidden="true" />
              <p className="home-sec-subtitle">
                Browse and filter projects by name or category to inspect live builds, features, and source code.
              </p>
            </div>
            <span className="about-sec-meta" data-tone="2" role="status" aria-live="polite">
              <Icon name="code" size={13} />
              <span>
                Showing {filteredProjects.length}
                {hasActiveFilters ? ` of ${projects.length}` : ""} {projects.length === 1 ? "project" : "projects"}
              </span>
            </span>
          </div>

          <div
            role="search"
            aria-label="Filter projects"
            className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,260px)_auto] md:items-end"
          >
            <label className="flex min-w-0 flex-col gap-1">
              <span className="font-code-sm uppercase tracking-wide text-text-muted">
                Search by project name
              </span>
              <span className="relative block">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-text-muted">
                  <Icon name="search" size={17} />
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Type a project name..."
                  aria-label="Search by project name"
                  className="h-11 w-full rounded-[10px] border border-border-strong bg-surface pl-10 pr-3 font-body-md text-text placeholder:text-text-muted focus:border-accent focus:outline-none"
                />
              </span>
            </label>
            <label className="flex min-w-0 flex-col gap-1">
              <span className="font-code-sm uppercase tracking-wide text-text-muted">
                Project category
              </span>
              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                aria-label="Filter by project category"
                className="h-11 w-full rounded-[10px] border border-border-strong bg-surface px-3 font-code-sm text-text focus:border-accent focus:outline-none"
              >
                <option value="all">All categories</option>
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </label>
            <ThemeCtaButton
              type="button"
              onClick={clearFilters}
              disabled={!hasActiveFilters}
              variant="transparent"
              size="sm"
              label="Clear filters"
              showArrow={false}
              className="h-11 shrink-0"
              data-no-reveal
            />
          </div>

          {!projectQuery.data?.length && (
            <p role="status" className="font-body-sm text-on-surface-variant">
              Showing portfolio highlights.{" "}
              {projectQuery.isError && (
                <button type="button" onClick={() => projectQuery.refetch()} className="underline">
                  Retry
                </button>
              )}
            </p>
          )}

          {filteredProjects.length === 0 ? (
            <StateCard
              state="empty"
              title="No projects match your filters"
              description="No project matches this category and project name combination. Clear the filters to see all projects again."
              actionLabel="Clear filters"
              onAction={clearFilters}
            />
          ) : (
            <WorkSplitSlider projects={filteredProjects} />
          )}
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </section>

      <SplitScrollReveal className="relative px-6 py-12 sm:px-8 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div data-split-left className="flex min-w-0 flex-1 flex-col gap-5 lg:max-w-2xl">
            <div data-split-item className="about-sec-head" data-tone="1">
              <span className="about-sec-eyebrow">
                <span className="about-sec-eyebrow__bar" aria-hidden="true" />
                <span>03 · Build Workflow</span>
              </span>
              <h2 data-no-split className="theme-gradient-text about-sec-title about-sec-title--split">
                From Idea to Live Website
              </h2>
              <span className="about-sec-rail" aria-hidden="true" />
            </div>
            <div
              data-split-item
              data-tone="1"
              className="about-sec-card"
              onPointerMove={handleWorkCardPointerMove}
            >
              <span className="about-sec-card__grid" aria-hidden="true" />
              <span className="about-sec-card__spot" aria-hidden="true" />
              <div className="relative z-[2]">
                <p className="about-sec-lead">
                  Every project moves through{" "}
                  <span className="about-sec-mark about-sec-mark--a">planning</span>,{" "}
                  <span className="about-sec-mark about-sec-mark--b">UI implementation</span>, development, testing and{" "}
                  <span className="about-sec-mark about-sec-mark--c">deployment</span>. Open a case study to see the real features, technology stack, screenshots and live links.
                </p>
                <div className="about-sec-card__divider" aria-hidden="true" />
                <div className="about-sec-pills">
                  <span className="about-sec-pill" data-tone="0">Plan First</span>
                  <span className="about-sec-pill" data-tone="1">Build &amp; Test</span>
                  <span className="about-sec-pill" data-tone="2">Deploy Live</span>
                </div>
              </div>
            </div>
          </div>
          <div data-split-right className="flex w-full min-w-0 flex-col gap-4 lg:w-auto lg:shrink-0 lg:flex-row lg:items-center">
            <dl data-split-item className="theme-card grid w-full min-w-0 gap-3 rounded-[16px] p-4 lg:w-auto lg:min-w-[300px]">
              <div className="relative z-[2] flex flex-col gap-0.5 border-b border-border-subtle pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <dt className="shrink-0 font-code-sm uppercase tracking-wide text-text-muted">Approach</dt>
                <dd className="min-w-0 font-body-sm font-semibold text-text sm:text-right">Understand &amp; plan first</dd>
              </div>
              <div className="relative z-[2] flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <dt className="shrink-0 font-code-sm uppercase tracking-wide text-text-muted">Delivery</dt>
                <dd className="min-w-0 font-body-sm font-semibold text-text sm:text-right">Test, then deploy</dd>
              </div>
            </dl>
            <div data-split-item className="w-full shrink-0 sm:w-auto lg:self-center">
              <ThemeCtaButton
                as={Link}
                to="/contact"
                variant="primary"
                size="md"
                label="Start a Conversation"
                className="w-full sm:w-auto"
                data-no-reveal
              />
            </div>
          </div>
        </div>
        <ElasticDivider variant="border" position="bottom" />
      </SplitScrollReveal>

      <section data-no-reveal className="px-6 py-16 sm:px-8 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-5">
          <div className="about-sec-head" data-tone="0">
            <span className="about-sec-eyebrow">
              <span className="about-sec-eyebrow__bar" aria-hidden="true" />
              <span>04 · Start a Project</span>
            </span>
            <h2 data-no-split className="theme-gradient-text about-sec-title md:max-w-3xl">
              Let's build practical web experiences together.
            </h2>
            <span className="about-sec-rail" aria-hidden="true" />
          </div>
          <div
            data-tone="0"
            className="about-sec-card max-w-3xl"
            onPointerMove={handleWorkCardPointerMove}
          >
            <span className="about-sec-card__grid" aria-hidden="true" />
            <span className="about-sec-card__spot" aria-hidden="true" />
            <div className="relative z-[2]">
              <p className="about-sec-lead">
                Have a{" "}
                <span className="about-sec-mark about-sec-mark--a">project idea</span>,{" "}
                <span className="about-sec-mark about-sec-mark--b">collaboration</span>, or{" "}
                <span className="about-sec-mark about-sec-mark--c">teaching enquiry</span>? Share your goals and timeline to discuss the next steps.
              </p>
            </div>
          </div>
          <form onSubmit={handleContactSubmit} className="flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:items-center">
            <label htmlFor="work-contact-email" className="sr-only">Your email address</label>
            <input id="work-contact-email" name="email" className="min-h-12 min-w-0 flex-1 rounded-[10px] border border-border-strong bg-surface px-4 text-text placeholder:text-text-muted focus:border-accent focus:outline-none" placeholder="Enter your email address" type="email" required />
            <ThemeCtaButton
              type="submit"
              variant="primary"
              size="md"
              label="Send Enquiry"
              className="w-full shrink-0 sm:w-auto"
              data-no-reveal
            />
          </form>
        </div>
      </section>
    </div>
  );
}

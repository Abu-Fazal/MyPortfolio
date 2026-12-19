import React from "react";
import { SushiShellPage } from "../../design-system/pages/index.js";
import AboutPage from "../../features/public/pages/AboutPage.jsx";
import ContactPage from "../../features/public/pages/ContactPage.jsx";
import HomePage from "../../features/public/pages/HomePage.jsx";
import JournalDetailPage from "../../features/public/pages/JournalDetailPage.jsx";
import JournalPage from "../../features/public/pages/JournalPage.jsx";
import NotFoundPage from "../../features/public/pages/NotFoundPage.jsx";
import PrivacyPolicyPage from "../../features/public/pages/PrivacyPolicyPage.jsx";
import ProjectDetailPage from "../../features/public/pages/ProjectDetailPage.jsx";
import WorkPage from "../../features/public/pages/WorkPage.jsx";

export const PUBLIC_ROUTE_DEFINITIONS = [
  {
    path: "/",
    title: "Home",
    badge: "PORTFOLIO",
    subtitle: "Full Stack Developer, MERN Architect, and Tech Educator.",
    description: "Home page with featured projects, services, tech stack, journey, and an enquiry section."
  },
  {
    path: "/about",
    title: "About",
    badge: "PROFILE",
    subtitle: "Professional background, skills, and Jamia Academy teaching journey.",
    description: "About page with journey, skills, teaching focus, career direction, and work philosophy."
  },
  {
    path: "/work",
    title: "Work & Projects",
    badge: "PROJECTS",
    subtitle: "Published engineering projects, case studies, and live deployments.",
    description: "Projects listing with search and category filters."
  },
  {
    path: "/work/:slug",
    title: "Project Details",
    badge: "CASE STUDY",
    subtitle: "Challenge, solution, architecture, gallery, and outcomes.",
    description: "Slug-based project case study page."
  },
  {
    path: "/journal",
    title: "Journal",
    badge: "ARTICLES & RESOURCES",
    subtitle: "Technical articles, tutorials, books, and Hinglish study notes.",
    description: "Journal listing with category filtering and search."
  },
  {
    path: "/journal/:slug",
    title: "Journal Article",
    badge: "ARTICLE",
    subtitle: "Long-form reading with clean typography and metadata.",
    description: "Journal detail view with sanitized rich text content."
  },
  {
    path: "/books",
    title: "Books",
    badge: "RESOURCES",
    subtitle: "Educational programming books (Free read/download & Paid previews).",
    description: "Books catalog and access rules will be implemented in Phase 5."
  },
  {
    path: "/books/:slug",
    title: "Book Details",
    badge: "BOOK",
    subtitle: "Book overview, Table of Contents, and PDF reader/download.",
    description: "Book detail view will be implemented in Phase 5."
  },
  {
    path: "/notes",
    title: "Study Notes",
    badge: "RESOURCES",
    subtitle: "Topic-wise Hinglish web development and computer science notes.",
    description: "Notes catalog will be implemented in Phase 5."
  },
  {
    path: "/notes/:slug",
    title: "Notes Details",
    badge: "NOTES",
    subtitle: "Study notes overview, contents, and free PDF access.",
    description: "Notes detail view will be implemented in Phase 5."
  },
  {
    path: "/contact",
    title: "Contact",
    badge: "ENQUIRY",
    subtitle: "Get in touch for freelance contracts, collaborations, or hiring.",
    description: "Contact channels and an enquiry form backed by the public enquiries API."
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy",
    badge: "LEGAL & PRIVACY",
    subtitle: "Data collection, cookies, retention, and user privacy controls.",
    description: "Public Privacy Policy documentation route."
  }
];

const PHASE_5_PLACEHOLDER_ROUTES = [
  { path: "/books", title: "Books", description: "Phase 5 placeholder." },
  { path: "/books/:slug", title: "Book Details", description: "Phase 5 placeholder." },
  { path: "/notes", title: "Study Notes", description: "Phase 5 placeholder." },
  { path: "/notes/:slug", title: "Notes Details", description: "Phase 5 placeholder." }
];

const PUBLIC_PAGE_MAP = {
  "/": HomePage,
  "/about": AboutPage,
  "/work": WorkPage,
  "/work/:slug": ProjectDetailPage,
  "/journal": JournalPage,
  "/journal/:slug": JournalDetailPage,
  "/contact": ContactPage,
  "/privacy-policy": PrivacyPolicyPage
};

export function buildPublicRouteElements() {
  return [
    ...Object.entries(PUBLIC_PAGE_MAP).map(([path, Page]) => ({
      path,
      element: <Page />
    })),
    ...PHASE_5_PLACEHOLDER_ROUTES.map((route) => ({
      path: route.path,
      element: (
        <SushiShellPage
          title={route.title}
          badge="COMING SOON"
          subtitle="This section is being built."
          description={route.description}
        />
      )
    })),
    {
      path: "*",
      element: <NotFoundPage />
    }
  ];
}

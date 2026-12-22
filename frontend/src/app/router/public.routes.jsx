import React from "react";

const AboutPage = React.lazy(() => import("../../features/public/pages/AboutPage.jsx"));
const BookDetailPage = React.lazy(() => import("../../features/public/pages/BookDetailPage.jsx"));
const BooksPage = React.lazy(() => import("../../features/public/pages/BooksPage.jsx"));
const ContactPage = React.lazy(() => import("../../features/public/pages/ContactPage.jsx"));
const HomePage = React.lazy(() => import("../../features/public/pages/HomePage.jsx"));
const JournalDetailPage = React.lazy(() => import("../../features/public/pages/JournalDetailPage.jsx"));
const JournalPage = React.lazy(() => import("../../features/public/pages/JournalPage.jsx"));
const NotFoundPage = React.lazy(() => import("../../features/public/pages/NotFoundPage.jsx"));
const NotesDetailPage = React.lazy(() => import("../../features/public/pages/NotesDetailPage.jsx"));
const NotesPage = React.lazy(() => import("../../features/public/pages/NotesPage.jsx"));
const PrivacyPolicyPage = React.lazy(() => import("../../features/public/pages/PrivacyPolicyPage.jsx"));
const ProjectDetailPage = React.lazy(() => import("../../features/public/pages/ProjectDetailPage.jsx"));
const WorkPage = React.lazy(() => import("../../features/public/pages/WorkPage.jsx"));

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
    description: "Journal detail view with sanitized rich text content, likes, and comments."
  },
  {
    path: "/books",
    title: "Books",
    badge: "RESOURCES",
    subtitle: "Educational programming books (Free read/download & Paid previews).",
    description: "Books catalog with search, access filters, pagination, and free/paid access rules."
  },
  {
    path: "/books/:slug",
    title: "Book Details",
    badge: "BOOK",
    subtitle: "Book overview, Table of Contents, and PDF reader/download.",
    description: "Book detail view with free PDF reading/download or paid details and Table of Contents only."
  },
  {
    path: "/notes",
    title: "Study Notes",
    badge: "RESOURCES",
    subtitle: "Topic-wise Hinglish web development and computer science notes.",
    description: "Notes catalog with search, access filters, pagination, and free/paid access rules."
  },
  {
    path: "/notes/:slug",
    title: "Notes Details",
    badge: "NOTES",
    subtitle: "Study notes overview, contents, and free PDF access.",
    description: "Notes detail view with sanitized content/PDF reading or paid details and Table of Contents only."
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

const PUBLIC_PAGE_MAP = {
  "/": HomePage,
  "/about": AboutPage,
  "/work": WorkPage,
  "/work/:slug": ProjectDetailPage,
  "/journal": JournalPage,
  "/journal/:slug": JournalDetailPage,
  "/books": BooksPage,
  "/books/:slug": BookDetailPage,
  "/notes": NotesPage,
  "/notes/:slug": NotesDetailPage,
  "/contact": ContactPage,
  "/privacy-policy": PrivacyPolicyPage
};

export function buildPublicRouteElements() {
  return [
    ...Object.entries(PUBLIC_PAGE_MAP).map(([path, Page]) => ({
      path,
      element: <Page />
    })),
    {
      path: "*",
      element: <NotFoundPage />
    }
  ];
}

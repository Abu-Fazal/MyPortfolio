import React from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "../utils/helmet.js";

const SITE_URL = (import.meta.env?.VITE_SITE_URL || "https://abufazal.com").replace(/\/$/, "");
const PERSON = {
  "@type": "Person",
  name: "Abu Fazal",
  url: SITE_URL,
  jobTitle: "Full Stack Developer, Freelance Builder, and Tech Educator",
  email: "mailto:abufazal460@gmail.com",
  sameAs: [
    "https://github.com/Abu-Fazal",
    "https://www.linkedin.com/in/abu-fazal-1950703a6/",
    "https://www.instagram.com/fazal_shaikh.9/",
    "https://www.fiverr.com/abufazal_460"
  ]
};

const PAGE_META = {
  "/": ["Abu Fazal | Full Stack Developer & Tech Educator", "Portfolio of Abu Fazal, a full stack developer, freelance builder, and tech educator. Explore projects, skills, and technical writing."],
  "/about": ["About Abu Fazal | Developer & Tech Educator", "Learn about Abu Fazal’s development work, technical skills, teaching, and professional journey."],
  "/work": ["Projects & Case Studies | Abu Fazal", "Explore selected web development projects and case studies by Abu Fazal."],
  "/journal": ["Developer Journal & Tutorials | Abu Fazal", "Articles and practical learning notes about web development, the MERN stack, AI-assisted coding, and teaching."],
  "/books": ["Web Development Books | Abu Fazal", "Browse beginner-friendly web development and programming books by Abu Fazal."],
  "/notes": ["Hinglish Study Notes | Abu Fazal", "Browse Hinglish notes covering JavaScript, React, MongoDB, and web development."],
  "/contact": ["Contact Abu Fazal | Project & Teaching Enquiries", "Contact Abu Fazal about web development projects, collaborations, and teaching."],
  "/privacy-policy": ["Privacy Policy | Abu Fazal", "How this portfolio handles enquiries, account information, newsletter subscriptions, and privacy requests."]
};

function absoluteUrl(path) {
  return new URL(path || "/", `${SITE_URL}/`).toString();
}

export function PageSEO({ title, description, path, image, noindex = false, type = "website", structuredData }) {
  const location = useLocation();
  const routePath = path || location.pathname;
  const isPublicPath = routePath === "/" || ["/about", "/work", "/journal", "/books", "/notes", "/contact", "/privacy-policy"].includes(routePath) || /^\/(work|journal|books|notes)\/[^/]+$/.test(routePath);
  const fallback = PAGE_META[routePath] || ["Abu Fazal | Full Stack Developer", "Explore the portfolio, projects, and writing of Abu Fazal."];
  const pageTitle = title || fallback[0];
  const pageDescription = description || fallback[1];
  const canonical = absoluteUrl(routePath);
  const imageUrl = image ? absoluteUrl(image) : "";
  const graph = structuredData || {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: "Abu Fazal", url: SITE_URL, inLanguage: "en" },
      PERSON,
      { "@type": "WebPage", name: pageTitle, description: pageDescription, url: canonical, isPartOf: { "@type": "WebSite", url: SITE_URL } }
    ]
  };

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="robots" content={noindex || !isPublicPath ? "noindex, nofollow" : "index, follow, max-image-preview:large"} />
      <link rel="canonical" href={canonical} />
      <link rel="alternate" type="text/markdown" href={absoluteUrl("/llms.txt")} title="LLM-friendly site summary" />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Abu Fazal" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={canonical} />
      {imageUrl ? <meta property="og:image" content={imageUrl} /> : null}
      <meta name="twitter:card" content={imageUrl ? "summary_large_image" : "summary"} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      {imageUrl ? <meta name="twitter:image" content={imageUrl} /> : null}
      <script type="application/ld+json">{JSON.stringify(graph).replace(/</g, "\\u003c")}</script>
    </Helmet>
  );
}

export { PERSON, SITE_URL };

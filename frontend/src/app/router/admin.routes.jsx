import React from "react";
import { SushiShellPage } from "../../design-system/pages/index.js";

export const ADMIN_ROUTE_DEFINITIONS = [
  {
    path: "/admin",
    title: "Admin Dashboard",
    badge: "OVERVIEW",
    subtitle: "Site metrics, recent activities, and content shortcuts."
  },
  {
    path: "/admin/projects",
    title: "Projects Management",
    badge: "CMS",
    subtitle: "Create, edit, publish, and manage portfolio projects."
  },
  {
    path: "/admin/journal",
    title: "Journal & Resources Management",
    badge: "CMS",
    subtitle: "Manage Journal posts, categories, Books, and Notes."
  },
  {
    path: "/admin/comments",
    title: "Comment Moderation",
    badge: "MODERATION",
    subtitle: "Review comments, hide with reason, and resolve appeals."
  },
  {
    path: "/admin/enquiry",
    title: "Enquiries Management",
    badge: "INBOX",
    subtitle: "Review submitted project and contact enquiries."
  },
  {
    path: "/admin/analytics",
    title: "Analytics Reports",
    badge: "MONITORING",
    subtitle: "Privacy-first engagement and page-view summaries."
  },
  {
    path: "/admin/issue-reports",
    title: "Issue Reports",
    badge: "SUPPORT",
    subtitle: "Track and update submitted website issue reports."
  },
  {
    path: "/admin/media",
    title: "Media Library",
    badge: "CLOUDINARY",
    subtitle: "Manage signed media uploads and asset references."
  },
  {
    path: "/admin/users",
    title: "Users Management",
    badge: "AUDIENCE",
    subtitle: "View registered Google users and session activity."
  },
  {
    path: "/admin/history",
    title: "Activity History",
    badge: "AUDIT",
    subtitle: "Immutable administrative and moderation audit history."
  },
  {
    path: "/admin/account",
    title: "Admin Account",
    badge: "SETTINGS",
    subtitle: "Manage administrator credentials and active sessions."
  }
];

export function buildAdminRouteElements() {
  return ADMIN_ROUTE_DEFINITIONS.map((route) => ({
    path: route.path,
    element: (
      <SushiShellPage
        title={route.title}
        badge={route.badge}
        subtitle={route.subtitle}
        description="Admin CMS module UI will be implemented in Phase 6 using Sushi templates and organisms."
        noIndex
      />
    )
  }));
}

import React from "react";

const ShellPage = React.lazy(() => import("../../design-system/pages/ShellPage.jsx").then((module) => ({ default: module.ShellPage })));
const AdminAccountPage = React.lazy(() => import("../../features/admin/pages/AdminAccountPage.jsx"));
const AdminAnalyticsPage = React.lazy(() => import("../../features/admin/pages/AdminAnalyticsPage.jsx"));
const AdminCommentsPage = React.lazy(() => import("../../features/admin/pages/AdminCommentsPage.jsx"));
const AdminDashboardPage = React.lazy(() => import("../../features/admin/pages/AdminDashboardPage.jsx"));
const AdminEnquiriesPage = React.lazy(() => import("../../features/admin/pages/AdminEnquiriesPage.jsx"));
const AdminHistoryPage = React.lazy(() => import("../../features/admin/pages/AdminHistoryPage.jsx"));
const AdminIssueReportsPage = React.lazy(() => import("../../features/admin/pages/AdminIssueReportsPage.jsx"));
const AdminJournalPage = React.lazy(() => import("../../features/admin/pages/AdminJournalPage.jsx"));
const AdminMediaPage = React.lazy(() => import("../../features/admin/pages/AdminMediaPage.jsx"));
const AdminProjectsPage = React.lazy(() => import("../../features/admin/pages/AdminProjectsPage.jsx"));
const AdminUsersPage = React.lazy(() => import("../../features/admin/pages/AdminUsersPage.jsx"));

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

const ADMIN_PAGE_MAP = {
  "/admin": AdminDashboardPage,
  "/admin/projects": AdminProjectsPage,
  "/admin/journal": AdminJournalPage,
  "/admin/comments": AdminCommentsPage,
  "/admin/enquiry": AdminEnquiriesPage,
  "/admin/analytics": AdminAnalyticsPage,
  "/admin/issue-reports": AdminIssueReportsPage,
  "/admin/media": AdminMediaPage,
  "/admin/users": AdminUsersPage,
  "/admin/history": AdminHistoryPage,
  "/admin/account": AdminAccountPage
};

export function buildAdminRouteElements() {
  return ADMIN_ROUTE_DEFINITIONS.map((route) => {
    const Page = ADMIN_PAGE_MAP[route.path];
    return {
      path: route.path,
      element: Page ? (
        <Page />
      ) : (
        <ShellPage
          title={route.title}
          badge={route.badge}
          subtitle={route.subtitle}
          description="Admin CMS module UI will be implemented using Monochrome Design System templates and organisms."
          noIndex
        />
      )
    };
  });
}

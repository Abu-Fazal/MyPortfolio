import React from "react";
import { SushiShellPage } from "../../design-system/pages/index.js";
import AdminLoginPage from "../../features/admin/pages/AdminLoginPage.jsx";
import LoginPage from "../../features/public/pages/LoginPage.jsx";

export const AUTH_ROUTE_DEFINITIONS = [
  {
    path: "/login",
    guard: "publicGuestOnly",
    title: "Continue with Google",
    badge: "USER AUTH",
    subtitle: "Sign in with Google to like and comment on Journal articles.",
    description: "Google OAuth login interface connecting to POST /api/auth/google.",
    noIndex: true
  },
  {
    path: "/admin/login",
    guard: "publicGuestOnly",
    title: "Administrator Login",
    badge: "ADMIN AUTH",
    subtitle: "Isolated sign-in with Admin ID/Username and Password.",
    description: "Administrator credential form connecting to POST /api/admin/auth/login.",
    noIndex: true
  },
  {
    path: "/account",
    guard: "userOnly",
    title: "User Account",
    badge: "ACCOUNT",
    subtitle: "Manage your profile, liked articles, and comments.",
    description: "Authenticated user workspace protected by UserRoute.",
    noIndex: true
  }
];

export function buildAuthRouteElements() {
  return AUTH_ROUTE_DEFINITIONS.map((route) => ({
    path: route.path,
    guard: route.guard,
    element:
      route.path === "/login" ? (
        <LoginPage />
      ) : route.path === "/admin/login" ? (
        <AdminLoginPage />
      ) : (
        <SushiShellPage
          title={route.title}
          badge={route.badge}
          subtitle={route.subtitle}
          description={route.description}
          noIndex={route.noIndex}
        />
      )
  }));
}

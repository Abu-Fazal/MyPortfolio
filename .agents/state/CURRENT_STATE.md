# Project Current State

This document is the real-time operational context shared across all active AI agents (**Cline**, **Qoder**, and **Google Antigravity**). 

**Every agent must inspect this file at the start of every session and update it after completing any task.**

---

## 1. System Metadata
- **Project Name:** MyPortfolio (Personal Portfolio & Technical Showcase)
- **Project Owner:** Abu Fazal
- **Active Agents:** Cline, Qoder, Google Antigravity
- **Current Version:** `0.0.2` (Tag: `v0.0.2` - Live Vercel Deployment Verified)
- **Current Phase:** Phase 4 Complete / Ready for Phase 5
- **Current Status:** Phase 4 Public Pages UI Complete + Public APIs and Enquiry Integration Wired. Build, Guardrail, Design-System, and Lint gates were green before the final compatibility updates; test harness and `/account` regression remain tracked below.
- **Last Updated:** 2026-12-19

---

## 2. Active Working Context
- **Completed in Phase 0 (Release v0.0.1):**
  - Multi-agent state engine created (`CURRENT_STATE.md`, `ROADMAP.md`, `DECISIONS.md`).
  - Active adapter files bound: `.clinerules`, `.qoder/rules.md`, `.antigravity/rules/unified-rules.md`.
  - Root monorepo configuration created (`package.json` with npm workspaces `frontend` and `backend`).
  - Backend skeleton created (`backend/package.json`, `backend/src/server.js`, `backend/.env.example`).
  - Frontend skeleton created (`frontend/package.json`, `frontend/vite.config.js`, `frontend/tailwind.config.js`, `frontend/postcss.config.js`, `frontend/index.html`, `frontend/src/`).
  - Unified `vercel.json` monorepo routing configured.
  - Oxlint integrated for ultra-fast monorepo linting (`.oxlintrc.json`).
  - Full Docker stack configured (`docker/`, `docker-compose.yml`, `docker-compose.prod.yml`).
  - Production Nginx suite configured (`docker/nginx/` with security, compression, rate-limiting, and error pages).
  - Grafana k6 performance testing suite configured (`tests/k6/`).
  - Master test scripts and native test runner verified (6/6 passing).
  - GitHub Actions CI/CD workflows configured (`ci.yml`, `deploy.yml`).
  - Changelog established (`CHANGELOG.md` with version `0.0.1`).
- **Completed in Phase 1 (Backend Foundation):**
  - Expanded centralized environment config (`backend/src/app/config/env.js`) with allowed origins and MongoDB pool defaults.
  - Implemented global serverless Mongoose connection caching (`backend/src/app/database/connection.js`) with `bufferCommands: false`, bounded pooling, and non-sensitive readiness checks.
  - Built centralized Express 5 app factory (`backend/src/app/app.js`), request correlation ID middleware (`backend/src/app/middleware/request-id.middleware.js`), standardized response helpers (`backend/src/shared/utils/api-response.js`), and error handling (`backend/src/app/errors/AppError.js`, `error-codes.js`, `error-handler.js`).
  - Implemented Express 5 compatible Zod request validation middleware (`backend/src/app/middleware/validate.middleware.js`) and shared schemas (`backend/src/shared/validators/common.validator.js`).
  - Created all 7 MongoDB Mongoose schema models (`User`, `Admin`, `Category`, `Project`, `JournalPost`, `Comment`, `IssueReport`) using shared schema primitives (`backend/src/shared/schemas/common.schema.js`) and exported via `backend/src/app/database/models.js`.
  - Built backend unit & HTTP integration test suites (`tests/unit/backend/*.test.js`, `tests/integration/backend-foundation.test.js`) integrated into `tests/run-all-tests.js` and `backend/package.json`.
- **Mandatory Design System Lock (User-Approved Governance — ADR-014):**
  - Stored complete Zomato Sushi Design System spec (`https://www.zomato.com/blog/sushi/`) in `docs/DESIGN_SYSTEM_SUSHI.md`.
  - Locked 5-layer Atomic Design (`atoms` → `molecules` → `organisms` → `templates` → `pages`/`screens`), Sushi Typography (`100`–`900`, `11pt`–`27pt`, `Regular`/`Medium`/`SemiBold`), and Sushi Color System (`Red #E23744`, `Yellow #F8D149`, `Blue #2781E7`, `Teal #009999`, `Coal #1C1C1C`, `Grey #4F4F4F` × 9 shades `100`–`900`) across `AGENTS.md`, `.clinerules`, `.qoder/rules.md`, `.antigravity/rules/unified-rules.md`, `.agents/rules/`, `DECISIONS.md`, and `ROADMAP.md`.
  - Implemented Sushi token definitions, Tailwind CSS configuration, `frontend/src/design-system/` atomic scaffold, and automated anti-bypass enforcement (`scripts/validate-design-system.js`, `tests/integration/sushi-design-system.test.js`, `.agents/hooks/guardrail-validator.py`).
- **Completed in Phase 2 (Authentication & Security Architecture):**
  - Updated `backend/src/app/config/env.js` with domain-separated user/admin JWT secrets (`JWT_SECRET`, `ADMIN_JWT_SECRET`), expiries, bcrypt cost `12`, Google OAuth, and Cloudflare Turnstile config.
  - Added hardened HTTP security headers & no-store cache headers (`backend/src/app/middleware/security-headers.middleware.js`) and endpoint-specific rate limiters (`backend/src/app/middleware/rate-limit.middleware.js`).
  - Implemented `AuthSession` Mongoose model (`backend/src/features/auth/models/AuthSession.model.js`) with TTL auto-expiry, SHA-256 token hashing, session rotation, and refresh-token reuse detection (`backend/src/features/auth/services/session.service.js`).
  - Built isolated JWT & HttpOnly cookie services (`backend/src/features/auth/services/jwt.service.js`, `cookie.service.js`) separating `role: "user"` (`mp_user_access`/`mp_user_refresh`) from `role: "admin"` (`mp_admin_access`/`mp_admin_refresh`).
  - Implemented Google OAuth token verification & login flow (`google-auth.service.js`, `user-auth.service.js`) and Admin bcryptjs login/refresh/logout (`admin-auth.service.js`).
  - Built protected route middlewares (`verifyUser`, `verifyAdmin`, `optionalVerifyUser`, `requireAdminPermissions` in `backend/src/features/auth/middleware/auth.middleware.js`) and Cloudflare Turnstile verification (`backend/src/app/middleware/turnstile.middleware.js`).
  - Wired `/api/auth` (`auth.routes.js`) and `/api/admin/auth` (`admin-auth.routes.js`) with Zod validation (`auth.validator.js`) inside `backend/src/app/app.js`.
  - Added Phase 2 unit & HTTP integration tests (`tests/unit/backend/auth.*.test.js`, `tests/integration/auth.test.js`).
- **Completed in Phase 4 (Public Pages UI):**
  - Built and routed Home, About, Work listing, Project detail, Journal listing, Journal detail, Contact, Privacy Policy, and 404 pages under `frontend/src/features/public/pages/`.
  - Wired `frontend/src/app/router/public.routes.jsx` with lazy-free page imports, Phase 5 books/notes placeholders, and a dedicated 404 route.
  - Added `frontend/src/shared/utils/sanitize-html.js` using DOMPurify with strict tag/attribute allowlists and external-link hardening; `dompurify@3.4.18` added to frontend dependencies and the lockfile.
  - Added Tailwind `.journal-content` typography/spacing styles using existing Sushi CSS variables.
  - Fixed `react-helmet-async` interop in `shared/utils/helmet.js` for both Vite/Rollup and Node ESM test loading.
  - Extended the frontend test harness with a `QueryClientProvider` so route-level pages using TanStack Query render correctly; no test assertions were changed.
- **Known Gaps / Deferred:**
  - `content.md` is still missing although the PRD expects it; public pages currently read from the backend APIs.
  - The `/account` router regression test remains deferred per owner instruction.
  - The final compatibility edits (helmet interop, sanitize guard, test harness provider) were made after the last green build and have not been re-run with a shell command in this session.
- **Currently Active Task:**
  - Phase 4 pages and integrations are marked complete. No active implementation task.
- **Immediate Next Task:**
  - **Phase 5: Interactive Modules** (comments, likes, books/notes reader, contact submission API integration, issue report modal).

---

## 3. Active Agent Handover Protocol
1. **Before any action:** Read `CURRENT_STATE.md`, `.agents/rules/guardrails.md`, and `docs/DESIGN_SYSTEM_SUSHI.md`.
2. **Never repeat user instructions:** Inherit ongoing context from this file.
3. **Guardrails reminder:** Zero Git commands by AI agents. Zero file/folder deletions. Zero database deletions. Workspace boundary locked to `MyPortfolio`. No file creation without approved plan. All UI work MUST strictly obey Sushi Atomic Design (`atoms` → `molecules` → `organisms` → `templates` → `pages`/`screens`), Sushi Typography, and Sushi Color System (`ADR-014`) with zero bypasses.
4. **After any work:** Mark tasks in `ROADMAP.md`, log current progress in this file, and pass `npm run validate:design-system` alongside lint/tests.

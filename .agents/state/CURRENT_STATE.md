# Project Current State

This document is the real-time operational context shared across all active AI agents (**Cline**, **Qoder**, and **Google Antigravity**). 

**Every agent must inspect this file at the start of every session and update it after completing any task.**

---

## 1. System Metadata
- **Project Name:** MyPortfolio (Personal Portfolio & Technical Showcase)
- **Project Owner:** Abu Fazal
- **Active Agents:** Cline, Qoder, Google Antigravity
- **Current Version:** `0.0.2` (Tag: `v0.0.2` - Live Vercel Deployment Verified)
- **Current Phase:** Phase 1 Complete / Transitioning to Phase 2
- **Current Status:** Backend Foundation Implemented & Verified (Oxlint 0 warnings/errors, 35/35 tests passing, Vite build passing)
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
- **Currently Active Task:**
  - Phase 1 complete and marked done in `ROADMAP.md`.
- **Immediate Next Task:**
  - **Phase 2: Authentication & Security Architecture** (Google OAuth token verification, Admin bcrypt auth, role-isolated JWT generation, `verifyUser`/`verifyAdmin` middlewares, and Cloudflare Turnstile validation).

---

## 3. Active Agent Handover Protocol
1. **Before any action:** Read `CURRENT_STATE.md` and `.agents/rules/guardrails.md`.
2. **Never repeat user instructions:** Inherit ongoing context from this file.
3. **Guardrails reminder:** Zero Git commands by AI agents. Zero file/folder deletions. Zero database deletions. Workspace boundary locked to `MyPortfolio`. No file creation without approved plan.
4. **After any work:** Mark tasks in `ROADMAP.md` and log current progress in this file.

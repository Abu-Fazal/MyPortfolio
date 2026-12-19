# Project Development Roadmap

Master checklist shared across **Cline**, **Qoder**, and **Google Antigravity**. 
Agents must update task checkboxes (`[x]` / `[ ]`) as work is completed.

---

## Phase 0: Pure Monorepo & State Engine Setup
- [x] Multi-agent state engine created (`CURRENT_STATE.md`, `ROADMAP.md`, `DECISIONS.md`).
- [x] Adapters linked for Cline (`.clinerules`), Qoder (`.qoder/rules.md`), Antigravity (`.antigravity/rules/unified-rules.md`).
- [x] Root `package.json` with npm workspaces (`frontend`, `backend`).
- [x] Backend skeleton directory structure and `backend/package.json`.
- [x] Backend `server.js` boilerplate with `/api/health`.
- [x] Backend `.env.example` with full configuration schema.
- [x] Frontend skeleton directory structure and `frontend/package.json`.
- [x] Frontend `vite.config.js` with path alias `@/` and dev API proxy.
- [x] Frontend entry files (`index.html`, `src/main.jsx`, `src/app/App.jsx`, `src/assets/styles/tailwind.css`).
- [x] Unified `vercel.json` routing configuration.
- [x] Verify `.gitignore` rules for node_modules, build outputs, and secrets.
- [x] Update `CURRENT_STATE.md` with Phase 0 completion status.

---

## Phase 1: Backend Foundation
- [x] Mongoose connection caching utility for serverless execution.
- [x] Centralized API error handling middleware and `AppError` class.
- [x] Zod request validation middleware.
- [x] MongoDB Schema Models (User, Admin, Project, JournalPost, Category, Comment, IssueReport).
- [x] Backend test suite skeleton.

---

## Phase 2: Authentication & Security Architecture
- [x] Google OAuth token verification service.
- [x] Admin username/password authentication service with bcrypt.
- [x] JWT generation with isolated role claims (`role: admin` vs `role: user`).
- [x] Protected route middlewares (`verifyUser`, `verifyAdmin`).
- [x] Cloudflare Turnstile token validation middleware.

---

## Phase 3: Frontend Core & Design System (Strict Zomato Sushi Standard — ADR-014)
- [x] Sushi Design System documentation, Tailwind CSS tokens (`100`–`900` colors & typography), 5-layer Atomic Design directory (`atoms`, `molecules`, `organisms`, `templates`, `pages`), and automated anti-bypass validator.
- [x] Core Sushi `atoms` & `molecules` UI library implementation (buttons, inputs, labels, search box, tags, image frames, rating badges).
- [x] Zustand stores setup (theme, auth, ui).
- [x] Axios client setup with interceptors and error handlers.
- [x] Sushi `templates` for Public, Auth, and Admin screen skeletons.
- [x] Navigation header and footer `organisms` following Sushi Atomic Design & tokens.
- [x] React Router v7 routes with route guards (`PublicRoute`, `AdminRoute`).

Phase 3 completed on 2026-12-19. Build, guardrail, design-system, and lint gates pass. One known regression test for `/account` rendering is deferred per owner instruction and tracked in CURRENT_STATE.

---

## Phase 4: Public Pages UI (Sushi Templates & Organisms)
- [x] Home Page (`/`) screen composing Sushi `templates`, `organisms`, `molecules`, and `atoms`.
- [x] About Page (`/about`) screen following Sushi Atomic Design & Typography/Color System.
- [x] Work / Projects listing (`/work`) and detail page (`/work/:slug`) screens using Sushi components.
- [x] Journal listing (`/journal`) with search and category filters using Sushi components.
- [x] Journal detail page (`/journal/:slug`) screen using Sushi components with sanitized rich text.
- [x] Contact Page (`/contact`) with inquiry form using Sushi molecules/organisms.
- [x] Privacy Policy (`/privacy-policy`) and 404 Not Found (`*`) public screens.
- [x] Public route wiring, backend public project/journal/category APIs, and enquiry submission integration.
- [x] DOMPurify-based HTML sanitization for journal content with strict tag/attribute allowlists.

Phase 4 completed on 2026-12-19. All public pages and route entries are implemented; public APIs and the enquiry form are wired. `content.md` remains missing and the known `/account` router regression test remains deferred per owner instruction.

---

## Phase 5: Interactive Modules (Sushi Atomic Components)
- [x] Single-level nested comment system (Google Auth gated, built as Sushi molecules/organisms).
- [x] Article like counter module (Google Auth gated, built as Sushi atom/molecule).
- [x] Public Books & Notes reader with free download links (Sushi templates/organisms).
- [x] Contact inquiry submission API integration.
- [x] Issue report submission modal (Sushi modal template/organism).
- [x] Journal detail integration with like/comment components and count updates.
- [x] Public Books/Notes pages, routes, header/footer navigation, and login route wiring.
- [x] Monorepo build, design-system, lint, and full test suite verification after wiring.

Phase 5 implementation and frontend wiring completed on 2026-12-19. Build, lint, design-system, and guardrail gates pass (except the pre-existing `python` binary not being on PATH in the guardrails test harness). Native tests: 64 pass / 1 fail; the only failure is the deferred `/account` router regression at `tests/unit/frontend/sushi-components.test.js:241`, tracked as a known gap per owner instruction.

---

## Phase 6: Admin Panel & CMS (Sushi Atomic Design)
- [x] Admin Dashboard overview (`/admin`) screen using Sushi components.
- [x] Projects CRUD management using Sushi organisms/molecules.
- [x] Journal CRUD management using Sushi organisms/molecules (plain textarea editor; TipTap not installed).
- [x] Books/Notes CRUD management within Journal & Resources module.
- [x] Comment moderation (hide / delete / appeal review) using Sushi organisms.
- [x] Enquiries management (status workflow and detail view).
- [x] Issue report management (status, admin notes, detail view).
- [x] Users management read-only table.
- [x] Privacy-first analytics reports from approved portfolio records.
- [x] Activity history timeline.
- [x] Media library grid for cover image and PDF references; Cloudinary upload wiring noted as pending.
- [x] Admin account/session page with sign-out.
- [x] Admin username/password login page (`/admin/login`) and isolated admin JWT sessions.
- [x] Backend admin API under `/api/admin` with admin-only verification, validation, pagination, soft-delete, and media aggregation.

Phase 6 implementation completed on 2026-12-19. Full monorepo build, Sushi design-system validation, lint, and native tests pass (64 pass / 1 deferred `/account` failure). Guardrails harness fails only because `python` is not on PATH in this environment; `node scripts/validate-guardrails.mjs` passes. `content.md` remains missing and `/account` remains deferred per owner instruction.

---

## Phase 7: Polish, SEO & Deployment
- [ ] React Helmet Async for SEO and meta tags.
- [ ] Robots.txt and sitemap generation.
- [ ] Core Web Vitals audit and performance optimization.
- [ ] Vercel monorepo deployment validation.
- [ ] Custom domain DNS configuration (abufazal.com).

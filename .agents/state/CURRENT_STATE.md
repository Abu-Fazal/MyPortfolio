# Project Current State

This document is the real-time operational context shared across all active AI agents (**Cline**, **Qoder**, and **Google Antigravity**). 

**Every agent must inspect this file at the start of every session and update it after completing any task.**

---

## 1. System Metadata
- **Project Name:** MyPortfolio (Personal Portfolio & Technical Showcase)
- **Project Owner:** Abu Fazal
- **Active Agents:** Cline, Qoder, Google Antigravity
- **Current Version:** `0.0.2` (Tag: `v0.0.2` - Live Vercel Deployment Verified)
- **Current Phase:** Phase 6 Complete / Monochrome Migration Complete
- **Current Status:** Phase 6 Admin Panel & CMS implementation is complete with full Monochrome design system migration: backend admin API (`/api/admin`) for dashboard, analytics, history, categories, media aggregation, projects/journal/books/notes CRUD, comment moderation/appeals, enquiries, issue reports, users; frontend admin pages (`/admin` dashboard, projects, journal/resources, comments, enquiries, issue reports, analytics, history, media, users, account) and admin login (`/admin/login`) wired through `AdminRoute`/`AdminLayout`; sidebar already covers all admin modules. All frontend source migrated from Sushi to Monochrome design system tokens.
- **Last Updated:** 2026-12-27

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
- **Mandatory Design System (Monochrome — Migrated from Sushi per ADR-014):**
  - `frontend/src/design-system/foundations/tokens.js`: DESIGN_* monochrome tokens (coal/grey/white, typography 100–900 pt, spacing nano/mini/small/base/loose/alone, shadows 1–4).
  - `frontend/tailwind.config.js`: mono: prefix; DESIGN_COLORS/DESIGN_TYPOGRAPHY imports.
  - `frontend/src/assets/styles/tailwind.css`: --mono-* CSS variables.
  - All `Sushi*.jsx` renamed to `*.jsx` with mono-* tokens across atoms/molecules/organisms.
  - All `sushi-*` Tailwind classes replaced with `mono-*` across layouts, pages, and admin UI.
  - `scripts/validate-design-system.js`: Updated to validate DESIGN_* tokens and Monochrome color families.
  - `tests/unit/frontend/sushi-components.test.js`: Updated to test Monochrome components with mono-* assertions.
  - `tests/integration/sushi-design-system.test.js`: Updated to import DESIGN_* tokens and assert 3-color Monochrome palette.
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
  - Built and routed Home, About, Work listing, Project detail, Journal listing, Journal detail, Contact, Privacy Policy, and 404 pages under `frontend/src/features/public/pages/` using Monochrome components.
  - Wired `frontend/src/app/router/public.routes.jsx` with lazy-free page imports, Phase 5 books/notes placeholders, and a dedicated 404 route.
  - Added `frontend/src/shared/utils/sanitize-html.js` using DOMPurify with strict tag/attribute allowlists and external-link hardening; `dompurify@3.4.18` added to frontend dependencies and the lockfile.
  - Added Tailwind `.journal-content` typography/spacing styles using existing Monochrome CSS variables.
  - Fixed `react-helmet-async` interop in `shared/utils/helmet.js` for both Vite/Rollup and Node ESM test loading.
  - Extended the frontend test harness with a `QueryClientProvider` so route-level pages using TanStack Query render correctly; no test assertions were changed.
- **Known Gaps / Deferred:**
  - `content.md` is still missing although the PRD expects it; public pages currently read from the backend APIs.
  - Resolved (2026-12-27): the deferred `/account` router regression test now verifies the pure Public/User/Admin guard decision matrix plus direct ShellPage, AdminLoginPage, and NotFoundPage renders. `node --test tests/unit/frontend/sushi-components.test.js` passes 4/4.
  - The browser white screen is not confirmed fixed; defensive `RootErrorBoundary`, mount flag, and `index.html` fallback remain in place.
  - The guardrails test harness failed only because `python` is not on PATH in this environment; `node scripts/validate-guardrails.mjs` passes.
- **Currently Active Task:**
  - Figma public page work: Home responsive corrections and Project Transmission styling are complete. About page follows its desktop/mobile exports; desktop hero image URL was fixed and requested labels removed. Work page rebuilt with responsive imagery, filters and grid/list controls. Journal listing and slug detail pages now follow their desktop/mobile exports; detail content includes generated TOC, share actions, author info, likes/comments, newsletter and related posts. Fixed detail page to call the existing `getJournal` API method. Frontend Vite build passes. Full root build is blocked by existing design-system validator findings (missing `docs/DESIGN_SYSTEM_SUSHI.md` and hardcoded colors in Navbar/LoginPage).
  - About `Who I Am & Focus Areas` and `Learning & Growth` cards now use the shared `FanCardDeck` molecule (spring-physics fan-deck animation ported from the reference Muse/Whisperflow/Quorum cards, with scroll reveal, hover fan/lift, click bounce, resize handling, and reduced-motion support) and the shared `TiltCard` atom (global pointer-driven tilt hover). Card surface background/border retained; old white glass radial hover glow (`.tilt-card::after`) and the flat box-shadow plate behind cards removed; card heights fit content (no excess white blank space). Animation and tilt are desktop-only (`min-width: 1024px` + container >= 820px); tablet/mobile render static normal responsive cards from 320px to 4K. `FanCardDeck` exported from `design-system/molecules/index.js`, `TiltCard` from `design-system/atoms/index.js`; old `ScrollTiltCard` usages removed from `AboutPage.jsx`. Frontend Vite build and oxlint pass.
- **Immediate Next Task:**
  - Phase 1 (Critical Bugs & Core Fixes) is complete (2026-12-27): AdminDashboardPage `useQuery` import fixed; AboutPage broken characters, verified email, and CTA fixed; "Report a Problem" button wired in Header desktop/mobile drawer and Footer through PublicLayout -> IssueReportModal; /account router regression test fixed; Contact page location/coordinates/directions/email aligned with map embed (`27.1998 N, 76.6827 E`, `abufazal460@gmail.com`). Frontend unit test (sushi-components) passes 4/4, oxlint 0 errors, and `npm run build --workspace frontend` passes.
  - Phase 2 (Real Content) is complete (2026-12-27): created `content.md` with verified bio, skills, Jamia Academy teaching details, 3 real projects (Sabr Studio, Jamia Academy, Unite for Nation), social/contact links, resource plan, and a `To Confirm` checklist; replaced demo projects and fabricated metrics/testimonials/SLA/coverage claims across Home/About/Work/ProjectDetail/Journal/Contact/Footer/PlatformMatrix/routes; added 17 local project screenshots in `frontend/public/projects/`; added `frontend/public/resume.pdf` (verified facts only, unconfirmed items marked `To Confirm`) and wired it on About + PlatformMatrix; added 6 initial Journal articles with local covers, 3 initial free Books with cover SVGs/PDFs, and 3 initial Hinglish Notes with inline HTML + PDFs; Books/Notes pages use API-first data with initial-collection fallback when API is empty/unavailable; removed sample testimonials and dead journal pagination; updated footer test expectation to real GitHub URL.
  - **Phase 2 Verification:** `npm test --workspace frontend` 13/13 tests pass; `npx oxlint` on changed files 0 errors (2 pre-existing warnings: Footer BOM whitespace, none introduced); `npm run build --workspace frontend` passes.
  - **Phase 2 To Confirm (owner review before production):** exact base city (Delhi, India per PRD vs map coordinates), official teaching designation/start date/student count/certificates, education details/dates, exact project role/contribution and current features, screenshot ownership/permission, resume PDF approval, genuine testimonials (currently omitted), current availability/services, final journal/book/note titles and links. Tracked in `content.md` section 13.
  - Next: follow **Production-Ready Audit Tracker (Phases 1-5)** in `.agents/state/ROADMAP.md`. Phase 1 is Done; Phase 2 is Done; Phases 3-5 remain Pending: Phase 3 Remaining Public & Journal Features (3-5 din), Phase 4 Admin Panel Complete (4-6 din), Phase 5 SEO, Privacy & Legal (1-2 din). Mark tasks `[x]` Done in ROADMAP.md as they complete.
  - Proceed to Phase 3 (Remaining Public & Journal Features) as directed by the owner.

---

## 3. Verification Log (Phase 6 + Monochrome Migration)
- **Build:** `npm run build` passes guardrails, environment (warns only that `backend/.env` and `frontend/.env` are absent), design-system, lint, and Vite production build. `frontend/dist` is current.
- **Lint:** Oxlint 0 warnings / 0 errors after removing duplicate organism exports and unused `SushiIcon` imports, and fixing unused imports in NotesPage, JournalDetailPage, BooksPage, AdminJournalPage, AdminIssueReportsPage.
- **Tests:** `npm test` runs 15 suites / 65 tests; 64 pass, 1 deferred `/account` failure. The design-system validation suite passes with Monochrome tokens. The guardrails suite is skipped/failed on the missing `python` executable, not on repository rules.
- **Wiring:** `public.routes.jsx` maps `/books`, `/books/:slug`, `/notes`, `/notes/:slug`; `auth.routes.jsx` renders `LoginPage` at `/login`; `JournalDetailPage` renders `LikeButton` and `CommentSection`; `PublicLayout` mounts `IssueReportModal`; `Header`/`Footer` include Books/Notes. Admin API fully wired at `/api/admin` with `createVerifyAdmin` middleware.

---

## 3. Active Agent Handover Protocol
1. **Before any action:** Read `CURRENT_STATE.md`, `.agents/rules/guardrails.md`, and `docs/DESIGN_SYSTEM_SUSHI.md`.
2. **Never repeat user instructions:** Inherit ongoing context from this file.
3. **Guardrails reminder:** Zero Git commands by AI agents. Zero file/folder deletions. Zero database deletions. Workspace boundary locked to `MyPortfolio`. No file creation without approved plan. All UI work MUST strictly obey Monochrome Atomic Design (`atoms` → `molecules` → `organisms` → `templates` → `pages`/`screens`), Monochrome Typography (`100`–`900`, `11pt`–`27pt`, `Regular`/`Medium`/`SemiBold`), and Monochrome Color System (`Coal`, `Grey`, `White` × 9 shades `100`–`900`) with zero bypasses.
4. **After any work:** Mark tasks in `ROADMAP.md`, log current progress in this file, and pass `npm run validate:design-system` alongside lint/tests.

- **Navbar update:** Updated public Header organism to match Figma desktop/mobile controls and added a working accessible right-side mobile drawer. Source change: frontend/src/design-system/organisms/Header.jsx.

- **Navbar responsive fix:** Tailwind breakpoints had their px units stripped, producing invalid @media(min-width:768) rules. Kept valid breakpoint units and aligned the header to the Figma 32px viewport gutters.

- **Home footer cleanup:** Removed only the extra page-level footer from HomePage. The shared final Footer in PublicLayout remains.

- **Public page footer cleanup:** Removed duplicate embedded footer blocks from About, Contact, and Journal pages. Shared final Footer remains in PublicLayout. Login's standalone footer remains because it uses AuthLayout.

- **Figma footer spacing:** Reworked the shared footer to use full-width desktop columns, Figma-aligned 32px gutters, mobile vertical stacking, contact details, and a separated legal row.

- **About page recovery:** Restored the About page component from the in-repo extracted Figma About design after a footer edit write failed and left the source empty. Frontend build now passes.

- **Public navbar route fix:** Removed page-local fixed headers and the nonfunctional Home drawer from Home, Contact, and Journal. PublicLayout's shared Header now owns navigation and mobile menu across public routes.

- **Route lazy loading:** Public, authentication, admin, and fallback route pages now load through React.lazy under a Suspense boundary. Journal article and Contact-to-Work internal links use React Router Link to avoid full document reloads. Frontend production build passes.

- **Home page redesign:** Rebuilt HomePage to match the exported desktop/mobile Figma sections with responsive project, skills, services, bio, writing, CTA, and enquiry layouts. Home enquiry now posts through EnquiryForm. Frontend build passes. Design validation is blocked by missing docs/DESIGN_SYSTEM_SUSHI.md and pre-existing hardcoded colors in Navbar.jsx and LoginPage.jsx; no violations were reported for HomePage or EnquiryForm.

- **Typography system:** Centralized the website on Helvetica headings and Geist body/interface text. Added responsive display, heading, body, small, and caption sizes for mobile, tablet, and desktop; aligned semantic headings, editorial display text, navigation, forms, and card titles. Removed old third-party font declarations from runtime UI and Nginx error pages. `npm run build --workspace frontend` passes; the pre-existing large JavaScript chunk warning remains.

- **Home TechText:** Integrated the React Bits TechText canvas wordmark only into the Home hero heading, with responsive desktop/mobile word layout, Helvetica rendering, pointer reveal and drag/spring behavior. `npm run build --workspace frontend` passes.

- **Home TechText styling:** Removed the temporary theme-aware box at the owner's request and restored the earlier `text-primary` heading color.

- **Home TechText glyph spacing:** Reduced the canvas outline stroke and loosened letter spacing on the Home hero wordmark to improve B/F clarity. Frontend production build passes; local browser preview was unavailable in the isolated browser session.

- **Global ElasticDivider SVG line (All Public Routes):** Moved `ElasticDivider` into `frontend/src/design-system/atoms/Divider.jsx` (re-exported via `atoms/index.js` and `ContactCardHoverEffect.jsx`) with customizable `color`, `opacity`, `gradient`, `strokeWidth`, `position`, and `delay` props. Replaced straight divider lines with matching colors, sizes, and responsive widths across `HomePage.jsx`, `Footer.jsx`, `Header.jsx`, `Navbar.jsx`, `Modal.jsx`, `PlatformMatrix.jsx`, `card-hover-effect.jsx`, `AboutPage.jsx`, `WorkPage.jsx`, `JournalPage.jsx`, `JournalDetailPage.jsx`, and `ContactPage.jsx` (covering all public routes; `ProjectDetailPage`, `BooksPage`, `BookDetailPage`, `NotesPage`, `NotesDetailPage`, `PrivacyPolicyPage`, and `NotFoundPage` had no straight section divider lines). Pending user-approved command execution for lint, design-system check, and build verification.

- **Global Next Reveal (GSAP + SplitText + Lenis):** Added `FlipTextReveal` (and `reveal` prop on `Text`) in `frontend/src/design-system/atoms/Text.jsx` (exported from `atoms/index.js`) implementing a masked cut/crop 3D bottom-hinge flip-up reveal using GSAP + GSAP `SplitText` (`mask: splitMode` with `overflow: clip` masks, `yPercent: 130`, fast opacity ramp + `0.98s` `expo.out` glide), theme tokens, SSR-safe plugin registration, reduced-motion guard, and automatic `SplitText` revert on completion. Synced a single global `Lenis` smooth-scroll instance in `frontend/src/app/providers/AppProviders.jsx` (`SmoothScrollManager`, `duration: 1.35`, `wheelMultiplier: 0.9`) with `gsap.ticker` and `ScrollTrigger.update`, pausing automatically when drawers/modals open. Upgraded `useAnimatedContent` in `frontend/src/design-system/templates/PublicPageTemplate.jsx` so animations run selectively across the entire website ONLY on key headings (`h1`, `h2`) and editorial paragraphs (`p`, `>= 24` chars, outside cards/forms/nav/sidebars/rich-text `.journal-content`) with `SplitText` clip masks, pause beat (`delay: 0.16s` headings / `0.28s` paragraphs), `start: "top 86%"`, and smooth deceleration. Integrated `FlipTextReveal` selectively on `AboutPage.jsx` hero/section headings and editorial paragraphs (leaving dense card interiors clean). Pending user-approved command execution for lint, design-system validation, tests, and Vite build verification.

- **Global ScrollTiltCard (GSAP ScrollTrigger + tilt-on-hover):** Created rontend/src/design-system/atoms/ScrollTiltCard.jsx � a reusable atom combining GSAP ScrollTrigger scroll-reveal (opacity + y + scale, expo.out easing, start: "top 82%") with tilt-on-hover via CSS custom properties (.tilt-card from tailwind.css). Exported via toms/index.js. Integrated into AboutPage.jsx replacing CardHoverEffect on both "Who I Am & Focus Areas" pillars grid and "Learning & Growth" cards. Removed hover background highlight effect; tilt-on-hover retained globally. data-no-reveal set to prevent double animation with useAnimatedContent. Frontend production build passes.

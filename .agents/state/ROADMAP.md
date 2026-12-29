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

## Phase 3: Frontend Core & Design System (Monochrome Atomic Design â€” ADR-014)
- [x] Monochrome Design System token definitions, Tailwind CSS tokens (`100`â€“`900` colors & typography), 5-layer Atomic Design directory (`atoms`, `molecules`, `organisms`, `templates`, `pages`), and automated anti-bypass validator.
- [x] Core Monochrome `atoms` & `molecules` UI library implementation (buttons, inputs, labels, search box, tags, image frames, rating badges).
- [x] Zustand stores setup (theme, auth, ui).
- [x] Axios client setup with interceptors and error handlers.
- [x] Monochrome `templates` for Public, Auth, and Admin screen skeletons.
- [x] Navigation header and footer `organisms` following Monochrome Atomic Design & tokens.
- [x] React Router v7 routes with route guards (`PublicRoute`, `AdminRoute`).

Phase 3 completed on 2026-12-19. Build, guardrail, design-system, and lint gates pass. One known regression test for `/account` rendering is deferred per owner instruction and tracked in CURRENT_STATE.

---

## Phase 4: Public Pages UI (Monochrome Templates & Organisms)
- [x] Home Page (`/`) screen composing Monochrome `templates`, `organisms`, `molecules`, and `atoms`.
- [x] About Page (`/about`) screen following Monochrome Atomic Design & Typography/Color System.
- [x] Work / Projects listing (`/work`) and detail page (`/work/:slug`) screens using Monochrome components.
- [x] Journal listing (`/journal`) with search and category filters using Monochrome components.
- [x] Journal detail page (`/journal/:slug`) screen using Monochrome components with sanitized rich text.
- [x] Contact Page (`/contact`) with inquiry form using Monochrome molecules/organisms.
- [x] Privacy Policy (`/privacy-policy`) and 404 Not Found (`*`) public screens.
- [x] Public route wiring, backend public project/journal/category APIs, and enquiry submission integration.
- [x] DOMPurify-based HTML sanitization for journal content with strict tag/attribute allowlists.

Phase 4 completed on 2026-12-19. All public pages and route entries are implemented; public APIs and the enquiry form are wired. `content.md` remains missing and the known `/account` router regression test remains deferred per owner instruction.

---

## Phase 5: Interactive Modules (Monochrome Atomic Components)
- [x] Single-level nested comment system (Google Auth gated, built as Monochrome molecules/organisms).
- [x] Article like counter module (Google Auth gated, built as Monochrome atom/molecule).
- [x] Public Books & Notes reader with free download links (Monochrome templates/organisms).
- [x] Contact inquiry submission API integration.
- [x] Issue report submission modal (Monochrome modal template/organism).
- [x] Journal detail integration with like/comment components and count updates.
- [x] Public Books/Notes pages, routes, header/footer navigation, and login route wiring.
- [x] Monorepo build, design-system, lint, and full test suite verification after wiring.

Phase 5 implementation and frontend wiring completed on 2026-12-19. Build, lint, design-system, and guardrail gates pass (except the pre-existing `python` binary not being on PATH in the guardrails test harness). Native tests: 64 pass / 1 fail; the only failure is the deferred `/account` router regression at `tests/unit/frontend/sushi-components.test.js:241`, tracked as a known gap per owner instruction.

---

## Phase 6: Admin Panel & CMS (Monochrome Atomic Design)
- [x] Admin Dashboard overview (`/admin`) screen using Monochrome components.
- [x] Projects CRUD management using Monochrome organisms/molecules.
- [x] Journal CRUD management using Monochrome organisms/molecules (plain textarea editor; TipTap not installed).
- [x] Books/Notes CRUD management within Journal & Resources module.
- [x] Comment moderation (hide / delete / appeal review) using Monochrome organisms.
- [x] Enquiries management (status workflow and detail view).
- [x] Issue report management (status, admin notes, detail view).
- [x] Users management read-only table.
- [x] Privacy-first analytics reports from approved portfolio records.
- [x] Activity history timeline.
- [x] Media library grid for cover image and PDF references; Cloudinary upload wiring noted as pending.
- [x] Admin account/session page with sign-out.
- [x] Admin username/password login page (`/admin/login`) and isolated admin JWT sessions.
- [x] Backend admin API under `/api/admin` with admin-only verification, validation, pagination, soft-delete, and media aggregation.

Phase 6 implementation completed on 2026-12-19. Full monorepo build, Monochrome design-system validation, lint, and native tests pass (64 pass / 1 deferred `/account` failure). Guardrails harness fails only because `python` is not on PATH in this environment; `node scripts/validate-guardrails.mjs` passes. `content.md` remains missing and `/account` remains deferred per owner instruction.

---

## Phase 7: Polish, SEO & Deployment
- [ ] React Helmet Async for SEO and meta tags.
- [ ] Robots.txt and sitemap generation.
- [ ] Core Web Vitals audit and performance optimization.
- [ ] Vercel monorepo deployment validation.
- [ ] Custom domain DNS configuration (abufazal.com).

---

## Design System Migration: Sushi â†’ Monochrome
- [x] `frontend/src/design-system/foundations/tokens.js`: SUSHI_* â†’ DESIGN_* monochrome tokens (coal/grey/white, typography 100â€“900 pt, spacing nano/mini/small/base/loose/alone, shadows 1â€“4).
- [x] `frontend/tailwind.config.js`: sushi: â†’ mono: prefix; DESIGN_COLORS/DESIGN_TYPOGRAPHY imports.
- [x] `frontend/src/assets/styles/tailwind.css`: --sushi-* â†’ --mono-* CSS variables.
- [x] All `Sushi*.jsx` renamed to `*.jsx` with mono-* tokens across atoms/molecules/organisms.
- [x] All `sushi-*` Tailwind classes replaced with `mono-*` across layouts, pages, and admin UI.
- [x] `scripts/validate-design-system.js`: Updated to validate DESIGN_* tokens and Monochrome color families.
- [x] `tests/unit/frontend/sushi-components.test.js`: Renamed to test Monochrome components with mono-* assertions.
- [x] `tests/integration/sushi-design-system.test.js`: Updated to import DESIGN_* tokens and assert 3-color Monochrome palette.

## Figma Navbar Polish
- [x] Match desktop and mobile navbar controls to supplied Figma PNGs.
- [x] Add responsive mobile side drawer with backdrop, Escape, close button, active route, and theme toggle.


## Home Page Footer Cleanup
- [x] Remove the extra Home page footer and retain the shared final footer.


## Public Footer Cleanup
- [x] Remove duplicate page-level footers from About, Contact, and Journal while retaining the shared public footer.


## Figma Footer Spacing
- [x] Match shared footer columns, gutters, mobile stacking, and legal row to supplied footer PNGs.


## Public Navbar Route Fix
- [x] Remove overlaying page-local headers and use the shared responsive Header across public pages.


## Frontend Route Lazy Loading
- [x] Lazy-load public, auth, admin, and fallback route pages with a shared Suspense state.
- [x] Convert Journal article and Contact-to-Work internal route links to React Router navigation.


## Figma Home Page Redesign
- [x] Rebuild desktop and mobile HomePage sections with responsive grids and Figma content.
- [x] Wire home enquiry submission through the existing API form.
- [x] Build frontend; record existing design validator blockers in CURRENT_STATE.md.
- [x] Fix mobile hero visibility and spacing, remove numbered section eyebrow labels, show the bio photo and black CTA on mobile, and improve the Project Transmission submit button styling.
- [x] Match Project Transmission form spacing, field sizing, grayscale colors, and submit button proportions to the Figma desktop/mobile exports; frontend Vite build passes.

## Figma About Page Redesign
- [x] Rebuild About hero layout for desktop and mobile Figma exports, including separate responsive image sources.
- [x] Match responsive card surfaces and typography across focus areas, skills, experience, philosophy, and growth sections.
- [x] Frontend Vite production build passes.
- [x] Repair the mismatched desktop hero image URL and remove the requested About section labels.
- [x] Add shared light/dark glass-card tokens and apply responsive violet/teal gradient edges and hover glow to About focus, skills, experience, and growth cards.
- [x] Restore the Jamia Academy experience card's earlier surface styling and fix admin login lookup for legacy records missing `isDeleted`; align local bootstrap credentials with the owner's requested admin login.

## Figma Work Page Redesign
- [x] Rebuild Work page hero, filters, featured project, responsive project cards, and contact sections to match desktop/mobile PNGs.
- [x] Add responsive Figma image sources and working filter plus grid/list controls; remove duplicate page-level header/footer.
- [x] Frontend Vite production build passes.

## Figma Journal Listing Redesign
- [x] Rebuild journal listing hero, filters/search/sort, responsive article cards, pagination, and newsletter panel to match desktop/mobile PNGs.
- [x] Use dedicated mobile article imagery and keep journal detail pages unchanged.
- [x] Frontend Vite production build passes.

## Figma Journal Detail Redesign
- [x] Rebuild journal slug page for desktop sidebar and mobile stacked layout with cover, author/share/likes, generated TOC, newsletter, comments, and related posts.
- [x] Fix detail lookup to use the existing `contentApi.getJournal` method.
- [x] Frontend Vite production build passes.

## Portfolio Typography System
- [x] Standardize runtime website headings on Helvetica and body/interface text on Geist.
- [x] Apply the specified mobile, tablet, and desktop typography scale through shared CSS tokens.
- [x] Remove previous font imports/declarations from frontend runtime and Nginx error pages; frontend build passes.

## Home Hero TechText Integration
- [x] Integrate React Bits TechText on only the Home hero â€œAbu Fazalâ€ heading.
- [x] Keep responsive word layout and Helvetica/Geist typography; frontend production build passes.
- [x] Remove the temporary theme-aware box and restore the earlier hero heading style per owner request.
- [x] Refine letter spacing and outline width for clearer B/F glyphs; frontend build passes.

## Global ElasticDivider SVG Line Animation
- [x] Move `ElasticDivider` to `design-system/atoms/Divider.jsx` with global `color`, `opacity`, `gradient`, `strokeWidth`, `position`, and `delay` support.
- [x] Replace straight divider lines on `HomePage.jsx` (`#intro`, case study cards, `#skills`, `#about`, `#enquiry`), `TestimonialCards`, and `Footer.jsx` label underlines matching original colors, sizes, and responsive widths.
- [x] Extend `ElasticDivider` across all public routes and shared public UI (`Header.jsx`, `Navbar.jsx`, `Modal.jsx`, `PlatformMatrix.jsx`, `card-hover-effect.jsx`, `AboutPage.jsx`, `WorkPage.jsx`, `JournalPage.jsx`, `JournalDetailPage.jsx`, `ContactPage.jsx`).
- [ ] Verify `npm run lint`, `npm run validate:design-system`, and `npm run build:frontend` after user command approval.

## Global Next Reveal Text Animation (GSAP + SplitText + Lenis)
- [x] Add `FlipTextReveal` and `Text` reveal support in `design-system/atoms/Text.jsx` (exported from `atoms/index.js`) using GSAP + GSAP `SplitText` (`mask` `overflow: clip` crop reveal + 3D bottom-hinge flip-up) with theme tokens and `prefers-reduced-motion` support.
- [x] Integrate global `Lenis` smooth scroll (`duration: 1.35`, `wheelMultiplier: 0.9`) synced with `gsap.ticker` and `ScrollTrigger.update` in `app/providers/AppProviders.jsx`.
- [x] Upgrade global `useAnimatedContent` in `design-system/templates/PublicPageTemplate.jsx` to run selectively on headings (`h1`, `h2`) and key paragraphs (`p`) across the site with `SplitText` clip masks (`yPercent: 130`), paused beat delays (`0.16s`/`0.28s`), `expo.out`/`power4.out` easing, and automatic `SplitText` cleanup.
- [x] Integrate `FlipTextReveal` selectively on `AboutPage.jsx` hero, section headings, Jamia Academy intro, Philosophy, quote, and CTA (keeping card grids clean).
- [ ] Verify `npm run lint`, `npm run validate:design-system`, and `npm run build:frontend` after user command approval.

---

## Completed Fixes (2026-12-27)
- [x] Contact page "Find Me Here" right-side Google Maps embed iframe added (`frontend/src/features/public/pages/ContactPage.jsx`) + `https://www.google.com` added to Nginx CSP `frame-src` (`docker/nginx/conf.d/security.conf`).
- [x] Work page dynamic project slug routing fixed: "View Project" opens `/work/:slug` instead of preview modal; fallback project details wired for sample projects (`WorkPage.jsx`, `ProjectDetailPage.jsx`, `ProjectCard.jsx`, `HomePage.jsx`).
- [x] Journal article slug routing fixed: sample article fallback content + TOC + Related Articles added so `/journal/:slug` opens without 404 error screen (`JournalPage.jsx`, `JournalDetailPage.jsx`).

---

## Production-Ready Audit Tracker (Phases 1â€“5)

Status Legend: `[x]` = Done (`âœ… Done`) | `[ ]` = Pending (`â¬œ Pending`)

| Phase | Kaam (Simple Hinglish) | Est. Time | Status |
|---|---|:---:|:---:|
| **Phase 1: Critical Bugs & Core Fixes** | `AdminDashboardPage.jsx` me `useQuery` import fix karo; `AboutPage.jsx` ke broken characters & dummy emails fix karo; `PublicLayout.jsx` me Footer/Header me "Report a Problem" button wire karo; `/account` test fail fix karo | 1â€“2 din | âœ… Done |
| **Phase 2: Real Content (`content.md`)** | `content.md` banao (real bio, Jamia Academy details, Sabr Studio/Jamia/Unite real links & screenshots, resume PDF, initial real articles/books/notes) aur placeholders replace karo | 2â€“3 din | âœ… Done |
| **Phase 3: Remaining Public & Journal Features** | Journal page ko live API se connect karo + Featured Article + Pagination; Journal Detail me Reading Progress & Code Copy button; Work page me Category Filter + Search; Project Detail me TOC; `/account` real page banao | 3â€“5 din | âœ… Done |
| **Phase 4: Admin Panel Complete** | TipTap rich text editor install & wire karo; Cloudinary direct image/PDF upload lagao; Newsletter double opt-in (Resend) + Scheduled Publishing; real Analytics provider/events connect karo | 4â€“6 din | âœ… Done |
| **Phase 5: SEO, Privacy & Legal** | Public SEO/AEO/GEO metadata, structured data, crawler rules, page/image sitemaps, llms.txt, consent-gated first-party analytics, and verified privacy policy implemented; owner retention/backup/legal-host decisions remain | 1â€“2 din | Implementation complete, owner decisions open |

### Phase 1: Critical Bugs & Core Fixes â€” âœ… Done
- [x] Fix missing `useQuery` import in `frontend/src/features/admin/pages/AdminDashboardPage.jsx`.
- [x] Fix broken replacement characters and placeholder email (`abu.fazal@example.com` â†’ `abufazal460@gmail.com`) plus CTA link in `frontend/src/features/public/pages/AboutPage.jsx`.
- [x] Wire `openIssueModal` to a visible "Report a Problem" button in Header (desktop + mobile drawer) and Footer via `frontend/src/app/layouts/PublicLayout.jsx`.
- [x] Fix deferred `/account` router regression test (`tests/unit/frontend/sushi-components.test.js`); frontend unit suite passes 4/4.
- [x] Align Contact page left-side location text, coordinates (`27.1998Â° N, 76.6827Â° E`), directions link, and email (`abufazal460@gmail.com`) with the real map embed and verified email.

### Phase 2: Real Content (`content.md`) â€” âœ… Done (2026-12-27)
- [x] Create `content.md` with real bio, Jamia Academy teaching details, verified skills, services, projects, social/contact links, and a `To Confirm` checklist for owner-unconfirmed items.
- [x] Replace placeholder/demo project details, screenshots, GitHub URLs, and Live URLs for Sabr Studio, Jamia Academy, and Unite for Nation (`WorkPage.jsx`, `ProjectDetailPage.jsx`, `HomePage.jsx`, `AboutPage.jsx`, `frontend/public/projects/`); removed demo projects and fabricated metrics/SLA/coverage claims.
- [x] Add initial resume PDF at `frontend/public/resume.pdf` (verified facts only, unconfirmed items marked `To Confirm`) and wire it on About page and Contact/PlatformMatrix.
- [x] Add initial Journal articles (6), Books (3 free PDFs), and Hinglish Notes (3 with inline HTML + PDFs) with local covers/PDFs under `frontend/public/journal/` and `frontend/public/resources/`; Books/Notes pages fall back to the initial collection when API data is empty/unavailable.
- [x] Fix social/contact links and unverified copy in `Footer.jsx`, `PlatformMatrix.jsx`, `ContactPage.jsx`, `JournalDetailPage.jsx`, `public.routes.jsx`; removed sample testimonials and dead journal pagination.
- [x] Verification: frontend unit tests 13/13 pass, oxlint 0 errors on changed files, `npm run build --workspace frontend` passes.
- [ ] Owner review of `To Confirm` items in `content.md` (exact base city, official designation/start date/student count/certificates, education details/dates, project role/contribution, screenshot permission, resume approval, final resource titles/links, genuine testimonials, current availability).

### Phase 3: Remaining Public & Journal Features
- [x] Connect `JournalPage.jsx` to live `contentApi.listJournal` API with Featured Article banner, working pagination, and Books/Notes section entry.
- [x] Add scroll-based Reading Progress bar and Code Block Copy button on `JournalDetailPage.jsx`.
- [x] Add separate Project Category Filter and Project Name Search controls on `WorkPage.jsx` (FR-FILTER-01 / FR-027).
- [x] Add Table of Contents, Role/Development Process sections, and project attribution in enquiry form on `ProjectDetailPage.jsx`.
- [x] Replace `/account` `ShellPage` placeholder with real User Account page (profile, liked articles, comments, account deletion flow).

Phase 3 handover review (2026-12-28): Journal list/detail, Work filters, and Project Detail requirements were already implemented. `/account` now provides profile data, authenticated liked-article/comment lists, and a confirmed server-side deletion flow that starts immediately, revokes all sessions/refresh tokens, cancels the newsletter subscription, deletes the user's likes and recalculates affected journal like counts, and preserves comments/replies and moderation history with deleted authors displayed as `Deleted User`.

### Phase 4: Admin Panel Complete
- [x] Install and wire TipTap rich text editor in `AdminJournalPage.jsx` (with DOMPurify sanitization on edit and save).
- [x] Wire signed direct Cloudinary image/PDF upload in `AdminMediaPage.jsx` and content forms.
- [x] Implement Newsletter double opt-in (Resend API) and scheduled journal publishing via protected Vercel cron.
- [x] Add comment hide-reason UI, author email notices, and appeal review notifications in `AdminCommentsPage.jsx`.
- [x] Integrate first-party privacy-first page view, section view, and click analytics into `AdminAnalyticsPage.jsx`.

Phase 4 handover (2026-12-27): Admin rich text, signed media uploads, Resend confirmation, scheduled journal publishing, moderation reasons/notices/appeal review, and first-party aggregate analytics are implemented. Hobby deployments publish due articles in the daily UTC cron window. Deployment requires Cloudinary/Resend credentials and `CRON_SECRET`; no analytics cookies, IPs, or user identifiers are stored.

### Phase 5: SEO, Privacy & Legal
- [x] Add `react-helmet-async` unique titles, meta descriptions, canonical URLs, Open Graph/Twitter tags, JSON-LD profile/article data, and noindex rules across public routes.
- [x] Create `frontend/public/robots.txt`, `sitemap.xml`, and `llms.txt`; allow search/retrieval crawlers while blocking listed model-training crawlers.
- [x] Update `PrivacyPolicyPage.jsx` with verified Google Auth, first-party analytics, storage, session expiry, upload limits, newsletter, provider, and account deletion details (FR-PRIVACY-01); add opt-in analytics consent with reject/withdraw controls.
- [ ] Finalize remaining owner decisions: exact data retention for enquiries/accounts/comments, database backup and recovery policy, and consent/legal requirements by jurisdiction. Canonical hostname is `https://abufazal.com`; Vercel is configured to permanently redirect `www.abufazal.com` to the apex host. DNS/domain attachment still needs live verification.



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

## Phase 3: Frontend Core & Design System (Monochrome Atomic Design — ADR-014)
- [x] Monochrome Design System token definitions, Tailwind CSS tokens (`100`–`900` colors & typography), 5-layer Atomic Design directory (`atoms`, `molecules`, `organisms`, `templates`, `pages`), and automated anti-bypass validator.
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

## Design System Migration: Sushi → Monochrome
- [x] `frontend/src/design-system/foundations/tokens.js`: SUSHI_* → DESIGN_* monochrome tokens (coal/grey/white, typography 100–900 pt, spacing nano/mini/small/base/loose/alone, shadows 1–4).
- [x] `frontend/tailwind.config.js`: sushi: → mono: prefix; DESIGN_COLORS/DESIGN_TYPOGRAPHY imports.
- [x] `frontend/src/assets/styles/tailwind.css`: --sushi-* → --mono-* CSS variables.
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
- [x] Integrate React Bits TechText on only the Home hero “Abu Fazal” heading.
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


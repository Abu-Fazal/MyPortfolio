# Architectural Decisions Log (ADR)

This file tracks all core architectural decisions accepted for the project. 
**No agent (Cline, Qoder, or Antigravity) may contradict or unilaterally alter these decisions without user approval.**

---

### ADR-001: Monorepo Architecture with npm Workspaces
- **Status:** Accepted
- **Context:** The application consists of a React 19 frontend and an Express 5 backend deployed as a unified project to Vercel.
- **Decision:** Keep frontend and backend inside a single repository organized with npm workspaces (`workspaces: ["frontend", "backend"]`).
- **Consequences:** Simplified cross-stack dependency coordination, unified git history, and single-deployment pipeline.

---

### ADR-002: Vercel Serverless Backend Execution
- **Status:** Accepted
- **Context:** The backend will run on Vercel without persistent container hosting.
- **Decision:** Wrap Express 5 app with `serverless-http` and cache Mongoose connection pools across cold invocations.
- **Consequences:** Backend must remain completely stateless. No in-memory sessions or persistent socket listeners.

---

### ADR-003: Isolated Dual Authentication Strategy
- **Status:** Accepted
- **Context:** General visitors use Google OAuth (read-only profile scope), while the sole Admin uses an ID/Username and Password form.
- **Decision:** Issue distinct JWT tokens containing clear `role: admin` or `role: user` claims. Use isolated cookie/header namespaces to prevent token collision.
- **Consequences:** Clean separation of concerns and zero risk of privilege escalation.

---

### ADR-004: Single-Level Nested Comment Architecture
- **Status:** Accepted
- **Context:** Deep multi-level recursive comments and multi-state appeal workflows add excessive overhead for a personal portfolio.
- **Decision:** Limit comments to maximum 1 level of child replies (`parentId` reference). Maintain author display as "Deleted User" if parent comment is deleted to keep reply context.
- **Consequences:** Simpler database queries, lower latency, and streamlined UI state.

---

### ADR-005: Free vs Paid Resources Display
- **Status:** Accepted
- **Context:** First release excludes payment gateways, carts, and checkout funnels.
- **Decision:** Free Books & Notes are freely readable and downloadable without login. Paid Books & Notes expose only metadata and Table of Contents with an "Inquire" badge.
- **Consequences:** Honest visitor expectations with zero broken checkout paths.

---

### ADR-006: Bidirectional Content Sanitization (TipTap Rich Text)
- **Status:** Accepted
- **Context:** TipTap editor generates raw HTML for articles and journal entries.
- **Decision:** Enforce DOMPurify HTML sanitization with strict tag allowlists on both frontend render components and backend API controllers before storing in MongoDB.
- **Consequences:** Complete mitigation of XSS and script injection vulnerabilities.


---

### ADR-007: React 19 Peer Dependency Resolution
- **Status:** Accepted
- **Context:** React 19 is used, but ecosystem packages like `react-helmet-async` specify peer ranges up to React 18.
- **Decision:** Configure `.npmrc` with `legacy-peer-deps=true` and declare `overrides` in root and frontend `package.json`.
- **Consequences:** Ensures seamless npm installation across all environments without breaking workspace trees.


---

### ADR-008: High-Performance Linting with Oxlint
- **Status:** Accepted
- **Context:** Fast code linting across both frontend (React) and backend (Express) is required without slow ESLint configuration bloat.
- **Decision:** Use Oxlint as the primary project linter configured via `.oxlintrc.json` with scripts `npm run lint` and `npm run lint:fix`.
- **Consequences:** Near-instantaneous lint checks across the monorepo for all developers and agents.


---

### ADR-009: Containerization & Docker Strategy
- **Status:** Accepted
- **Context:** Local offline development and containerized self-hosted deployments require reproducible, isolated runtime environments.
- **Decision:** Provide multi-stage Dockerfiles in `docker/` (`backend.Dockerfile`, `frontend.Dockerfile`), an Nginx reverse proxy configuration (`docker/nginx.conf`), and unified `docker-compose.yml` (dev) and `docker-compose.prod.yml` (prod).
- **Consequences:** Consistent runtime parity across development, testing, and production container environments.


---

### ADR-010: Production Nginx Architecture
- **Status:** Accepted
- **Context:** Serving the React SPA with security, rate limiting, and reverse proxying requires a hardened Nginx configuration.
- **Decision:** Implement modular Nginx configs under `docker/nginx/`:
  - `nginx.conf`: Core daemon, worker processes, event loop optimization.
  - `conf.d/default.conf`: SPA routing (`try_files`), 1-year asset caching, `/api/` reverse proxy, timeout buffers.
  - `conf.d/security.conf`: HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy.
  - `conf.d/compression.conf`: Fine-tuned Gzip compression for static assets and API JSON responses.
  - `conf.d/rate-limit.conf`: Tiered IP rate limiting (10 req/s general, 2 req/s strict for auth/contact).
  - `error-pages/`: Monochromatic brutalist 404 and 50x error templates.
- **Consequences:** Production-ready reverse proxy with DDoS mitigation, security headers, and brutalist error states.


---

### ADR-011: Performance & Load Testing with Grafana k6
- **Status:** Accepted
- **Context:** Validating SLA latency targets (p95 < 300ms) and system resilience under load requires structured performance test automation.
- **Decision:** Setup Grafana k6 suite under `tests/k6/` with modular thresholds, helpers, and multi-tier scenarios (`smoke-test`, `load-test`, `stress-test`, `spike-test`), alongside Docker execution via `docker-compose.yml`.
- **Consequences:** Reproducible load testing runnable both locally and in CI without manual host dependencies.


---

### ADR-012: Unified Testing Hub & GitHub Actions CI/CD Pipeline
- **Status:** Accepted
- **Context:** Ensuring zero-regression delivery across multi-agent workflows requires automated scripts, unified unit/integration tests, and CI/CD pipelines.
- **Decision:**
  - Create `scripts/`: `build.js` (monorepo build orchestrator), `test-all.js` (master test runner), `validate-env.js` (env sync).
  - Create `tests/`: `unit/` (Node native test runner for frontend and backend), `integration/` (routing and proxy contracts), and `k6/` (load tests).
  - Create `.github/workflows/`: `ci.yml` (automated lint, test, build, and docker compose verification) and `deploy.yml` (Vercel deployment pipeline).
- **Consequences:** Consistent, automated quality gates before any code merges or deploys.


---

### ADR-013: Vercel Services Multi-Service Architecture
- **Status:** Accepted
- **Context:** Vercel auto-detected independent frontend and backend workspaces in the monorepo and requested Vercel Services schema configuration.
- **Decision:** Adopt official `$schema: "https://openapi.vercel.sh/vercel.json"` with top-level `services` (`backend`, `frontend`) and clean top-level rewrites routing `/api/*` to `backend` and `/*` to `frontend`.
- **Consequences:** Native Vercel deployment button activation and seamless multi-service execution on a single domain.

---

### ADR-014: Mandatory Zomato Sushi Design System & Atomic Design Architecture (Non-Bypassable)
- **Status:** Accepted (User-Mandated Override & Permanent Standard)
- **Source Reference:** `https://www.zomato.com/blog/sushi/` & [docs/DESIGN_SYSTEM_SUSHI.md](../../docs/DESIGN_SYSTEM_SUSHI.md)
- **Context:** All frontend UI design, token architecture, component composition, typography, and colors require a unified, scalable, strictly enforced design system across every AI agent (`Cline`, `Qoder`, `Google Antigravity`). This supersedes any prior ad-hoc color or component-styling convention.
- **Decision:**
  - Enforce the **5-Layer Atomic Design Hierarchy** from Zomato's Sushi Design System strictly under `frontend/src/design-system/`:
    1. `atoms/` (`FOUNDATIONS`: indivisible primitives — text, buttons, inputs, icons, badges, toggles, borders)
    2. `molecules/` (`COMPONENTS`: cohesive groups of atoms — labeled fields, search bars, rating pills, image frames)
    3. `organisms/` (`PATTERNS`: reusable sections — navbar, footer, cards, sliders, rating widgets, comment threads, enquiry form)
    4. `templates/` (`TEMPLATES`: page/modal wireframe skeletons defining layout and slot hierarchy without production data)
    5. `pages/` (`FEATURES` / `APP`: real screen/page compositions binding templates and organisms to live data)
  - Enforce the **Sushi Typography System**: 9-level scale `100`–`900` (`11pt`, `12pt`, `13pt`, `15pt`, `17pt`, `19pt`, `21pt`, `24pt`, `27pt`) across 3 weights (`Regular 400`, `Medium 500`, `SemiBold 600`).
  - Enforce the **Sushi Color System**: 6 core families (`Red #E23744`, `Yellow #F8D149`, `Blue #2781E7`, `Teal #009999`, `Coal #1C1C1C`, `Grey #4F4F4F`) with 9 shades (`100`–`900`) per family, plus Sushi Spacing (`nano 4px`, `Mini 6px`, `Small 8px`, `Base 12px`, `Loose 24px`, `Alone 32px`) and Elevation Shadows (`1`–`4`: `2px`, `4px`, `8px`, `12px`).
  - Enforce **Automated Anti-Bypass Validation**: Unidirectional imports (`foundations` → `atoms` → `molecules` → `organisms` → `templates` → `pages`) and token integrity are verified automatically via `scripts/validate-design-system.js`, `tests/integration/sushi-design-system.test.js`, `scripts/build.js`, and `.agents/hooks/guardrail-validator.py`.
- **Consequences:** No AI agent can bypass Atomic Design layering or introduce off-system colors/typography; CI and native tests fail automatically upon violation.

---

### ADR-015: Global Theme-Aware Action Button System (Non-CTA)
- **Status:** Accepted (User-Mandated Permanent Rule)
- **Context:** Normal action buttons and links across the portfolio must share one consistent interactive button component (`ThemeCtaButton` in `frontend/src/design-system/atoms/Button.jsx`) supporting Light and Dark modes, responsive scaling (`320px` to `4K`), idle outward pulse wave + shimmer, crop/cut text reveal hover, and no `CustomCursor` snap ring border (`data-no-cursor-ring=""`).
- **Decision:**
  - Leave dedicated CTA banner buttons and form submit CTAs untouched unless explicitly requested.
  - Pick the `ThemeCtaButton` variant based on the **surface background** where the button sits:
    - **`primary`** (`PrimaryActionButton`): Light mode dark pill (`#141418`, white text) | Dark mode white pill (`#FFFFFF`, black text). Use for main non-CTA actions on clean light/dark page canvases.
    - **`inverse`** (`InverseActionButton`): Light mode white pill (`#FFFFFF`, dark text) | Dark mode dark pill (`#14131B`, light text). Use for paired opposite buttons, tinted cards (`.theme-card`), and inverted surfaces (such as active service accordion cards).
    - **`transparent`** (`TransparentActionButton`): Liquid Glass translucent pill with backdrop blur, inner bevels, and outward glow pulse. Use over rich, radial-gradient, shader, or photo backgrounds.
  - Avoid duplicate inline arrow icons inside `ThemeCtaButton` labels because the animated diagonal arrow circle is built in.
- **Consequences:** Whenever the user names any section or page, agents apply `ThemeCtaButton` using the background-matching variant rule above without modifying dedicated CTA banners or structural toggle controls.

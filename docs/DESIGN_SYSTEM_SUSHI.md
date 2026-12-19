# Zomato Sushi Design System — Mandatory Frontend Architecture & Token Standard

**Source Specification:** https://www.zomato.com/blog/sushi/ (Zomato's Sushi Design System, Vijay Verma, August 26, 2019)  
**Enforcement Status:** **MANDATORY & NON-BYPASSABLE** for all AI agents (`Cline`, `Qoder`, `Google Antigravity`, and all sub-agents) and all UI work in `MyPortfolio`.

---

## 1. Core Design Principles (Sushi)

Every component, layout, and screen MUST honor Zomato Sushi's four core principles:
1. **User Centricity:** Every interaction must solve a real user goal cleanly and positively.
2. **Inclusivity:** Accessible and usable regardless of ability, age, device, or technical fluency.
3. **Simplicity:** Clean, focused interfaces relying on intuitive, familiar patterns.
4. **Consistency:** Apply the same UI tokens and structural patterns across every page and module.

---

## 2. Atomic Design Hierarchy (Strict 5-Layer Spectrum)

Sushi maps Brad Frost's Atomic Design methodology across five mandatory layers. Every UI element in `frontend/src/design-system/` MUST live in its exact layer and compose strictly upward (no downward or cross-layer bypassing).

| Atomic Layer | Sushi Mapping | Folder Path | Definition & Allowed Contents |
|---|---|---|---|
| **1. Atoms** | `FOUNDATIONS` (`BASIC` & `PRINCIPLE`) | `frontend/src/design-system/atoms/` | Indivisible UI primitives and foundation wrappers (typography text primitives, buttons/solid/outline/text-only, inputs, icons, badges, tags, toggles, dividers, borders, surface/shadow wrappers). **Cannot import from `molecules`, `organisms`, `templates`, or `pages`.** |
| **2. Molecules** | `COMPONENTS` | `frontend/src/design-system/molecules/` | Simple cohesive groups of atoms acting as one unit (labeled input fields with clear/error text, search box with clear button, rating pill/selector, image frames with info/error/no-media overlay, card sub-blocks). **Can import only `foundations` and `atoms`.** |
| **3. Organisms** | `PATTERNS` | `frontend/src/design-system/organisms/` | Complex, reusable UI sections combining molecules and/or atoms (Navbar, Footer, Hero block, Project Cards, Journal Cards, Rating Widgets, Sliders/Carousels, Comment Threads, Enquiry Form, Admin Sidebar, Data Tables). **Can import only `foundations`, `atoms`, and `molecules`.** |
| **4. Templates** | `TEMPLATES` | `frontend/src/design-system/templates/` | Page/Modal wireframe skeletons defining structural grid, slot arrangement, spacing, and hierarchy without hardcoded production content (PublicPageTemplate, AuthTemplate, DetailTemplate, AdminDashboardTemplate). **Can import `foundations`, `atoms`, `molecules`, and `organisms`.** |
| **5. Pages / Screens** | `FEATURES` & `APP` | `frontend/src/design-system/pages/` & `frontend/src/features/*/pages/` | Concrete page/screen implementations connecting Templates to real API/application state (`Home`, `About`, `Work`, `ProjectDetails`, `Journal`, `JournalArticleDetails`, `Contact`, `Login`, `AdminDashboard`, etc.). **Must compose via `templates` and `organisms`; never bypass atomic layers with raw ad-hoc UI.** |

### Unidirectional Dependency Rule (Enforced by Automated Validator)
```text
foundations -> atoms -> molecules -> organisms -> templates -> pages/screens
```
- **Forbidden:** `atoms` importing `molecules`/`organisms`/`templates`/`pages`.
- **Forbidden:** `molecules` importing `organisms`/`templates`/`pages`.
- **Forbidden:** `organisms` importing `templates`/`pages`.
- **Forbidden:** `templates` importing `pages`.
- **Forbidden:** Defining raw un-tokenized hex colors or arbitrary typography scales outside `foundations/tokens.js` and `tailwind.config.js`.

---

## 3. Sushi Typography System (Exact Scale & Weights)

From `https://www.zomato.com/blog/sushi/` (*Foundations: Typography and Color System*):
- **3 Official Weights:**
  - `Regular` (`400`) — `Text <scale>`
  - `Medium` (`500`) — `TextMedium <scale>`
  - `SemiBold` (`600`) — `TextSemiBold <scale>`
- **9-Level Type Scale (`100` to `900`):**

| Scale Token | Font Size | Regular (`400`) | Medium (`500`) | SemiBold (`600`) | Tailwind Utility |
|---|---|---|---|---|---|
| `900` | `27pt` | `Text 900` | `TextMedium 900` | `TextSemiBold 900` | `text-sushi-900` |
| `800` | `24pt` | `Text 800` | `TextMedium 800` | `TextSemiBold 800` | `text-sushi-800` |
| `700` | `21pt` | `Text 700` | `TextMedium 700` | `TextSemiBold 700` | `text-sushi-700` |
| `600` | `19pt` | `Text 600` | `TextMedium 600` | `TextSemiBold 600` | `text-sushi-600` |
| `500` | `17pt` | `Text 500` | `TextMedium 500` | `TextSemiBold 500` | `text-sushi-500` |
| `400` | `15pt` | `Text 400` | `TextMedium 400` | `TextSemiBold 400` | `text-sushi-400` |
| `300` | `13pt` | `Text 300` | `TextMedium 300` | `TextSemiBold 300` | `text-sushi-300` |
| `200` | `12pt` | `Text 200` | `TextMedium 200` | `TextSemiBold 200` | `text-sushi-200` |
| `100` | `11pt` | `Text 100` | `TextMedium 100` | `TextSemiBold 100` | `text-sushi-100` |

*(Note: The source article does not mandate a single proprietary typeface name and does not define fixed line-height/letter-spacing numbers; proportional readable line-heights and truncation rules under Sushi `Principles` apply.)*

---

## 4. Sushi Color System (6 Base Colors × 9 Shades `100`–`900`)

From `https://www.zomato.com/blog/sushi/` (*Foundations: Typography and Color System* — *"All colors have 9 shades"*):

### Base Colors (Exact Hex Values from Source Page)
| Color Family | Base Hex (`500`) | 9-Shade Token Range | Primary Visual Role Observed in Sushi |
|---|---|---|---|
| **Red** | `#E23744` | `Red100` – `Red900` (`sushi-red-100`..`900`) | Primary CTAs, brand highlights, destructive/error underlines & badges |
| **Yellow** | `#F8D149` | `Yellow100` – `Yellow900` (`sushi-yellow-100`..`900`) | Warnings, highlights, star/accent indicators |
| **Blue** | `#2781E7` | `Blue100` – `Blue900` (`sushi-blue-100`..`900`) | Information banners, focus rings, open/active status |
| **Teal** | `#009999` | `Teal100` – `Teal900` (`sushi-teal-100`..`900`) | Positive/active states, ratings, verified accents |
| **Coal** | `#1C1C1C` | `Coal100` – `Coal900` (`sushi-coal-100`..`900`) | Primary dark surfaces, high-contrast headings & foregrounds |
| **Grey** | `#4F4F4F` | `Grey100` – `Grey900` (`sushi-grey-100`..`900`) | Secondary text, borders, disabled/inactive states, muted surfaces |

> **Implementation Note:** In `frontend/src/design-system/foundations/tokens.js` and `frontend/tailwind.config.js`, the `500` step of each color family is anchored verbatim to its official Sushi base hex (`#E23744`, `#F8D149`, `#2781E7`, `#009999`, `#1C1C1C`, `#4F4F4F`), and `100`–`400` (lighter tints) and `600`–`900` (darker shades) complete the 9-step shade ramp (`100` lightest to `900` darkest).

---

## 5. Additional Sushi Foundations (Spacing, Shadows, Icons)

- **Spacing Scale (6 Named Tokens):**
  - `nano`: `4px` (`sushi-nano`)
  - `mini`: `6px` (`sushi-mini`)
  - `small`: `8px` (`sushi-small`)
  - `base`: `12px` (`sushi-base`)
  - `loose`: `24px` (`sushi-loose`)
  - `alone`: `32px` (`sushi-alone`)
- **Elevation / Shadows (4 Levels):**
  - `Shadow - 1`: `2px` (`shadow-sushi-1`)
  - `Shadow - 2`: `4px` (`shadow-sushi-2`)
  - `Shadow - 3`: `8px` (`shadow-sushi-3`)
  - `Shadow - 4`: `12px` (`shadow-sushi-4`)
- **Icons:** Standardized icon system (modeled after Sushi's `Wasabicons` monochrome icon set).
- **Button & Core Component Anatomy (from Sushi Component Library):**
  - Buttons support `solid`, `outline`, and `textOnly` variants across `normal`, `hover`, `focus`, `loading`, and `inactive` states.
  - Components are systematically structured from titles, subtitles, media frames (`info`, `error`, `noMedia`, `cover`), action buttons, and optional metadata elements.

---

## 6. Anti-Bypass Enforcement Checklist

No AI agent may bypass these rules. Enforcement is verified both by repository instructions and automated checks:
1. `node scripts/validate-design-system.js` (also run during `npm run build` and `npm run test:native` via `tests/integration/sushi-design-system.test.js`).
2. Checks verify:
   - Presence and integrity of `docs/DESIGN_SYSTEM_SUSHI.md`, `ADR-014`, and mandatory rule bindings across `AGENTS.md`, `.clinerules`, `.qoder/rules.md`, `.antigravity/rules/unified-rules.md`, `.agents/rules/`, and `.agents/state/`.
   - Exact Sushi typography (`100`–`900`, `11pt`–`27pt`, weights `400`/`500`/`600`) and 6-color × 9-shade token definitions in `frontend/src/design-system/foundations/tokens.js` and `frontend/tailwind.config.js`.
   - Unidirectional atomic import order across `atoms`, `molecules`, `organisms`, `templates`, and `pages`.
   - `.agents/hooks/guardrail-validator.py` blocks tampering with `DESIGN_SYSTEM_SUSHI.md` or design-system validator files.

# Architecture and Code Standards

1. **Project Structure:**
   - Keep folder hierarchies logical and clean.
   - Separate business logic, UI components, data layers, and utilities.
   - Frontend UI MUST strictly implement the Zomato Sushi Atomic Design architecture (`docs/DESIGN_SYSTEM_SUSHI.md` / `ADR-014`) under `frontend/src/design-system/`:
     - `foundations/` (Typography `100`–`900`, Color System `Red`, `Yellow`, `Blue`, `Teal`, `Coal`, `Grey` × `100`–`900`, Spacing `nano`–`Alone`, Shadows `1`–`4`)
     - `atoms/` → `molecules/` → `organisms/` → `templates/` → `pages/` (strictly unidirectional imports; no layer bypassing)
   - Feature pages under `frontend/src/features/*/pages/` MUST compose Sushi `templates` and `organisms` and use Tailwind Sushi tokens (`sushi-*`) exclusively for colors, typography, spacing, and shadows.

2. **Dependency Management:**
   - Check if an existing package meets requirements before adding a new external library.
   - Use deterministic package managers and maintain clean lockfiles.

3. **Performance & Responsiveness:**
   - Optimize assets, lazy-load non-critical components, and avoid unnecessary re-renders.
   - Maintain accessibility standards (semantic HTML, proper ARIA labels, keyboard navigability).

4. **Error Handling:**
   - Always handle edge cases, loading states, and error states gracefully in UI and API operations.
   - Log errors descriptively without exposing sensitive user or system details.

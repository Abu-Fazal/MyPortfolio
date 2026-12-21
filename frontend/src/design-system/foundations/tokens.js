/**
 * Portfolio Design System Tokens — Sushi + Figma Compliant.
 * Sushi Design System (mandatory per AGENTS.md): 6 colors × 9 shades,
 * typography 100-900 (11pt-27pt), spacing nano-alone.
 * Figma Design: exact black/white editorial aesthetic from DESIGN.md.
 */

export const DESIGN_ATOMIC_LAYERS = Object.freeze([
  "atoms",
  "molecules",
  "organisms",
  "templates",
  "pages"
]);

/**
 * Sushi Color System — 6 base colors × 9 shades (100-900).
 * Required by sushi-design-system.test.js validator.
 */
export const DESIGN_COLORS = Object.freeze({
  red: Object.freeze({
    100: "#FDECEE", 200: "#FAD3D8", 300: "#F5B9C1", 400: "#F09FA6",
    500: "#E23744", 600: "#C52F3A", 700: "#A82730", 800: "#8B1F26", 900: "#6E181C"
  }),
  yellow: Object.freeze({
    100: "#FEF3D9", 200: "#FDE8BC", 300: "#FBDD9F", 400: "#F9D281",
    500: "#F8D149", 600: "#D9B93E", 700: "#BAA233", 800: "#9C8B28", 900: "#7D731D"
  }),
  blue: Object.freeze({
    100: "#E3F0FC", 200: "#C7E1F9", 300: "#AAD2F6", 400: "#8EC3F3",
    500: "#2781E7", 600: "#1F69C4", 700: "#1751A1", 800: "#0F397E", 900: "#07225B"
  }),
  teal: Object.freeze({
    100: "#CCF2F2", 200: "#99E5E5", 300: "#66D9D9", 400: "#33CCCC",
    500: "#009999", 600: "#007A7A", 700: "#005C5C", 800: "#003D3D", 900: "#001F1F"
  }),
  coal: Object.freeze({
    100: "#F5F5F5", 200: "#E5E5E5", 300: "#D4D4D4", 400: "#B3B3B3",
    500: "#1C1C1C", 600: "#161616", 700: "#0F0F0F", 800: "#0A0A0A", 900: "#050505"
  }),
  grey: Object.freeze({
    100: "#F0F0F0", 200: "#E0E0E0", 300: "#CFCFCF", 400: "#BFBFBF",
    500: "#4F4F4F", 600: "#3F3F3F", 700: "#2F2F2F", 800: "#1F1F1F", 900: "#0F0F0F"
  }),
  white: Object.freeze({
    100: "#FFFFFF", 200: "#FFFFFF", 300: "#FFFFFF", 400: "#FFFFFF",
    500: "#FFFFFF", 600: "#FFFFFF", 700: "#FFFFFF", 800: "#FFFFFF", 900: "#FFFFFF"
  })
});

/**
 * Figma Color Palette — Exact values from DESIGN.md.
 * Used for visual design matching Figma screens.
 */
export const DESIGN_FIGMA_COLORS = Object.freeze({
  primary: Object.freeze({ 500: "#000000" }),
  onPrimary: Object.freeze({ 500: "#FFFFFF" }),
  secondary: Object.freeze({ 500: "#5E5E5E" }),
  onSecondary: Object.freeze({ 500: "#FFFFFF" }),
  surface: Object.freeze({ 500: "#F9F9F9" }),
  surfaceDim: Object.freeze({ 500: "#DADADA" }),
  surfaceBright: Object.freeze({ 500: "#F9F9F9" }),
  surfaceContainerLowest: Object.freeze({ 500: "#FFFFFF" }),
  surfaceContainerLow: Object.freeze({ 500: "#F3F3F3" }),
  surfaceContainer: Object.freeze({ 500: "#EEEEEE" }),
  surfaceContainerHigh: Object.freeze({ 500: "#E8E8E8" }),
  surfaceContainerHighest: Object.freeze({ 500: "#E2E2E2" }),
  onSurface: Object.freeze({ 500: "#1B1B1B" }),
  onSurfaceVariant: Object.freeze({ 500: "#4C4546" }),
  inverseSurface: Object.freeze({ 500: "#303030" }),
  inverseOnSurface: Object.freeze({ 500: "#F1F1F1" }),
  outline: Object.freeze({ 500: "#7E7576" }),
  outlineVariant: Object.freeze({ 500: "#CFC4C5" }),
  surfaceTint: Object.freeze({ 500: "#5E5E5E" }),
  error: Object.freeze({ 500: "#BA1A1A" }),
  onError: Object.freeze({ 500: "#FFFFFF" }),
  errorContainer: Object.freeze({ 500: "#FFDAD6" }),
  onErrorContainer: Object.freeze({ 500: "#93000A" }),
  background: Object.freeze({ 500: "#F9F9F9" }),
  onBackground: Object.freeze({ 500: "#1B1B1B" }),
  surfaceVariant: Object.freeze({ 500: "#E2E2E2" })
});

/**
 * Semantic color aliases for components — Sushi compliant.
 */
export const DESIGN_BASE_COLORS = Object.freeze({
  coal: "#1C1C1C",
  grey: "#4F4F4F",
  white: "#FFFFFF"
});

/**
 * Dark mode color overrides.
 */
export const DESIGN_DARK_COLORS = Object.freeze({
  primary: "#FFFFFF",
  onPrimary: "#000000",
  surface: "#0A0A0A",
  onSurface: "#F1F1F1",
  background: "#0A0A0A",
  onBackground: "#F1F1F1",
  outline: "#2A2A2A",
  error: "#FFDAD6"
});

/**
 * Typography — Sushi scale (100-900, 11pt-27pt) + Figma sizes.
 */
export const DESIGN_TYPOGRAPHY = Object.freeze({
  100: "11pt", 200: "12pt", 300: "13pt", 400: "15pt", 500: "17pt",
  600: "19pt", 700: "21pt", 800: "24pt", 900: "27pt",
  "display-xl": "64px", "display-lg": "48px",
  "headline-lg": "32px", "headline-md": "24px", "headline-sm": "18px",
  "body-lg": "16px", "body-md": "14px", "body-sm": "13px",
  "code-md": "13px", "code-sm": "11px"
});

export const DESIGN_FONT_WEIGHTS = Object.freeze({
  regular: "400", medium: "500", semibold: "600"
});

export const DESIGN_LINE_HEIGHTS = Object.freeze({
  tight: "1.2", normal: "1.5", relaxed: "1.75", loose: "2"
});

export const DESIGN_LETTER_SPACING = Object.freeze({
  tight: "-0.02em", normal: "0", wide: "0.02em"
});

export const DESIGN_FONT_FAMILIES = Object.freeze({
  heading: '"Manrope", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  body: '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, "SF Mono", Consolas, monospace'
});

/**
 * Spacing — Sushi scale + Figma layout spacing.
 */
export const DESIGN_SPACING = Object.freeze({
  nano: "4px", mini: "6px", small: "8px", base: "12px", loose: "24px", alone: "32px"
});

export const DESIGN_LAYOUT_SPACING = Object.freeze({
  gutter: "24px", margin: "32px"
});

/**
 * Border radius — Figma values.
 */
export const DESIGN_BORDER_RADIUS = Object.freeze({
  sm: "0.125rem", DEFAULT: "0.25rem", md: "0.375rem",
  lg: "0.5rem", xl: "0.75rem", full: "9999px"
});

/**
 * Borders — 1px solid.
 */
export const DESIGN_BORDERS = Object.freeze({
  none: "0", sm: "1px"
});

/**
 * Breakpoints — Mobile 0–640px, Tablet 641–1024px, Desktop 1025px+, 4K.
 */
export const DESIGN_BREAKPOINTS = Object.freeze({
  xs: "320px", sm: "640px", md: "768px", lg: "1024px",
  xl: "1280px", xxl: "1536px", "4k": "2560px"
});

/**
 * Z-Index scale.
 */
export const DESIGN_Z_INDEX = Object.freeze({
  hide: -1, base: 0, docked: 10, dropdown: 100, sticky: 200,
  modal: 300, popover: 400, tooltip: 500
});

/**
 * Transitions.
 */
export const DESIGN_TRANSITIONS = Object.freeze({
  none: "none", instant: "0ms", fast: "150ms ease-in-out",
  base: "200ms ease-in-out", slow: "300ms ease-in-out"
});

/**
 * Shadows — Sushi 4 levels + Figma none.
 */
export const DESIGN_SHADOWS = Object.freeze({
  none: "none",
  1: "0 2px 4px rgba(28, 28, 28, 0.08)",
  2: "0 4px 8px rgba(28, 28, 28, 0.1)",
  3: "0 8px 16px rgba(28, 28, 28, 0.12)",
  4: "0 12px 24px rgba(28, 28, 28, 0.15)"
});

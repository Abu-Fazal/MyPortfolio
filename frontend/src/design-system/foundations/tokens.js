/** Portfolio Design System Tokens. */

export const DESIGN_ATOMIC_LAYERS = Object.freeze([
  "atoms",
  "molecules",
  "organisms",
  "templates",
  "pages"
]);

export const DESIGN_THEME_PALETTE = Object.freeze({
  light: Object.freeze({
    bg: "#F4F1EA", bgSecondary: "#EEECE6", surface: "#FFFFFF", surfaceElevated: "#F9F8F4",
    text: "#1C1C1C", textSecondary: "#4F4F4F", textMuted: "#929099", primary: "#665BCB",
    secondary: "#367F83", accentGold: "#C7A878", border: "#D9D6CE",
    glassBg: "rgba(255,255,255,.58)", glassBorder: "rgba(32,33,39,.10)", glassHighlight: "rgba(255,255,255,.85)",
    glowViolet: "rgba(112,102,217,.13)", glowCyan: "rgba(140,206,208,.15)"
  }),
  dark: Object.freeze({
    bg: "#101114", bgSecondary: "#14161B", surface: "#181A20", surfaceElevated: "#22252D",
    text: "#EDEBE5", textSecondary: "#AAAAB5", textMuted: "#777985", primary: "#9388F0",
    secondary: "#8CCED0", accentGold: "#C7A878", border: "#30323A",
    glassBg: "rgba(255,255,255,.055)", glassBorder: "rgba(255,255,255,.13)", glassHighlight: "rgba(255,255,255,.20)",
    glowViolet: "rgba(112,102,217,.24)", glowCyan: "rgba(140,206,208,.16)"
  })
});

/**
 * Extended palette scales used by shared UI components.
 */
export const DESIGN_COLORS = Object.freeze({
  red: Object.freeze({
    100: "#FCE9EB", 200: "#F8CDD1", 300: "#F2A8AE", 400: "#EA7D87",
    500: "#E23744", 600: "#C52F3A", 700: "#A82730", 800: "#8B1F26", 900: "#6E181C"
  }),
  yellow: Object.freeze({
    100: "#FFF9E5", 200: "#FFF0C2", 300: "#FFE89A", 400: "#F9DE75",
    500: "#F8D149", 600: "#D8B43E", 700: "#B39533", 800: "#8D7628", 900: "#66551D"
  }),
  blue: Object.freeze({
    100: "#E7F1FD", 200: "#CDE0FA", 300: "#A9C9F2", 400: "#70A8EE",
    500: "#2781E7", 600: "#206BC2", 700: "#1A559D", 800: "#134078", 900: "#0D2B52"
  }),
  teal: Object.freeze({
    100: "#E5F5F5", 200: "#C2E8E8", 300: "#99D7D7", 400: "#66BFBF",
    500: "#009999", 600: "#008282", 700: "#006B6B", 800: "#005454", 900: "#003D3D"
  }),
  coal: Object.freeze({
    50: "#F4F1EA",
    100: "#F9F8F4", 200: "#EEECE6", 300: "#D9D6CE", 400: "#929099",
    500: "#1C1C1C", 600: "#171717", 700: "#121212", 800: "#0D0D0D", 900: "#080808"
  }),
  grey: Object.freeze({
    50: "#F4F1EA",
    100: "#F5F5F5", 200: "#EBEBEB", 300: "#D6D6D6", 400: "#A8A8A8",
    500: "#4F4F4F", 600: "#424242", 700: "#363636", 800: "#292929", 900: "#1D1D1D"
  }),
  white: Object.freeze({
    100: "#FFFFFF", 200: "#FFFFFF", 300: "#FFFFFF", 400: "#FFFFFF",
    500: "#FFFFFF", 600: "#FFFFFF", 700: "#FFFFFF", 800: "#FFFFFF", 900: "#FFFFFF"
  })
});

/**
 * Semantic Figma palette aliases backed by the active theme.
 */
export const DESIGN_FIGMA_COLORS = Object.freeze({
  primary: Object.freeze({ 500: "#665BCB" }),
  onPrimary: Object.freeze({ 500: "#FFFFFF" }),
  secondary: Object.freeze({ 500: "#367F83" }),
  onSecondary: Object.freeze({ 500: "#FFFFFF" }),
  surface: Object.freeze({ 500: "#F4F1EA" }),
  surfaceDim: Object.freeze({ 500: "#EEECE6" }),
  surfaceBright: Object.freeze({ 500: "#F9F8F4" }),
  surfaceContainerLowest: Object.freeze({ 500: "#FFFFFF" }),
  surfaceContainerLow: Object.freeze({ 500: "#F9F8F4" }),
  surfaceContainer: Object.freeze({ 500: "#EEECE6" }),
  surfaceContainerHigh: Object.freeze({ 500: "#E7E4DC" }),
  surfaceContainerHighest: Object.freeze({ 500: "#D9D6CE" }),
  onSurface: Object.freeze({ 500: "#1C1C1C" }),
  onSurfaceVariant: Object.freeze({ 500: "#4F4F4F" }),
  inverseSurface: Object.freeze({ 500: "#181A20" }),
  inverseOnSurface: Object.freeze({ 500: "#EDEBE5" }),
  outline: Object.freeze({ 500: "#929099" }),
  outlineVariant: Object.freeze({ 500: "#D9D6CE" }),
  surfaceTint: Object.freeze({ 500: "#665BCB" }),
  error: Object.freeze({ 500: "#BA1A1A" }),
  onError: Object.freeze({ 500: "#FFFFFF" }),
  errorContainer: Object.freeze({ 500: "#FFDAD6" }),
  onErrorContainer: Object.freeze({ 500: "#93000A" }),
  background: Object.freeze({ 500: "#F4F1EA" }),
  onBackground: Object.freeze({ 500: "#1C1C1C" }),
  surfaceVariant: Object.freeze({ 500: "#EEECE6" })
});

/**
 * Neutral palette anchors for components.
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
  primary: "#9388F0",
  onPrimary: "#101114",
  secondary: "#8CCED0",
  surface: "#181A20",
  onSurface: "#EDEBE5",
  background: "#101114",
  onBackground: "#EDEBE5",
  outline: "#30323A",
  error: "#FFDAD6"
});

/** Typography aliases mapped to Helvetica headings and Geist body text. */
export const DESIGN_TYPOGRAPHY = Object.freeze({
  100: "11pt", 200: "12pt", 300: "13pt", 400: "15pt", 500: "17pt",
  600: "19pt", 700: "21pt", 800: "24pt", 900: "27pt",
  "display-1": "var(--text-display-1)", "display-2": "var(--text-display-2)", "display-3": "var(--text-display-3)",
  h1: "var(--text-h1)", h2: "var(--text-h2)", h3: "var(--text-h3)", h4: "var(--text-h4)", h5: "var(--text-h5)", h6: "var(--text-h6)",
  "headline-lg": "var(--text-h1)", "headline-md": "var(--text-h2)", "headline-sm": "var(--text-h4)",
  "body-lg": "var(--text-body-lg)", body: "var(--text-body)", "body-md": "var(--text-body)", "body-sm": "var(--text-body-sm)",
  "code-md": "var(--text-body-sm)", "code-sm": "var(--text-overline)",
  caption: "var(--text-caption)", overline: "var(--text-overline)"
});

export const DESIGN_FONT_WEIGHTS = Object.freeze({
  regular: "400", medium: "500", semibold: "600", bold: "700"
});

export const DESIGN_LINE_HEIGHTS = Object.freeze({
  display: "0.98", heading: "1.12", subheading: "1.25", body: "1.65", caption: "1.45"
});

export const DESIGN_LETTER_SPACING = Object.freeze({
  display: "-0.065em", heading: "-0.04em", body: "0", label: "0.12em"
});

export const DESIGN_FONT_FAMILIES = Object.freeze({
  primary: '"Geist", sans-serif',
  heading: '"Helvetica", "Helvetica Neue", sans-serif',
  body: '"Geist", sans-serif',
  display: '"Helvetica", "Helvetica Neue", sans-serif',
  mono: '"Geist", sans-serif'
});

/**
 * Spacing scale and Figma layout spacing.
 */
export const DESIGN_SPACING = Object.freeze({
  0: "var(--space-0)", 1: "var(--space-1)", 2: "var(--space-2)", 3: "var(--space-3)",
  4: "var(--space-4)", 5: "var(--space-5)", 6: "var(--space-6)", 8: "var(--space-8)",
  10: "var(--space-10)", 12: "var(--space-12)", 16: "var(--space-16)", 20: "var(--space-20)",
  24: "var(--space-24)", 32: "var(--space-32)", 40: "var(--space-40)", 48: "var(--space-48)"
});

export const DESIGN_LAYOUT_SPACING = Object.freeze({
  gutter: "var(--grid-gap)", margin: "var(--page-padding)",
  "page-padding": "var(--page-padding)", "grid-gap": "var(--grid-gap)",
  "space-xs": "var(--space-1)", "space-sm": "var(--space-2)",
  "space-md": "var(--gap-heading)", "space-lg": "var(--section-sm)",
  "space-xl": "var(--section-md)", "space-2xl": "var(--section-lg)",
  "section-xs": "var(--section-xs)", "section-sm": "var(--section-sm)",
  "section-md": "var(--section-md)", "section-lg": "var(--section-lg)",
  "section-xl": "var(--section-xl)", "section-2xl": "var(--section-2xl)",
  "gap-icon": "var(--gap-icon)", "gap-label": "var(--gap-label)",
  "gap-heading": "var(--gap-heading)", "gap-paragraph": "var(--gap-paragraph)",
  "gap-content": "var(--gap-content)", "gap-section": "var(--gap-section)",
  "button-sm-x": "var(--button-sm-x)", "button-sm-y": "var(--button-sm-y)",
  "button-md-x": "var(--button-md-x)", "button-md-y": "var(--button-md-y)",
  "button-lg-x": "var(--button-lg-x)", "button-lg-y": "var(--button-lg-y)",
  "card-sm": "var(--card-sm)", "card-md": "var(--card-md)",
  "card-lg": "var(--card-lg)", "card-xl": "var(--card-xl)",
  "nav-height-mobile": "var(--nav-height-mobile)", "nav-height-tablet": "var(--nav-height-tablet)",
  "nav-height-desktop": "var(--nav-height-desktop)", "nav-height-large": "var(--nav-height-large)"
});

export const DESIGN_BORDER_RADIUS = Object.freeze({
  none: "var(--radius-none)", xs: "var(--radius-xs)", sm: "var(--radius-sm)",
  md: "var(--radius-md)", lg: "var(--radius-lg)", xl: "var(--radius-xl)",
  "2xl": "var(--radius-2xl)", "3xl": "var(--radius-3xl)", full: "var(--radius-full)"
});

export const DESIGN_CONTAINERS = Object.freeze({
  xs: "var(--container-xs)", sm: "var(--container-sm)", md: "var(--container-md)",
  lg: "var(--container-lg)", xl: "var(--container-xl)", "2xl": "var(--container-2xl)",
  max: "var(--container-max)"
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
  xl: "1280px", xxl: "1440px", "4k": "2560px"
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
 * Neutral elevation shadows.
 */
export const DESIGN_SHADOWS = Object.freeze({
  none: "none",
  1: "0 2px 4px rgba(32, 33, 39, 0.08)",
  2: "0 4px 8px rgba(32, 33, 39, 0.1)",
  3: "0 8px 16px rgba(32, 33, 39, 0.12)",
  4: "0 12px 24px rgba(32, 33, 39, 0.15)"
});

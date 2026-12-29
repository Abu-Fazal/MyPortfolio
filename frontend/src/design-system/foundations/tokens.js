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
    bg: "#FFFFFF", bgSecondary: "#F5F5F7", surface: "#FFFFFF", surfaceElevated: "#EFEFF2",
    text: "#1D1D1F", textSecondary: "#52525B", textMuted: "#6E6E73", primary: "#C2410C",
    secondary: "#BE185D", accentGold: "#7E22CE", border: "#E5E5EA", borderStrong: "#8E8E93",
    ctaBg: "#1D1D1F", ctaText: "#FFFFFF", onAccent: "#FFFFFF",
    success: "#15803D", warning: "#A16207", error: "#B91C1C", info: "#1D4ED8",
    glassBg: "rgba(255,255,255,.72)", glassBorder: "rgba(29,29,31,.08)", glassHighlight: "rgba(255,255,255,.90)",
    glowViolet: "rgba(190,24,93,.08)", glowCyan: "rgba(194,65,12,.08)"
  }),
  dark: Object.freeze({
    bg: "#09090B", bgSecondary: "#111115", surface: "#16161B", surfaceElevated: "#1F1F26",
    text: "#F5F5F7", textSecondary: "#B4B4BE", textMuted: "#8E8E9A", primary: "#FF9A45",
    secondary: "#E864A8", accentGold: "#B86BE6", border: "#26262F", borderStrong: "#52525E",
    ctaBg: "#F5F5F7", ctaText: "#09090B", onAccent: "#09090B",
    success: "#4ADE80", warning: "#FBBF24", error: "#F87171", info: "#60A5FA",
    glassBg: "rgba(22,22,27,.72)", glassBorder: "rgba(245,245,247,.10)", glassHighlight: "rgba(245,245,247,.12)",
    glowViolet: "rgba(232,100,168,.14)", glowCyan: "rgba(255,154,69,.12)"
  })
});

/** Shared translucent card surfaces, tuned for both theme modes. */
export const DESIGN_GLASS_CARD_TOKENS = Object.freeze({
  light: Object.freeze({ background: "#FFFFFF", border: "#E5E5EA", highlight: "rgba(255,255,255,.90)", shadow: "0 14px 36px rgba(0,0,0,.06)" }),
  dark: Object.freeze({ background: "#16161B", border: "#26262F", highlight: "rgba(245,245,247,.08)", shadow: "0 24px 48px -24px rgba(0,0,0,.75)" })
});

/**
 * Extended palette scales used by shared UI components.
 */
export const DESIGN_COLORS = Object.freeze({
  red: Object.freeze({
    100: "#FEF2F2", 200: "#FECACA", 300: "#FCA5A5", 400: "#F87171",
    500: "#B91C1C", 600: "#991B1B", 700: "#7F1D1D", 800: "#6B1616", 900: "#450A0A"
  }),
  yellow: Object.freeze({
    100: "#FFF7ED", 200: "#FFEDD5", 300: "#FDBA74", 400: "#FF9A45",
    500: "#C2410C", 600: "#9A3412", 700: "#7C2D12", 800: "#62220E", 900: "#431407"
  }),
  blue: Object.freeze({
    100: "#EFF6FF", 200: "#BFDBFE", 300: "#93C5FD", 400: "#60A5FA",
    500: "#1D4ED8", 600: "#1E40AF", 700: "#1E3A8A", 800: "#172554", 900: "#0F172A"
  }),
  teal: Object.freeze({
    100: "#F0FDF4", 200: "#BBF7D0", 300: "#86EFAC", 400: "#4ADE80",
    500: "#15803D", 600: "#166534", 700: "#14532D", 800: "#0E3B20", 900: "#052E16"
  }),
  coal: Object.freeze({
    50: "#F5F5F7",
    100: "#F5F5F7", 200: "#EFEFF2", 300: "#E5E5EA", 400: "#8E8E93",
    500: "#1D1D1F", 600: "#16161B", 700: "#111115", 800: "#09090B", 900: "#050507"
  }),
  grey: Object.freeze({
    50: "#F5F5F7",
    100: "#F5F5F7", 200: "#E5E5EA", 300: "#B4B4BE", 400: "#6E6E73",
    500: "#52525B", 600: "#3F3F46", 700: "#26262F", 800: "#1F1F26", 900: "#16161B"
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
  primary: Object.freeze({ 500: "#C2410C" }),
  onPrimary: Object.freeze({ 500: "#FFFFFF" }),
  secondary: Object.freeze({ 500: "#BE185D" }),
  onSecondary: Object.freeze({ 500: "#FFFFFF" }),
  surface: Object.freeze({ 500: "#FFFFFF" }),
  surfaceDim: Object.freeze({ 500: "#F5F5F7" }),
  surfaceBright: Object.freeze({ 500: "#FFFFFF" }),
  surfaceContainerLowest: Object.freeze({ 500: "#FFFFFF" }),
  surfaceContainerLow: Object.freeze({ 500: "#F5F5F7" }),
  surfaceContainer: Object.freeze({ 500: "#EFEFF2" }),
  surfaceContainerHigh: Object.freeze({ 500: "#E5E5EA" }),
  surfaceContainerHighest: Object.freeze({ 500: "#D4D4D8" }),
  onSurface: Object.freeze({ 500: "#1D1D1F" }),
  onSurfaceVariant: Object.freeze({ 500: "#52525B" }),
  inverseSurface: Object.freeze({ 500: "#16161B" }),
  inverseOnSurface: Object.freeze({ 500: "#F5F5F7" }),
  outline: Object.freeze({ 500: "#8E8E93" }),
  outlineVariant: Object.freeze({ 500: "#E5E5EA" }),
  surfaceTint: Object.freeze({ 500: "#C2410C" }),
  error: Object.freeze({ 500: "#B91C1C" }),
  onError: Object.freeze({ 500: "#FFFFFF" }),
  errorContainer: Object.freeze({ 500: "#FEE2E2" }),
  onErrorContainer: Object.freeze({ 500: "#7F1D1D" }),
  background: Object.freeze({ 500: "#FFFFFF" }),
  onBackground: Object.freeze({ 500: "#1D1D1F" }),
  surfaceVariant: Object.freeze({ 500: "#EFEFF2" })
});

/**
 * Neutral palette anchors for components.
 */
export const DESIGN_BASE_COLORS = Object.freeze({
  coal: "#1D1D1F",
  grey: "#52525B",
  white: "#FFFFFF"
});

/**
 * Dark mode color overrides.
 */
export const DESIGN_DARK_COLORS = Object.freeze({
  primary: "#FF9A45",
  onPrimary: "#09090B",
  secondary: "#E864A8",
  surface: "#16161B",
  onSurface: "#F5F5F7",
  background: "#09090B",
  onBackground: "#F5F5F7",
  outline: "#52525E",
  error: "#F87171"
});

/** Typography aliases mapped to Helvetica headings and Geist body text. */
export const DESIGN_TYPOGRAPHY = Object.freeze({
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

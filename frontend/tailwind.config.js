import {
  DESIGN_COLORS,
  DESIGN_TYPOGRAPHY,
  DESIGN_FONT_WEIGHTS,
  DESIGN_LINE_HEIGHTS,
  DESIGN_LETTER_SPACING,
  DESIGN_FONT_FAMILIES,
  DESIGN_SPACING,
  DESIGN_LAYOUT_SPACING,
  DESIGN_CONTAINERS,
  DESIGN_BORDER_RADIUS,
  DESIGN_BORDERS,
  DESIGN_SHADOWS,
  DESIGN_Z_INDEX,
  DESIGN_BREAKPOINTS
} from "./src/design-system/foundations/tokens.js";

function prefixKeys(prefix, record) {
  return Object.fromEntries(Object.entries(record).map(([key, value]) => [`${prefix}-${key}`, value]));
}

const breakpoints = Object.fromEntries(
  Object.entries(DESIGN_BREAKPOINTS).map(([key, value]) => [key, value])
);

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-subtle": "var(--bg-subtle)",
        "surface-raised": "var(--surface-raised)",
        "border-subtle": "var(--border-subtle)",
        "border-strong": "var(--border-strong)",
        text: "var(--text)",
        "text-secondary": "var(--text-secondary)",
        "text-muted": "var(--text-muted)",
        "cta-bg": "var(--cta-bg)",
        "cta-text": "var(--cta-text)",
        accent: "var(--accent)",
        "on-accent": "var(--on-accent)",
        "accent-2": "var(--accent-2)",
        success: "var(--success)",
        warning: "var(--warning)",
        info: "var(--info)",
        "color-bg": "var(--color-bg)",
        "color-bg-secondary": "var(--color-bg-secondary)",
        "color-surface": "var(--color-surface)",
        "color-surface-elevated": "var(--color-surface-elevated)",
        "color-text": "var(--color-text)",
        "color-text-secondary": "var(--color-text-secondary)",
        "color-text-muted": "var(--color-text-muted)",
        "color-primary": "var(--color-primary)",
        "color-secondary": "var(--color-secondary)",
        "accent-gold": "var(--color-accent-gold)",
        "glow-violet": "var(--glow-violet)",
        "glow-cyan": "var(--glow-cyan)",
        "glass-bg": "var(--glass-bg)",
        "glass-border": "var(--glass-border)",
        "glass-highlight": "var(--glass-highlight)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        border: "var(--border)",
        surface: "var(--surface)",
        surfaceVariant: "var(--surface-variant)",
        "surface-variant": "var(--surface-variant)",
        onSurface: "var(--on-surface)",
        "on-surface": "var(--on-surface)",
        onSurfaceVariant: "var(--on-surface-variant)",
        "on-surface-variant": "var(--on-surface-variant)",
        outline: "var(--outline)",
        outlineVariant: "var(--outline-variant)",
        "outline-variant": "var(--outline-variant)",
        primary: "var(--primary)",
        onPrimary: "var(--on-primary)",
        "on-primary": "var(--on-primary)",
        secondary: "var(--secondary)",
        onSecondary: "var(--on-secondary)",
        "on-secondary": "var(--on-secondary)",
        error: "var(--error)",
        onError: "var(--on-error)",
        "on-error": "var(--on-error)",
        errorContainer: "var(--error-container)",
        "error-container": "var(--error-container)",
        onErrorContainer: "var(--on-error-container)",
        "on-error-container": "var(--on-error-container)",
        inverseSurface: "var(--inverse-surface)",
        "inverse-surface": "var(--inverse-surface)",
        inverseOnSurface: "var(--inverse-on-surface)",
        "inverse-on-surface": "var(--inverse-on-surface)",
        inversePrimary: "var(--inverse-primary)",
        "inverse-primary": "var(--inverse-primary)",
        surfaceTint: "var(--surface-tint)",
        "surface-tint": "var(--surface-tint)",
        surfaceContainerLowest: "var(--surface-container-lowest)",
        "surface-container-lowest": "var(--surface-container-lowest)",
        surfaceContainerLow: "var(--surface-container-low)",
        "surface-container-low": "var(--surface-container-low)",
        surfaceContainer: "var(--surface-container)",
        "surface-container": "var(--surface-container)",
        surfaceContainerHigh: "var(--surface-container-high)",
        "surface-container-high": "var(--surface-container-high)",
        surfaceContainerHighest: "var(--surface-container-highest)",
        "surface-container-highest": "var(--surface-container-highest)",
        surfaceDim: "var(--surface-dim)",
        "surface-dim": "var(--surface-dim)",
        surfaceBright: "var(--surface-bright)",
        "surface-bright": "var(--surface-bright)",
        onBackground: "var(--on-background)",
        "on-background": "var(--on-background)",
        mono: DESIGN_COLORS
      },
      fontSize: {
        xs: ["var(--text-overline)", { lineHeight: "var(--leading-caption)" }],
        sm: ["var(--text-body-sm)", { lineHeight: "var(--leading-caption)" }],
        base: ["var(--text-body)", { lineHeight: "var(--leading-body)" }],
        lg: ["var(--text-body-lg)", { lineHeight: "var(--leading-body)" }],
        xl: ["var(--text-h6)", { lineHeight: "var(--leading-subheading)" }],
        "2xl": ["var(--text-h5)", { lineHeight: "var(--leading-subheading)" }],
        "3xl": ["var(--text-h3)", { lineHeight: "var(--leading-heading)" }],
        "4xl": ["var(--text-h2)", { lineHeight: "var(--leading-heading)" }],
        "5xl": ["var(--text-h1)", { lineHeight: "var(--leading-heading)" }],
        "6xl": ["var(--text-display-3)", { lineHeight: "var(--leading-display)" }],
        "7xl": ["var(--text-display-2)", { lineHeight: "var(--leading-display)" }],
        "8xl": ["var(--text-display-1)", { lineHeight: "var(--leading-display)" }],
        ...DESIGN_TYPOGRAPHY,
        ...prefixKeys("figma", DESIGN_TYPOGRAPHY)
      },
      fontWeight: {
        ...DESIGN_FONT_WEIGHTS,
        ...prefixKeys("figma", DESIGN_FONT_WEIGHTS)
      },
      spacing: {
        ...prefixKeys("space", DESIGN_SPACING),
        ...DESIGN_LAYOUT_SPACING,
      },
      borderRadius: DESIGN_BORDER_RADIUS,
      borderWidth: {
        ...prefixKeys("mono", DESIGN_BORDERS),
        ...prefixKeys("figma", DESIGN_BORDERS)
      },
      lineHeight: {
        tight: "var(--leading-heading)",
        normal: "var(--leading-body)",
        relaxed: "var(--leading-body)",
        loose: "1.8",
        ...DESIGN_LINE_HEIGHTS,
        ...prefixKeys("figma", DESIGN_LINE_HEIGHTS)
      },
      letterSpacing: {
        tight: "var(--tracking-heading)",
        normal: "var(--tracking-body)",
        wide: "var(--tracking-label)",
        ...DESIGN_LETTER_SPACING,
        ...prefixKeys("figma", DESIGN_LETTER_SPACING)
      },
      maxWidth: {
        ...prefixKeys("container", DESIGN_CONTAINERS),
        "text-sm": "var(--text-width-sm)",
        "text-md": "var(--text-width-md)",
        "text-lg": "var(--text-width-lg)",
        reading: "var(--text-width-reading)"
      },
      zIndex: {
        ...DESIGN_Z_INDEX,
        ...prefixKeys("layer", DESIGN_Z_INDEX),
        ...prefixKeys("figma", DESIGN_Z_INDEX)
      },
      boxShadow: {
        ...prefixKeys("mono", DESIGN_SHADOWS),
        ...prefixKeys("figma", DESIGN_SHADOWS),
        "glow-violet": "0 0 72px var(--glow-violet)",
        "glow-cyan": "0 0 72px var(--glow-cyan)"
      },
      fontFamily: {
        sans: DESIGN_FONT_FAMILIES.primary.split(","),
        primary: DESIGN_FONT_FAMILIES.primary.split(","),
        display: DESIGN_FONT_FAMILIES.display.split(","),
        "display-lg": DESIGN_FONT_FAMILIES.display.split(","),
        "display-xl": DESIGN_FONT_FAMILIES.display.split(","),
        serif: DESIGN_FONT_FAMILIES.heading.split(","),
        heading: DESIGN_FONT_FAMILIES.heading.split(","),
        body: DESIGN_FONT_FAMILIES.body.split(","),
        mono: DESIGN_FONT_FAMILIES.body.split(","),
        "headline-lg": DESIGN_FONT_FAMILIES.heading.split(","),
        "headline-md": DESIGN_FONT_FAMILIES.heading.split(","),
        "headline-sm": DESIGN_FONT_FAMILIES.heading.split(","),
        "body-lg": DESIGN_FONT_FAMILIES.body.split(","),
        "body-md": DESIGN_FONT_FAMILIES.body.split(","),
        "body-sm": DESIGN_FONT_FAMILIES.body.split(","),
        "code-md": DESIGN_FONT_FAMILIES.body.split(","),
        "code-sm": DESIGN_FONT_FAMILIES.body.split(",")
      },
      gridTemplateColumns: {
        layout: "repeat(var(--grid-columns), minmax(0, 1fr))",
        desktop: "repeat(var(--grid-desktop-columns), minmax(0, 1fr))",
        tablet: "repeat(var(--grid-tablet-columns), minmax(0, 1fr))",
        mobile: "repeat(var(--grid-mobile-columns), minmax(0, 1fr))"
      },
      screens: breakpoints
    }
  },
  plugins: []
};


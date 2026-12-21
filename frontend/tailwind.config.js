import {
  DESIGN_COLORS,
  DESIGN_TYPOGRAPHY,
  DESIGN_FONT_WEIGHTS,
  DESIGN_LINE_HEIGHTS,
  DESIGN_LETTER_SPACING,
  DESIGN_FONT_FAMILIES,
  DESIGN_SPACING,
  DESIGN_LAYOUT_SPACING,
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
  Object.entries(DESIGN_BREAKPOINTS).map(([key, value]) => [key, value.replace("px", "")])
);

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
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
      fontSize: prefixKeys("figma", DESIGN_TYPOGRAPHY),
      fontWeight: prefixKeys("figma", DESIGN_FONT_WEIGHTS),
      spacing: {
        ...prefixKeys("figma", DESIGN_SPACING),
        ...DESIGN_LAYOUT_SPACING,
        "space-xl": "48px",
        "space-lg": "24px",
        "space-md": "16px",
        "space-sm": "8px",
        "space-xs": "4px",
        "space-2xl": "64px"
      },
      borderRadius: prefixKeys("figma", DESIGN_BORDER_RADIUS),
      borderWidth: prefixKeys("figma", DESIGN_BORDERS),
      lineHeight: prefixKeys("figma", DESIGN_LINE_HEIGHTS),
      letterSpacing: prefixKeys("figma", DESIGN_LETTER_SPACING),
      zIndex: prefixKeys("figma", DESIGN_Z_INDEX),
      boxShadow: prefixKeys("figma", DESIGN_SHADOWS),
      fontFamily: {
        heading: DESIGN_FONT_FAMILIES.heading.split(","),
        body: DESIGN_FONT_FAMILIES.body.split(","),
        mono: DESIGN_FONT_FAMILIES.mono.split(",")
      },
      screens: breakpoints
    }
  },
  plugins: []
};

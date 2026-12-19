import {
  DESIGN_COLORS,
  DESIGN_FONT_WEIGHTS,
  DESIGN_SHADOWS,
  DESIGN_SPACING,
  DESIGN_TYPOGRAPHY
} from "./src/design-system/foundations/tokens.js";

function prefixKeys(prefix, record) {
  return Object.fromEntries(Object.entries(record).map(([key, value]) => [`${prefix}-${key}`, value]));
}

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
        accent: "var(--accent)",
        mono: DESIGN_COLORS
      },
      fontSize: prefixKeys("mono", DESIGN_TYPOGRAPHY),
      fontWeight: prefixKeys("mono", DESIGN_FONT_WEIGHTS),
      spacing: prefixKeys("mono", DESIGN_SPACING),
      boxShadow: prefixKeys("mono", DESIGN_SHADOWS),
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      }
    }
  },
  plugins: []
};

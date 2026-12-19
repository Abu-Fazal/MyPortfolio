import {
  SUSHI_COLORS,
  SUSHI_FONT_WEIGHTS,
  SUSHI_SHADOWS,
  SUSHI_SPACING,
  SUSHI_TYPOGRAPHY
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
        sushi: SUSHI_COLORS
      },
      fontSize: prefixKeys("sushi", SUSHI_TYPOGRAPHY),
      fontWeight: prefixKeys("sushi", SUSHI_FONT_WEIGHTS),
      spacing: prefixKeys("sushi", SUSHI_SPACING),
      boxShadow: prefixKeys("sushi", SUSHI_SHADOWS),
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      }
    }
  },
  plugins: []
};

/**
 * Portfolio Design System Tokens.
 * Monochrome design system per PRD Section 11.1:
 * Black and white monochrome design, white theme default, light/dark toggle.
 * Responsive from 320px to 4K.
 */

export const DESIGN_ATOMIC_LAYERS = Object.freeze([
  "atoms",
  "molecules",
  "organisms",
  "templates",
  "pages"
]);

/**
 * Monochrome base colors (500 anchor).
 * Coal for dark surfaces/text, Grey for secondary, White for background.
 */
export const DESIGN_BASE_COLORS = Object.freeze({
  coal: "#1C1C1C",
  grey: "#4F4F4F",
  white: "#FFFFFF"
});

/**
 * Monochrome Color Families x 9 Shades (100 lightest -> 900 darkest).
 * Shade 500 is anchored to the base hex value.
 */
export const DESIGN_COLORS = Object.freeze({
  coal: Object.freeze({
    100: "#F2F2F2",
    200: "#D9D9D9",
    300: "#B3B3B3",
    400: "#808080",
    500: "#1C1C1C",
    600: "#171717",
    700: "#121212",
    800: "#0C0C0C",
    900: "#050505"
  }),
  grey: Object.freeze({
    100: "#F4F4F4",
    200: "#DCDCDC",
    300: "#B5B5B5",
    400: "#828282",
    500: "#4F4F4F",
    600: "#404040",
    700: "#313131",
    800: "#222222",
    900: "#141414"
  }),
  white: Object.freeze({
    100: "#FFFFFF",
    200: "#FFFFFF",
    300: "#FFFFFF",
    400: "#FFFFFF",
    500: "#FFFFFF",
    600: "#F5F5F5",
    700: "#EDEDED",
    800: "#E5E5E5",
    900: "#D9D9D9"
  })
});

/**
 * 9-level Typography Scale (100 = 11pt through 900 = 27pt).
 */
export const DESIGN_TYPOGRAPHY = Object.freeze({
  100: "11pt",
  200: "12pt",
  300: "13pt",
  400: "15pt",
  500: "17pt",
  600: "19pt",
  700: "21pt",
  800: "24pt",
  900: "27pt"
});

/**
 * Typography Weights (Regular, Medium, SemiBold).
 */
export const DESIGN_FONT_WEIGHTS = Object.freeze({
  regular: "400",
  medium: "500",
  semibold: "600"
});

/**
 * 6 Named Spacing Tokens.
 */
export const DESIGN_SPACING = Object.freeze({
  nano: "4px",
  mini: "6px",
  small: "8px",
  base: "12px",
  loose: "24px",
  alone: "32px"
});

/**
 * 4 Named Elevation Shadow Levels.
 */
export const DESIGN_SHADOWS = Object.freeze({
  1: "0 2px 6px rgba(28, 28, 28, 0.08)",
  2: "0 4px 12px rgba(28, 28, 28, 0.10)",
  3: "0 8px 20px rgba(28, 28, 28, 0.12)",
  4: "0 12px 28px rgba(28, 28, 28, 0.16)"
});

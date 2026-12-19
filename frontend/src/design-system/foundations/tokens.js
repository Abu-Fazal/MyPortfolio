/**
 * Canonical Zomato Sushi Design System Tokens.
 * Source: https://www.zomato.com/blog/sushi/ & docs/DESIGN_SYSTEM_SUSHI.md
 * Do not modify without updating docs/DESIGN_SYSTEM_SUSHI.md and passing validate-design-system.
 */

export const SUSHI_ATOMIC_LAYERS = Object.freeze([
  "atoms",
  "molecules",
  "organisms",
  "templates",
  "pages"
]);

export const SUSHI_BASE_COLORS = Object.freeze({
  red: "#E23744",
  yellow: "#F8D149",
  blue: "#2781E7",
  teal: "#009999",
  coal: "#1C1C1C",
  grey: "#4F4F4F"
});

/**
 * 6 Sushi Color Families x 9 Shades (100 lightest -> 900 darkest).
 * Shade 500 is anchored to the exact official Sushi base hex value.
 */
export const SUSHI_COLORS = Object.freeze({
  red: Object.freeze({
    100: "#FCEBED",
    200: "#F7C4C8",
    300: "#F1969D",
    400: "#EA6771",
    500: "#E23744",
    600: "#C52935",
    700: "#9E1F29",
    800: "#75161D",
    900: "#4D0E13"
  }),
  yellow: Object.freeze({
    100: "#FEF9E7",
    200: "#FDEFC0",
    300: "#FCE494",
    400: "#FADA6E",
    500: "#F8D149",
    600: "#D9B22B",
    700: "#AB8B1B",
    800: "#7D6511",
    900: "#524109"
  }),
  blue: Object.freeze({
    100: "#E8F2FD",
    200: "#C2DDF9",
    300: "#93C2F5",
    400: "#5EA2EE",
    500: "#2781E7",
    600: "#1967C2",
    700: "#134F96",
    800: "#0D386B",
    900: "#082345"
  }),
  teal: Object.freeze({
    100: "#E5F6F6",
    200: "#B8E7E7",
    300: "#80D4D4",
    400: "#40B9B9",
    500: "#009999",
    600: "#007A7A",
    700: "#005E5E",
    800: "#004242",
    900: "#002929"
  }),
  coal: Object.freeze({
    100: "#E6E6E6",
    200: "#BFBFBF",
    300: "#8C8C8C",
    400: "#4F4F4F",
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
  })
});

/**
 * 9-level Sushi Typography Scale (100 = 11pt through 900 = 27pt).
 */
export const SUSHI_TYPOGRAPHY = Object.freeze({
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
 * 3 Official Sushi Typography Weights (Regular, Medium, SemiBold).
 */
export const SUSHI_FONT_WEIGHTS = Object.freeze({
  regular: "400",
  medium: "500",
  semibold: "600"
});

/**
 * 6 Named Sushi Spacing Tokens.
 */
export const SUSHI_SPACING = Object.freeze({
  nano: "4px",
  mini: "6px",
  small: "8px",
  base: "12px",
  loose: "24px",
  alone: "32px"
});

/**
 * 4 Named Sushi Elevation Shadow Levels (2px, 4px, 8px, 12px).
 */
export const SUSHI_SHADOWS = Object.freeze({
  1: "0 2px 6px rgba(28, 28, 28, 0.08)",
  2: "0 4px 12px rgba(28, 28, 28, 0.10)",
  3: "0 8px 20px rgba(28, 28, 28, 0.12)",
  4: "0 12px 28px rgba(28, 28, 28, 0.16)"
});

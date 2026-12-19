import { create } from "zustand";

export const THEME_STORAGE_KEY = "myportfolio-theme";
export const DEFAULT_THEME = "light";

function getStoredTheme() {
  if (typeof window === "undefined" || !window.localStorage) {
    return DEFAULT_THEME;
  }

  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "dark" || saved === "light" ? saved : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

function persistTheme(theme) {
  if (typeof window !== "undefined" && window.localStorage) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota / privacy mode restrictions.
    }
  }

  if (typeof document !== "undefined" && document.documentElement) {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.dataset.theme = theme;
  }
}

/**
 * Global Light/Dark theme store defaulting to "light" per PRD specification.
 */
export const useThemeStore = create((set, get) => ({
  theme: DEFAULT_THEME,

  initTheme: () => {
    const resolved = getStoredTheme();
    persistTheme(resolved);
    set({ theme: resolved });
    return resolved;
  },

  setTheme: (nextTheme) => {
    const normalized = nextTheme === "dark" ? "dark" : "light";
    persistTheme(normalized);
    set({ theme: normalized });
  },

  toggleTheme: () => {
    const next = get().theme === "dark" ? "light" : "dark";
    persistTheme(next);
    set({ theme: next });
  }
}));

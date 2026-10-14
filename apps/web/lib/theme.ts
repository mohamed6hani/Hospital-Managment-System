export type Theme = "light" | "dark";

// Keep this key in sync with the pre-paint script in pages/_document.tsx.
export const THEME_KEY = "hms_theme_v1";

function isBrowser() {
  return typeof window !== "undefined";
}

function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

export function getStoredTheme(): Theme | null {
  if (!isBrowser()) return null;
  const value = window.localStorage.getItem(THEME_KEY);
  return isTheme(value) ? value : null;
}

export function getSystemTheme(): Theme {
  if (!isBrowser() || typeof window.matchMedia !== "function") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// The theme currently painted on the page. Reads the <html data-theme> the
// pre-paint script set, falling back to storage/system so it is never wrong.
export function getActiveTheme(): Theme {
  if (!isBrowser()) return "light";
  const attr = document.documentElement.getAttribute("data-theme");
  if (isTheme(attr)) return attr;
  return getStoredTheme() ?? getSystemTheme();
}

export function applyTheme(theme: Theme) {
  if (!isBrowser()) return;
  document.documentElement.setAttribute("data-theme", theme);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    // Matches --bg-page for each theme so mobile browser chrome blends in.
    meta.setAttribute("content", theme === "dark" ? "#0c1421" : "#f3f5f8");
  }
}

export function setTheme(theme: Theme) {
  applyTheme(theme);
  if (isBrowser()) {
    window.localStorage.setItem(THEME_KEY, theme);
  }
}

export function toggleTheme(): Theme {
  const next: Theme = getActiveTheme() === "dark" ? "light" : "dark";
  setTheme(next);
  return next;
}

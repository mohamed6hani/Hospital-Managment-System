import { useEffect, useState } from "react";
import type { Theme } from "../lib/theme";
import { getActiveTheme, toggleTheme } from "../lib/theme";

type ThemeToggleProps = {
  className?: string;
};

// Renders a neutral glyph on the server and until mounted, then syncs to the
// real theme in an effect. That keeps the server and first client render
// identical, so there is no hydration mismatch even though the active theme is
// only known in the browser.
export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const [theme, setThemeState] = useState<Theme | null>(null);

  useEffect(() => {
    setThemeState(getActiveTheme());
  }, []);

  const onToggle = () => {
    setThemeState(toggleTheme());
  };

  const isDark = theme === "dark";
  const label =
    theme === null
      ? "Toggle theme"
      : isDark
      ? "Switch to light mode"
      : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`btn-outline theme-toggle ${className}`.trim()}
      aria-label={label}
      title={label}
    >
      <span aria-hidden="true" suppressHydrationWarning>
        {theme === null ? "◐" : isDark ? "☀" : "☾"}
      </span>
    </button>
  );
}

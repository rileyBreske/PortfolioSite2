import { useState } from "react";
import styles from "./ThemeToggle.module.css";

const THEME_COLOR = { dark: "#0b0b0b", light: "#ececec" };

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
  try {
    localStorage.setItem("rb-theme", theme);
  } catch {
    // Private mode: the choice lasts for this page only.
  }
}

/** Switches between the dark (default) and light themes. */
function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "dark");
  const next = theme === "dark" ? "light" : "dark";
  const label = theme === "dark" ? "Dark" : "Light";

  const toggle = () => {
    const change = () => {
      applyTheme(next);
      setTheme(next);
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduce) document.startViewTransition(change);
    else change();
  };

  return (
    <button type="button" className={styles.toggle} onClick={toggle} aria-label={`${label} theme, switch to ${next}`}>
      <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
        {theme === "dark" ? (
          <path d="M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
          </>
        )}
      </svg>
    </button>
  );
}

export default ThemeToggle;

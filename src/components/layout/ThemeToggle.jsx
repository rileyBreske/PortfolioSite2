import { useState } from "react";
import styles from "./ThemeToggle.module.css";

const THEME_COLOR = { dark: "#131412", light: "#EEECE5" };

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
      <span className={styles.swatch} data-theme={theme} aria-hidden="true" />
      <span className={styles.text}>{label}</span>
    </button>
  );
}

export default ThemeToggle;

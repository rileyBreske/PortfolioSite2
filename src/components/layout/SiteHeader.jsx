import { useEffect, useState } from "react";
import { site } from "../../content/site";
import RBMark from "./RBMark";
import ThemeToggle from "./ThemeToggle";
import styles from "./SiteHeader.module.css";

/**
 * Which homepage section is being read. State only changes at the boundaries,
 * not on every scroll event.
 */
function useSection(home) {
  const [section, setSection] = useState(null);

  useEffect(() => {
    if (!home) return;
    const top = (id) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
    const update = () => {
      const line = window.innerHeight * 0.4;
      // #work holds only the two featured projects; the smaller ones follow it.
      const current = top("contact") < line ? null : top("about") < line ? "about" : top("work") < line ? "work" : null;
      setSection(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);

  return section;
}

/** The floating glass navigation, shared by every page. */
function SiteHeader({ current }) {
  const home = current === "home";
  const section = useSection(home);
  // On a case study "Work" is the parent of the page being read.
  const active = home ? section : current;

  return (
    <header className={styles.header} data-home={home || undefined}>
      <nav className={styles.nav} aria-label="Primary">
        <a className={styles.home} href={home ? "#top" : "/"} aria-label="Riley Breske, home">
          <RBMark className={styles.mark} />
        </a>
        <span className={styles.divider} aria-hidden="true" />
        <ul className={styles.links}>
          <li>
            <a href="/#work" aria-current={active === "work" ? "true" : undefined}>
              Work
            </a>
          </li>
          <li>
            <a href="/#about" aria-current={active === "about" ? "true" : undefined}>
              About
            </a>
          </li>
          <li>
            <a href={site.resume} target="_blank" rel="noopener">
              Résumé
              <span className="visually-hidden"> (PDF, opens in a new tab)</span>
            </a>
          </li>
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  );
}

export default SiteHeader;

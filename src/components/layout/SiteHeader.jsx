import { site } from "../../content/site";
import ThemeToggle from "./ThemeToggle";
import styles from "./SiteHeader.module.css";

function SiteHeader({ current }) {
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <a className={styles.wordmark} href="/" aria-current={current === "home" ? "page" : undefined}>
          Riley Breske
        </a>
        <nav aria-label="Primary">
          <ul className={styles.nav}>
            <li>
              <a href="/#work" aria-current={current === "work" ? "page" : undefined}>
                Work
              </a>
            </li>
            <li>
              <a href="/#about">About</a>
            </li>
            <li>
              <a href={site.resume} target="_blank" rel="noopener">
                Résumé<span aria-hidden="true"> ↗</span>
                <span className="visually-hidden"> (PDF, opens in a new tab)</span>
              </a>
            </li>
            <li>
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default SiteHeader;

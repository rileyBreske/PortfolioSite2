import { site } from "../../content/site";
import CopyEmail from "./CopyEmail";
import styles from "./SiteFooter.module.css";

/** Contact links and colophon, shared by every page. */
function SiteFooter() {
  return (
    <footer id="contact" className={styles.footer} aria-labelledby="contact-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="contact-title">Contact</h2>
        </div>
        <div className={`grid ${styles.body}`}>
          <p className={`meta ${styles.note}`}>Email is the best way to reach me</p>
          <div className={styles.main}>
            <a className={styles.email} href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <div className={styles.copy}>
              <CopyEmail email={site.email} />
            </div>
            <ul className={`actions ${styles.links}`}>
              <li>
                <a className="action" href={site.links.github} target="_blank" rel="noopener">
                  GitHub <span className="arrow" data-dir="out" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a className="action" href={site.links.linkedin} target="_blank" rel="noopener">
                  LinkedIn <span className="arrow" data-dir="out" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a className="action" href={site.resume} target="_blank" rel="noopener">
                  Résumé <span className="visually-hidden">(PDF)</span>
                  <span className="arrow" data-dir="out" aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className={`meta ${styles.colophon}`}>
          <span>© {new Date().getFullYear()} Riley Breske</span>
          <span>{site.location}</span>
          <span>Set in Space Grotesk and IBM Plex</span>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;

import Decode from "../media/Decode";
import { site } from "../../content/site";
import CopyEmail from "./CopyEmail";
import styles from "./SiteFooter.module.css";

/** Contact links and colophon, shared by every page. */
function SiteFooter() {
  const [user, domain] = site.email.split("@");
  return (
    <footer id="contact" className={styles.footer} aria-labelledby="contact-title">
      <div className="wrap">
        <Decode as="h2" id="contact-title" className="section-title">
          Contact
        </Decode>
        <a className={styles.email} href={`mailto:${site.email}`}>
          <Decode>
            {user}
            <span className={styles.domain}>@{domain}</span>
          </Decode>
        </a>
        <div className={styles.row}>
          <CopyEmail email={site.email} />
          <ul className={styles.links}>
            <li>
              <a href={site.links.github} target="_blank" rel="noopener">
                GitHub <span aria-hidden="true">↗</span>
                <span className="visually-hidden">(opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={site.links.linkedin} target="_blank" rel="noopener">
                LinkedIn <span aria-hidden="true">↗</span>
                <span className="visually-hidden">(opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={site.resume} target="_blank" rel="noopener">
                Résumé <span aria-hidden="true">↗</span>
                <span className="visually-hidden">(PDF, opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
        <div className={styles.colophon}>
          <span>© {new Date().getFullYear()} Riley Breske · {site.location}</span>
          <span>Set in Space Grotesk and IBM Plex</span>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;

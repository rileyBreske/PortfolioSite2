import Picture from "../media/Picture";
import Reveal from "../media/Reveal";
import styles from "./WorkList.module.css";

/** Secondary projects as full-width rows divided by rules, not cards. */
function WorkList({ projects }) {
  return (
    <ul className={styles.list}>
      {projects.map((p) => (
        <li key={p.slug} className={`grid ${styles.row} ${p.link ? styles.linked : ""}`}>
          <p className={`meta ${styles.when}`}>
            <span>{p.years}</span>
            <span>{p.kind}</span>
          </p>
          <div className={styles.text}>
            <h3 className={styles.title}>
              {p.link ? (
                <a href={p.link} target="_blank" rel="noopener" className={styles.cover}>
                  {p.title}
                  <span className={styles.arrow} aria-hidden="true">
                    ↗
                  </span>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              ) : (
                p.title
              )}
            </h3>
            <p className={styles.summary}>{p.summary}</p>
            <p className={`meta ${styles.stack}`}>{p.stack.join(" · ")}</p>
          </div>
          <Reveal className={styles.thumb}>
            <Picture name={p.image.name} alt={p.image.alt} sizes="(max-width: 800px) 92vw, 30vw" />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export default WorkList;

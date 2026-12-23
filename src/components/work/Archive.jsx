import styles from "./Archive.module.css";

/** Academic work: a compact index with links to the written reports. */
function Archive({ items }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.slug} className={`grid ${styles.row}`}>
          <span className={`meta ${styles.year}`}>{item.years}</span>
          <div className={styles.text}>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.summary}>{item.summary}</p>
          </div>
          <span className={`meta ${styles.method}`}>{item.method}</span>
          <a className={`link ${styles.report}`} href={item.report} target="_blank" rel="noopener">
            Report<span className="visually-hidden">: {item.title} (PDF, opens in a new tab)</span>
            <span aria-hidden="true"> ↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default Archive;

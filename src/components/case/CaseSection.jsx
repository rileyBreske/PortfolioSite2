import styles from "./CaseSection.module.css";

/**
 * One chapter of a case study. On wide screens the section name sits in a
 * narrow column that stays in view while its text scrolls past.
 */
function CaseSection({ id, title, wide = false, children }) {
  return (
    <section id={id} className={`wrap ${styles.section}`} aria-labelledby={`${id}-title`}>
      <div className={`grid ${styles.grid}`}>
        <h2 id={`${id}-title`} className={styles.label}>
          {title}
        </h2>
        <div className={wide ? styles.bodyWide : styles.body}>{children}</div>
      </div>
    </section>
  );
}

export default CaseSection;

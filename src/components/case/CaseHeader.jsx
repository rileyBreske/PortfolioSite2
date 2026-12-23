import styles from "./CaseHeader.module.css";

/** Case-study title block: title, summary and a row of project metadata. */
function CaseHeader({ project, meta }) {
  return (
    <header className={`wrap ${styles.header}`}>
      <a className={`meta ${styles.back}`} href="/#work">
        <span aria-hidden="true">← </span>All work
      </a>
      <p className={`meta ${styles.kind}`}>
        <span className="pulse" aria-hidden="true" />
        {project.kind} · Case study
      </p>
      <h1 className={styles.title}>{project.title}</h1>
      <p className={`lede ${styles.summary}`}>{project.summary}</p>
      <dl className={styles.meta}>
        {meta.map((item) => (
          <div key={item.label}>
            <dt className="meta">{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

export default CaseHeader;

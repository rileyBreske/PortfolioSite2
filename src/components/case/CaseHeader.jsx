import Decode from "../media/Decode";
import ProjectName from "../work/ProjectName";
import styles from "./CaseHeader.module.css";

/** Case-study title block: title, summary and a row of project metadata. */
function CaseHeader({ project, meta }) {
  return (
    <header className={`wrap ${styles.header}`}>
      <a className={`meta ${styles.back}`} href="/#work">
        <span aria-hidden="true">← </span>All work
      </a>
      <Decode as="p" className={`meta ${styles.kind}`}>
        {project.kind} · Case study
      </Decode>
      <Decode as="h1" className={styles.title}>
        <ProjectName project={project} />
      </Decode>
      <p className={`lede ${styles.summary}`}>{project.summary}</p>
      <dl className={styles.meta}>
        {meta.map((item) => (
          <div key={item.label}>
            <Decode as="dt" className="meta">
              {item.label}
            </Decode>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

export default CaseHeader;

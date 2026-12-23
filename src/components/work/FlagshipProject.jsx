import CountUp from "../media/CountUp";
import styles from "./FlagshipProject.module.css";

/**
 * A flagship project on the home page: a spec column of metadata beside a
 * large title and summary, then a project-specific media composition.
 * `flip` mirrors the layout so consecutive flagships alternate.
 */
function FlagshipProject({ project, flip = false, actions, children }) {
  const titleId = `${project.slug}-title`;
  return (
    <article
      className={`${styles.project} ${flip ? styles.flip : ""}`}
      aria-labelledby={titleId}
      style={{ "--tint": project.tint }}
    >
      <div className={`grid ${styles.head}`}>
        <div className={styles.intro}>
          <p className={`meta ${styles.kind}`}>{project.kind}</p>
          <h3 id={titleId} className={styles.title}>
            {project.title}
          </h3>
          <p className={`lede ${styles.summary}`}>{project.summary}</p>
          {project.story && <p className={`prose ${styles.story}`}>{project.story}</p>}
          <div className={`actions ${styles.actions}`}>{actions}</div>
        </div>
        <dl className={styles.spec}>
          <div>
            <dt className="meta">Status</dt>
            <dd>
              <span className="pulse" aria-hidden="true" />
              {project.status}
            </dd>
          </div>
          <div>
            <dt className="meta">Year</dt>
            <dd>{project.years}</dd>
          </div>
          <div>
            <dt className="meta">Role</dt>
            <dd>{project.role}</dd>
          </div>
          {project.facts?.map((fact) => (
            <div key={fact.label}>
              <dt className="meta">{fact.label}</dt>
              <dd className={styles.fact}>
                <CountUp value={fact.value} />
              </dd>
            </div>
          ))}
          <div>
            <dt className="meta">Stack</dt>
            <dd>{project.stack.join(" · ")}</dd>
          </div>
        </dl>
      </div>
      <div className={styles.media}>{children}</div>
      {project.disclosure && <p className={`meta ${styles.disclosure}`}>{project.disclosure}</p>}
    </article>
  );
}

export default FlagshipProject;

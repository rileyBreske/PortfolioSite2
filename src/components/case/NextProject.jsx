import Decode from "../media/Decode";
import ProjectName from "../work/ProjectName";
import styles from "./NextProject.module.css";

/** The closing link from one case study to the next. */
function NextProject({ project }) {
  return (
    <nav className={`wrap ${styles.next}`} aria-label="Next case study">
      <a href={project.caseStudy} className={styles.link}>
        <span className="meta">Next case study</span>
        <span className={styles.title}>
          <Decode>
            <ProjectName project={project} />
          </Decode>
          <span className={styles.arrow} aria-hidden="true">
            →
          </span>
        </span>
        <span className={styles.kind}>{project.kind}</span>
      </a>
    </nav>
  );
}

export default NextProject;

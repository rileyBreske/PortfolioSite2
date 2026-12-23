import styles from "./ArchDiagram.module.css";

/**
 * A typeset system diagram: the request path as a sequence of nodes, and the
 * services it talks to underneath. Plain HTML, readable by screen readers.
 */
function ArchDiagram({ label, path, services }) {
  return (
    <figure className={styles.diagram} aria-label={label}>
      <ol className={styles.path}>
        {path.map((node) => (
          <li key={node.name} className={styles.node}>
            <span className={styles.name}>{node.name}</span>
            <span className={styles.note}>{node.note}</span>
          </li>
        ))}
      </ol>
      {services?.length > 0 && (
        <ul className={styles.services}>
          {services.map((s) => (
            <li key={s.name}>
              <span className="meta">{s.role}</span>
              <span className={styles.serviceName}>{s.name}</span>
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}

export default ArchDiagram;

import styles from "./NotFound.module.css";

function NotFound() {
  return (
    <section className={`wrap ${styles.page}`} aria-labelledby="nf-title">
      <p className="meta">404</p>
      <h1 id="nf-title" className={styles.title}>
        Page not found
      </h1>
      <p className={`prose ${styles.text}`}>This page doesn’t exist, or it has moved.</p>
      <div className="actions">
        <a className="action" href="/">
          Back to the home page <span className="arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

export default NotFound;

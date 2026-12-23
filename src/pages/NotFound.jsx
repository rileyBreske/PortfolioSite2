import styles from "./NotFound.module.css";

function NotFound() {
  return (
    <section className={`wrap ${styles.page}`} aria-labelledby="nf-title">
      <p className="meta">404</p>
      <h1 id="nf-title" className={styles.title}>
        Nothing here.
      </h1>
      <p className={`prose ${styles.text}`}>The page you were looking for has moved or never existed.</p>
      <div className="actions">
        <a className="action" href="/">
          Back to the work <span className="arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

export default NotFound;

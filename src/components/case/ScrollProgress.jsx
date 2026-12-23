import styles from "./ScrollProgress.module.css";

/**
 * A thin bar along the top of the window that fills as the page is read.
 * Pure CSS (scroll-driven animation); browsers without support show nothing.
 */
function ScrollProgress() {
  return <div className={styles.bar} aria-hidden="true" />;
}

export default ScrollProgress;

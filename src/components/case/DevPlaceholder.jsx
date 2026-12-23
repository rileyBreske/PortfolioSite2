import styles from "./DevPlaceholder.module.css";

/**
 * Marks where a real screenshot will go. Shown only in development
 * (`npm run dev`); production builds render nothing, so the page ships as an
 * intentional text-only composition until genuine assets exist.
 */
function DevPlaceholder({ shot }) {
  if (!import.meta.env.DEV) return null;
  return (
    <div className={styles.box} role="note">
      <span className="meta">Dev only · screenshot needed</span>
      <span>{shot}</span>
    </div>
  );
}

export default DevPlaceholder;

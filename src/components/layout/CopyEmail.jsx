import { useEffect, useState } from "react";
import styles from "./CopyEmail.module.css";

/** Copies the email address, with a short confirmation read out to screen readers. */
function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  if (typeof navigator === "undefined" || !navigator.clipboard) return null;

  return (
    <button
      type="button"
      className={`meta ${styles.button}`}
      data-copied={copied || undefined}
      onClick={() => navigator.clipboard.writeText(email).then(() => setCopied(true), () => {})}
    >
      <span className={styles.label}>{copied ? "Copied" : "Copy email"}</span>
      <span className="visually-hidden" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </button>
  );
}

export default CopyEmail;

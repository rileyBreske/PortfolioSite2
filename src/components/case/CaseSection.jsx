import { useEffect, useRef } from "react";
import Decode from "../media/Decode";
import styles from "./CaseSection.module.css";

/**
 * One chapter of a case study. On wide screens the section name sits in a
 * narrow column that stays in view while its text scrolls past, and brightens
 * while it is the section being read.
 */
function CaseSection({ id, title, wide = false, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.dataset.active = "";
        else delete el.dataset.active;
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id={id} className={`wrap ${styles.section}`} aria-labelledby={`${id}-title`}>
      <div className={`grid ${styles.grid}`}>
        <Decode as="h2" id={`${id}-title`} className={`section-title ${styles.label}`}>
          {title}
        </Decode>
        <div className={wide ? styles.bodyWide : styles.body}>{children}</div>
      </div>
    </section>
  );
}

export default CaseSection;

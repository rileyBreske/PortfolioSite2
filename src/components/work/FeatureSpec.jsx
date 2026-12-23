import Reveal from "../media/Reveal";
import styles from "./FeatureSpec.module.css";

/**
 * A project told in type: its core workflows as a set list. Used where real
 * screenshots aren't available yet, instead of placeholder imagery.
 */
function FeatureSpec({ features, label, stacked = false }) {
  return (
    <div className={`${styles.panel} ${stacked ? styles.stacked : ""}`}>
      <ul className={styles.list} aria-label={label}>
        {features.map((feature, i) => (
          <Reveal as="li" key={feature.name} className={styles.item} delay={i * 40}>
            <span className={styles.name}>{feature.name}</span>
            <span className={styles.text}>{feature.text}</span>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

export default FeatureSpec;

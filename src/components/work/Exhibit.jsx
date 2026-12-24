import Decode from "../media/Decode";
import Reveal from "../media/Reveal";
import styles from "./Exhibit.module.css";

/**
 * A product image presented as an exhibit: thin crop marks at the corners and
 * a small figure label, so screenshots read as pictures, not live windows.
 */
function Exhibit({ number, caption, className = "", children }) {
  return (
    <Reveal as="figure" className={`${styles.exhibit} ${className}`}>
      <figcaption className={styles.fig}>
        <Decode>
          <b>fig. {number}</b>
          {caption}
        </Decode>
      </figcaption>
      {children}
      <span className={styles.crop} aria-hidden="true" />
    </Reveal>
  );
}

export default Exhibit;

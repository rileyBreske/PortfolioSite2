import Picture from "../media/Picture";
import Reveal from "../media/Reveal";
import Tilt from "../media/Tilt";
import styles from "./ProductShot.module.css";

/**
 * A desktop screen and its phone counterpart, side by side on a surface and
 * bottom-aligned. On phones the desktop shot comes first, full width, with
 * the phone screen beneath it.
 */
function ProductShot({ desktop, phone }) {
  return (
    <div className={styles.panel}>
      <Reveal as="figure" className={styles.desktop}>
        <Tilt max={3}>
          <Picture name={desktop.name} alt={desktop.alt} sizes="(max-width: 860px) 100vw, 70vw" />
        </Tilt>
        <figcaption className="meta">{desktop.caption}</figcaption>
      </Reveal>
      {phone && (
        <Reveal as="figure" className={styles.phone} delay={120}>
          <Tilt>
            <Picture name={phone.name} alt={phone.alt} sizes="(max-width: 860px) 60vw, 18vw" />
          </Tilt>
          <figcaption className="meta">{phone.caption}</figcaption>
        </Reveal>
      )}
    </div>
  );
}

export default ProductShot;

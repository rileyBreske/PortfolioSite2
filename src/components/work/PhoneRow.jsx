import Picture from "../media/Picture";
import Reveal from "../media/Reveal";
import Tilt from "../media/Tilt";
import styles from "./PhoneRow.module.css";

/**
 * Phone screenshots laid flat on a surface. Desktop: a staggered row.
 * Phones: a horizontal strip, swiped one screen at a time.
 */
function PhoneRow({ screens, label }) {
  return (
    <div className={styles.panel}>
      <ul className={styles.row} tabIndex={0} aria-label={label} style={{ "--count": screens.length }}>
        {screens.map((screen, i) => (
          <Reveal as="li" key={screen.name} className={styles.item} delay={i * 70}>
            <figure>
              <Tilt>
                <Picture
                name={screen.name}
                alt={screen.alt}
                sizes="(max-width: 700px) 64vw, (max-width: 1400px) 17vw, 240px"
                className={styles.screen}
              />
              </Tilt>
              <figcaption className="meta">{screen.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

export default PhoneRow;

import Decode from "../media/Decode";
import Picture from "../media/Picture";
import Reveal from "../media/Reveal";
import styles from "./Decisions.module.css";

/**
 * Design decisions, each with its reasoning and (optionally) the screen it
 * produced. Screens alternate sides on wide layouts.
 */
function Decisions({ items }) {
  return (
    <ol className={styles.list}>
      {items.map((item) => (
        <li key={item.title} className={`${styles.item} ${item.screen ? "" : styles.textOnly}`}>
          <div className={styles.text}>
            <Decode as="h3" className={styles.title}>
              {item.title}
            </Decode>
            <p>{item.text}</p>
          </div>
          {item.screen && (
            <Reveal as="figure" className={styles.figure}>
              <Picture name={item.screen.name} alt={item.screen.alt} sizes="200px" className="lift" />
            </Reveal>
          )}
        </li>
      ))}
    </ol>
  );
}

export default Decisions;

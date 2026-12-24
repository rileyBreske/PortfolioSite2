import Decode from "../media/Decode";
import styles from "./Prose.module.css";

/** The opening statement of a section: larger, in the primary text colour. */
export function Lead({ children }) {
  return <p className={styles.lead}>{children}</p>;
}

/** Body copy for case studies: paragraphs and term/description lists. */
export function Prose({ children }) {
  return <div className={`prose ${styles.prose}`}>{children}</div>;
}

/** A list of named points: the name in display type, the detail beside it. */
export function Points({ items }) {
  return (
    <dl className={styles.points}>
      {items.map((item) => (
        <div key={item.name}>
          <Decode as="dt">{item.name}</Decode>
          <dd>{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}

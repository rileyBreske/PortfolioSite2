import styles from "./StackTicker.module.css";

const tools = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "SQLite",
  "Cloudflare Workers",
  "Drizzle ORM",
  "Python",
  "Java",
  "C/C++",
  "R",
];

/**
 * A slow, endless band of the tools I work in. The list is read once by
 * screen readers; the moving copy is decorative. Pauses on hover.
 */
function StackTicker() {
  const run = (hidden) => (
    <ul className={styles.run} aria-hidden={hidden || undefined}>
      {tools.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
  return (
    <div className={styles.ticker}>
      <p className="visually-hidden">Tools I work in: {tools.join(", ")}</p>
      <div className={styles.track} aria-hidden="true">
        {run(true)}
        {run(true)}
      </div>
    </div>
  );
}

export default StackTicker;

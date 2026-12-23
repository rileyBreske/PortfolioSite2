import styles from "./Home.module.css";

const facts = [
  { label: "Studying", value: "B.S. Computer Science, Auburn" },
  { label: "Working", value: "Service technician, Landmark Aquatic" },
  { label: "Lifting", value: "Team USA · 2× national champion" },
  { label: "Tools", value: "TypeScript, React, Next.js, Postgres" },
];

function About() {
  return (
    <section id="about" className={`wrap ${styles.section}`} aria-labelledby="about-title">
      <div className={styles.head}>
        <h2 id="about-title">About</h2>
      </div>
      <div className={styles.about}>
        <p className={styles.lead}>I’m studying computer science at Auburn and building software people use every day.</p>
        <div className={styles.aboutBody}>
          <p>
            Most of my work is full-stack product development, from the data model to the last detail of the interface. I
            also work as a service technician at Landmark Aquatic, maintaining commercial equipment.
          </p>
          <p>
            Before all of this I spent nine years in Olympic weightlifting, competed for Team USA, and won two national
            titles and an international medal. I’m interested in automation, good tools and design that respects the
            person using it.
          </p>
        </div>
        <dl className={styles.facts}>
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default About;

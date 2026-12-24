import Decode from "../../components/media/Decode";
import Picture from "../../components/media/Picture";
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
      <div className={styles.about}>
        <Decode as="h2" id="about-title" className="section-title">
          About
        </Decode>
        <Decode as="p" className={styles.lead}>
          I’m studying computer science at Auburn and building software people use every day.
        </Decode>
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
              <Decode as="dt">{f.label}</Decode>
              <Decode as="dd">{f.value}</Decode>
            </div>
          ))}
        </dl>
        <Picture
          name="portrait-cutout"
          alt="Riley Breske in a worn cap and dark hoodie, looking up and away from the camera"
          sizes="(max-width: 1024px) 100vw, 640px"
          className={styles.photo}
        />
      </div>
    </section>
  );
}

export default About;

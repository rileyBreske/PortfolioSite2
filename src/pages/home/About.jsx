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
          I’m finishing a CS degree at Auburn and I fix commercial pools for a living.
        </Decode>
        <div className={styles.aboutBody}>
          <p>
            Most of what I build is full-stack web apps, usually Next.js and Postgres. My day job is service tech at
            Landmark Aquatic, where I work on chemical controllers, pumps and control boards across four states. Pool
            Shark came out of doing that kind of work and watching the paperwork pile up.
          </p>
          <p>
            I’ve also spent nine years in Olympic weightlifting. I’ve competed for Team USA, won two national titles
            and medaled internationally.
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

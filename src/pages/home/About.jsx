import Picture from "../../components/media/Picture";
import Reveal from "../../components/media/Reveal";
import { site } from "../../content/site";
import styles from "./About.module.css";

const facts = [
  { label: "Based in", value: site.location },
  { label: "Studying", value: "B.S. Computer Science, Auburn University (in progress)" },
  { label: "Working", value: "Commercial aquatic technician, Landmark Aquatic" },
  { label: "Competed", value: "Team USA weightlifting · 2× national champion · International medalist" },
  {
    label: "Works in",
    value: "TypeScript, React, Next.js, Node.js, PostgreSQL, SQLite, Cloudflare Workers, Python, Java, C/C++, R",
  },
];

function About() {
  return (
    <section id="about" className={`wrap ${styles.about}`} aria-labelledby="about-title">
      <div className="section-head">
        <h2 id="about-title">About</h2>
      </div>
      <div className={`grid ${styles.body}`}>
        <Reveal className={styles.portrait}>
          <Picture
            name="portrait"
            alt="Black-and-white portrait of Riley Breske in a cap and hoodie against a concrete wall"
            sizes="(max-width: 900px) 70vw, 30vw"
          />
        </Reveal>
        <div className={styles.text}>
          <p className={styles.statement}>I study computer science and maintain commercial pools.</p>
          <div className={`prose ${styles.prose}`}>
            <p>
              I competed in weightlifting for nine years, including time on Team USA, and won two national titles and
              an international medal. Training taught me to pick a few things that matter, track them honestly and
              improve them a little at a time. I work the same way now.
            </p>
            <p>
              I’m working toward a B.S. in Computer Science at Auburn University while working as a commercial
              aquatic technician at Landmark Aquatic, where I service pools and their equipment. That job shows me
              how field crews actually work: on their phones, between stops, often without signal.
            </p>
            <p>
              Pool Shark came out of problems I saw on the job. RosterBoss started with a guild that needed a better
              way to plan. I’m most interested in product work, automation and software that supports physical
              operations.
            </p>
          </div>
          <dl className={styles.facts}>
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="meta">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default About;

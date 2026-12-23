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
          <p className={styles.statement}>I build for the work that happens away from a desk.</p>
          <div className={`prose ${styles.prose}`}>
            <p>
              Before software, there was weightlifting. I spent nine years competing, including time on Team USA, and
              came away with two national titles, an international medal and a habit I still rely on: decide what
              matters, measure it honestly, and get a little better every session.
            </p>
            <p>
              I’m finishing my Bachelor of Computer Science at Auburn University and working as a commercial
              aquatic technician at Landmark Aquatic, keeping pools and their equipment running. That work keeps me
              close to the people software tends to forget: crews on the road, owners juggling schedules, and systems
              that have to work in the sun with no signal.
            </p>
            <p>
              It’s also where my projects start. Pool Shark came from a problem I knew from inside the
              industry. RosterBoss started with a guild that needed a better way to plan its raids. What interests me
              most is product development, automation, and the place where software meets real-world infrastructure.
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

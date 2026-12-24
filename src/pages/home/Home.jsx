import Decode from "../../components/media/Decode";
import { archive, poolShark, rosterBoss, secondary } from "../../content/projects";
import Exhibit from "../../components/work/Exhibit";
import Picture from "../../components/media/Picture";
import ProjectName from "../../components/work/ProjectName";
import About from "./About";
import Hero from "./Hero";
import styles from "./Home.module.css";

const [clock, route, pool] = poolShark.media;

/** One-line descriptions for the homepage; the case studies carry the detail. */
const blurbs = {
  profilerv2: "Daily readiness check-ins for Olympic weightlifters. Demo with sample data.",
  rosterrecap: "Every fantasy football league you’re in, on one page. Demo with sample data.",
  "mash-elite": "Freelance redesign of a strength coaching company’s online store and checkout.",
};

/** Newest first. */
const smaller = [...secondary].sort((a, b) => b.years.localeCompare(a.years));

const poolSharkNotes = ["One tap to clock in", "Opens with no signal"];

function Arrow({ dir = "right" }) {
  const glyph = { right: "→", down: "↓", out: "↗" }[dir];
  return (
    <span className={`arrow ${styles.arrow}`} data-dir={dir} aria-hidden="true">
      {glyph}
    </span>
  );
}

function Home() {
  const [ps, rb] = [poolShark, rosterBoss];

  return (
    <>
      <Hero />

      <div id="work" className={styles.work}>
        <header className={`wrap ${styles.workHead}`}>
          <Decode as="h2" className="section-title">
            Selected work
          </Decode>
          <p>
            Web apps, mostly, built from the database up.{" "}
            <strong>The first two have real users right now: a pool service crew and a gaming guild.</strong>
          </p>
        </header>

        <article className={`${styles.stage} ${styles.ps}`} aria-labelledby="ps-title">
          <div className={`wrap ${styles.psGrid}`}>
            <div className={styles.psText}>
              <Decode as="p" className={styles.kind}>
                Field operations · installable web app
              </Decode>
              <Decode as="h3" id="ps-title" className={styles.title}>
                <ProjectName project={ps} />
              </Decode>
              <p className={styles.summary}>
                A pool service company in Florida uses this every day. The owner and four techs clock in, pull up their
                route, send service reports and flag broken equipment from their phones.
              </p>
              <ul className={styles.tags} aria-label="Built with">
                {["Next.js", "Cloudflare Workers", "D1", "Offline-ready"].map((t) => (
                  <Decode as="li" key={t}>
                    {t}
                  </Decode>
                ))}
              </ul>
              <div className={`actions ${styles.actions}`}>
                <a className="action" href={ps.caseStudy}>
                  Read the case study<span className="visually-hidden">: Pool Shark</span> <Arrow />
                </a>
              </div>
            </div>

            <Exhibit number={1} caption="Pool Shark, technician home · demo data" className={styles.psStage}>
              <div className={styles.hand}>
                <Picture name={route.name} alt={route.alt} className={`${styles.back} ${styles.left}`} sizes="164px" />
                <Picture name={pool.name} alt={pool.alt} className={`${styles.back} ${styles.right}`} sizes="164px" />
                <Picture name={clock.name} alt={clock.alt} className={styles.front} sizes="212px" />
              </div>
              <ul className={styles.notes}>
                {poolSharkNotes.map((note) => (
                  <Decode as="li" key={note}>
                    {note}
                  </Decode>
                ))}
              </ul>
            </Exhibit>
          </div>
        </article>

        <article className={`${styles.stage} ${styles.rb}`} aria-labelledby="rb-title">
          <div className={`wrap ${styles.rbGrid}`}>
            <div className={styles.rbText}>
              <Decode as="p" className={styles.kind}>
                Guild planning · live at rosterboss.io
              </Decode>
              <Decode as="h3" id="rb-title" className={styles.title}>
                <ProjectName project={rb} />
              </Decode>
              <p className={styles.summary}>
                Guild officers use it to put together raid groups. It pulls the roster from the game, lets them drag
                players into groups, and posts the final lineup to Discord. I built it with one guild testing it
                along the way and another developer helping out.
              </p>
              <div className={`actions ${styles.actions}`}>
                <a className="action" href={rb.caseStudy}>
                  Read the case study<span className="visually-hidden">: RosterBoss</span> <Arrow />
                </a>
                <a className="action" href={rb.live} target="_blank" rel="noopener">
                  rosterboss.io<span className="visually-hidden"> (opens in a new tab)</span> <Arrow dir="out" />
                </a>
              </div>
            </div>

            <Exhibit number={2} caption="RosterBoss raid planner, desktop and phone · demo guild" className={styles.rbStage}>
              <Picture name={rb.media.desktop.name} alt={rb.media.desktop.alt} className={styles.desk} sizes="(max-width: 1024px) 86vw, 800px" />
              <Picture name={rb.media.phone.name} alt={rb.media.phone.alt} className={styles.rbPhone} sizes="(max-width: 640px) 30vw, 180px" />
            </Exhibit>
          </div>
        </article>
      </div>

      <section className={`wrap ${styles.section}`} aria-labelledby="more-title">
        <div className={styles.more}>
          <Decode as="h2" id="more-title" className="section-title">
            More projects
          </Decode>
          <ul className={styles.rows}>
            {smaller.map((p) => {
              const row = (
                <>
                  <h3>
                    <Decode>{p.title}</Decode>
                  </h3>
                  <p>{blurbs[p.slug]}</p>
                  <Decode className={styles.years}>{p.years}</Decode>
                  {p.link && <Arrow dir="out" />}
                  <span className={styles.preview} aria-hidden="true">
                    <Picture name={p.image.name} alt="" sizes="260px" />
                  </span>
                </>
              );
              return (
                <li key={p.slug}>
                  {p.link ? (
                    <a className={styles.row} href={p.link} target="_blank" rel="noopener">
                      {row}
                      <span className="visually-hidden">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <div className={styles.row}>{row}</div>
                  )}
                </li>
              );
            })}
            <li className={styles.row}>
              <h3>
                <Decode>Coursework</Decode>
              </h3>
              <p>
                In R:{" "}
                <a className="link" href={archive[0].report} target="_blank" rel="noopener">
                  airline delay analysis<span className="visually-hidden"> (PDF)</span>
                </a>{" "}
                and{" "}
                <a className="link" href={archive[1].report} target="_blank" rel="noopener">
                  party classification with random forests<span className="visually-hidden"> (PDF)</span>
                </a>
                .
              </p>
              <Decode className={styles.years}>{archive[0].years}</Decode>
            </li>
          </ul>
        </div>
      </section>

      <About />
    </>
  );
}

export default Home;

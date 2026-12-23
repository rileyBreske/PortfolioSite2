import { archive, poolShark, rosterBoss, secondary } from "../../content/projects";
import { site } from "../../content/site";
import Exhibit from "../../components/work/Exhibit";
import Picture from "../../components/media/Picture";
import Sparkles from "../../components/media/Sparkles";
import About from "./About";
import styles from "./Home.module.css";

const [clock, route, pool] = poolShark.media;

/** One-line descriptions for the homepage; the case studies carry the detail. */
const blurbs = {
  profilerv2: "Daily readiness check-ins for athletes, with team views for coaches.",
  rosterrecap: "A fantasy football companion synced with the Sleeper API.",
  "mash-elite": "A redesigned storefront and checkout for a strength coaching company.",
};

const poolSharkNotes = ["One tap to clock in", "Opens with no signal"];

function Arrow({ dir = "right" }) {
  const glyph = { right: "→", down: "↓", out: "↗" }[dir];
  return (
    <span className={styles.arrow} data-dir={dir} aria-hidden="true">
      {glyph}
    </span>
  );
}

function Home() {
  const [ps, rb] = [poolShark, rosterBoss];

  return (
    <>
      {/* Atmosphere: warm light and drifting sparkles behind the header and hero; grain over the page. */}
      <div className={styles.atmosphere} aria-hidden="true">
        <Sparkles className={styles.sparkles} count={46} />
      </div>
      <div className={styles.grain} aria-hidden="true" />

      <section className={`wrap ${styles.hero}`} aria-labelledby="hero-title">
        <p className={styles.kicker}>
          <span>Full-stack developer</span>
          <span>{site.location}</span>
        </p>
        <h1 id="hero-title" className={styles.name}>
          <span>Riley</span> <span className={styles.second}>Breske</span>
        </h1>
        <div className={styles.heroSide}>
          <p className={styles.intro}>
            I build software end to end, work with physical systems, and like figuring out how things work.{" "}
            <strong>Two of my projects are in production right now.</strong>
          </p>
          <div className={styles.buttons}>
            <a className={`${styles.btn} ${styles.primary}`} href="#work">
              See the work <Arrow dir="down" />
            </a>
            <a className={`${styles.btn} ${styles.ghost}`} href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </div>
      </section>

      <div id="work">
        <h2 className="visually-hidden">Selected work</h2>

        <article className={`${styles.stage} ${styles.ps}`} aria-labelledby="ps-title" style={{ "--tint": ps.tint }}>
          <div className={`wrap ${styles.psGrid}`}>
            <div className={styles.psText}>
              <p className={styles.kind}>Field operations · installable web app</p>
              <h3 id="ps-title" className={styles.title}>
                Pool <span className={styles.second}>Shark</span>
              </h3>
              <p className={styles.summary}>
                The app a pool service company runs its day on: hours, routes, service reports and repairs for an owner
                and four technicians.
              </p>
              <ul className={styles.tags} aria-label="Built with">
                {["Next.js", "Cloudflare Workers", "D1", "Offline-ready"].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className={styles.buttons}>
                <a className={`${styles.btn} ${styles.primary}`} href={ps.caseStudy}>
                  Read the case study<span className="visually-hidden">: Pool Shark</span> <Arrow />
                </a>
              </div>
            </div>

            <Exhibit number={1} caption="Pool Shark, technician home · demo data" className={styles.psStage}>
              <div className={styles.hand}>
                <Picture name={route.name} alt={route.alt} className={`${styles.back} ${styles.left}`} sizes="(max-width: 640px) 46vw, 252px" />
                <Picture name={pool.name} alt={pool.alt} className={`${styles.back} ${styles.right}`} sizes="(max-width: 640px) 46vw, 252px" />
                <Picture name={clock.name} alt={clock.alt} className={styles.front} sizes="(max-width: 640px) 60vw, 316px" />
                {poolSharkNotes.map((note, i) => (
                  <p key={note} className={`${styles.callout} ${styles[`c${i + 1}`]}`} aria-hidden="true">
                    <span className={styles.dot} />
                    <i />
                    <span className={styles.note}>{note.toLowerCase()}</span>
                  </p>
                ))}
              </div>
              <ul className={styles.notes}>
                {poolSharkNotes.map((note) => (
                  <li key={note}>
                    <span className={styles.dot} aria-hidden="true" />
                    {note}
                  </li>
                ))}
              </ul>
            </Exhibit>
          </div>
        </article>

        <article className={`${styles.stage} ${styles.rb}`} aria-labelledby="rb-title" style={{ "--tint": rb.tint }}>
          <Sparkles className={styles.sparkles} count={70} />
          <div className="wrap">
            <div className={styles.rbHead}>
              <div className={styles.rbTitle}>
                <p className={styles.kind}>Guild planning · live at rosterboss.io</p>
                <h3 id="rb-title" className={styles.title}>
                  Roster<span className={styles.second}>Boss</span>
                </h3>
              </div>
              <div className={styles.rbSide}>
                <p className={styles.summary}>
                  A planner for online gaming guilds: the roster syncs from the game, officers build lineups by drag and
                  drop, and the final roster posts to Discord. Built with a pilot guild and a second contributor.
                </p>
                <div className={styles.buttons}>
                  <a className={`${styles.btn} ${styles.primary}`} href={rb.caseStudy}>
                    Read the case study<span className="visually-hidden">: RosterBoss</span> <Arrow />
                  </a>
                  <a className={`${styles.btn} ${styles.ghost}`} href={rb.live} target="_blank" rel="noopener">
                    rosterboss.io<span className="visually-hidden"> (opens in a new tab)</span> <Arrow dir="out" />
                  </a>
                </div>
              </div>
            </div>

            <Exhibit number={2} caption="RosterBoss raid planner, desktop and phone · demo guild" className={styles.rbStage}>
              <Picture name={rb.media.desktop.name} alt={rb.media.desktop.alt} className={styles.desk} sizes="(max-width: 1024px) 86vw, 1200px" />
              <Picture name={rb.media.phone.name} alt={rb.media.phone.alt} className={styles.rbPhone} sizes="(max-width: 640px) 34vw, 290px" />
            </Exhibit>
          </div>
        </article>
      </div>

      <section className={`wrap ${styles.section}`} aria-labelledby="more-title">
        <div className={styles.head}>
          <h2 id="more-title">
            More <span className={styles.second}>projects</span>
          </h2>
        </div>
        <ul className={styles.more}>
          {secondary.map((p) => {
            const body = (
              <>
                <div className={styles.thumb}>
                  <Picture name={p.image.name} alt={p.image.alt} sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 440px" />
                </div>
                <h3>
                  {p.title}
                  {p.link && <Arrow dir="out" />}
                </h3>
                <p>{blurbs[p.slug]}</p>
              </>
            );
            return (
              <li key={p.slug}>
                {p.link ? (
                  <a className={styles.card} href={p.link} target="_blank" rel="noopener">
                    {body}
                    <span className="visually-hidden">(opens in a new tab)</span>
                  </a>
                ) : (
                  <div className={styles.card}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
        <p className={styles.course}>
          Coursework in R:{" "}
          <a className="link" href={archive[0].report} target="_blank" rel="noopener">
            airline delay analysis<span className="visually-hidden"> (PDF)</span>
          </a>{" "}
          and{" "}
          <a className="link" href={archive[1].report} target="_blank" rel="noopener">
            party classification with random forests<span className="visually-hidden"> (PDF)</span>
          </a>
          .
        </p>
      </section>

      <About />
    </>
  );
}

export default Home;

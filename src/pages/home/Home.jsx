import { archive, poolShark, rosterBoss, secondary } from "../../content/projects";
import { site } from "../../content/site";
import FlagshipProject from "../../components/work/FlagshipProject";
import PhoneRow from "../../components/work/PhoneRow";
import ProductShot from "../../components/work/ProductShot";
import WorkList from "../../components/work/WorkList";
import Archive from "../../components/work/Archive";
import About from "./About";
import LocalTime from "../../components/layout/LocalTime";
import StackTicker from "../../components/work/StackTicker";
import styles from "./Home.module.css";

function Home() {
  return (
    <>
      <section className={`wrap ${styles.hero}`} aria-labelledby="hero-title">
        <p className={`meta ${styles.kicker}`}>
          <span className="pulse" aria-hidden="true" />
          Full-stack developer
        </p>
        <h1 id="hero-title" className={styles.headline}>
          <span className={styles.line}>
            <span>Riley</span>
          </span>{" "}
          <span className={styles.line}>
            <span>Breske</span>
          </span>
        </h1>
        <div className={`grid ${styles.heroFoot}`}>
          <dl className={styles.now}>
            <div>
              <dt className="meta">Studying</dt>
              <dd>Computer Science, Auburn University</dd>
            </div>
            <div>
              <dt className="meta">Working</dt>
              <dd>Commercial aquatics, Landmark Aquatic</dd>
            </div>
            <div>
              <dt className="meta">Local time</dt>
              <dd>
                <LocalTime /> <span className={styles.zone}>in Indianapolis</span>
              </dd>
            </div>
          </dl>
          <div className={styles.intro}>
            <p className="lede">
              I design, build and run web apps, from the database to the interface. Two are in use today: an
              operations app for a pool service company and a planning tool for gaming communities.
            </p>
            <p className={`meta ${styles.location}`}>Based in {site.location}</p>
            <div className={`actions ${styles.actions}`}>
              <a className="action" href="#work">
                Selected work{" "}
                <span className="arrow" data-dir="down" aria-hidden="true">
                  ↓
                </span>
              </a>
              <a className="action" href={`mailto:${site.email}`}>
                Email me{" "}
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.ticker}>
        <StackTicker />
      </div>

      <section id="work" className={`wrap ${styles.section} ${styles.work}`} aria-labelledby="work-title">
        <div className="section-head">
          <h2 id="work-title">Selected work</h2>
          <span className="meta">2026</span>
        </div>
        <div className={styles.flagships}>
          <FlagshipProject
            project={poolShark}
            actions={
              <a className="action" href={poolShark.caseStudy}>
                Read the case study<span className="visually-hidden">: Pool Shark</span>{" "}
                <span className="arrow" aria-hidden="true">→</span>
              </a>
            }
          >
            <PhoneRow screens={poolShark.media} label="Pool Shark screens" />
          </FlagshipProject>

          <FlagshipProject
            project={rosterBoss}
            flip
            actions={
              <>
                <a className="action" href={rosterBoss.caseStudy}>
                  Read the case study<span className="visually-hidden">: RosterBoss</span>{" "}
                  <span className="arrow" aria-hidden="true">→</span>
                </a>
                <a className="action" href={rosterBoss.live} target="_blank" rel="noopener">
                  rosterboss.io <span className="visually-hidden">(opens in a new tab)</span>
                  <span className="arrow" data-dir="out" aria-hidden="true">↗</span>
                </a>
              </>
            }
          >
            <ProductShot desktop={rosterBoss.media.desktop} phone={rosterBoss.media.phone} />
          </FlagshipProject>
        </div>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="more-title">
        <div className="section-head">
          <h2 id="more-title">More work</h2>
          <span className="meta">2023–2025</span>
        </div>
        <div className={styles.listGap}>
          <WorkList projects={secondary} />
        </div>
      </section>

      <section className={`wrap ${styles.sectionTight}`} aria-labelledby="archive-title">
        <div className="section-head">
          <h2 id="archive-title">Archive</h2>
          <span className="meta">Academic</span>
        </div>
        <div className={styles.listGap}>
          <Archive items={archive} />
        </div>
      </section>

      <About />
    </>
  );
}

export default Home;

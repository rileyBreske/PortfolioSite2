import Decode from "../../components/media/Decode";
import Terrain from "../../components/scene/terrain/Terrain";
import { setPaused, useMotion } from "../../components/scene/motion";
import styles from "./Hero.module.css";

/** Stops all background motion on the site. Not shown when the system already does. */
function MotionButton() {
  const { paused, reduced } = useMotion();
  if (reduced) return null;
  return (
    <button
      type="button"
      className={styles.motion}
      onClick={() => setPaused(!paused)}
      aria-label={paused ? "Play background motion" : "Pause background motion"}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d={paused ? "M4.5 2.5v11l9-5.5z" : "M4 3h2.5v10H4zM9.5 3H12v10H9.5z"} />
      </svg>
    </button>
  );
}

/** The opening scene: Riley's name over a slowly shifting charcoal landscape. */
function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Terrain className={styles.terrain} />

      <div className={styles.identity}>
        <Decode as="h1" id="hero-title" className={styles.name}>
          Riley Breske
        </Decode>
        <Decode as="p" className={styles.role}>
          Full-stack developer · Indianapolis
        </Decode>
        <a className={styles.work} href="#work">
          <span className={styles.line}>
            Selected work{" "}
            <span className={styles.arrow} aria-hidden="true">
              ↓
            </span>
          </span>
        </a>
      </div>
      <MotionButton />
    </section>
  );
}

export default Hero;

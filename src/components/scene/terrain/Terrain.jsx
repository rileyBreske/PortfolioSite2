import { useEffect, useRef, useState } from "react";
import { getImage } from "../../../content/media";
import { motionAllowed, onMotionChange } from "../motion";
import { light, limits, terrain } from "./config";
import styles from "./Terrain.module.css";

const FRAME_GAP = 32; // ms; motion this slow looks the same at 30fps as at 60
const POINTER_EASE = 0.9; // seconds for the land to respond to the cursor
const POINTER_REST = 1.6; // seconds without movement before it settles again

const stills = {
  dark: { wide: getImage("terrain-landscape"), tall: getImage("terrain-portrait") },
  light: { wide: getImage("terrain-landscape-light"), tall: getImage("terrain-portrait-light") },
};

const currentTheme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

/** Runs `fn` once the page has painted and the browser has a free moment. */
function whenIdle(fn) {
  if (!window.requestIdleCallback) {
    const id = setTimeout(fn, 120);
    return () => clearTimeout(id);
  }
  const id = requestIdleCallback(fn, { timeout: 600 });
  return () => cancelIdleCallback(id);
}

/**
 * The hero background: a procedural landscape seen from straight above, drawn
 * live on a canvas. The page never waits for it: its code loads after the first
 * paint and the canvas fades in when its first frame is ready.
 *
 * With motion paused or reduced it draws one still frame and stops. If WebGL
 * isn't available, a saved frame of the same terrain is shown instead.
 */
function Terrain({ className = "" }) {
  const host = useRef(null);
  const [fallback, setFallback] = useState(false);
  const [theme, setTheme] = useState(currentTheme);

  useEffect(() => {
    const box = host.current;
    const small = window.matchMedia("(max-width: 700px), (max-height: 480px)").matches;
    const settings = { ...terrain, ...(small && light), paper: currentTheme() === "light" ? 1 : 0 };
    const limit = small ? limits.light : limits.full;

    let view = null;
    let canvas = null;
    let toField = null;
    let alive = true;
    let onScreen = true;
    let frame = 0;
    let last = 0;
    let elapsed = 0;
    let quality = 1;
    let slow = 0;

    // The cursor's raw position is only stored here; frames ease toward it.
    const target = { x: 0, y: 0, moved: -Infinity };
    const pointer = { x: 0, y: 0, strength: 0 };

    const draw = () => view?.draw(elapsed, pointer);

    const layout = () => {
      const { clientWidth: width, clientHeight: height } = box;
      if (!view || !width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, limit.ratio, Math.sqrt(limit.pixels / (width * height)));
      view.resize(width, height, ratio * quality);
      draw();
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    // Sustained slow frames: draw fewer pixels, then hold still.
    const watchSpeed = (gap) => {
      slow = gap > 50 ? slow + 1 : Math.max(slow - 0.5, 0);
      if (slow < 40) return true;
      slow = 0;
      if (quality < 0.55) return false;
      quality *= 0.75;
      layout();
      return true;
    };

    const easePointer = (dt, now) => {
      const { width, height } = canvas.getBoundingClientRect();
      const to = toField(target.x, target.y, width, height);
      const active = now - target.moved < POINTER_REST * 1000 ? 1 : 0;
      const k = 1 - Math.exp(-dt / POINTER_EASE);
      if (pointer.strength < 0.01 && active) Object.assign(pointer, to);
      pointer.x += (to.x - pointer.x) * k;
      pointer.y += (to.y - pointer.y) * k;
      pointer.strength += (active - pointer.strength) * k;
    };

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const gap = now - last;
      if (gap < FRAME_GAP) return;
      last = now;
      const dt = Math.min(gap, 100) / 1000;
      elapsed += dt;
      easePointer(dt, now);
      draw();
      if (!watchSpeed(gap)) stop();
    };

    const sync = () => {
      stop();
      if (!view || !onScreen || document.hidden || !motionAllowed()) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const teardown = () => {
      stop();
      view?.dispose();
      canvas?.remove();
      view = canvas = null;
    };

    const setup = async () => {
      const next = document.createElement("canvas");
      let made = null;
      try {
        const renderer = await import("./renderer");
        toField = renderer.toField;
        if (alive) made = await renderer.createTerrain(next, settings);
      } catch {
        // Treated like missing WebGL below.
      }
      if (!alive) return made?.dispose();
      if (!made) return setFallback(true);

      view = made;
      canvas = next;
      canvas.addEventListener("webglcontextlost", (event) => {
        if (canvas !== next) return;
        event.preventDefault(); // allows the browser to restore it
        stop();
        next.remove();
        view = canvas = null;
        setFallback(true);
      });
      next.addEventListener("webglcontextrestored", () => alive && !view && setup());
      layout();
      box.append(canvas);
      setFallback(false);
      sync();
    };

    const onPointer = (event) => {
      if (event.pointerType !== "mouse" || !onScreen) return;
      const { left, top, bottom } = box.getBoundingClientRect();
      if (event.clientY > bottom) return;
      target.x = event.clientX - left;
      target.y = event.clientY - top;
      target.moved = performance.now();
    };

    // Redraws at once, so it also works while the motion is stopped.
    const themed = new MutationObserver(() => {
      settings.paper = currentTheme() === "light" ? 1 : 0;
      setTheme(currentTheme());
      draw();
    });
    themed.observe(document.documentElement, { attributeFilter: ["data-theme"] });

    const resize = new ResizeObserver(layout);
    const seen = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    resize.observe(box);
    seen.observe(box);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", sync);
    const stopListening = onMotionChange(sync);
    const cancelSetup = whenIdle(setup);

    return () => {
      alive = false;
      cancelSetup();
      stopListening();
      themed.disconnect();
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", sync);
      teardown();
    };
  }, []);

  const { wide, tall } = stills[theme];

  return (
    <div ref={host} className={`${styles.terrain} ${className}`} aria-hidden="true">
      {fallback && (
        <picture>
          <source media="(max-aspect-ratio: 4/5)" type="image/avif" srcSet={tall.avif} sizes="100vw" />
          <source media="(max-aspect-ratio: 4/5)" type="image/webp" srcSet={tall.webp} sizes="100vw" />
          <source type="image/avif" srcSet={wide.avif} sizes="100vw" />
          <img src={wide.fallback} srcSet={wide.webp} sizes="100vw" alt="" />
        </picture>
      )}
    </div>
  );
}

export default Terrain;

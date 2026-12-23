import { useEffect, useRef } from "react";

/**
 * Ambient sparkles: a few dozen slow motes that drift upward and twinkle.
 * Decorative only. Draws one still frame under prefers-reduced-motion and
 * pauses while off screen.
 */
function Sparkles({ color = "232, 178, 94", count = 50, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let motes = [];

    const make = (y) => ({
      x: Math.random() * width,
      y: y ?? Math.random() * height,
      r: Math.random() * 1.3 + 0.3,
      vx: (Math.random() - 0.5) * 0.06,
      vy: -(Math.random() * 0.12 + 0.03),
      t: Math.random() * Math.PI * 2,
      s: Math.random() * 0.02 + 0.006,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      motes = Array.from({ length: count }, () => make());
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const m of motes) {
        if (!still) {
          m.x += m.vx;
          m.y += m.vy;
          m.t += m.s;
          if (m.y < -4) Object.assign(m, make(height + 4));
        }
        const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(m.t));
        ctx.beginPath();
        ctx.fillStyle = `rgba(${color}, ${alpha})`;
        ctx.shadowColor = `rgba(${color}, ${alpha})`;
        ctx.shadowBlur = m.r * 6;
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!still && visible) frame = requestAnimationFrame(draw);
    };

    resize();
    draw();

    const sizeObserver = new ResizeObserver(() => {
      resize();
      if (still || !visible) draw();
    });
    sizeObserver.observe(canvas);

    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible && !still) draw();
    });
    viewObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
    };
  }, [color, count]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

export default Sparkles;

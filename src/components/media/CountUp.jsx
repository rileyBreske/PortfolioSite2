import { useEffect, useRef, useState } from "react";

/**
 * Counts a figure up from zero the first time it scrolls into view, if it
 * starts below the fold.
 * Keeps any prefix or suffix ("~300", "5"). Screen readers get the final
 * value; with reduced motion the final value is shown straight away.
 */
function CountUp({ value, duration = 1200 }) {
  const match = /^(\D*)(\d+)(.*)$/.exec(String(value));
  const ref = useRef(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!match) return;
    const [, pre, num, post] = match;
    const target = Number(num);
    const el = ref.current;
    const still =
      !el || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Only count when the figure starts below the fold; otherwise show it as is.
    if (still || el.getBoundingClientRect().top < window.innerHeight) return;
    setShown(`${pre}0${post}`);
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setShown(`${pre}${Math.round(target * eased)}${post}`);
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  if (!match) return value;
  return (
    <span ref={ref}>
      <span aria-hidden="true" style={{ fontVariantNumeric: "tabular-nums" }}>
        {shown}
      </span>
      <span className="visually-hidden">{value}</span>
    </span>
  );
}

export default CountUp;

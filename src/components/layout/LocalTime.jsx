import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Indiana/Indianapolis",
  hour: "numeric",
  minute: "2-digit",
});

/** The current time in Indianapolis, updated each minute. */
function LocalTime({ className }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timer;
    const tick = () => {
      setNow(new Date());
      timer = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
    };
    timer = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
    return () => clearTimeout(timer);
  }, []);

  const parts = format.formatToParts(now);
  const get = (type) => parts.find((p) => p.type === type)?.value ?? "";

  return (
    <time className={className} dateTime={now.toISOString()}>
      {get("hour")}
      <span className="tick" aria-hidden="true">:</span>
      <span className="visually-hidden">:</span>
      {get("minute")} {get("dayPeriod")}
    </time>
  );
}

export default LocalTime;

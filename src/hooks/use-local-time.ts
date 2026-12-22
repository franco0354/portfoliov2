"use client";

import { useEffect, useState } from "react";

type LocalTime = { hours: string; minutes: string };

function read(timeZone: string): LocalTime {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "--";
  return { hours: get("hour"), minutes: get("minute") };
}

/** Live clock for a time zone. Returns `null` on the server and on first render,
 *  so there's no hydration mismatch. Ticks on the minute boundary, not every second. */
export function useLocalTime(timeZone: string): LocalTime | null {
  const [time, setTime] = useState<LocalTime | null>(null);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const tick = () => {
      setTime(read(timeZone));
      const now = new Date();
      const msToNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();
      timeout = setTimeout(tick, msToNextMinute + 20);
    };
    tick();
    return () => clearTimeout(timeout);
  }, [timeZone]);

  return time;
}

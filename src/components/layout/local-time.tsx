"use client";

import { useLocalTime } from "@/hooks/use-local-time";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

/** "Bulacan 05:20 GMT+8". Fixed-width tabular digits, so filling in the
 *  time after hydration causes no layout shift. */
export function LocalTime({ className }: { className?: string }) {
  const time = useLocalTime(profile.location.timeZone);
  const { city, utcLabel } = profile.location;

  return (
    <p data-requires-js className={cn("label-mono whitespace-nowrap", className)}>
      <span className="text-muted">{city}</span>{" "}
      <time
        className="inline-block min-w-[5ch] text-fg tabular-nums"
        dateTime={time ? `${time.hours}:${time.minutes}` : undefined}
        aria-label={time ? `Local time ${time.hours}:${time.minutes}` : "Local time"}
      >
        {time ? time.hours : "--"}
        <span aria-hidden className="motion-safe:animate-[colon-blink_2s_steps(1,end)_infinite]">
          :
        </span>
        {time ? time.minutes : "--"}
      </time>{" "}
      <span className="text-muted">{utcLabel}</span>
    </p>
  );
}

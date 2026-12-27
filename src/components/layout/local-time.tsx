"use client";

import { useEffect, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { profile } from "@/content/profile";
import { useLocalTime } from "@/hooks/use-local-time";
import { cn } from "@/lib/utils";

const OVERLAP_ZONES = [
  { region: "US Pacific", zone: "America/Los_Angeles", window: "08:00–12:00 GMT+8" },
  { region: "AU Sydney", zone: "Australia/Sydney", window: "09:00–17:00 GMT+8" },
  { region: "NZ Auckland", zone: "Pacific/Auckland", window: "09:00–15:00 GMT+8" },
] as const;

function formatZoneTime(timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

/**
 * "Bulacan 05:20 GMT+8". Fixed-width tabular digits prevent layout shift on
 * hydration; clicking opens a Popover with Manila timezone & US/AU/NZ overlap.
 */
export function LocalTime({
  className,
  interactive = true,
}: {
  className?: string;
  interactive?: boolean;
}) {
  const time = useLocalTime(profile.location.timeZone);
  const { city, country, timeZone, utcLabel } = profile.location;
  const [open, setOpen] = useState(false);
  const [zoneTimes, setZoneTimes] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    const next: Record<string, string> = {};
    for (const item of OVERLAP_ZONES) {
      next[item.zone] = formatZoneTime(item.zone);
    }
    setZoneTimes(next);
  }, [open, time]);

  const clock = (
    <>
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
    </>
  );

  if (!interactive) {
    return <p className={cn("label-mono whitespace-nowrap", className)}>{clock}</p>;
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          data-requires-js
          aria-label={`Local time in ${city}, ${country} (${utcLabel}). Open timezone details`}
          className={cn(
            "inline-flex min-h-11 items-center gap-1 rounded-sm px-2 label-mono whitespace-nowrap transition-colors duration-[var(--dur-micro)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink fine:hover:bg-surface",
            className,
          )}
        >
          {clock}
        </button>
      </PopoverTrigger>

      <PopoverContent align="start" className="w-80 space-y-3 p-4">
        <div className="flex items-baseline justify-between gap-2 border-b border-line pb-2.5">
          <div>
            <p className="label-mono text-fg">
              {city}, {country}
            </p>
            <p className="mt-0.5 label-mono text-muted">
              {timeZone} · {utcLabel}
            </p>
          </div>
          <span className="font-mono text-sm font-medium text-fg tabular-nums">
            {time ? `${time.hours}:${time.minutes}` : "--:--"}
          </span>
        </div>

        <div className="space-y-2">
          <p className="label-mono text-muted">Overlap ({profile.availability.detail})</p>
          <dl className="divide-y divide-line border-y border-line">
            {OVERLAP_ZONES.map((item) => (
              <div key={item.zone} className="flex items-center justify-between gap-3 py-2 text-xs">
                <div>
                  <dt className="font-medium text-fg">{item.region}</dt>
                  <dd className="label-mono text-muted">{item.window}</dd>
                </div>
                <span className="font-mono text-fg tabular-nums">
                  {zoneTimes[item.zone] ?? "--:--"}
                </span>
              </div>
            ))}
          </dl>
        </div>
      </PopoverContent>
    </Popover>
  );
}

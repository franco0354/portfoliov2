import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

type Props = { className?: string; showDetail?: boolean };

/** Pulsing status dot plus label. `--live` is a semantic status color, not a
 *  second accent. The pulse is CSS and stops under reduced motion. */
export function Availability({ className, showDetail = false }: Props) {
  const { open, label, detail } = profile.availability;
  return (
    <p className={cn("flex items-center gap-2.5 label-mono whitespace-nowrap", className)}>
      <span aria-hidden className="relative flex size-1.5">
        {open && (
          <span className="absolute inset-0 rounded-full bg-live motion-safe:animate-[live-pulse_2.4s_var(--ease-out-expo)_infinite]" />
        )}
        <span className={cn("relative size-1.5 rounded-full", open ? "bg-live" : "bg-muted")} />
      </span>
      <span className="text-fg">{label}</span>
      {showDetail && <span className="text-muted">· {detail}</span>}
    </p>
  );
}

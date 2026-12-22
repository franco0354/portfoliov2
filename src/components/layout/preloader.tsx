import { profile } from "@/content/profile";

const STRIP_10 = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

function Digit({ digits, roll }: { digits: string[]; roll: "h" | "t" | "o" }) {
  return (
    <span className="pre-digit">
      <span className={`pre-strip pre-roll-${roll}`}>
        {digits.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </span>
    </span>
  );
}

/**
 * Intro. Pure CSS, rendered on the server and shown only when the inline boot
 * script sets html[data-intro] (desktop, fine pointer, no reduced motion,
 * first visit this session). Three odometer columns roll 000 → 100 in ~1s,
 * then the curtain wipes up. Without JS or on mobile it never appears.
 */
export function Preloader() {
  return (
    <div aria-hidden className="preloader">
      <div className="flex items-start justify-between">
        <span className="font-display text-[0.9375rem] font-medium">{profile.name}</span>
        <span className="label-mono text-muted">Index · {new Date().getFullYear()}</span>
      </div>
      <div>
        <div className="flex items-end justify-between pb-6">
          <p className="pre-count font-mono text-h2 leading-none tracking-[-0.04em] tabular-nums">
            <Digit digits={["0", "1"]} roll="h" />
            <Digit digits={STRIP_10} roll="t" />
            <Digit digits={STRIP_10} roll="o" />
          </p>
          <span className="label-mono text-muted">
            {profile.location.city}, {profile.location.countryCode} · {profile.location.utcLabel}
          </span>
        </div>
        <div className="h-px w-full bg-line">
          <div className="pre-bar h-px bg-accent" />
        </div>
      </div>
    </div>
  );
}

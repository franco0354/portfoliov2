import { Availability } from "@/components/layout/availability";
import { HeroField } from "@/components/sections/hero-field";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

type LineProps = {
  index: number;
  /** Column offsets as Tailwind arbitrary properties, e.g. "sm:[--o:1] lg:[--o:2]". */
  offset?: string;
  children: React.ReactNode;
};

/** One masked headline line. The offset is in grid columns (see .hero-line). */
function Line({ index, offset, children }: LineProps) {
  return (
    <span className={cn("hero-line", offset)} style={{ "--i": index } as React.CSSProperties}>
      <span>{children}</span>
    </span>
  );
}

/**
 * 01 Hero. The headline is the positioning line, set as four lines stepped
 * across the grid. The reveal is CSS keyframes that start at first paint, so it
 * doesn't wait for hydration and works without JS. The field behind is a
 * lazy, optional enhancement.
 */
export function Hero() {
  const { role, location, since } = profile;

  return (
    <section
      aria-labelledby="hero-title"
      className="hero relative flex min-h-[100svh] flex-col overflow-hidden pt-header sm:min-h-[min(100svh,46rem)] lg:min-h-[100svh]"
    >
      <HeroField />

      <div className="relative container-x grid-layout flex-1 content-end pt-16 pb-10 lg:pb-14">
        <h1 id="hero-title" className="col-span-full text-display">
          <Line index={0}>I build data-heavy</Line>
          <Line index={1} offset="sm:[--o:1] lg:[--o:2]">
            web products,
          </Line>
          <Line index={2} offset="lg:[--o:1]">
            from the warehouse
          </Line>
          <Line index={3} offset="sm:[--o:3] lg:[--o:6]">
            to the <em className="font-serif font-normal tracking-[-0.01em]">pixel</em>
            <span aria-hidden className="pixel-dot" />
            <span className="sr-only">.</span>
          </Line>
        </h1>

        <div
          aria-hidden
          className="hero-meta absolute top-1/2 right-margin hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex"
        >
          <span className="label-mono text-muted [writing-mode:vertical-rl]">Scroll</span>
          <span className="scroll-cue" />
        </div>
      </div>

      <div className="relative container-x">
        <dl className="hero-meta grid-layout gap-y-3 border-t border-line py-5 label-mono text-muted">
          <div className="col-span-2 lg:col-span-3">
            <dt className="sr-only">Role</dt>
            <dd className="text-fg">{role}</dd>
          </div>
          <div className="col-span-2 lg:col-span-3 lg:col-start-4">
            <dt className="sr-only">Location</dt>
            <dd>
              {location.city}, {location.countryCode} · {location.utcLabel}
            </dd>
          </div>
          <div className="col-span-2 lg:col-span-3 lg:col-start-7">
            <dt className="sr-only">Experience</dt>
            <dd>Building since {since}</dd>
          </div>
          <div className="col-span-full sm:col-span-4 sm:col-start-5 sm:justify-self-end lg:col-span-3 lg:col-start-10">
            <dt className="sr-only">Status</dt>
            <dd>
              <Availability />
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

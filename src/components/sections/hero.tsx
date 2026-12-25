import { Availability } from "@/components/layout/availability";
import { HeroField } from "@/components/sections/hero-field";
import { ArrowRight, Download } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import { TrackedAnchor } from "@/components/ui/tracked-anchor";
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
 * across the grid, followed by direct above-the-fold CTAs and metadata bar.
 * The reveal is CSS keyframes (< 600ms, skippable, non-blocking).
 */
export function Hero() {
  const { name, role, location, since, resume } = profile;

  return (
    <section
      aria-labelledby="hero-title"
      className="hero relative flex min-h-[min(100svh,48.5rem)] flex-col overflow-hidden pt-header sm:min-h-[min(100svh,46rem)] lg:min-h-[100svh]"
    >
      <HeroField />

      <div className="relative container-x grid-layout flex-1 content-end pt-8 pb-8 lg:pt-10 lg:pb-10">
        <h1 id="hero-title" className="col-span-full text-display">
          <span className="sr-only">
            {name}, {role} —{" "}
          </span>
          <Line index={0}>I build data-heavy</Line>
          <Line index={1} offset="sm:[--o:1] lg:[--o:2]">
            web products,
          </Line>
          <Line index={2} offset="lg:[--o:1]">
            from the warehouse
          </Line>
          <Line index={3} offset="sm:[--o:3] lg:[--o:5]">
            to the <em className="font-serif font-normal tracking-[-0.01em]">pixel</em>
            <span aria-hidden className="pixel-dot" />
            <span className="sr-only">.</span>
          </Line>
        </h1>

        <div className="hero-meta col-span-full mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
          <NavLink
            href="/#work"
            className="group inline-flex min-h-10 items-center gap-2.5 rounded-sm border border-fg bg-fg px-4 py-2.5 label-mono text-bg transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-on-accent"
          >
            <span>View selected work</span>
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </NavLink>

          <TrackedAnchor
            event={{ name: "resume_open", location: "hero" }}
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-10 items-center gap-2 rounded-sm border border-line-strong px-4 py-2.5 label-mono text-fg transition-colors duration-200 hover:border-fg"
          >
            <Download className="size-3.5 text-accent-ink transition-transform duration-300 group-hover:translate-y-0.5" />
            <span>Résumé PDF</span>
          </TrackedAnchor>
        </div>

        <div
          aria-hidden
          className="hero-meta absolute top-1/2 right-margin hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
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

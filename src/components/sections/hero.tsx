import { Availability } from "@/components/layout/availability";
import { HeroField } from "@/components/sections/hero-field";
import { AnimatedArrowIcon, AnimatedDownloadIcon } from "@/components/ui/motion/animate-icon";
import {
  FlipButton as FlipButtonPrimitive,
  FlipButtonBack,
  FlipButtonFront,
  RippleButton as RippleButtonPrimitive,
  RippleButtonRipples,
} from "@/components/ui/motion/button";
import { RotatingWord } from "@/components/ui/motion/text-animation";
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
  const { name, role, since, resume } = profile;

  return (
    <section
      aria-labelledby="hero-title"
      className="hero relative flex min-h-[min(100svh,48.5rem)] flex-col overflow-hidden pt-header sm:min-h-[min(100svh,46rem)] lg:min-h-[100svh]"
    >
      <HeroField />

      <div className="relative container-x grid-layout flex-1 content-end pt-8 pb-8 lg:pt-10 lg:pb-10">
        <h1 id="hero-title" className="col-span-full text-display">
          <span className="sr-only">
            {name}, {role}:{" "}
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
            className="group inline-flex rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink focus-visible:outline-solid"
          >
            <FlipButtonPrimitive
              asChild
              className="inline-grid min-h-11 shrink-0 place-items-center rounded-sm border border-fg bg-fg px-4 py-2.5 label-mono text-bg transition-colors duration-[var(--dur-micro)] group-focus-visible:border-accent group-focus-visible:bg-accent group-focus-visible:text-on-accent fine:group-hover:border-accent fine:group-hover:bg-accent fine:group-hover:text-on-accent"
            >
              <span>
                <FlipButtonFront className="gap-2.5">
                  <span>View selected work</span>
                  <AnimatedArrowIcon direction="right" className="size-3.5 [&_svg]:size-3.5" />
                </FlipButtonFront>
                <FlipButtonBack aria-hidden className="gap-2.5">
                  <span>View selected work</span>
                  <AnimatedArrowIcon direction="right" className="size-3.5 [&_svg]:size-3.5" />
                </FlipButtonBack>
              </span>
            </FlipButtonPrimitive>
          </NavLink>

          <TrackedAnchor
            event={{ name: "resume_open", location: "hero" }}
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink focus-visible:outline-solid"
          >
            <RippleButtonPrimitive
              asChild
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-sm border border-line-strong bg-transparent px-4 py-2.5 label-mono text-fg transition-colors duration-[var(--dur-micro)] group-focus-visible:border-fg group-focus-visible:bg-surface fine:group-hover:border-fg fine:group-hover:bg-surface"
            >
              <span>
                <AnimatedDownloadIcon className="size-3.5 text-accent-ink [&_svg]:size-3.5" />
                <span>Résumé PDF</span>
                <RippleButtonRipples />
              </span>
            </RippleButtonPrimitive>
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
          <div className="col-span-2 sm:col-span-3 lg:col-span-4">
            <dt className="sr-only">Role</dt>
            <dd className="text-fg">
              <RotatingWord
                words={[role, "Mobile Developer", "Full-Stack Developer"]}
                className="whitespace-nowrap"
              />
            </dd>
          </div>
          <div className="col-span-2 sm:col-span-2 sm:col-start-4 lg:col-span-4 lg:col-start-5">
            <dt className="sr-only">Experience</dt>
            <dd>Building since {since}</dd>
          </div>
          <div className="col-span-full sm:col-span-3 sm:col-start-6 sm:justify-self-end lg:col-span-4 lg:col-start-9 lg:justify-self-end">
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

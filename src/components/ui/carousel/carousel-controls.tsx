"use client";

import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { useMagnetic } from "@/hooks/use-magnetic";
import { cn, pad } from "@/lib/utils";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

function OdometerNumber({ value }: { value: number }) {
  const chars = pad(value).split("");

  return (
    <span className="inline-flex text-fg">
      {chars.map((char, slotIdx) => {
        const digit = Number(char);
        return (
          <span
            key={slotIdx}
            className="inline-block h-[1.4em] overflow-hidden align-top leading-[1.4]"
          >
            <span
              className="odometer-strip flex flex-col leading-[1.4]"
              style={{ transform: `translate3d(0, ${(-digit * 1.4).toFixed(2)}em, 0)` }}
            >
              {DIGITS.map((d) => (
                <span key={d} className="block h-[1.4em] shrink-0 leading-[1.4]">
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

type Props = {
  selected: number;
  count: number;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  progressRef: React.RefObject<HTMLDivElement | null>;
  itemLabel?: string;
  className?: string;
};

/**
 * Odometer mono counter ("01 / 06"), lerped hairline progress bar, and magnetic
 * prev/next controls shared by the homepage Selected Work carousel and the
 * case study gallery.
 */
export function CarouselControls({
  selected,
  count,
  canPrev,
  canNext,
  onPrev,
  onNext,
  progressRef,
  itemLabel = "slide",
  className,
}: Props) {
  const prevRef = useMagnetic<HTMLButtonElement>({ max: 8 });
  const nextRef = useMagnetic<HTMLButtonElement>({ max: 8 });

  return (
    <div data-requires-js className={cn("flex items-center gap-6 sm:gap-8", className)}>
      <p className="inline-flex shrink-0 items-baseline label-mono text-muted" aria-hidden>
        <OdometerNumber value={selected + 1} />
        <span className="mx-1.5">/</span>
        <span>{pad(count)}</span>
      </p>

      <div aria-hidden className="relative h-px flex-1 overflow-hidden bg-line">
        <div
          ref={progressRef}
          className="h-px w-full origin-left bg-accent"
          style={{ transform: `scaleX(${count > 0 ? 1 / count : 1})` }}
        />
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          ref={prevRef}
          type="button"
          onClick={onPrev}
          disabled={!canPrev}
          aria-label={`Previous ${itemLabel}`}
          className="inline-flex size-11 items-center justify-center rounded-sm border border-line-strong text-fg transition-colors duration-[var(--dur-micro)] hover:border-fg disabled:pointer-events-none disabled:opacity-30"
        >
          <ArrowLeft className="size-4" />
        </button>
        <button
          ref={nextRef}
          type="button"
          onClick={onNext}
          disabled={!canNext}
          aria-label={`Next ${itemLabel}`}
          className="inline-flex size-11 items-center justify-center rounded-sm border border-line-strong text-fg transition-colors duration-[var(--dur-micro)] hover:border-fg disabled:pointer-events-none disabled:opacity-30"
        >
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}

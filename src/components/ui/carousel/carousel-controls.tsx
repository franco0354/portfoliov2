"use client";

import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { useMagnetic } from "@/hooks/use-magnetic";
import { cn, pad } from "@/lib/utils";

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
 * Mono counter ("01 / 04"), continuous hairline progress bar, and magnetic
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
      <p className="shrink-0 label-mono text-muted" aria-hidden>
        <span className="text-fg">{pad(selected + 1)}</span>
        <span className="mx-1.5">/</span>
        <span>{pad(count)}</span>
      </p>

      <div aria-hidden className="relative h-px flex-1 overflow-hidden bg-line">
        <div
          ref={progressRef}
          className="h-px w-full origin-left bg-accent will-change-transform"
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
          className="inline-flex size-11 items-center justify-center rounded-sm border border-line-strong text-fg transition-colors duration-200 hover:border-fg disabled:pointer-events-none disabled:opacity-30"
        >
          <ArrowLeft className="size-4" />
        </button>
        <button
          ref={nextRef}
          type="button"
          onClick={onNext}
          disabled={!canNext}
          aria-label={`Next ${itemLabel}`}
          className="inline-flex size-11 items-center justify-center rounded-sm border border-line-strong text-fg transition-colors duration-200 hover:border-fg disabled:pointer-events-none disabled:opacity-30"
        >
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}

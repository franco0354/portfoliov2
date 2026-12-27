"use client";

import { Button } from "@/components/ui/button";
import { AnimatedArrowIcon } from "@/components/ui/motion/animate-icon";
import { NumberTicker } from "@/components/ui/motion/number-ticker";
import { Progress } from "@/components/ui/progress";
import { useMagnetic } from "@/hooks/use-magnetic";
import { cn, pad } from "@/lib/utils";

type Props = {
  selected: number;
  count: number;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  progressRef?: React.RefObject<HTMLDivElement | null>;
  itemLabel?: string;
  className?: string;
};

/**
 * NumberTicker odometer mono counter ("01 / 06"), Signal Radix Progress
 * hairline, and magnetic prev/next Button controls shared by the homepage
 * Selected Work carousel and the case study gallery.
 */
export function CarouselControls({
  selected,
  count,
  canPrev,
  canNext,
  onPrev,
  onNext,
  itemLabel = "slide",
  className,
}: Props) {
  const prevRef = useMagnetic<HTMLButtonElement>({ max: 8 });
  const nextRef = useMagnetic<HTMLButtonElement>({ max: 8 });

  const currentSlide = count > 0 ? Math.min(selected + 1, count) : 0;
  const progressValue = count > 0 ? (currentSlide / count) * 100 : 100;

  return (
    <div data-requires-js className={cn("flex items-center gap-6 sm:gap-8", className)}>
      <p className="inline-flex shrink-0 items-baseline label-mono text-muted" aria-hidden>
        <NumberTicker value={currentSlide} pad={2} animateOnMount={false} className="text-fg" />
        <span className="mx-1.5">/</span>
        <span>{pad(count)}</span>
      </p>

      <Progress
        value={progressValue}
        max={100}
        aria-label={`${itemLabel} progress (${currentSlide} of ${count})`}
        className="flex-1"
      />

      <div className="flex shrink-0 items-center gap-2">
        <Button
          ref={prevRef}
          type="button"
          variant="outline"
          size="icon"
          onClick={onPrev}
          disabled={!canPrev}
          aria-label={`Previous ${itemLabel}`}
        >
          <AnimatedArrowIcon direction="left" />
        </Button>
        <Button
          ref={nextRef}
          type="button"
          variant="outline"
          size="icon"
          onClick={onNext}
          disabled={!canNext}
          aria-label={`Next ${itemLabel}`}
        >
          <AnimatedArrowIcon direction="right" />
        </Button>
      </div>
    </div>
  );
}

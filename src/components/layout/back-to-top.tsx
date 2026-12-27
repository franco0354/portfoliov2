"use client";

import { Button } from "@/components/ui/button";
import { AnimatedArrowIcon } from "@/components/ui/motion/animate-icon";
import { TextCascade } from "@/components/ui/motion/text-animation";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useLenis } from "@/hooks/use-lenis";
import { useMagnetic } from "@/hooks/use-magnetic";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { scrollToTop } from "@/lib/scroll";

/**
 * Plain `#top` anchor without JS. With JS it scrolls smoothly and puts focus
 * back at the start of the document.
 */
export function BackToTop() {
  const ref = useMagnetic<HTMLAnchorElement>({ max: 8 });
  const lenis = useLenis();
  const reduced = useReducedMotion();

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button asChild variant="outline" size="sm" className="min-h-11 gap-2">
          <a
            ref={ref}
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              scrollToTop(lenis, reduced);
              document.getElementById("content")?.focus({ preventScroll: true });
            }}
          >
            <TextCascade text="Back to top" animateOnHover />
            <AnimatedArrowIcon direction="up" />
          </a>
        </Button>
      </TooltipTrigger>
      <TooltipContent>Scroll to top</TooltipContent>
    </Tooltip>
  );
}

"use client";

import { ArrowUp } from "@/components/ui/icons";
import { useLenis } from "@/hooks/use-lenis";
import { useMagnetic } from "@/hooks/use-magnetic";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { scrollToTop } from "@/lib/scroll";

/** Plain `#top` anchor without JS. With JS it scrolls smoothly and puts focus
 *  back at the start of the document. */
export function BackToTop() {
  const ref = useMagnetic<HTMLAnchorElement>({ max: 8 });
  const lenis = useLenis();
  const reduced = useReducedMotion();

  return (
    <a
      ref={ref}
      href="#top"
      onClick={(event) => {
        event.preventDefault();
        scrollToTop(lenis, reduced);
        document.getElementById("content")?.focus({ preventScroll: true });
      }}
      className="group inline-flex items-center gap-2 label-mono text-fg"
    >
      <span className="link-wipe">Back to top</span>
      <ArrowUp className="size-3.5 transition-transform duration-500 ease-out group-hover:-translate-y-0.5" />
    </a>
  );
}

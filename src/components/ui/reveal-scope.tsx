"use client";

import { useReveal } from "@/hooks/use-reveal";

type Props = {
  children: React.ReactNode;
  className?: string;
  afterRouteTransition?: boolean;
};

/** Client boundary that activates `useReveal` for `[data-section-header]`,
 *  `[data-split]`, `[data-clip-reveal]`, `[data-reveal]` and `[data-stagger-in]`
 *  markers inside RSC sections. */
export function RevealScope({ children, className, afterRouteTransition }: Props) {
  const ref = useReveal<HTMLDivElement>({ afterRouteTransition });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

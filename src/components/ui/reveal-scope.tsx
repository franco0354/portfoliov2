"use client";

import { useReveal } from "@/hooks/use-reveal";

type Props = {
  children: React.ReactNode;
  className?: string;
};

/** Client boundary that activates `useReveal` for `[data-split]`,
 *  `[data-clip-reveal]` and `[data-reveal]` markers inside RSC sections. */
export function RevealScope({ children, className }: Props) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

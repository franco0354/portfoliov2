"use client";

import { useUi } from "@/components/providers/ui-provider";

/** The 12/8/4-column grid made visible. Toggle it from ⌘K. */
export function GridOverlay() {
  const { gridVisible } = useUi();
  if (!gridVisible) return null;
  return (
    <div aria-hidden data-print-hidden className="pointer-events-none fixed inset-0 z-[85]">
      <div className="container-x grid-layout h-full">
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={i}
            className="h-full border-x border-accent/25 bg-accent/[0.04] [&:nth-child(n+5)]:hidden sm:[&:nth-child(n+5)]:block sm:[&:nth-child(n+9)]:hidden lg:[&:nth-child(n+9)]:block"
          />
        ))}
      </div>
    </div>
  );
}

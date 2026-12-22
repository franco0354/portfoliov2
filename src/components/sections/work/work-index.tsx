"use client";

import { useState } from "react";
import { HoverPreview } from "@/components/sections/work/hover-preview";
import { ArrowRight } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import type { WorkItem } from "@/content/work";

type Props = { items: WorkItem[] };

/**
 * Editorial table view of Selected Work. Aligned to the 12-column grid on
 * desktop with a cursor-following image preview, and composed cleanly as a
 * two-line scannable list on mobile.
 */
export function WorkIndex({ items }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="container-x" onPointerLeave={() => setHovered(null)}>
      {/* Desktop table header */}
      <div
        aria-hidden
        className="grid-layout hidden border-b border-line pb-3 label-mono text-muted lg:grid"
      >
        <span className="col-span-1">No.</span>
        <span className="col-span-4">Project</span>
        <span className="col-span-2">Role</span>
        <span className="col-span-3">Stack</span>
        <span className="col-span-2 text-right">Year</span>
      </div>

      <ul className="border-t border-line lg:border-t-0">
        {items.map((item) => (
          <li key={item.slug} className="border-b border-line">
            <NavLink
              href={`/work/${item.slug}`}
              data-cursor="View →"
              onPointerEnter={() => setHovered(item.slug)}
              onFocus={() => setHovered(item.slug)}
              onBlur={() => setHovered((prev) => (prev === item.slug ? null : prev))}
              className="group block py-6 transition-colors duration-200 hover:bg-surface/40 lg:py-7"
            >
              {/* Desktop 12-col row */}
              <div className="grid-layout hidden items-baseline lg:grid">
                <span className="col-span-1 label-mono text-muted transition-colors duration-200 group-hover:text-accent-ink">
                  {item.index}
                </span>

                <span className="col-span-4 font-display text-lead font-medium text-fg transition-transform duration-500 ease-out group-hover:translate-x-2">
                  {item.title}
                </span>

                <span className="col-span-2 text-sm text-muted">{item.role}</span>

                <span className="col-span-3 label-mono text-muted">
                  {item.stack.slice(0, 3).join(" · ")}
                </span>

                <span className="col-span-2 flex items-center justify-end gap-4">
                  <span className="label-mono text-fg">{item.year}</span>
                  <ArrowRight className="size-4 text-muted transition-[transform,color] duration-500 ease-out group-hover:translate-x-1 group-hover:text-accent-ink" />
                </span>
              </div>

              {/* Mobile / tablet composition */}
              <div className="space-y-2 lg:hidden">
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="label-mono text-accent-ink">{item.index}</span>
                    <span className="font-display text-lead font-medium text-fg">{item.title}</span>
                  </div>
                  <span className="shrink-0 label-mono text-muted">{item.year}</span>
                </div>
                <div className="flex items-center justify-between gap-4 pl-7">
                  <p className="label-mono text-muted">
                    {item.role} · {item.stack.slice(0, 2).join(" · ")}
                  </p>
                  <ArrowRight className="size-3.5 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </NavLink>
          </li>
        ))}
      </ul>

      <HoverPreview items={items} activeSlug={hovered} />
    </div>
  );
}

"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { HoverPreview } from "@/components/sections/work/hover-preview";
import { ArrowRight } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import type { WorkItem } from "@/content/work";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { loadGsap } from "@/lib/gsap";
import { dur, gsapEase, staggerRow } from "@/lib/motion";

type Props = {
  items: WorkItem[];
  onMounted?: () => void;
  onEnterComplete?: () => void;
};

/**
 * Editorial table view of Selected Work. Aligned to the 12-column grid on
 * desktop with staggered hairline + row entrances (< 900ms total for 6 rows),
 * left-to-right surface fill wipe & 1px accent edge bar mirrored on focus,
 * and a directional cursor-following image preview.
 */
export function WorkIndex({ items, onMounted, onEnterComplete }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    onMounted?.();
  }, [onMounted]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      onEnterComplete?.();
      return;
    }

    let cancelled = false;
    let revert: (() => void) | undefined;

    void loadGsap().then(({ gsap }) => {
      if (cancelled) return;

      const headerLine = root.querySelector<HTMLElement>("[data-index-header-line]");
      const headerLabels = root.querySelectorAll<HTMLElement>("[data-index-header]");
      const rows = Array.from(root.querySelectorAll<HTMLElement>("[data-index-row]"));

      const ctx = gsap.context(() => {
        if (reduced) {
          gsap.from(root, {
            opacity: 0,
            duration: dur.reduced,
            ease: "power1.out",
            clearProps: "opacity",
            onComplete: () => onEnterComplete?.(),
          });
          return;
        }

        const tl = gsap.timeline({
          onComplete: () => onEnterComplete?.(),
        });

        if (headerLine) {
          tl.from(
            headerLine,
            {
              scaleX: 0,
              duration: dur.rowReveal,
              ease: gsapEase.out,
              willChange: "transform",
              clearProps: "transform,willChange",
            },
            0,
          );
        }

        if (headerLabels.length) {
          tl.from(
            headerLabels,
            {
              opacity: 0,
              y: 8,
              duration: dur.rowReveal,
              ease: gsapEase.out,
              willChange: "transform,opacity",
              clearProps: "opacity,transform,willChange",
            },
            0.02,
          );
        }

        // Each row's bottom hairline draws in (scaleX), then its content fades up.
        // 6 rows * 48ms = 240ms offset + 40ms content lead + 600ms reveal = 880ms (< 900ms).
        rows.forEach((row, idx) => {
          const line = row.querySelector<HTMLElement>("[data-index-line]");
          const content = row.querySelector<HTMLElement>("[data-index-content]");
          const start = idx * staggerRow;

          if (line) {
            tl.from(
              line,
              {
                scaleX: 0,
                duration: dur.rowReveal,
                ease: gsapEase.out,
                willChange: "transform",
                clearProps: "transform,willChange",
              },
              start,
            );
          }

          if (content) {
            tl.from(
              content,
              {
                opacity: 0,
                y: 12,
                duration: dur.rowReveal,
                ease: gsapEase.out,
                willChange: "transform,opacity",
                clearProps: "opacity,transform,willChange",
              },
              start + 0.04,
            );
          }
        });
      }, root);

      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [onEnterComplete, reduced]);

  return (
    <div ref={rootRef} className="container-x" onPointerLeave={() => setHovered(null)}>
      {/* Desktop table header */}
      <div aria-hidden className="relative hidden pb-3 lg:block">
        <div className="grid-layout label-mono text-muted">
          <span data-index-header className="col-span-1">
            No.
          </span>
          <span data-index-header className="col-span-4">
            Project
          </span>
          <span data-index-header className="col-span-2">
            Role
          </span>
          <span data-index-header className="col-span-3">
            Stack
          </span>
          <span data-index-header className="col-span-2 text-right">
            Year
          </span>
        </div>
        <span
          data-index-header-line
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-line"
        />
      </div>

      <ul className="work-index-list border-t border-line lg:border-t-0">
        {items.map((item) => (
          <li key={item.slug} data-index-row className="relative">
            <NavLink
              href={`/work/${item.slug}`}
              data-cursor="View →"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setHovered(item.slug);
              }}
              className="work-index-row group relative -mx-3 block px-3 py-6 lg:py-7"
            >
              <div data-index-content className="relative z-10">
                {/* Desktop 12-col row */}
                <div className="grid-layout hidden items-baseline lg:grid">
                  <span className="col-span-1 label-mono text-muted transition-colors duration-[var(--dur-micro)] group-focus-visible:text-accent-ink fine:group-hover:text-accent-ink">
                    {item.index}
                  </span>

                  <span className="col-span-4 font-display text-lead font-medium text-fg transition-transform duration-[var(--dur-row)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:translate-x-2 motion-safe:fine:group-hover:translate-x-2">
                    {item.title}
                  </span>

                  <span className="col-span-2 text-sm text-muted">{item.role}</span>

                  <span className="col-span-3 label-mono text-muted">
                    {item.stack.slice(0, 3).join(" · ")}
                  </span>

                  <span className="col-span-2 flex items-center justify-end gap-4">
                    <span className="work-index-year label-mono text-fg transition-colors duration-[var(--dur-micro)]">
                      {item.year}
                    </span>
                    <ArrowRight className="size-4 text-muted transition-[transform,color] duration-[var(--dur-row)] ease-[var(--ease-out-expo)] group-focus-visible:text-accent-ink motion-safe:group-focus-visible:translate-x-1 fine:group-hover:text-accent-ink motion-safe:fine:group-hover:translate-x-1" />
                  </span>
                </div>

                {/* Mobile / tablet composition */}
                <div className="space-y-2 lg:hidden">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-3">
                      <span className="label-mono text-accent-ink">{item.index}</span>
                      <span className="font-display text-lead font-medium text-fg transition-transform duration-[var(--dur-row)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:translate-x-2">
                        {item.title}
                      </span>
                    </div>
                    <span className="work-index-year shrink-0 label-mono text-muted">
                      {item.year}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 pl-7">
                    <p className="label-mono text-muted">
                      {item.role} · {item.stack.slice(0, 2).join(" · ")}
                    </p>
                    <ArrowRight className="size-3.5 shrink-0 text-muted transition-[transform,color] duration-[var(--dur-mark)] ease-[var(--ease-out-expo)] group-focus-visible:text-accent-ink motion-safe:group-focus-visible:translate-x-1" />
                  </div>
                </div>
              </div>
            </NavLink>

            <span
              aria-hidden
              data-index-line
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-line"
            />
          </li>
        ))}
      </ul>

      <HoverPreview items={items} activeSlug={hovered} />
    </div>
  );
}

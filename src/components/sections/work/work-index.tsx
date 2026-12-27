"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { MediaPlaceholder } from "@/components/case-study/media-placeholder";
import { HoverPreview } from "@/components/sections/work/hover-preview";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { ArrowRight } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import { isPlaceholderMedia, type WorkItem } from "@/content/work";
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
 * desktop with staggered hairline + row entrances, left-to-right surface fill
 * wipe & 1px accent edge bar, cursor-following `HoverPreview` on fine pointers,
 * and a mutually exclusive Radix `HoverCard` driven strictly by `:focus-visible`.
 */
export function WorkIndex({ items, onMounted, onEnterComplete }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [focusedSlug, setFocusedSlug] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const pointerDownRef = useRef(false);
  const reduced = useReducedMotion();

  const itemsKey = items.map((item) => item.slug).join("|");

  useLayoutEffect(() => {
    onMounted?.();
  }, [onMounted]);

  useEffect(() => {
    setHovered(null);
    setFocusedSlug(null);
  }, [itemsKey]);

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
            <HoverCard
              open={focusedSlug === item.slug}
              onOpenChange={(nextOpen) => {
                if (!nextOpen) {
                  setFocusedSlug((prev) => (prev === item.slug ? null : prev));
                }
              }}
            >
              <HoverCardTrigger asChild>
                <NavLink
                  href={`/work/${item.slug}`}
                  data-cursor="View →"
                  onPointerDown={() => {
                    pointerDownRef.current = true;
                  }}
                  onPointerUp={() => {
                    pointerDownRef.current = false;
                  }}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") {
                      setFocusedSlug(null);
                      setHovered(item.slug);
                    }
                  }}
                  onFocus={(e) => {
                    let isFocusVisible = !pointerDownRef.current;
                    try {
                      isFocusVisible = e.currentTarget.matches(":focus-visible");
                    } catch {
                      // fallback to pointerDownRef check
                    }
                    pointerDownRef.current = false;
                    if (isFocusVisible) {
                      setHovered(null);
                      setFocusedSlug(item.slug);
                    }
                  }}
                  onBlur={() => {
                    setFocusedSlug((prev) => (prev === item.slug ? null : prev));
                  }}
                  className="work-index-row group relative -mx-3 block min-h-11 px-3 py-6 lg:py-7"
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
              </HoverCardTrigger>

              <HoverCardContent
                side="top"
                align="end"
                sideOffset={12}
                className="pointer-events-none hidden w-80 space-y-3 p-3 sm:block"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-line bg-bg">
                  {isPlaceholderMedia(item.cover) ? (
                    <MediaPlaceholder
                      label={item.cover.label}
                      title={item.cover.title}
                      todo={item.cover.todo}
                      compact
                    />
                  ) : (
                    <Image
                      src={item.cover}
                      alt={item.coverAlt}
                      fill
                      sizes="320px"
                      placeholder="blur"
                      className="object-cover object-top"
                    />
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="label-mono text-accent-ink">{item.index}</span>
                    <span className="label-mono text-muted">{item.year}</span>
                  </div>
                  <p className="font-display text-base font-medium text-fg">{item.title}</p>
                  <p className="line-clamp-2 text-sm text-muted">{item.summary}</p>
                  <p className="pt-1 label-mono text-muted">{item.stack.slice(0, 4).join(" · ")}</p>
                </div>
              </HoverCardContent>
            </HoverCard>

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

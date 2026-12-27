"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
import { MediaPlaceholder } from "@/components/case-study/media-placeholder";
import { isPlaceholderMedia, type WorkItem } from "@/content/work";
import { useLerpFollow } from "@/hooks/use-lerp-follow";
import { cssEase, durMs } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Props = {
  items: WorkItem[];
  activeSlug: string | null;
};

/**
 * Floating 16:10 image preview that follows the cursor with lerp when hovering
 * rows in the Index view. Switching rows triggers a directional clip-path wipe
 * (up or down matching row travel) while the previous image fades behind.
 * Hidden on touch & reduced motion. Never intercepts pointer events.
 */
export function HoverPreview({ items, activeSlug }: Props) {
  const visible = activeSlug !== null;
  const { ref, enabled } = useLerpFollow<HTMLDivElement>({
    active: visible,
    lerp: 0.14,
    offsetX: 28,
    offsetY: -104,
    width: 352,
    height: 220,
  });

  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prevIdxRef = useRef<number | null>(null);
  const itemsKey = items.map((item) => item.slug).join("|");

  useLayoutEffect(() => {
    prevIdxRef.current = null;
    layerRefs.current.forEach((el) => {
      if (!el) return;
      el.getAnimations().forEach((a) => a.cancel());
      el.style.willChange = "";
      el.style.opacity = "0";
      el.style.clipPath = "";
    });
  }, [itemsKey]);

  useLayoutEffect(() => {
    if (!enabled) return;

    const nextIdx = activeSlug ? items.findIndex((item) => item.slug === activeSlug) : -1;
    const resolvedNext = nextIdx >= 0 ? nextIdx : null;
    const prevIdx = prevIdxRef.current;

    // Closing: keep the last rendered layer intact while the outer frame clips shut.
    if (resolvedNext === null) {
      prevIdxRef.current = null;
      return;
    }

    const durationMs = durMs.row;
    const easing = cssEase.out;

    layerRefs.current.forEach((el, idx) => {
      if (!el) return;
      el.getAnimations().forEach((a) => a.cancel());
      el.style.willChange = "";

      if (idx !== resolvedNext && idx !== prevIdx) {
        el.style.zIndex = "0";
        el.style.opacity = "0";
        el.style.clipPath = "";
      }
    });

    const nextEl = layerRefs.current[resolvedNext];
    if (!nextEl) {
      prevIdxRef.current = resolvedNext;
      return;
    }

    // Fresh open (from no active row): show immediately inside outer container clip reveal.
    if (prevIdx === null || prevIdx === resolvedNext) {
      nextEl.style.zIndex = "2";
      nextEl.style.opacity = "1";
      nextEl.style.clipPath = "inset(0% 0% 0% 0%)";
      prevIdxRef.current = resolvedNext;
      return;
    }

    const prevEl = layerRefs.current[prevIdx];
    const movingDown = resolvedNext > prevIdx;

    if (prevEl) {
      prevEl.style.zIndex = "1";
      prevEl.style.opacity = "1";
      prevEl.style.clipPath = "inset(0% 0% 0% 0%)";
      prevEl.style.willChange = "opacity";
      const outAnim = prevEl.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: durationMs,
        easing,
        fill: "forwards",
      });
      outAnim.onfinish = () => {
        prevEl.style.opacity = "0";
        prevEl.style.willChange = "";
        outAnim.cancel();
      };
    }

    nextEl.style.zIndex = "2";
    nextEl.style.opacity = "1";
    nextEl.style.willChange = "clip-path";

    const startClip = movingDown ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)";
    const inAnim = nextEl.animate([{ clipPath: startClip }, { clipPath: "inset(0% 0% 0% 0%)" }], {
      duration: durationMs,
      easing,
      fill: "forwards",
    });
    inAnim.onfinish = () => {
      nextEl.style.clipPath = "inset(0% 0% 0% 0%)";
      nextEl.style.willChange = "";
      inAnim.cancel();
    };

    prevIdxRef.current = resolvedNext;
  }, [activeSlug, enabled, items]);

  useEffect(() => {
    const layers = layerRefs.current;
    return () => {
      layers.forEach((el) => {
        if (!el) return;
        el.getAnimations().forEach((a) => a.cancel());
        el.style.willChange = "";
      });
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      data-visible={visible || undefined}
      className={cn(
        "hover-preview-frame pointer-events-none fixed top-0 left-0 z-40 hidden h-[220px] w-[352px] overflow-hidden rounded-md border border-line-strong bg-surface lg:block",
        visible
          ? "opacity-100 [clip-path:inset(0%_0%_0%_0%)]"
          : "opacity-0 [clip-path:inset(100%_0%_0%_0%)]",
      )}
    >
      {items.map((item, idx) => {
        const isActive = visible && item.slug === activeSlug;
        return (
          <div
            key={item.slug}
            ref={(el) => {
              layerRefs.current[idx] = el;
            }}
            style={{
              opacity: 0,
              viewTransitionName: isActive ? `work-${item.slug}` : undefined,
            }}
            className={cn("absolute inset-0", isActive && "vt-work-cover")}
          >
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
                alt=""
                fill
                sizes="352px"
                placeholder="blur"
                className="object-cover object-top"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

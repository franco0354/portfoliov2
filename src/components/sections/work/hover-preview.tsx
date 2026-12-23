"use client";

import Image from "next/image";
import { MediaPlaceholder } from "@/components/case-study/media-placeholder";
import { isPlaceholderMedia, type WorkItem } from "@/content/work";
import { useLerpFollow } from "@/hooks/use-lerp-follow";
import { cn } from "@/lib/utils";

type Props = {
  items: WorkItem[];
  activeSlug: string | null;
};

/**
 * Floating 16:10 image preview that follows the cursor with lerp when hovering
 * rows in the Index view. Pre-renders all covers inside the stack so sweeping
 * across rows switches instantly with zero flash. Hidden on touch & reduced motion.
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

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      data-visible={visible || undefined}
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-40 hidden h-[220px] w-[352px] overflow-hidden rounded-md border border-line-strong bg-surface will-change-transform lg:block",
        "transition-[clip-path,opacity] duration-500 ease-out",
        visible
          ? "opacity-100 [clip-path:inset(0%_0%_0%_0%)]"
          : "opacity-0 [clip-path:inset(100%_0%_0%_0%)]",
      )}
    >
      {items.map((item) => {
        const isCurrent = item.slug === activeSlug;
        return (
          <div
            key={item.slug}
            className={cn(
              "absolute inset-0 transition-[opacity,transform] duration-500 ease-out",
              isCurrent ? "scale-100 opacity-100" : "scale-105 opacity-0",
            )}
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

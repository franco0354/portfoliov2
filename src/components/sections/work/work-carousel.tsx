"use client";

import useEmblaCarousel from "embla-carousel-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { MediaPlaceholder } from "@/components/case-study/media-placeholder";
import { CarouselControls } from "@/components/ui/carousel/carousel-controls";
import { useCarouselTween } from "@/components/ui/carousel/use-carousel-tween";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import { ParallaxFrame } from "@/components/ui/parallax-frame";
import { isPlaceholderMedia, type WorkItem } from "@/content/work";
import { clamp, cn } from "@/lib/utils";

type Props = { items: WorkItem[] };

/** Align every snapped slide to column 1 of `.container-x` from 360px to 2560px. */
function gridAlign(viewSize: number) {
  const margin = viewSize >= 1024 ? clamp(viewSize * 0.04, 40, 80) : viewSize >= 640 ? 32 : 20;
  return Math.max(margin, (viewSize - 2000) / 2 + margin);
}

/**
 * 5A Selected Work carousel.
 * Large 70vw (88vw mobile) cards with drag, momentum, snap, wheel/trackpad
 * support, inactive slide scale/opacity, dual-axis image parallax, mono
 * counter + progress hairline, and full keyboard accessibility.
 */
export function WorkCarousel({ items }: Props) {
  const [wheelPlugin] = useState(() => WheelGesturesPlugin());
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: gridAlign,
      containScroll: false,
      duration: 28,
    },
    [wheelPlugin],
  );

  const [selected, setSelected] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(items.length > 1);
  const [announcement, setAnnouncement] = useState("");
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const moved = useRef(false);

  const { progressRef } = useCarouselTween(emblaApi, items.length, { parallax: 4 });

  const sync = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    sync();
    emblaApi.on("select", sync);
    emblaApi.on("reInit", sync);
    return () => {
      emblaApi.off("select", sync);
      emblaApi.off("reInit", sync);
    };
  }, [emblaApi, sync]);

  const announce = useCallback(
    (index: number) => {
      const item = items[index];
      if (item) setAnnouncement(`Slide ${index + 1} of ${items.length}: ${item.title}`);
    },
    [items],
  );

  const goPrev = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
    announce(Math.max(0, emblaApi.selectedScrollSnap()));
  }, [emblaApi, announce]);

  const goNext = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
    announce(Math.min(items.length - 1, emblaApi.selectedScrollSnap()));
  }, [emblaApi, announce, items.length]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (!emblaApi) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "Home") {
      event.preventDefault();
      emblaApi.scrollTo(0);
      announce(0);
    } else if (event.key === "End") {
      event.preventDefault();
      emblaApi.scrollTo(items.length - 1);
      announce(items.length - 1);
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      onKeyDown={onKeyDown}
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Full-bleed viewport aligned on the left to the Swiss grid margin */}
      <div
        ref={emblaRef}
        tabIndex={0}
        aria-label="Project slides, drag or use left and right arrow keys"
        data-cursor="Drag"
        onPointerDown={(e) => {
          dragStart.current = { x: e.clientX, y: e.clientY };
          moved.current = false;
        }}
        onPointerMove={(e) => {
          if (!dragStart.current) return;
          if (Math.hypot(e.clientX - dragStart.current.x, e.clientY - dragStart.current.y) > 8) {
            moved.current = true;
          }
        }}
        onPointerUp={() => {
          dragStart.current = null;
        }}
        className="work-track overflow-hidden select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink"
      >
        <div className="work-track-inner flex gap-5 sm:gap-7 lg:gap-10">
          {items.map((item, index) => {
            const active = index === selected;
            return (
              <article
                key={item.slug}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${items.length}: ${item.title}`}
                className="w-[88vw] shrink-0 snap-start sm:w-[80vw] lg:w-[min(66vw,960px)]"
              >
                <div data-slide-card className="origin-top-left will-change-[transform,opacity]">
                  {/* Image frame: vertical scroll parallax + horizontal Embla parallax */}
                  <NavLink
                    href={`/work/${item.slug}`}
                    draggable={false}
                    data-slide-media
                    onClick={(e) => {
                      if (moved.current) e.preventDefault();
                    }}
                    aria-label={`Read ${item.title} case study`}
                    className="group block overflow-hidden rounded-md border border-line bg-surface transition-colors duration-300 will-change-[opacity] hover:border-line-strong"
                  >
                    <ParallaxFrame
                      amount={3.5}
                      style={{ viewTransitionName: `work-${item.slug}` }}
                      className="aspect-[16/10] w-full lg:aspect-[16/9]"
                    >
                      <div data-slide-parallax className="relative size-full will-change-transform">
                        {isPlaceholderMedia(item.cover) ? (
                          <MediaPlaceholder
                            label={item.cover.label}
                            title={item.cover.title}
                            todo={item.cover.todo}
                          />
                        ) : (
                          <Image
                            src={item.cover}
                            alt={item.coverAlt}
                            fill
                            draggable={false}
                            placeholder="blur"
                            priority={index === 0}
                            sizes="(max-width: 640px) 88vw, (max-width: 1024px) 80vw, 66vw"
                            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                          />
                        )}
                      </div>
                    </ParallaxFrame>
                  </NavLink>

                  {/* Editorial metadata bar */}
                  <div className="mt-5 sm:mt-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-line pb-4">
                      <NavLink
                        href={`/work/${item.slug}`}
                        data-cursor="View →"
                        onClick={(e) => {
                          if (moved.current) e.preventDefault();
                        }}
                        className="group inline-flex items-baseline gap-3 sm:gap-4"
                      >
                        <span
                          className={cn(
                            "label-mono transition-colors duration-300",
                            active ? "text-accent-ink" : "text-muted",
                          )}
                        >
                          {item.index}
                        </span>
                        <h3 className="text-h3 text-fg">
                          <span className="link-wipe">{item.title}</span>
                        </h3>
                      </NavLink>

                      <p className="label-mono text-muted">
                        <span>{item.role}</span>
                        <span className="mx-2 text-line-strong">/</span>
                        <span className="text-fg">{item.year}</span>
                      </p>
                    </div>

                    <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                      <div className="space-y-3">
                        <p className="max-w-[54ch] text-sm text-muted">{item.summary}</p>
                        <p className="label-mono text-muted">
                          {item.stack.slice(0, 5).join(" · ")}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-5">
                        <NavLink
                          href={`/work/${item.slug}`}
                          data-cursor="View →"
                          onClick={(e) => {
                            if (moved.current) e.preventDefault();
                          }}
                          className="group inline-flex items-center gap-2 label-mono text-fg"
                        >
                          <span className="link-wipe">Case study</span>
                          <ArrowRight className="size-3.5 transition-transform duration-500 ease-out group-hover:translate-x-1" />
                        </NavLink>

                        {item.live && (
                          <a
                            href={item.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1.5 label-mono text-muted transition-colors duration-200 hover:text-fg"
                          >
                            <span className="link-wipe">Live</span>
                            <ArrowUpRight className="size-3 transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        )}

                        {item.github && (
                          <a
                            href={item.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1.5 label-mono text-muted transition-colors duration-200 hover:text-fg"
                          >
                            <span className="link-wipe">Code</span>
                            <ArrowUpRight className="size-3 transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Counter, progress hairline and prev/next controls */}
      <div className="container-x mt-10 sm:mt-12">
        <CarouselControls
          selected={selected}
          count={items.length}
          canPrev={canPrev}
          canNext={canNext}
          onPrev={goPrev}
          onNext={goNext}
          progressRef={progressRef}
          itemLabel="project"
        />
      </div>
    </div>
  );
}

"use client";

import useEmblaCarousel from "embla-carousel-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { MediaPlaceholder } from "@/components/case-study/media-placeholder";
import { CarouselControls } from "@/components/ui/carousel/carousel-controls";
import { useCarouselTween } from "@/components/ui/carousel/use-carousel-tween";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { isPlaceholderMedia, type WorkItem } from "@/content/work";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { trackOutboundClick } from "@/lib/analytics";
import { loadGsap } from "@/lib/gsap";
import { dur, gsapEase, stagger } from "@/lib/motion";
import { clamp, cn } from "@/lib/utils";

type Props = {
  items: WorkItem[];
  animateEntrance?: boolean;
  onMounted?: () => void;
  onEnterComplete?: () => void;
};

/** Align every snapped slide to column 1 of `.container-x` from 360px to 2560px. */
function gridAlign(viewSize: number) {
  const margin = viewSize >= 1024 ? clamp(viewSize * 0.04, 40, 80) : viewSize >= 640 ? 32 : 20;
  return Math.max(margin, (viewSize - 2000) / 2 + margin);
}

/**
 * 5A Selected Work carousel.
 * Large 70vw (88vw mobile) cards with drag, momentum, snap, wheel/trackpad
 * support, inactive slide scale/opacity, 1:1 crisp media rendering (parallax: 0),
 * corner registration marks, active pixel indicator, NumberTicker odometer counter,
 * Progress hairline, and full keyboard accessibility.
 */
export function WorkCarousel({
  items,
  animateEntrance = false,
  onMounted,
  onEnterComplete,
}: Props) {
  const [wheelPlugin] = useState(() => WheelGesturesPlugin());
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: gridAlign,
      containScroll: false,
      duration: 28,
    },
    [wheelPlugin],
  );

  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(items.length > 1);
  const [announcement, setAnnouncement] = useState("");
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const moved = useRef(false);

  const itemsKey = items.map((item) => item.slug).join("|");
  const prevItemsKeyRef = useRef(itemsKey);

  // Keep parallax: 0 to preserve 1:1 pixel-crisp UI screenshot rendering at rest.
  const { progressRef } = useCarouselTween(emblaApi, items.length, { parallax: 0 });

  useLayoutEffect(() => {
    onMounted?.();
  }, [onMounted]);

  useEffect(() => {
    if (prevItemsKeyRef.current === itemsKey) return;
    prevItemsKeyRef.current = itemsKey;
    setSelected(0);
    setAnnouncement("");
    if (emblaApi) {
      emblaApi.reInit();
      emblaApi.scrollTo(0, true);
      setCanPrev(emblaApi.canScrollPrev());
      setCanNext(emblaApi.canScrollNext());
    }
  }, [emblaApi, itemsKey]);

  useEffect(() => {
    if (!animateEntrance) return;
    const root = rootRef.current;
    if (!root) {
      onEnterComplete?.();
      return;
    }

    let cancelled = false;
    let revert: (() => void) | undefined;

    void loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      const slides = Array.from(root.querySelectorAll<HTMLElement>("[data-carousel-slide]")).slice(
        0,
        3,
      );
      const controls = root.querySelector<HTMLElement>("[data-carousel-controls]");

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

        if (slides.length) {
          tl.from(
            slides,
            {
              opacity: 0,
              y: 16,
              duration: dur.rowReveal,
              stagger,
              ease: gsapEase.out,
              willChange: "transform,opacity",
              clearProps: "opacity,transform,willChange",
            },
            0,
          );
        }

        if (controls) {
          tl.from(
            controls,
            {
              opacity: 0,
              y: 10,
              duration: dur.rowReveal,
              ease: gsapEase.out,
              willChange: "transform,opacity",
              clearProps: "opacity,transform,willChange",
            },
            stagger * 2,
          );
        }
      }, root);

      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [animateEntrance, onEnterComplete, reduced]);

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
      ref={rootRef}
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
        className="work-track -my-2 overflow-hidden py-2 select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink focus-visible:outline-solid"
      >
        <div className="work-track-inner flex gap-5 sm:gap-7 lg:gap-10">
          {items.map((item, index) => {
            const active = index === selected;
            return (
              <article
                key={item.slug}
                data-carousel-slide
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${items.length}: ${item.title}`}
                className="w-[88vw] shrink-0 snap-start sm:w-[80vw] lg:w-[var(--carousel-slide-w)]"
              >
                <div data-slide-card className="origin-top-left">
                  {/* Image frame: 1:1 crisp rendering at rest + 4 Swiss corner registration marks */}
                  <NavLink
                    href={`/work/${item.slug}`}
                    draggable={false}
                    data-slide-media
                    data-cursor="Drag"
                    onClick={(e) => {
                      if (moved.current) e.preventDefault();
                    }}
                    aria-label={`Read ${item.title} case study`}
                    className="work-card-link group relative block rounded-md"
                  >
                    <span aria-hidden className="work-corner work-corner-tl" />
                    <span aria-hidden className="work-corner work-corner-tr" />
                    <span aria-hidden className="work-corner work-corner-bl" />
                    <span aria-hidden className="work-corner work-corner-br" />

                    <div className="overflow-hidden rounded-md border border-line bg-surface transition-colors duration-[var(--dur-mark)] group-focus-visible:border-line-strong fine:group-hover:border-line-strong">
                      <div
                        style={{ viewTransitionName: `work-${item.slug}` }}
                        className="vt-work-cover relative aspect-[16/10] w-full overflow-hidden"
                      >
                        <div data-slide-parallax className="relative size-full">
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
                              quality={95}
                              draggable={false}
                              placeholder="blur"
                              priority={index === 0}
                              sizes="(max-width: 640px) 88vw, (max-width: 1024px) 80vw, min(66vw, 960px)"
                              className="object-cover object-top transition-transform duration-[var(--dur-hairline)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:scale-[1.015] motion-safe:fine:group-hover:scale-[1.015]"
                            />
                          )}
                        </div>
                      </div>
                    </div>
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
                        <span className="inline-flex items-center gap-2">
                          <span
                            aria-hidden
                            className={cn(
                              "slide-pixel inline-block size-[5px] shrink-0 bg-accent",
                              active ? "scale-100 opacity-100" : "scale-0 opacity-0",
                            )}
                          />
                          <span
                            className={cn(
                              "label-mono transition-colors duration-[var(--dur-mark)]",
                              active ? "text-accent-ink" : "text-muted",
                            )}
                          >
                            {item.index}
                          </span>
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

                      <div className="flex shrink-0 items-center gap-4">
                        <NavLink
                          href={`/work/${item.slug}`}
                          data-cursor="View →"
                          onClick={(e) => {
                            if (moved.current) e.preventDefault();
                          }}
                          className="group inline-flex min-h-11 items-center gap-2 px-1 label-mono text-fg"
                        >
                          <span className="link-wipe">Case study</span>
                          <ArrowRight className="size-3.5 transition-transform duration-[var(--dur-row)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:translate-x-1 motion-safe:fine:group-hover:translate-x-1" />
                        </NavLink>

                        {item.live && (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <a
                                href={item.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackOutboundClick(item.slug, "live")}
                                className="group inline-flex min-h-11 items-center gap-1.5 px-1 label-mono text-muted transition-colors duration-[var(--dur-micro)] hover:text-fg focus-visible:text-fg"
                              >
                                <span className="link-wipe">Live</span>
                                <ArrowUpRight className="size-3 transition-transform duration-[var(--dur-row)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5 motion-safe:fine:group-hover:translate-x-0.5 motion-safe:fine:group-hover:-translate-y-0.5" />
                              </a>
                            </TooltipTrigger>
                            <TooltipContent>Open live deployment</TooltipContent>
                          </Tooltip>
                        )}

                        {item.github && (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <a
                                href={item.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackOutboundClick(item.slug, "github")}
                                className="group inline-flex min-h-11 items-center gap-1.5 px-1 label-mono text-muted transition-colors duration-[var(--dur-micro)] hover:text-fg focus-visible:text-fg"
                              >
                                <span className="link-wipe">Code</span>
                                <ArrowUpRight className="size-3 transition-transform duration-[var(--dur-row)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5 motion-safe:fine:group-hover:translate-x-0.5 motion-safe:fine:group-hover:-translate-y-0.5" />
                              </a>
                            </TooltipTrigger>
                            <TooltipContent>View GitHub repository</TooltipContent>
                          </Tooltip>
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
      <div data-carousel-controls className="container-x mt-10 sm:mt-12">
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

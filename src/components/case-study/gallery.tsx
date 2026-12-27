"use client";

import useEmblaCarousel from "embla-carousel-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LoopVideo } from "@/components/case-study/loop-video";
import { MediaPlaceholder } from "@/components/case-study/media-placeholder";
import { Button } from "@/components/ui/button";
import { CarouselControls } from "@/components/ui/carousel/carousel-controls";
import { NumberTicker } from "@/components/ui/motion/number-ticker";
import { Highlight, HighlightItem } from "@/components/ui/motion/highlight";
import type { LightboxSlide, OriginRect } from "@/components/ui/morphing-modal";
import { isPlaceholderMedia, type WorkImageMedia } from "@/content/work";
import type { WorkMedia } from "@/content/work-gallery";
import { clamp, cn, pad } from "@/lib/utils";

const LazyMorphingLightbox = dynamic(
  () => import("@/components/ui/morphing-modal").then((mod) => mod.MorphingLightbox),
  { ssr: false },
);

type Props = {
  media: WorkMedia[];
  projectTitle: string;
};

/**
 * 5B Case study gallery.
 * Calm Embla 1:1 carousel with `Highlight` thumbnail indicator, `CarouselControls`,
 * and lazy-loaded `MorphingLightbox` (Center Morph + focus trap + Esc).
 * Static frames remain natively scrollable without JS.
 */
export function CaseGallery({ media, projectTitle }: Props) {
  const [wheelPlugin] = useState(() => WheelGesturesPlugin());
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", duration: 26 }, [wheelPlugin]);

  const [selected, setSelected] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(media.length > 1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [hasOpenedLightbox, setHasOpenedLightbox] = useState(false);
  const [originRect, setOriginRect] = useState<OriginRect | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const progressRef = useRef<HTMLDivElement>(null);

  const multiple = media.length > 1;
  const current = media[selected] ?? media[0];

  const lightboxSlides = useMemo<LightboxSlide[]>(
    () =>
      media
        .filter((item): item is WorkImageMedia => !isPlaceholderMedia(item))
        .map((item) => ({
          src: item.src,
          alt: item.alt,
          caption: item.caption,
        })),
    [media],
  );

  const lightboxIndex = useMemo(() => {
    if (!current || isPlaceholderMedia(current)) return 0;
    const found = lightboxSlides.findIndex((slide) => slide.src === current.src);
    return found >= 0 ? found : 0;
  }, [current, lightboxSlides]);

  const sync = useCallback(() => {
    if (!emblaApi) return;
    const idx = emblaApi.selectedScrollSnap();
    setSelected(idx);
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
    if (progressRef.current && media.length > 0) {
      const progress = clamp(emblaApi.scrollProgress(), 0, 1);
      const minFill = 1 / media.length;
      const fill = minFill + progress * (1 - minFill);
      progressRef.current.style.transform = `scaleX(${fill.toFixed(4)})`;
    }
  }, [emblaApi, media.length]);

  useEffect(() => {
    if (!emblaApi) return;
    sync();
    emblaApi.on("select", sync);
    emblaApi.on("scroll", sync);
    emblaApi.on("reInit", sync);
    return () => {
      emblaApi.off("select", sync);
      emblaApi.off("scroll", sync);
      emblaApi.off("reInit", sync);
    };
  }, [emblaApi, sync]);

  const goTo = useCallback(
    (index: number) => {
      const next = clamp(index, 0, media.length - 1);
      emblaApi?.scrollTo(next);
      setSelected(next);
      setAnnouncement(`Image ${next + 1} of ${media.length}: ${media[next]?.caption ?? ""}`);
    },
    [emblaApi, media],
  );

  const openLightbox = useCallback(
    (index: number, triggerEl?: HTMLElement | null) => {
      if (lightboxSlides.length === 0) return;
      goTo(index);
      if (triggerEl) {
        const rect = triggerEl.getBoundingClientRect();
        setOriginRect({
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        });
      } else {
        setOriginRect(null);
      }
      setHasOpenedLightbox(true);
      setLightboxOpen(true);
    },
    [goTo, lightboxSlides.length],
  );

  const handleLightboxIndexChange = useCallback(
    (nextLightboxIndex: number) => {
      const targetSlide = lightboxSlides[nextLightboxIndex];
      if (!targetSlide) return;
      const mediaIdx = media.findIndex(
        (item) => !isPlaceholderMedia(item) && item.src === targetSlide.src,
      );
      if (mediaIdx >= 0) goTo(mediaIdx);
    },
    [goTo, lightboxSlides, media],
  );

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!multiple || lightboxOpen) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(selected - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(selected + 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(media.length - 1);
    }
  };

  if (!media.length) return null;

  return (
    <section aria-labelledby="gallery-title" className="container-x pt-16 sm:pt-20 lg:pt-24">
      <div data-section-header className="relative pt-8 sm:pt-10">
        <div
          aria-hidden
          data-header-line
          className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-line"
        />
        <div className="grid-layout">
          <div className="col-span-full flex items-baseline justify-between lg:col-span-12">
            <div>
              <p data-header-meta className="label-mono text-accent-ink">
                (Gallery)
              </p>
              <h2
                id="gallery-title"
                data-split
                className="mt-2 font-display text-h3 font-medium text-fg"
              >
                Screens &amp; details
              </h2>
            </div>
            <p data-header-meta className="label-mono text-muted">
              <NumberTicker value={media.length} pad={2} startOnView />{" "}
              {media.length === 1 ? "Frame" : "Frames"}
            </p>
          </div>
        </div>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={`${projectTitle} image gallery`}
        onKeyDown={handleKeyDown}
        data-reveal
        className="mt-8 sm:mt-10"
      >
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </div>

        <div
          ref={emblaRef}
          tabIndex={0}
          aria-label="Gallery slides, use left and right arrow keys"
          className="overflow-hidden rounded-md border border-line bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink focus-visible:outline-solid [html:not(.js)_&]:snap-x [html:not(.js)_&]:snap-mandatory [html:not(.js)_&]:overflow-x-auto"
        >
          <div className="flex">
            {media.map((slide, idx) => (
              <figure
                key={idx}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${media.length}: ${slide.alt}`}
                className="w-full shrink-0 [html:not(.js)_&]:snap-start"
              >
                {!isPlaceholderMedia(slide) && slide.video ? (
                  <div className="group relative aspect-[16/10] w-full overflow-hidden bg-surface">
                    <LoopVideo
                      poster={slide.src}
                      alt={slide.alt}
                      video={slide.video}
                      active={idx === selected && !lightboxOpen}
                      sizes="(max-width: 1024px) 100vw, 90vw"
                      imgClassName="transition-transform duration-[var(--dur-hairline)] ease-[var(--ease-out-expo)] motion-safe:group-focus-within:scale-[1.015] motion-safe:fine:group-hover:scale-[1.015]"
                    />
                    <button
                      type="button"
                      data-requires-js
                      onClick={(e) => openLightbox(idx, e.currentTarget)}
                      data-cursor="Zoom"
                      aria-label={`Open ${slide.alt} fullscreen`}
                      className="absolute inset-0 z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-ink focus-visible:outline-solid"
                    />
                  </div>
                ) : isPlaceholderMedia(slide) ? (
                  <div className="relative block aspect-[16/10] w-full overflow-hidden bg-surface">
                    <MediaPlaceholder label={slide.label} title={slide.title} todo={slide.todo} />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => openLightbox(idx, e.currentTarget)}
                    data-cursor="Zoom"
                    aria-label={`Open ${slide.alt} fullscreen`}
                    className="group relative block aspect-[16/10] w-full overflow-hidden bg-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-ink focus-visible:outline-solid"
                  >
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      quality={95}
                      placeholder="blur"
                      sizes="(max-width: 1024px) 100vw, 90vw"
                      className="object-cover object-top transition-transform duration-[var(--dur-hairline)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:scale-[1.015] motion-safe:fine:group-hover:scale-[1.015]"
                    />
                  </button>
                )}
              </figure>
            ))}
          </div>
        </div>

        {/* Caption & fullscreen trigger */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <p className="max-w-[65ch] text-sm text-muted">
            <span className="mr-3 label-mono text-accent-ink">Fig. {pad(selected + 1)}</span>
            {current.caption}
          </p>
          {lightboxSlides.length > 0 && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              data-requires-js
              onClick={(e) => openLightbox(selected, e.currentTarget)}
            >
              <span>View fullscreen</span>
            </Button>
          )}
        </div>

        {/* Thumbnails + controls when multiple slides exist */}
        {multiple && (
          <>
            <div data-requires-js role="group" aria-label="Choose gallery image" className="mt-5">
              <Highlight
                mode="parent"
                useLayoutId={false}
                controlledItems
                value={String(selected)}
                containerClassName="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-6"
                style={{ zIndex: 10 }}
                className="pointer-events-none rounded-sm border-2 border-accent bg-transparent"
              >
                {media.map((slide, idx) => {
                  const active = idx === selected;
                  return (
                    <HighlightItem key={idx} value={String(idx)} asChild>
                      <button
                        type="button"
                        aria-pressed={active}
                        aria-label={`View image ${idx + 1}: ${slide.alt}`}
                        onClick={() => goTo(idx)}
                        className={cn(
                          "relative aspect-[16/10] min-h-11 overflow-hidden rounded-sm border bg-surface transition-[border-color,opacity] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink focus-visible:outline-solid",
                          active
                            ? "border-transparent opacity-100"
                            : "border-line opacity-65 fine:hover:border-line-strong fine:hover:opacity-95",
                        )}
                      >
                        {isPlaceholderMedia(slide) ? (
                          <MediaPlaceholder
                            label={slide.label}
                            title={slide.title}
                            todo={slide.todo}
                            compact
                          />
                        ) : (
                          <Image
                            src={slide.src}
                            alt=""
                            fill
                            sizes="180px"
                            className="object-cover object-top"
                          />
                        )}
                      </button>
                    </HighlightItem>
                  );
                })}
              </Highlight>
            </div>

            <CarouselControls
              selected={selected}
              count={media.length}
              canPrev={canPrev}
              canNext={canNext}
              onPrev={() => goTo(selected - 1)}
              onNext={() => goTo(selected + 1)}
              progressRef={progressRef}
              itemLabel="image"
              className="mt-6"
            />
          </>
        )}
      </div>

      {hasOpenedLightbox && (
        <LazyMorphingLightbox
          open={lightboxOpen}
          onOpenChange={setLightboxOpen}
          slides={lightboxSlides}
          index={lightboxIndex}
          onIndexChange={handleLightboxIndexChange}
          originRect={originRect}
        />
      )}
    </section>
  );
}

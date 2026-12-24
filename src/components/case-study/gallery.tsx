"use client";

import useEmblaCarousel from "embla-carousel-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { LoopVideo } from "@/components/case-study/loop-video";
import { MediaPlaceholder } from "@/components/case-study/media-placeholder";
import { CarouselControls } from "@/components/ui/carousel/carousel-controls";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { isPlaceholderMedia } from "@/content/work";
import type { WorkMedia } from "@/content/work-gallery";
import { useLenis } from "@/hooks/use-lenis";
import { clamp, cn, pad } from "@/lib/utils";

type Props = {
  media: WorkMedia[];
  projectTitle: string;
};

/**
 * 5B Case study gallery.
 * Embla carousel with captions, thumbnail strip, keyboard navigation and a
 * native <dialog> fullscreen lightbox. Degrades cleanly when JS is off.
 */
export function CaseGallery({ media, projectTitle }: Props) {
  const [wheelPlugin] = useState(() => WheelGesturesPlugin());
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", duration: 26 }, [wheelPlugin]);

  const [selected, setSelected] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(media.length > 1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const progressRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  const multiple = media.length > 1;
  const current = media[selected] ?? media[0];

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

  const openLightbox = (index: number) => {
    goTo(index);
    setLightboxOpen(true);
    lenis?.stop();
    dialogRef.current?.showModal();
  };

  const closeLightbox = useCallback(() => {
    dialogRef.current?.close();
    setLightboxOpen(false);
    lenis?.start();
  }, [lenis]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setLightboxOpen(false);
      lenis?.start();
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, [lenis]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!multiple) return;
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
              {pad(media.length)} {media.length === 1 ? "Frame" : "Frames"}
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
          className="overflow-hidden rounded-md border border-line bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink"
        >
          <div className="flex">
            {media.map((slide, idx) => (
              <figure
                key={idx}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${media.length}: ${slide.alt}`}
                className="w-full shrink-0"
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
                      onClick={() => openLightbox(idx)}
                      data-cursor="Zoom"
                      aria-label={`Open ${slide.alt} fullscreen`}
                      className="absolute inset-0 z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-ink"
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => openLightbox(idx)}
                    data-cursor="Zoom"
                    aria-label={`Open ${slide.alt} fullscreen`}
                    className="group relative block aspect-[16/10] w-full overflow-hidden bg-surface"
                  >
                    {isPlaceholderMedia(slide) ? (
                      <MediaPlaceholder
                        label={slide.label}
                        title={slide.title}
                        todo={slide.todo}
                      />
                    ) : (
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        quality={95}
                        placeholder="blur"
                        sizes="(max-width: 1024px) 100vw, 90vw"
                        className="object-cover object-top transition-transform duration-[var(--dur-hairline)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:scale-[1.015] motion-safe:fine:group-hover:scale-[1.015]"
                      />
                    )}
                  </button>
                )}
              </figure>
            ))}
          </div>
        </div>

        {/* Caption & fullscreen trigger */}
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-5">
          <p className="max-w-[65ch] text-sm text-muted">
            <span className="mr-3 label-mono text-accent-ink">Fig. {pad(selected + 1)}</span>
            {current.caption}
          </p>
          <button
            type="button"
            data-requires-js
            onClick={() => openLightbox(selected)}
            className="group shrink-0 label-mono text-fg"
          >
            <span className="link-wipe">Fullscreen</span>
          </button>
        </div>

        {/* Thumbnails + controls when multiple slides exist */}
        {multiple && (
          <>
            <div
              data-requires-js
              role="tablist"
              aria-label="Choose gallery image"
              className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-6"
            >
              {media.map((slide, idx) => {
                const active = idx === selected;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`View image ${idx + 1}: ${slide.alt}`}
                    onClick={() => goTo(idx)}
                    className={cn(
                      "relative aspect-[16/10] overflow-hidden rounded-sm border bg-surface transition-[border-color,opacity] duration-200",
                      active
                        ? "border-accent opacity-100"
                        : "border-line opacity-55 hover:border-line-strong hover:opacity-90",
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
                );
              })}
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

      {/* Native <dialog> fullscreen lightbox (focus trap + Esc built in) */}
      <dialog
        ref={dialogRef}
        aria-label={`${projectTitle} fullscreen image viewer`}
        onKeyDown={handleKeyDown}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLightbox();
        }}
        className="lightbox-dialog"
      >
        {lightboxOpen && (
          <div className="flex h-dvh w-full flex-col justify-between p-4 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
              <p className="label-mono text-muted">
                <span className="text-fg">{pad(selected + 1)}</span> / {pad(media.length)}
                <span className="ml-4 hidden text-muted sm:inline">{projectTitle}</span>
              </p>
              <button
                type="button"
                onClick={closeLightbox}
                className="rounded-sm border border-line-strong px-3 py-1.5 label-mono text-fg transition-colors hover:border-fg"
              >
                Close · Esc
              </button>
            </div>

            <div className="relative my-4 flex-1">
              {isPlaceholderMedia(current) ? (
                <div className="mx-auto flex h-full max-w-4xl items-center">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-line">
                    <MediaPlaceholder
                      label={current.label}
                      title={current.title}
                      todo={current.todo}
                    />
                  </div>
                </div>
              ) : current.video ? (
                <LoopVideo
                  poster={current.src}
                  alt={current.alt}
                  video={current.video}
                  fit="contain"
                  active={lightboxOpen}
                  sizes="100vw"
                />
              ) : (
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  quality={95}
                  sizes="100vw"
                  className="object-contain"
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
              <p className="max-w-[65ch] text-sm text-muted">{current.caption}</p>
              {multiple && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goTo(selected - 1)}
                    disabled={selected === 0}
                    aria-label="Previous image"
                    className="inline-flex size-10 items-center justify-center rounded-sm border border-line-strong text-fg transition-colors hover:border-fg disabled:pointer-events-none disabled:opacity-30"
                  >
                    <ArrowLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(selected + 1)}
                    disabled={selected === media.length - 1}
                    aria-label="Next image"
                    className="inline-flex size-10 items-center justify-center rounded-sm border border-line-strong text-fg transition-colors hover:border-fg disabled:pointer-events-none disabled:opacity-30"
                  >
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

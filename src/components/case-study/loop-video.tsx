"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import type { WorkVideoLoop } from "@/content/work";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

type Props = {
  poster: StaticImageData;
  alt: string;
  video: WorkVideoLoop;
  sizes: string;
  quality?: number;
  placeholder?: "blur" | "empty";
  fit?: "cover" | "contain";
  /** External gate (e.g. only play while carousel/lightbox slide is visible). */
  active?: boolean;
  className?: string;
  imgClassName?: string;
};

/**
 * Progressive looping video preview for case study galleries.
 * - Without JS: renders only the sharp poster `<Image>`.
 * - With JS: plays muted WebM/MP4 only while ≥50% in view and the tab is visible.
 * - Under `prefers-reduced-motion: reduce`: never autoplays; offers a keyboard
 *   accessible mono `Play`/`Pause` button above the poster.
 */
export function LoopVideo({
  poster,
  alt,
  video,
  sizes,
  quality = 95,
  placeholder = "blur",
  fit = "cover",
  active = true,
  className,
  imgClassName,
}: Props) {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [userPlaying, setUserPlaying] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTabVisible(document.visibilityState === "visible");

    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.5));
      },
      { threshold: [0, 0.5, 1] },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Reset manual playback toggle when leaving view or changing motion preference.
  useEffect(() => {
    if (!active || !inView || !tabVisible) {
      setUserPlaying(false);
    }
  }, [active, inView, tabVisible]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !mounted) return;

    const shouldPlay = active && inView && tabVisible && (reduced ? userPlaying : true);
    if (shouldPlay) {
      const promise = el.play();
      if (promise !== undefined) {
        promise
          .then(() => setPlaying(true))
          .catch(() => {
            setPlaying(false);
            setUserPlaying(false);
          });
      }
    } else {
      el.pause();
      setPlaying(false);
    }
  }, [active, inView, tabVisible, reduced, userPlaying, mounted]);

  const toggleReducedPlayback = () => {
    setUserPlaying((prev) => !prev);
  };

  const fitClass = fit === "contain" ? "object-contain" : "object-cover object-top";

  return (
    <div ref={containerRef} className={cn("relative size-full overflow-hidden", className)}>
      <Image
        src={poster}
        alt={alt}
        fill
        quality={quality}
        placeholder={placeholder}
        sizes={sizes}
        className={cn(fitClass, imgClassName)}
      />

      {mounted && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={poster.src}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 size-full transition-opacity duration-[var(--dur-micro)]",
            fitClass,
            playing ? "opacity-100" : "opacity-0",
          )}
        >
          <source src={video.webm} type="video/webm" />
          <source src={video.mp4} type="video/mp4" />
        </video>
      )}

      {mounted && reduced && (
        <button
          type="button"
          data-requires-js
          aria-pressed={userPlaying}
          aria-label={`${userPlaying ? "Pause" : "Play"} video preview: ${alt}`}
          onClick={toggleReducedPlayback}
          className="absolute right-3 bottom-3 z-20 inline-flex items-center gap-1.5 rounded-sm border border-line-strong bg-bg/92 px-3 py-1.5 label-mono text-[0.6875rem] text-fg transition-colors duration-[var(--dur-micro)] hover:border-fg focus-visible:border-fg"
        >
          {userPlaying ? "Pause" : "Play"}
        </button>
      )}
    </div>
  );
}

"use client";

import Image, { type StaticImageData } from "next/image";
import * as React from "react";
import { ArrowLeft, ArrowRight, X } from "@/components/ui/icons";
import {
  MorphingModal as MorphingModalPrimitive,
  type MorphingModalProps,
  type OriginRect,
} from "@/components/ui/motion/morphing-modal";
import { cn } from "@/lib/utils";

export { MorphingModalPrimitive as MorphingModal, type MorphingModalProps, type OriginRect };

export interface LightboxSlide {
  src: StaticImageData | string;
  alt: string;
  caption?: string;
}

export interface MorphingLightboxProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  slides: LightboxSlide[];
  index: number;
  onIndexChange: (index: number) => void;
  originRect?: OriginRect | null;
}

export function MorphingLightbox({
  open,
  onOpenChange,
  slides,
  index,
  onIndexChange,
  originRect,
}: MorphingLightboxProps) {
  const count = slides.length;
  const active = slides[index];

  React.useEffect(() => {
    if (!open || count <= 1) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onIndexChange((index + 1) % count);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onIndexChange((index - 1 + count) % count);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, count, index, onIndexChange]);

  return (
    <MorphingModalPrimitive
      viewId={open && active ? `slide-${index}` : null}
      onClose={() => onOpenChange(false)}
      placement="center"
      originRect={originRect}
      ariaLabel={active ? `Image preview: ${active.alt}` : "Image preview"}
      className="max-w-5xl bg-bg p-0"
    >
      {active && (
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5 sm:px-5">
            <span className="label-mono text-muted">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>

            <div className="flex items-center gap-1.5">
              {count > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() => onIndexChange((index - 1 + count) % count)}
                    className="inline-flex size-11 items-center justify-center rounded-sm border border-line text-fg transition-colors fine:hover:border-line-strong fine:hover:bg-surface"
                  >
                    <ArrowLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => onIndexChange((index + 1) % count)}
                    className="inline-flex size-11 items-center justify-center rounded-sm border border-line text-fg transition-colors fine:hover:border-line-strong fine:hover:bg-surface"
                  >
                    <ArrowRight className="size-4" />
                  </button>
                </>
              )}
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => onOpenChange(false)}
                className="inline-flex size-11 items-center justify-center rounded-sm border border-line text-fg transition-colors fine:hover:border-accent fine:hover:bg-accent fine:hover:text-on-accent"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          <div className="relative flex max-h-[72dvh] items-center justify-center bg-bg p-3 sm:p-5">
            <Image
              src={active.src}
              alt={active.alt}
              quality={95}
              className={cn("max-h-[66dvh] w-auto rounded-sm border border-line object-contain")}
            />
          </div>

          {active.caption && (
            <div className="border-t border-line px-4 py-3 sm:px-5">
              <p className="text-sm text-muted">{active.caption}</p>
            </div>
          )}
        </div>
      )}
    </MorphingModalPrimitive>
  );
}

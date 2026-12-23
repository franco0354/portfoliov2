"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type WorkView = "carousel" | "index";

type Props = {
  view: WorkView;
  onChange: (view: WorkView) => void;
  onIntent?: (view: WorkView) => void;
  className?: string;
};

const options: { value: WorkView; label: string }[] = [
  { value: "carousel", label: "Carousel" },
  { value: "index", label: "Index" },
];

/**
 * Segmented view switch for Selected Work. Uses a single sliding active
 * indicator (clip-path) and following accent dot (transform) with zero layout
 * animations. Hidden without JS so no-JS visitors see the scroll-snap rail cleanly.
 */
export function ViewToggle({ view, onChange, onIntent, className }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dotSlotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [ready, setReady] = useState(false);

  const measure = useCallback(() => {
    const track = trackRef.current;
    const activeIdx = view === "carousel" ? 0 : 1;
    const btn = btnRefs.current[activeIdx];
    const slot = dotSlotRefs.current[activeIdx];
    if (!track || !btn || !slot) return;

    const left = btn.offsetLeft;
    const right = Math.max(0, track.clientWidth - (btn.offsetLeft + btn.offsetWidth));
    const dotX = btn.offsetLeft + slot.offsetLeft;

    track.style.setProperty("--ind-l", `${left}px`);
    track.style.setProperty("--ind-r", `${right}px`);
    track.style.setProperty("--dot-x", `${dotX}px`);
  }, [view]);

  useLayoutEffect(() => {
    measure();
    if (!ready) {
      const frame = requestAnimationFrame(() => setReady(true));
      return () => cancelAnimationFrame(frame);
    }
  }, [measure, ready]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    void document.fonts?.ready.then(measure);

    return () => observer.disconnect();
  }, [measure]);

  return (
    <div
      ref={trackRef}
      data-requires-js
      data-ready={ready || undefined}
      role="group"
      aria-label="Project layout"
      className={cn(
        "view-toggle relative inline-flex items-center rounded-sm border border-line-strong bg-surface p-1",
        className,
      )}
    >
      <span aria-hidden className="view-toggle-indicator" />
      <span aria-hidden className="view-toggle-dot" />

      {options.map((opt, idx) => {
        const active = view === opt.value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            aria-pressed={active}
            onPointerEnter={() => onIntent?.(opt.value)}
            onFocus={() => onIntent?.(opt.value)}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative z-10 inline-flex h-8 items-center gap-2 rounded-[3px] px-3 label-mono transition-colors duration-[var(--dur-micro)]",
              active ? "text-fg" : "text-muted hover:text-fg",
            )}
          >
            <span
              ref={(el) => {
                dotSlotRefs.current[idx] = el;
              }}
              aria-hidden
              className="size-1.5 shrink-0"
            />
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

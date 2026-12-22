"use client";

import { cn } from "@/lib/utils";

export type WorkView = "carousel" | "index";

type Props = {
  view: WorkView;
  onChange: (view: WorkView) => void;
  className?: string;
};

const options: { value: WorkView; label: string }[] = [
  { value: "carousel", label: "Carousel" },
  { value: "index", label: "Index" },
];

/** Segmented view switch for Selected Work. Hidden without JS so no-JS visitors
 *  see the native scroll-snap carousel cleanly without a dead control. */
export function ViewToggle({ view, onChange, className }: Props) {
  return (
    <div
      data-requires-js
      role="group"
      aria-label="Project layout"
      className={cn(
        "inline-flex items-center rounded-sm border border-line-strong bg-surface p-1",
        className,
      )}
    >
      {options.map((opt) => {
        const active = view === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative inline-flex h-8 items-center gap-2 rounded-[3px] px-3 label-mono transition-colors duration-200",
              active ? "bg-bg text-fg" : "text-muted hover:text-fg",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "size-1.5 rounded-full transition-opacity duration-200",
                active ? "bg-accent opacity-100" : "bg-muted opacity-0",
              )}
            />
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

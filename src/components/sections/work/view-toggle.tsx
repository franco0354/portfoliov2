"use client";

import * as m from "motion/react-m";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { reducedTransition, spring } from "@/lib/motion";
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
 * Segmented view switch for Selected Work built on Signal Radix ToggleGroup
 * (`domAnimation`-only GPU transform highlight + active accent indicator).
 * Hidden without JS so no-JS visitors see the scroll-snap rail cleanly.
 */
export function ViewToggle({ view, onChange, onIntent, className }: Props) {
  const reduced = useReducedMotion();

  return (
    <ToggleGroup
      data-requires-js
      type="single"
      value={view}
      onValueChange={(next) => {
        if (next === "carousel" || next === "index") {
          onChange(next);
        }
      }}
      aria-label="Project layout"
      className={cn("border-line-strong", className)}
    >
      {options.map((opt) => {
        const active = view === opt.value;
        return (
          <ToggleGroupItem
            key={opt.value}
            value={opt.value}
            onPointerEnter={() => onIntent?.(opt.value)}
            onFocus={() => onIntent?.(opt.value)}
            className="min-h-11 px-3.5"
          >
            <m.span
              aria-hidden
              initial={false}
              animate={
                reduced
                  ? { opacity: active ? 1 : 0.25 }
                  : { scale: active ? 1 : 0.5, opacity: active ? 1 : 0 }
              }
              transition={reduced ? reducedTransition : spring.snappy}
              className="size-1.5 shrink-0 rounded-full bg-accent will-change-transform"
            />
            <span>{opt.label}</span>
          </ToggleGroupItem>
        );
      })}
    </ToggleGroup>
  );
}

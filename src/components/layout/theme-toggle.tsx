"use client";

import { useTheme } from "next-themes";
import { Contrast } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/**
 * Theme switch. When triggered from a button with View Transitions support,
 * expands a circular clip-path reveal from the toggle's position (`450ms inOut`);
 * when triggered programmatically (e.g. command palette), uses a clean crossfade.
 * Respects `prefers-reduced-motion: reduce`.
 */
export function useThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();

  return (event?: React.MouseEvent<HTMLElement>) => {
    const next = resolvedTheme === "light" ? "dark" : "light";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) return apply();

    const root = document.documentElement;
    let useCircle = false;

    if (event) {
      let x = event.clientX;
      let y = event.clientY;
      if (x === 0 && y === 0 && event.currentTarget) {
        const rect = event.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }
      if (x > 0 || y > 0) {
        const radius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y),
        );
        root.style.setProperty("--vt-x", `${x.toFixed(1)}px`);
        root.style.setProperty("--vt-y", `${y.toFixed(1)}px`);
        root.style.setProperty("--vt-r", `${radius.toFixed(1)}px`);
        useCircle = true;
      }
    }

    root.dataset.vt = useCircle ? "theme-circle" : "theme";
    const transition = document.startViewTransition(apply);
    void transition.finished.finally(() => {
      delete root.dataset.vt;
      root.style.removeProperty("--vt-x");
      root.style.removeProperty("--vt-y");
      root.style.removeProperty("--vt-r");
    });
  };
}

export function ThemeToggle({ className }: { className?: string }) {
  const toggle = useThemeSwitch();
  return (
    <button
      type="button"
      onClick={(event) => toggle(event)}
      aria-label="Toggle color theme"
      data-requires-js
      data-cursor-magnetic
      className={cn(
        "group inline-flex size-10 min-h-10 min-w-10 items-center justify-center rounded-sm text-muted transition-colors duration-[var(--dur-micro)] hover:text-fg",
        className,
      )}
    >
      <Contrast className="size-4 transition-transform duration-[var(--dur-row)] ease-[var(--ease-out-expo)] light:-scale-x-100" />
    </button>
  );
}

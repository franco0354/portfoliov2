"use client";

import { useTheme } from "next-themes";
import { Contrast } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/**
 * Theme switch. When supported, the swap crossfades through a View Transition.
 * The icon flips via CSS ([data-theme]), so it never mismatches on hydration.
 */
export function useThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();

  return () => {
    const next = resolvedTheme === "light" ? "dark" : "light";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) return apply();
    document.documentElement.dataset.vt = "theme";
    const transition = document.startViewTransition(apply);
    void transition.finished.finally(() => delete document.documentElement.dataset.vt);
  };
}

export function ThemeToggle({ className }: { className?: string }) {
  const toggle = useThemeSwitch();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle color theme"
      data-requires-js
      data-cursor-magnetic
      className={cn(
        "group inline-flex size-10 min-h-10 min-w-10 items-center justify-center rounded-sm text-muted transition-colors duration-200 hover:text-fg",
        className,
      )}
    >
      <Contrast className="size-4 transition-transform duration-500 ease-out light:-scale-x-100" />
    </button>
  );
}

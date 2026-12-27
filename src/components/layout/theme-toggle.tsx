"use client";

import { useTheme } from "next-themes";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Monitor, Moon, Sun } from "@/components/ui/icons";
import { AnimatedContrastIcon } from "@/components/ui/motion/animate-icon";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export type ThemeChoice = "dark" | "light" | "system";

type ThemeOriginEvent = {
  clientX?: number;
  clientY?: number;
  currentTarget?: EventTarget | null;
};

/**
 * Theme switch supporting `"dark"`, `"light"`, and `"system"`.
 * Resolves `"system"` via `prefers-color-scheme`, respects both OS
 * `prefers-reduced-motion` and `html[data-reduce-motion="true"]`, and expands a
 * circular View Transition when triggered with pointer coordinates.
 */
export function useThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();

  return (target?: ThemeChoice, event?: ThemeOriginEvent) => {
    const choice: ThemeChoice = target ?? (resolvedTheme === "light" ? "dark" : "light");
    const resolved: "dark" | "light" =
      choice === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : choice;

    const apply = () => {
      document.documentElement.dataset.theme = resolved;
      setTheme(choice);
    };

    const mediaReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const appReduced = document.documentElement.getAttribute("data-reduce-motion") === "true";

    if (!document.startViewTransition || mediaReduced || appReduced) {
      apply();
      return;
    }

    const root = document.documentElement;
    let useCircle = false;

    if (event) {
      let x = event.clientX ?? 0;
      let y = event.clientY ?? 0;
      if (x === 0 && y === 0 && event.currentTarget instanceof HTMLElement) {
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

const THEME_OPTIONS: { value: ThemeChoice; label: string; Icon: typeof Moon }[] = [
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "light", label: "Light", Icon: Sun },
  { value: "system", label: "System", Icon: Monitor },
];

export function ThemeMenu({ className }: { className?: string }) {
  const { theme } = useTheme();
  const switchTheme = useThemeSwitch();
  const originRef = useRef<ThemeOriginEvent | undefined>(undefined);

  const currentTheme: ThemeChoice =
    theme === "dark" || theme === "light" || theme === "system" ? theme : "dark";

  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Color theme"
              data-requires-js
              data-cursor-magnetic
              className={cn("size-11 min-h-11 min-w-11 text-muted fine:hover:text-fg", className)}
            >
              <AnimatedContrastIcon />
            </Button>
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <TooltipContent>Color theme</TooltipContent>
      </Tooltip>

      <DropdownMenuContent align="end" className="min-w-[10.5rem]">
        <DropdownMenuLabel>Theme</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={currentTheme}
          onValueChange={(value) => {
            const origin = originRef.current;
            originRef.current = undefined;
            switchTheme(value as ThemeChoice, origin);
          }}
        >
          {THEME_OPTIONS.map(({ value, label, Icon }) => (
            <DropdownMenuRadioItem
              key={value}
              value={value}
              onPointerDown={(event) => {
                originRef.current = {
                  clientX: event.clientX,
                  clientY: event.clientY,
                  currentTarget: event.currentTarget,
                };
              }}
            >
              <Icon className="size-3.5 text-muted" />
              <span>{label}</span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export const ThemeToggle = ThemeMenu;

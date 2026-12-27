"use client";

import { useTheme } from "next-themes";
import { useId } from "react";
import { type ThemeChoice, useThemeSwitch } from "@/components/layout/theme-toggle";
import { useUi } from "@/components/providers/ui-provider";
import { Button } from "@/components/ui/button";
import { Sliders } from "@/components/ui/icons";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const THEME_CHOICES: { value: ThemeChoice; label: string }[] = [
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" },
  { value: "system", label: "System" },
];

export function PreferencesPopover({
  className,
  align = "end",
}: {
  className?: string;
  align?: "start" | "center" | "end";
}) {
  const { theme } = useTheme();
  const switchTheme = useThemeSwitch();
  const { reduceMotion, setReduceMotion, cursorEnabled, toggleCursor, gridVisible, toggleGrid } =
    useUi();

  const reduceId = useId();
  const cursorId = useId();
  const gridId = useId();
  const radioIdPrefix = useId();

  const currentTheme: ThemeChoice =
    theme === "dark" || theme === "light" || theme === "system" ? theme : "dark";

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          data-requires-js
          aria-label="Open interface preferences"
          className={cn("min-h-11 gap-2", className)}
        >
          <Sliders className="size-3.5 text-muted" />
          <span>Preferences</span>
        </Button>
      </PopoverTrigger>

      <PopoverContent align={align} className="w-72 space-y-4 p-4">
        <div className="space-y-1 border-b border-line pb-2.5">
          <p className="label-mono text-fg">Preferences</p>
          <p className="text-xs text-muted">Motion, pointer, grid, and theme.</p>
        </div>

        <div className="divide-y divide-line border-y border-line">
          <div className="flex min-h-11 items-center justify-between gap-3 py-1.5">
            <label htmlFor={reduceId} className="cursor-pointer text-sm text-fg">
              Reduce motion
            </label>
            <Switch id={reduceId} checked={reduceMotion} onCheckedChange={setReduceMotion} />
          </div>

          <div className="flex min-h-11 items-center justify-between gap-3 py-1.5">
            <label htmlFor={cursorId} className="cursor-pointer text-sm text-fg">
              Custom cursor
            </label>
            <Switch id={cursorId} checked={cursorEnabled} onCheckedChange={toggleCursor} />
          </div>

          <div className="flex min-h-11 items-center justify-between gap-3 py-1.5">
            <label htmlFor={gridId} className="cursor-pointer text-sm text-fg">
              Layout grid
            </label>
            <Switch id={gridId} checked={gridVisible} onCheckedChange={toggleGrid} />
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="label-mono text-muted">Theme</p>
          <RadioGroup
            value={currentTheme}
            onValueChange={(value) => switchTheme(value as ThemeChoice)}
            aria-label="Color theme"
            className="gap-0 divide-y divide-line border-y border-line"
          >
            {THEME_CHOICES.map((choice) => {
              const itemId = `${radioIdPrefix}-${choice.value}`;
              return (
                <label
                  key={choice.value}
                  htmlFor={itemId}
                  className="flex min-h-11 cursor-pointer items-center justify-between gap-3 py-1.5 text-sm text-fg"
                >
                  <span>{choice.label}</span>
                  <RadioGroupItem id={itemId} value={choice.value} />
                </label>
              );
            })}
          </RadioGroup>
        </div>
      </PopoverContent>
    </Popover>
  );
}

import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/** tailwind-merge needs to know our custom font-size tokens, or it treats
 *  `text-display` as a color and drops `text-fg` (and the other way round). */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["mono", "sm", "base", "lead", "h3", "h2", "display"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function pad(n: number, length = 2) {
  return String(n).padStart(length, "0");
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/** Frame-rate independent lerp factor. `base` is the per-frame factor at 60fps. */
export function damp(base: number, dtMs: number) {
  return 1 - Math.pow(1 - base, dtMs / (1000 / 60));
}

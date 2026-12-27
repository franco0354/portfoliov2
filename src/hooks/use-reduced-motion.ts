"use client";

import { useContext } from "react";
import { UiContext } from "@/components/providers/ui-provider";
import { REDUCED_MOTION, useMediaQuery } from "./use-media-query";

/**
 * Returns `true` when either the OS `prefers-reduced-motion: reduce` media
 * query matches OR the user enabled the in-app Reduce Motion preference.
 * Safe to call outside `<UiProvider>`.
 */
export function useReducedMotion(): boolean {
  const mediaReduced = useMediaQuery(REDUCED_MOTION);
  const ui = useContext(UiContext);
  return mediaReduced || Boolean(ui?.reduceMotion);
}

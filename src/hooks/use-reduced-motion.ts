"use client";

import { REDUCED_MOTION, useMediaQuery } from "./use-media-query";

export function useReducedMotion(): boolean {
  return useMediaQuery(REDUCED_MOTION);
}

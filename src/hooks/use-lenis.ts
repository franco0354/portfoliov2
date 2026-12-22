"use client";

import { useContext } from "react";
import { LenisContext } from "@/components/providers/lenis-provider";

/** The active Lenis instance, or `null` (SSR, reduced motion, not yet mounted). */
export function useLenis() {
  return useContext(LenisContext);
}

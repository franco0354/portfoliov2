"use client";

import { ThemeProvider } from "next-themes";
import { useEffect } from "react";
import { loadGsap } from "@/lib/gsap";
import { LenisProvider } from "./lenis-provider";
import { MotionProvider } from "./motion-provider";
import { ToastProvider } from "./toast-provider";
import { UiProvider } from "./ui-provider";

/** Warm GSAP once the main thread is idle after hydration. */
function GsapBoot() {
  useEffect(() => {
    const start = () => void loadGsap();
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 600);
    return () => clearTimeout(id);
  }, []);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="dark"
      enableSystem={false}
      themes={["dark", "light"]}
      disableTransitionOnChange
    >
      <MotionProvider>
        <LenisProvider>
          <UiProvider>
            <ToastProvider>
              <GsapBoot />
              {children}
            </ToastProvider>
          </UiProvider>
        </LenisProvider>
      </MotionProvider>
    </ThemeProvider>
  );
}

"use client";

import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LenisProvider } from "./lenis-provider";
import { MotionProvider } from "./motion-provider";
import { ToastProvider } from "./toast-provider";
import { UiProvider } from "./ui-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="dark"
      enableSystem
      themes={["dark", "light"]}
      disableTransitionOnChange
    >
      <UiProvider>
        <MotionProvider>
          <LenisProvider>
            <TooltipProvider delayDuration={250}>
              <ToastProvider>{children}</ToastProvider>
            </TooltipProvider>
          </LenisProvider>
        </MotionProvider>
      </UiProvider>
    </ThemeProvider>
  );
}

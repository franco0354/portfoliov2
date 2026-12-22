"use client";

import { ThemeProvider } from "next-themes";
import { LenisProvider } from "./lenis-provider";
import { MotionProvider } from "./motion-provider";
import { ToastProvider } from "./toast-provider";
import { UiProvider } from "./ui-provider";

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
            <ToastProvider>{children}</ToastProvider>
          </UiProvider>
        </LenisProvider>
      </MotionProvider>
    </ThemeProvider>
  );
}

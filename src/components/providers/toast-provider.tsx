"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { createContext, useCallback, useContext, useRef, useState } from "react";
import { ease } from "@/lib/motion";

type Toast = { id: number; message: string };
type ToastApi = { toast: (message: string) => void };

const ToastContext = createContext<ToastApi | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<Toast | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const toast = useCallback((message: string) => {
    clearTimeout(timer.current);
    setCurrent({ id: Date.now(), message });
    timer.current = setTimeout(() => setCurrent(null), 2400);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {/* Live region stays mounted so screen readers announce every toast. */}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed bottom-6 left-1/2 z-[80] -translate-x-1/2"
      >
        <AnimatePresence mode="wait">
          {current && (
            <m.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.5, ease: ease.out }}
              className="flex items-center gap-2.5 rounded-sm border border-line-strong bg-surface px-3.5 py-2.5 label-mono text-fg"
            >
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              {current.message}
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}

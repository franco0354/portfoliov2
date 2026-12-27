"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import type { AnimatedToast, ToastStatus } from "@/components/ui/motion/toast-stack";

export type ToastOptions = {
  description?: string;
  status?: ToastStatus;
  duration?: number;
};

type ToastApi = {
  toast: (message: string, options?: ToastOptions) => void;
  dismiss: (id: string) => void;
  toasts: AnimatedToast[];
};

const LazyAnimatedToastStack = dynamic(
  () => import("@/components/ui/motion/toast-stack").then((mod) => mod.AnimatedToastStack),
  { ssr: false },
);

const ToastContext = createContext<ToastApi | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<AnimatedToast[]>([]);
  const [hasOpened, setHasOpened] = useState(false);
  const seqRef = useRef(0);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback((message: string, options?: ToastOptions) => {
    setHasOpened(true);
    seqRef.current += 1;
    const id = `toast-${Date.now()}-${seqRef.current}`;
    setToasts((prev) => [
      ...prev.slice(-4),
      {
        id,
        message,
        description: options?.description,
        status: options?.status ?? "neutral",
        duration: options?.duration,
      },
    ]);
  }, []);

  const value = useMemo(() => ({ toast, dismiss, toasts }), [toast, dismiss, toasts]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {!hasOpened && <div role="status" aria-live="polite" className="sr-only" />}
      {hasOpened && <LazyAnimatedToastStack toasts={toasts} onDismiss={dismiss} />}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}

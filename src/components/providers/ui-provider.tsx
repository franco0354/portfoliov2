"use client";

import {
  createContext,
  type Dispatch,
  type SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type UiState = {
  cursorEnabled: boolean;
  toggleCursor: () => void;
  gridVisible: boolean;
  toggleGrid: () => void;
  paletteOpen: boolean;
  setPaletteOpen: Dispatch<SetStateAction<boolean>>;
  reduceMotion: boolean;
  setReduceMotion: (reduce: boolean) => void;
  toggleReduceMotion: () => void;
};

export const UiContext = createContext<UiState | null>(null);
const CURSOR_KEY = "fg:cursor";
const REDUCE_MOTION_KEY = "fg:reduce-motion";

export function UiProvider({ children }: { children: React.ReactNode }) {
  // Default to the native system cursor; custom cursor is opt-in via ⌘K / Preferences.
  const [cursorEnabled, setCursorEnabled] = useState(false);
  const [gridVisible, setGridVisible] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [reduceMotion, setReduceMotionState] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(CURSOR_KEY) === "on") setCursorEnabled(true);
      const rm = localStorage.getItem(REDUCE_MOTION_KEY);
      if (rm === "true" || rm === "on") {
        setReduceMotionState(true);
        document.documentElement.setAttribute("data-reduce-motion", "true");
      }
    } catch {
      // Ignore storage access errors (private browsing / restricted context)
    }
  }, []);

  const toggleCursor = useCallback(() => {
    setCursorEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(CURSOR_KEY, next ? "on" : "off");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const toggleGrid = useCallback(() => setGridVisible((v) => !v), []);

  const applyReduceMotion = useCallback((next: boolean) => {
    setReduceMotionState(next);
    if (next) {
      document.documentElement.setAttribute("data-reduce-motion", "true");
    } else {
      document.documentElement.removeAttribute("data-reduce-motion");
    }
    try {
      localStorage.setItem(REDUCE_MOTION_KEY, next ? "true" : "false");
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleReduceMotion = useCallback(() => {
    applyReduceMotion(!reduceMotion);
  }, [applyReduceMotion, reduceMotion]);

  const value = useMemo(
    () => ({
      cursorEnabled,
      toggleCursor,
      gridVisible,
      toggleGrid,
      paletteOpen,
      setPaletteOpen,
      reduceMotion,
      setReduceMotion: applyReduceMotion,
      toggleReduceMotion,
    }),
    [
      cursorEnabled,
      toggleCursor,
      gridVisible,
      toggleGrid,
      paletteOpen,
      reduceMotion,
      applyReduceMotion,
      toggleReduceMotion,
    ],
  );

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUi(): UiState {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error("useUi must be used inside <UiProvider>");
  return ctx;
}

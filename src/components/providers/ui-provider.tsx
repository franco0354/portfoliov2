"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type UiState = {
  cursorEnabled: boolean;
  toggleCursor: () => void;
  gridVisible: boolean;
  toggleGrid: () => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
};

const UiContext = createContext<UiState | null>(null);
const CURSOR_KEY = "fg:cursor";

export function UiProvider({ children }: { children: React.ReactNode }) {
  // Default to the native system cursor; custom cursor is opt-in via ⌘K / Ctrl K.
  const [cursorEnabled, setCursorEnabled] = useState(false);
  const [gridVisible, setGridVisible] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(CURSOR_KEY) === "on") setCursorEnabled(true);
  }, []);

  const toggleCursor = useCallback(() => {
    setCursorEnabled((prev) => {
      const next = !prev;
      localStorage.setItem(CURSOR_KEY, next ? "on" : "off");
      return next;
    });
  }, []);

  const toggleGrid = useCallback(() => setGridVisible((v) => !v), []);

  const value = useMemo(
    () => ({ cursorEnabled, toggleCursor, gridVisible, toggleGrid, paletteOpen, setPaletteOpen }),
    [cursorEnabled, toggleCursor, gridVisible, toggleGrid, paletteOpen],
  );

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUi(): UiState {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error("useUi must be used inside <UiProvider>");
  return ctx;
}

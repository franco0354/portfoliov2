"use client";

import { useEffect, useRef } from "react";

type Hotkey = {
  key: string;
  /** ⌘ on macOS, Ctrl elsewhere. */
  mod?: boolean;
  shift?: boolean;
};

/**
 * Modifier-based shortcuts only. Single-character shortcuts would conflict with
 * screen readers and fail WCAG 2.1.4, so every shortcut here needs a modifier.
 */
export function useHotkey(hotkey: Hotkey, handler: (event: KeyboardEvent) => void) {
  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== hotkey.key.toLowerCase()) return;
      const mod = event.metaKey || event.ctrlKey;
      if (Boolean(hotkey.mod) !== mod) return;
      if (Boolean(hotkey.shift) !== event.shiftKey) return;
      event.preventDefault();
      handlerRef.current(event);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [hotkey.key, hotkey.mod, hotkey.shift]);
}

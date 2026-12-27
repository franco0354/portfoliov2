"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useUi } from "@/components/providers/ui-provider";
import { useHotkey } from "@/hooks/use-hotkey";

const CommandPalette = dynamic(() => import("./command-palette"), { ssr: false });

/** Wires up ⌘K / Ctrl+K and mounts the palette chunk on first request. */
export function CommandPaletteHost() {
  const { paletteOpen, setPaletteOpen } = useUi();
  const [requested, setRequested] = useState(false);

  useHotkey({ key: "k", mod: true }, () => {
    setRequested(true);
    setPaletteOpen((prev) => !prev);
  });

  useEffect(() => {
    if (paletteOpen) setRequested(true);
  }, [paletteOpen]);

  if (!requested) return null;
  return <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />;
}

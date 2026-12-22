"use client";

import { useEffect, useState } from "react";

type ScrollState = { direction: "up" | "down"; atTop: boolean };

/** Scroll direction with a small dead zone so trackpad jitter doesn't flicker
 *  the header. Passive, rAF-throttled listener. Lenis drives native scroll, so
 *  window.scrollY stays accurate. */
export function useScrollDirection(threshold = 8): ScrollState {
  const [state, setState] = useState<ScrollState>({ direction: "up", atTop: true });

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const atTop = y < 24;
      const delta = y - lastY;
      if (Math.abs(delta) < threshold && !atTop) return;
      const direction = delta > 0 && !atTop ? "down" : "up";
      lastY = y;
      setState((prev) =>
        prev.direction === direction && prev.atTop === atTop ? prev : { direction, atTop },
      );
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [threshold]);

  return state;
}

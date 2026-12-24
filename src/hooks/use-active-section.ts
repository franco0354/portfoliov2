"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const TRACKED_SECTIONS = ["work", "about", "experience", "capabilities", "contact"] as const;
const NAV_SECTIONS = new Set(["work", "about", "experience", "contact"]);

/**
 * Tracks the currently active primary nav section:
 * - On `/work/*` case study routes, returns `"work"`.
 * - On `/`, returns the nav section currently in view (`work`, `about`,
 *   `experience`, `contact`), or `null` while in the Hero or Capabilities.
 */
export function useActiveSection(): string | null {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (pathname.startsWith("/work")) {
      setActive("work");
      return;
    }
    if (pathname.startsWith("/notes")) {
      setActive("notes");
      return;
    }
    if (pathname !== "/") {
      setActive(null);
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActive("contact");
        return;
      }

      const threshold = Math.min(window.innerHeight * 0.35, 280);
      let current: string | null = null;

      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }

      setActive(current && NAV_SECTIONS.has(current) ? current : null);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return active;
}

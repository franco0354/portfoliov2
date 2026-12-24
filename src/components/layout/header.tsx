"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { LocalTime } from "@/components/layout/local-time";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useUi } from "@/components/providers/ui-provider";
import { NavLink } from "@/components/ui/nav-link";
import { useActiveSection } from "@/hooks/use-active-section";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { nav, profile } from "@/content/profile";
import { cn } from "@/lib/utils";

/**
 * Sticky Swiss-grid header: hides smoothly on downward scroll (revealing on
 * upward scroll or keyboard focus-within) and drives a single sliding active
 * indicator across primary nav items via `clip-path`.
 */
export function Header() {
  const pathname = usePathname();
  const { direction, atTop } = useScrollDirection();
  const activeSection = useActiveSection();
  const reduced = useReducedMotion();
  const { paletteOpen, setPaletteOpen } = useUi();
  const [isMac, setIsMac] = useState(true);
  const [navReady, setNavReady] = useState(false);

  const navListRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Record<string, HTMLLIElement | null>>({});

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
  }, []);

  const measureNavIndicator = useCallback(() => {
    const list = navListRef.current;
    if (!list || !activeSection) return;
    const activeItem = itemRefs.current[activeSection];
    if (!activeItem) return;

    const left = activeItem.offsetLeft;
    const right = Math.max(0, list.clientWidth - (activeItem.offsetLeft + activeItem.offsetWidth));
    list.style.setProperty("--nav-l", `${left}px`);
    list.style.setProperty("--nav-r", `${right}px`);
  }, [activeSection]);

  useLayoutEffect(() => {
    measureNavIndicator();
    if (!navReady && activeSection) {
      const frame = requestAnimationFrame(() => setNavReady(true));
      return () => cancelAnimationFrame(frame);
    }
  }, [activeSection, measureNavIndicator, navReady]);

  useEffect(() => {
    const list = navListRef.current;
    if (!list) return;
    const observer = new ResizeObserver(measureNavIndicator);
    observer.observe(list);
    void document.fonts?.ready.then(measureNavIndicator);
    return () => observer.disconnect();
  }, [measureNavIndicator]);

  const hidden = direction === "down" && !atTop && !paletteOpen && !reduced;

  return (
    <header
      className={cn(
        "site-header vt-header fixed inset-x-0 top-0 z-50 border-b focus-within:translate-y-0",
        atTop
          ? "border-transparent bg-transparent"
          : "border-line bg-bg/92 backdrop-blur-md supports-[backdrop-filter]:bg-bg/85",
        hidden && "-translate-y-full",
      )}
    >
      <div className="container-x grid-layout h-header items-center">
        <NavLink
          href="/"
          className="col-span-2 justify-self-start font-display text-[0.9375rem] font-medium tracking-[-0.01em] whitespace-nowrap text-fg sm:col-span-2 lg:col-span-3"
          aria-label={`${profile.name}, home`}
        >
          {profile.name}
        </NavLink>

        <div className="hidden items-center xl:col-span-3 xl:col-start-4 xl:flex">
          <LocalTime />
        </div>

        <nav
          aria-label="Primary"
          className="hidden sm:col-span-4 sm:col-start-3 sm:flex sm:justify-center lg:col-span-5 lg:col-start-5 xl:col-span-4 xl:col-start-7"
        >
          <ul
            ref={navListRef}
            data-ready={navReady || undefined}
            data-has-active={Boolean(activeSection) || undefined}
            className="nav-list relative flex items-center gap-5 md:gap-6 lg:gap-7"
          >
            <span aria-hidden className="nav-active-indicator" />
            {nav.map((item) => {
              const id = item.href.includes("#")
                ? (item.href.split("#")[1] ?? "")
                : (item.href.replace(/^\//, "").split("/")[0] ?? "");
              const isActive = activeSection === id;
              return (
                <li
                  key={item.href}
                  ref={(el) => {
                    itemRefs.current[id] = el;
                  }}
                >
                  <NavLink
                    href={item.href}
                    aria-current={isActive ? (pathname === "/" ? "location" : "page") : undefined}
                    className={cn(
                      "group relative inline-flex text-sm transition-colors duration-[var(--dur-micro)]",
                      isActive || !activeSection ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    <span className="link-wipe">{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="col-span-2 col-start-3 flex items-center justify-end gap-1 sm:col-span-2 sm:col-start-7 lg:col-span-3 lg:col-start-10 xl:col-span-2 xl:col-start-11">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label={isMac ? "⌘K, open command menu" : "Ctrl K, open command menu"}
            data-requires-js
            aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
            className="hidden h-8 items-center rounded-sm border border-line-strong px-2.5 label-mono text-[0.6875rem] whitespace-nowrap text-muted transition-colors duration-[var(--dur-micro)] hover:border-fg hover:text-fg sm:inline-flex"
          >
            <kbd className="font-mono">{isMac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

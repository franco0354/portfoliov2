"use client";

import { useEffect, useRef, useState } from "react";
import { Availability } from "@/components/layout/availability";
import { LocalTime } from "@/components/layout/local-time";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useUi } from "@/components/providers/ui-provider";
import { NavLink } from "@/components/ui/nav-link";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { nav, profile } from "@/content/profile";
import { cn } from "@/lib/utils";

/**
 * Wordmark at cols 1–3, live status at 4–8, nav at 9–11, actions at 12.
 * Hides on scroll down and returns on scroll up. It never hides while it holds
 * focus, so keyboard users don't lose it.
 */
export function Header() {
  const { direction, atTop } = useScrollDirection();
  const { setPaletteOpen } = useUi();
  const [focusWithin, setFocusWithin] = useState(false);
  const [isMac, setIsMac] = useState(true);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
  }, []);

  const hidden = direction === "down" && !atTop && !focusWithin;

  return (
    <header
      ref={ref}
      data-hidden={hidden || undefined}
      onFocus={() => setFocusWithin(true)}
      onBlur={(event) => {
        if (!ref.current?.contains(event.relatedTarget as Node | null)) setFocusWithin(false);
      }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[translate,background-color,border-color] duration-700 ease-in-out",
        "border-b",
        atTop ? "border-transparent bg-transparent" : "border-line bg-bg",
        hidden && "-translate-y-full",
      )}
    >
      <div className="container-x grid-layout h-header items-center">
        <NavLink
          href="/"
          className="col-span-3 justify-self-start font-display text-[0.9375rem] font-medium tracking-[-0.01em] whitespace-nowrap text-fg sm:col-span-3"
          aria-label={`${profile.name}, home`}
        >
          {profile.name}
        </NavLink>

        <div className="hidden items-center gap-6 lg:col-span-4 lg:col-start-4 lg:flex xl:col-span-5">
          <Availability />
          <LocalTime className="hidden xl:block" />
        </div>

        <nav
          aria-label="Primary"
          className="hidden sm:col-span-4 sm:col-start-4 sm:flex lg:col-span-3 lg:col-start-8 xl:col-start-9"
        >
          <ul className="flex items-center gap-6 xl:gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className="group relative inline-flex items-baseline gap-1.5 text-sm text-fg"
                >
                  <span className="label-mono text-[0.625rem] text-muted transition-colors duration-200 group-hover:text-accent-ink">
                    {item.index}
                  </span>
                  <span className="link-wipe">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-1 col-start-4 flex items-center justify-end gap-1 sm:col-start-8 lg:col-span-2 lg:col-start-11 xl:col-span-1 xl:col-start-12">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label={isMac ? "⌘K, open command menu" : "Ctrl K, open command menu"}
            data-requires-js
            aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
            className="hidden h-7 items-center rounded-sm border border-line-strong px-2 label-mono text-[0.6875rem] whitespace-nowrap text-muted transition-colors duration-200 hover:border-fg hover:text-fg sm:inline-flex"
          >
            <kbd className="font-mono">{isMac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <ThemeToggle className="hidden sm:inline-flex" />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

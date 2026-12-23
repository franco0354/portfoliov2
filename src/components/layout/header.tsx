"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LocalTime } from "@/components/layout/local-time";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useUi } from "@/components/providers/ui-provider";
import { NavLink } from "@/components/ui/nav-link";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { nav, profile } from "@/content/profile";
import { cn } from "@/lib/utils";

/**
 * Sticky Swiss-grid header: wordmark at cols 1–3, local time on xl, plain nav
 * links across the middle with scroll-spy / route active state, command palette
 * and theme toggle on the right. Stays visible on scroll with a crisp hairline
 * + subtle translucent backdrop once scrolled so it never collides with headers.
 */
export function Header() {
  const pathname = usePathname();
  const { atTop } = useScrollDirection();
  const activeSection = useActiveSection();
  const { setPaletteOpen } = useUi();
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ease-out",
        atTop
          ? "border-transparent bg-transparent"
          : "border-line bg-bg/92 backdrop-blur-md supports-[backdrop-filter]:bg-bg/85",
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
          <ul className="flex items-center gap-5 md:gap-6 lg:gap-7">
            {nav.map((item) => {
              const id = item.href.split("#")[1] ?? "";
              const isActive = activeSection === id;
              return (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    aria-current={isActive ? (pathname === "/" ? "location" : "page") : undefined}
                    className={cn(
                      "group relative inline-flex text-sm transition-colors duration-200",
                      isActive
                        ? "text-accent-ink"
                        : activeSection
                          ? "text-muted hover:text-fg"
                          : "text-fg",
                    )}
                  >
                    <span
                      className={cn("link-wipe", isActive && "after:origin-left after:scale-x-100")}
                    >
                      {item.label}
                    </span>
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
            className="hidden h-8 items-center rounded-sm border border-line-strong px-2.5 label-mono text-[0.6875rem] whitespace-nowrap text-muted transition-colors duration-200 hover:border-fg hover:text-fg sm:inline-flex"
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

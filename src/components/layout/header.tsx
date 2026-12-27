"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { LocalTime } from "@/components/layout/local-time";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { MoreMenu } from "@/components/layout/more-menu";
import { ThemeMenu } from "@/components/layout/theme-toggle";
import { useUi } from "@/components/providers/ui-provider";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/ui/nav-link";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { nav, profile } from "@/content/profile";
import { useActiveSection } from "@/hooks/use-active-section";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { cn } from "@/lib/utils";

const NO_JS_MOBILE_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
  { label: "Notes", href: "/notes" },
  { label: "Résumé", href: "/resume" },
] as const;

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
    if (!activeSection) {
      setNavReady(false);
      return;
    }
    measureNavIndicator();
    if (!navReady) {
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
  const shortcutLabel = isMac ? "⌘K" : "Ctrl K";

  return (
    <header
      className={cn(
        "site-header vt-header fixed inset-x-0 top-0 z-50 border-b focus-within:translate-y-0",
        atTop ? "border-transparent bg-transparent" : "border-line bg-bg",
        hidden && "-translate-y-full",
      )}
    >
      <div className="container-x grid-layout h-header items-center">
        <NavLink
          href="/"
          className="group col-span-2 inline-flex min-h-11 min-w-11 items-center justify-self-start rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink focus-visible:outline-solid sm:col-span-2 lg:col-span-3"
          aria-label={`${profile.name}, home`}
        >
          <span className="inline-flex size-8 items-center justify-center rounded-sm border border-line-strong bg-surface transition-colors duration-[var(--dur-micro)] group-focus-visible:border-fg fine:group-hover:border-fg">
            <svg
              aria-hidden="true"
              viewBox="0 0 32 32"
              className="size-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 7h12v3.6h-8.2v3.6H19v3.5h-6.2V25H9z"
                className="fill-fg transition-colors duration-[var(--dur-micro)]"
              />
              <circle cx="23" cy="22.5" r="2.5" className="fill-accent" />
            </svg>
          </span>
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
                    <span
                      className={cn(
                        !isActive && "link-wipe after:!bottom-[-0.25em] after:!bg-accent",
                      )}
                    >
                      {item.label}
                    </span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="col-span-2 col-start-3 flex items-center justify-end gap-0.5 sm:col-span-2 sm:col-start-7 sm:gap-1 lg:col-span-3 lg:col-start-10 xl:col-span-2 xl:col-start-11">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setPaletteOpen(true)}
                aria-label={`${shortcutLabel}, open command menu`}
                data-requires-js
                aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
                className="hidden min-h-11 px-2.5 text-[0.6875rem] whitespace-nowrap text-muted sm:inline-flex fine:hover:text-fg"
              >
                <kbd className="font-mono">{shortcutLabel}</kbd>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Command menu · {shortcutLabel}</TooltipContent>
          </Tooltip>

          <ThemeMenu />
          <MoreMenu isMac={isMac} />
          <MobileMenu />
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="mobile-nav-fallback container-x hidden sm:!hidden [html:not(.js)_&]:flex"
      >
        {NO_JS_MOBILE_LINKS.map((item) => (
          <NavLink
            key={item.href}
            href={item.href}
            className="inline-flex min-h-11 items-center label-mono text-fg"
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

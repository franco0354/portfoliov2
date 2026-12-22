"use client";

import { useEffect, useRef } from "react";
import { Availability } from "@/components/layout/availability";
import { LocalTime } from "@/components/layout/local-time";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { NavLink } from "@/components/ui/nav-link";
import { ArrowUpRight } from "@/components/ui/icons";
import { useLenis } from "@/hooks/use-lenis";
import { profile } from "@/content/profile";

const MENU_ID = "site-menu";

const links = [
  { index: "02", label: "Work", href: "/#work" },
  { index: "03", label: "About", href: "/#about" },
  { index: "04", label: "Experience", href: "/#experience" },
  { index: "08", label: "Contact", href: "/#contact" },
];

/**
 * Full-screen mobile menu built on the Popover API. It opens and closes
 * without JS, and JS adds closing on navigation plus pausing Lenis.
 */
export function MobileMenu() {
  const ref = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onToggle = (event: Event) => {
      const open = (event as ToggleEvent).newState === "open";
      if (open) lenis?.stop();
      else lenis?.start();
    };
    el.addEventListener("toggle", onToggle);
    return () => el.removeEventListener("toggle", onToggle);
  }, [lenis]);

  const close = () => ref.current?.hidePopover();

  return (
    <>
      <button
        type="button"
        popoverTarget={MENU_ID}
        className="-mr-2 inline-flex h-9 items-center px-2 label-mono text-fg sm:hidden"
      >
        Menu
      </button>

      <div ref={ref} id={MENU_ID} popover="auto" className="menu-sheet sm:hidden">
        <div className="container-x flex h-full flex-col">
          <div className="flex h-header items-center justify-between">
            <span className="font-display text-[0.9375rem] font-medium">{profile.name}</span>
            <button
              type="button"
              popoverTarget={MENU_ID}
              popoverTargetAction="hide"
              className="-mr-2 inline-flex h-9 items-center px-2 label-mono text-fg"
            >
              Close
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-10 border-t border-line">
            <ul>
              {links.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <NavLink
                    href={item.href}
                    onNavigate={close}
                    className="flex items-baseline justify-between py-5"
                  >
                    <span className="font-display text-[2.75rem] leading-none font-medium tracking-[-0.035em]">
                      {item.label}
                    </span>
                    <span className="label-mono text-muted">{item.index}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto space-y-6 pb-8">
            <div className="space-y-2">
              <Availability showDetail />
              <LocalTime />
            </div>
            <div className="flex items-end justify-between border-t border-line pt-5">
              <ul className="space-y-1.5">
                {profile.socials.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 label-mono text-fg"
                    >
                      {s.label}
                      <ArrowUpRight className="size-3 text-muted" />
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${profile.email}`} className="label-mono text-fg">
                    Email
                  </a>
                </li>
              </ul>
              <ThemeToggle className="-mr-2" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

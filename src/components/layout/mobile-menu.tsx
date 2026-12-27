"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useId, useState } from "react";
import { LocalTime } from "@/components/layout/local-time";
import { type ThemeChoice, useThemeSwitch } from "@/components/layout/theme-toggle";
import { useToast } from "@/components/providers/toast-provider";
import { useUi } from "@/components/providers/ui-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { ArrowUpRight, Download, File, Search } from "@/components/ui/icons";
import { AnimatedCopyCheckIcon, AnimatedMenuCloseIcon } from "@/components/ui/motion/animate-icon";
import { NavLink } from "@/components/ui/nav-link";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { TrackedAnchor } from "@/components/ui/tracked-anchor";
import { nav, profile } from "@/content/profile";
import { useActiveSection } from "@/hooks/use-active-section";
import { trackEmailCopy } from "@/lib/analytics";
import { copyText } from "@/lib/clipboard";
import { cn } from "@/lib/utils";
import { markRouteTransition } from "@/lib/view-transition";

const LazyDrawer = dynamic(() => import("@/components/ui/drawer").then((mod) => mod.Drawer), {
  ssr: false,
});

const LazyResumePreviewDialog = dynamic(
  () => import("@/components/ui/resume-preview-dialog").then((mod) => mod.ResumePreviewDialog),
  { ssr: false },
);

const THEME_CHOICES: { value: ThemeChoice; label: string }[] = [
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" },
  { value: "system", label: "System" },
];

/**
 * Swipe-to-dismiss mobile navigation drawer (`MotionMaxScope` lazy-loaded on
 * first open so `domMax` stays out of the critical homepage bundle).
 */
export function MobileMenu() {
  const pathname = usePathname();
  const activeSection = useActiveSection();
  const { toast } = useToast();
  const { theme } = useTheme();
  const switchTheme = useThemeSwitch();
  const { setPaletteOpen, reduceMotion, setReduceMotion, cursorEnabled, toggleCursor } = useUi();

  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const [previewRequested, setPreviewRequested] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const reduceId = useId();
  const cursorId = useId();
  const themeIdPrefix = useId();

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    const ok = await copyText(profile.email);
    if (ok) {
      setCopied(true);
      trackEmailCopy();
      toast("Email copied", {
        description: profile.email,
        status: "success",
      });
    } else {
      toast("Copy failed. Select and copy manually.", { status: "error" });
    }
  };

  const currentTheme: ThemeChoice =
    theme === "dark" || theme === "light" || theme === "system" ? theme : "dark";

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        data-requires-js
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        onClick={() => {
          setHasOpened(true);
          setOpen((prev) => !prev);
        }}
        className="size-11 min-h-11 min-w-11 text-fg sm:hidden"
      >
        <AnimatedMenuCloseIcon open={open} />
      </Button>

      {hasOpened && (
        <LazyDrawer
          open={open}
          onOpenChange={setOpen}
          side="right"
          title={profile.name}
          ariaLabel="Mobile navigation"
          className="w-full max-w-sm bg-bg sm:hidden"
        >
          <div className="flex flex-col gap-6 p-4 pb-8">
            <nav aria-label="Mobile" className="border-t border-line">
              <ul>
                {nav.map((item) => {
                  const id = item.href.includes("#")
                    ? (item.href.split("#")[1] ?? "")
                    : (item.href.replace(/^\//, "").split("/")[0] ?? "");
                  const isActive = activeSection === id;
                  return (
                    <li key={item.href} className="border-b border-line">
                      <NavLink
                        href={item.href}
                        onNavigate={() => setOpen(false)}
                        aria-current={
                          isActive ? (pathname === "/" ? "location" : "page") : undefined
                        }
                        className="flex min-h-11 items-center justify-between py-3"
                      >
                        <span
                          className={cn(
                            "font-display text-2xl leading-none font-medium tracking-[-0.025em]",
                            isActive ? "text-fg" : "text-muted",
                          )}
                        >
                          {item.label}
                        </span>
                        {isActive && (
                          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                        )}
                      </NavLink>
                    </li>
                  );
                })}
                <li className="border-b border-line">
                  <NavLink
                    href="/resume"
                    onNavigate={() => {
                      markRouteTransition();
                      setOpen(false);
                    }}
                    className="flex min-h-11 items-center justify-between py-3"
                  >
                    <span className="font-display text-2xl leading-none font-medium tracking-[-0.025em] text-muted">
                      Résumé
                    </span>
                  </NavLink>
                </li>
              </ul>
            </nav>

            <section aria-label="Quick actions" className="space-y-2.5">
              <p className="label-mono text-muted">Quick actions</p>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCopyEmail}
                  className="min-h-11 justify-start"
                >
                  <AnimatedCopyCheckIcon copied={copied} />
                  <span>{copied ? "Copied" : "Copy email"}</span>
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setOpen(false);
                    requestAnimationFrame(() => setPaletteOpen(true));
                  }}
                  className="min-h-11 justify-start"
                >
                  <Search className="size-3.5 text-muted" />
                  <span>Command · ⌘K</span>
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setPreviewRequested(true);
                    setOpen(false);
                    requestAnimationFrame(() => setPreviewOpen(true));
                  }}
                  className="min-h-11 justify-start"
                >
                  <File className="size-3.5 text-muted" />
                  <span>Preview résumé</span>
                </Button>

                <TrackedAnchor
                  event={{ name: "resume_open", location: "hero" }}
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "primary", size: "sm" }),
                    "justify-start",
                  )}
                >
                  <Download className="size-3.5" />
                  <span>Résumé PDF</span>
                </TrackedAnchor>
              </div>
            </section>

            <section aria-label="Preferences" className="space-y-3 border-t border-line pt-4">
              <p className="label-mono text-muted">Preferences</p>
              <div className="divide-y divide-line border-y border-line">
                <div className="flex min-h-11 items-center justify-between gap-3 py-1.5">
                  <label htmlFor={reduceId} className="cursor-pointer text-sm text-fg">
                    Reduce motion
                  </label>
                  <Switch id={reduceId} checked={reduceMotion} onCheckedChange={setReduceMotion} />
                </div>

                <div className="flex min-h-11 items-center justify-between gap-3 py-1.5">
                  <label htmlFor={cursorId} className="cursor-pointer text-sm text-fg">
                    Custom cursor
                  </label>
                  <Switch id={cursorId} checked={cursorEnabled} onCheckedChange={toggleCursor} />
                </div>
              </div>

              <RadioGroup
                value={currentTheme}
                onValueChange={(value) => switchTheme(value as ThemeChoice)}
                aria-label="Color theme"
                className="grid-cols-3 gap-2"
              >
                {THEME_CHOICES.map((choice) => {
                  const id = `${themeIdPrefix}-${choice.value}`;
                  return (
                    <label
                      key={choice.value}
                      htmlFor={id}
                      className="flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-sm border border-line-strong px-2.5 text-xs text-fg"
                    >
                      <span>{choice.label}</span>
                      <RadioGroupItem id={id} value={choice.value} />
                    </label>
                  );
                })}
              </RadioGroup>
            </section>

            <div className="space-y-4 border-t border-line pt-4">
              <LocalTime interactive={false} />
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {profile.socials.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 label-mono text-fg"
                    >
                      {s.label}
                      <ArrowUpRight className="size-3 text-muted" />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex min-h-11 items-center label-mono text-fg"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </LazyDrawer>
      )}

      {previewRequested && (
        <LazyResumePreviewDialog open={previewOpen} onOpenChange={setPreviewOpen} />
      )}
    </>
  );
}

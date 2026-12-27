"use client";

import { Command } from "cmdk";
import * as m from "motion/react-m";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useTransitionRouter } from "next-view-transitions";
import { useState } from "react";
import { useThemeSwitch } from "@/components/layout/theme-toggle";
import { useToast } from "@/components/providers/toast-provider";
import { useUi } from "@/components/providers/ui-provider";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Search } from "@/components/ui/icons";
import { hasPublishedNotes } from "@/content/notes";
import { profile } from "@/content/profile";
import { workItems } from "@/content/work";
import { useLenis } from "@/hooks/use-lenis";
import { FINE_POINTER, useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { trackBookingOpen, trackEmailCopy, trackResumeOpen } from "@/lib/analytics";
import { copyText } from "@/lib/clipboard";
import { reducedTransition, spring } from "@/lib/motion";
import { scrollToId, scrollToTop } from "@/lib/scroll";
import { markRouteTransition } from "@/lib/view-transition";

type Props = { open: boolean; onOpenChange: (open: boolean) => void };

type Item = {
  label: string;
  hint?: string;
  keywords?: string[];
  action: () => void;
};

const LazyResumePreviewDialog = dynamic(
  () => import("@/components/ui/resume-preview-dialog").then((mod) => mod.ResumePreviewDialog),
  { ssr: false },
);

const sections = [
  { label: "Selected Work", id: "work", index: "02" },
  { label: "About", id: "about", index: "03" },
  { label: "Experience", id: "experience", index: "04" },
  { label: "Capabilities", id: "capabilities", index: "05" },
  { label: "Contact", id: "contact", index: "06" },
];

function KeyHintChip({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const fine = useMediaQuery(FINE_POINTER);

  return (
    <m.kbd
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 2, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={reduced ? reducedTransition : spring.snappy}
      whileHover={reduced || !fine ? undefined : { y: -1 }}
      className="inline-flex items-center rounded-sm border border-line-strong bg-bg px-1.5 py-0.5 font-mono text-[0.625rem] leading-none text-muted uppercase"
    >
      {children}
    </m.kbd>
  );
}

/** ⌘K palette. Loaded on first open, so it costs nothing until it's used. */
export default function CommandPalette({ open, onOpenChange }: Props) {
  const router = useTransitionRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const reduced = useReducedMotion();
  const { toast } = useToast();
  const { theme } = useTheme();
  const { cursorEnabled, toggleCursor, gridVisible, toggleGrid, reduceMotion, toggleReduceMotion } =
    useUi();
  const switchTheme = useThemeSwitch();

  const [previewRequested, setPreviewRequested] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const run = (fn: () => void) => {
    onOpenChange(false);
    requestAnimationFrame(() => requestAnimationFrame(fn));
  };

  const goToSection = (id: string) => {
    if (pathname === "/") scrollToId(id, lenis, reduced);
    else router.push(`/#${id}`);
  };

  const bookingUrl = profile.booking?.trim();

  const groups: { heading: string; items: Item[] }[] = [
    {
      heading: "Navigate",
      items: [
        {
          label: "Home",
          hint: "01",
          action: () => (pathname === "/" ? scrollToTop(lenis, reduced) : router.push("/")),
        },
        ...sections.map((s) => ({
          label: s.label,
          hint: s.index,
          action: () => goToSection(s.id),
        })),
        ...(hasPublishedNotes
          ? [
              {
                label: "Notes",
                hint: "/notes",
                keywords: ["writing", "articles", "blog", "rss"],
                action: () => {
                  markRouteTransition();
                  router.push("/notes");
                },
              },
            ]
          : []),
        {
          label: "Résumé (web)",
          hint: "/resume",
          keywords: ["resume", "cv", "web", "print"],
          action: () => {
            markRouteTransition();
            router.push("/resume");
          },
        },
      ],
    },
    {
      heading: "Case Studies",
      items: workItems.map((item) => ({
        label: item.title,
        hint: item.year,
        keywords: item.keywords ? [...item.stack, ...item.keywords] : item.stack,
        action: () => {
          markRouteTransition();
          router.push(`/work/${item.slug}`);
        },
      })),
    },
    {
      heading: "Actions",
      items: [
        {
          label: "Copy email",
          hint: profile.email,
          keywords: ["mail", "contact"],
          action: async () => {
            const ok = await copyText(profile.email);
            if (ok) trackEmailCopy();
            toast(ok ? "Email copied" : "Copy failed. Select and copy manually.", {
              description: ok ? profile.email : undefined,
              status: ok ? "success" : "error",
            });
          },
        },
        {
          label: "Preview résumé",
          hint: "Modal",
          keywords: ["resume", "cv", "preview", "dialog"],
          action: () => {
            setPreviewRequested(true);
            setPreviewOpen(true);
          },
        },
        {
          label: "Download résumé",
          hint: "PDF",
          keywords: ["resume", "cv", "pdf", "download"],
          action: () => {
            trackResumeOpen("palette");
            window.open(profile.resume, "_blank", "noopener,noreferrer");
          },
        },
        ...(bookingUrl
          ? [
              {
                label: "Book a call",
                hint: "20 min",
                keywords: ["booking", "calendar", "schedule", "meet"],
                action: () => {
                  trackBookingOpen("palette");
                  window.open(bookingUrl, "_blank", "noopener,noreferrer");
                },
              },
            ]
          : []),
      ],
    },
    {
      heading: "Preferences",
      items: [
        {
          label: "Toggle reduced motion",
          hint: reduceMotion ? "On" : "Off",
          keywords: ["motion", "animation", "accessibility", "reduced"],
          action: () => {
            toggleReduceMotion();
            toast(reduceMotion ? "Reduced motion disabled" : "Reduced motion enabled", {
              status: "info",
            });
          },
        },
        {
          label: "Theme: Dark",
          hint: theme === "dark" ? "Active" : undefined,
          keywords: ["theme", "color", "dark", "mode"],
          action: () => switchTheme("dark"),
        },
        {
          label: "Theme: Light",
          hint: theme === "light" ? "Active" : undefined,
          keywords: ["theme", "color", "light", "mode"],
          action: () => switchTheme("light"),
        },
        {
          label: "Theme: System",
          hint: theme === "system" ? "Active" : undefined,
          keywords: ["theme", "color", "system", "auto"],
          action: () => switchTheme("system"),
        },
        {
          label: cursorEnabled ? "Use system cursor" : "Enable custom cursor",
          hint: cursorEnabled ? "Custom" : "System",
          keywords: ["pointer", "mouse", "accessibility"],
          action: () => {
            toggleCursor();
            toast(cursorEnabled ? "System cursor restored" : "Custom cursor enabled", {
              status: "info",
            });
          },
        },
        {
          label: gridVisible ? "Hide layout grid" : "Show layout grid",
          hint: gridVisible ? "Shown" : "Hidden",
          keywords: ["columns", "debug", "design"],
          action: toggleGrid,
        },
      ],
    },
    {
      heading: "Elsewhere",
      items: profile.socials.map((s) => ({
        label: s.label,
        hint: s.handle,
        action: () => window.open(s.href, "_blank", "noopener,noreferrer"),
      })),
    },
  ];

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          showCloseButton={false}
          transition={reduced ? reducedTransition : spring.snappy}
          className="top-[min(18vh,140px)] max-w-[560px] translate-y-0 gap-0 overflow-hidden rounded-lg p-0"
        >
          <DialogTitle className="sr-only">Command menu</DialogTitle>
          <Command label="Command menu" loop className="cmdk">
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="size-4 shrink-0 text-muted" />
              <Command.Input placeholder="Type a command or search…" className="cmdk-input" />
              <KeyHintChip>Esc</KeyHintChip>
            </div>

            <Command.List data-lenis-prevent className="cmdk-list">
              <Command.Empty className="px-3 py-8 text-center label-mono text-muted">
                No matching commands. Try another keyword.
              </Command.Empty>
              {groups.map((group) => (
                <Command.Group key={group.heading} heading={group.heading}>
                  {group.items.map((item) => (
                    <Command.Item
                      key={item.label}
                      value={item.label}
                      keywords={item.keywords}
                      onSelect={() => run(item.action)}
                    >
                      <span>{item.label}</span>
                      {item.hint && (
                        <span className="truncate font-mono text-[0.75rem] text-muted">
                          {item.hint}
                        </span>
                      )}
                    </Command.Item>
                  ))}
                </Command.Group>
              ))}
            </Command.List>

            <div className="flex items-center justify-between border-t border-line bg-bg/50 px-4 py-2 label-mono text-[0.625rem] text-muted">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <KeyHintChip>↑↓</KeyHintChip>
                  <span>Navigate</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <KeyHintChip>↵</KeyHintChip>
                  <span>Run</span>
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5">
                <KeyHintChip>Esc</KeyHintChip>
                <span>Close</span>
              </span>
            </div>
          </Command>
        </DialogContent>
      </Dialog>

      {previewRequested && (
        <LazyResumePreviewDialog open={previewOpen} onOpenChange={setPreviewOpen} />
      )}
    </>
  );
}

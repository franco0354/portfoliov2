"use client";

import { Command } from "cmdk";
import { usePathname } from "next/navigation";
import { useTransitionRouter } from "next-view-transitions";
import { useEffect } from "react";
import { useThemeSwitch } from "@/components/layout/theme-toggle";
import { useToast } from "@/components/providers/toast-provider";
import { useUi } from "@/components/providers/ui-provider";
import { useLenis } from "@/hooks/use-lenis";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { hasPublishedNotes } from "@/content/notes";
import { profile } from "@/content/profile";
import { workItems } from "@/content/work";
import { trackBookingOpen, trackEmailCopy, trackResumeOpen } from "@/lib/analytics";
import { copyText } from "@/lib/clipboard";
import { scrollToId, scrollToTop } from "@/lib/scroll";
import { markRouteTransition } from "@/lib/view-transition";

type Props = { open: boolean; onOpenChange: (open: boolean) => void };

type Item = {
  label: string;
  hint?: string;
  keywords?: string[];
  action: () => void;
};

const sections = [
  { label: "Selected Work", id: "work", index: "02" },
  { label: "About", id: "about", index: "03" },
  { label: "Experience", id: "experience", index: "04" },
  { label: "Capabilities", id: "capabilities", index: "05" },
  { label: "Contact", id: "contact", index: "06" },
];

/** ⌘K palette. Loaded on first open, so it costs nothing until it's used. */
export default function CommandPalette({ open, onOpenChange }: Props) {
  const router = useTransitionRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const reduced = useReducedMotion();
  const { toast } = useToast();
  const { cursorEnabled, toggleCursor, gridVisible, toggleGrid } = useUi();
  const switchTheme = useThemeSwitch();

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  const run = (fn: () => void) => {
    onOpenChange(false);
    // Let the dialog close and restore focus before acting.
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
          label: "Copy email address",
          hint: profile.email,
          keywords: ["mail", "contact"],
          action: async () => {
            const ok = await copyText(profile.email);
            if (ok) trackEmailCopy();
            toast(ok ? "Email copied to clipboard" : profile.email);
          },
        },
        { label: "Toggle theme", keywords: ["dark", "light", "mode"], action: switchTheme },
        {
          label: cursorEnabled ? "Use system cursor" : "Enable custom cursor",
          keywords: ["pointer", "mouse", "accessibility"],
          action: toggleCursor,
        },
        {
          label: gridVisible ? "Hide layout grid" : "Show layout grid",
          keywords: ["columns", "debug", "design"],
          action: toggleGrid,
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
        {
          label: "Open résumé",
          hint: "PDF",
          keywords: ["resume", "cv", "pdf", "download"],
          action: () => {
            trackResumeOpen("palette");
            window.open(profile.resume, "_blank", "noopener,noreferrer");
          },
        },
      ],
    },
    {
      heading: "Elsewhere",
      items: profile.socials.map((s) => ({
        label: s.label,
        hint: s.handle,
        action: () => window.open(s.href, "_blank", "noopener"),
      })),
    },
  ];

  return (
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      label="Command menu"
      loop
      overlayClassName="cmdk-overlay"
      contentClassName="cmdk-content"
      className="cmdk"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <span aria-hidden className="label-mono text-muted">
          ›
        </span>
        <Command.Input placeholder="Type a command or search…" className="cmdk-input" />
        <kbd className="rounded-sm border border-line-strong px-1.5 py-0.5 label-mono text-[0.625rem] text-muted">
          Esc
        </kbd>
      </div>
      <Command.List data-lenis-prevent className="cmdk-list">
        <Command.Empty className="px-3 py-8 text-center label-mono text-muted">
          Nothing matches that.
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
                  <span className="truncate font-mono text-[0.75rem] text-muted">{item.hint}</span>
                )}
              </Command.Item>
            ))}
          </Command.Group>
        ))}
      </Command.List>
    </Command.Dialog>
  );
}

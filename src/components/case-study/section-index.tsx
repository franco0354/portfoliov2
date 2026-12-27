"use client";

import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Highlight, HighlightItem } from "@/components/ui/motion/highlight";
import { useLenis } from "@/hooks/use-lenis";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { scrollToId } from "@/lib/scroll";
import { cn } from "@/lib/utils";

type SectionEntry = {
  id: string;
  index: string;
  title: string;
};

/**
 * Sticky desktop section index + mobile jump-bar Accordion for case studies.
 * Discovers `[data-case-section]` nodes inside the parent `<article>` on mount,
 * highlights the active section via IntersectionObserver + bottom-edge check,
 * and scrolls via the Lenis-aware `scrollToId` helper.
 */
export function SectionIndex() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [sections, setSections] = useState<SectionEntry[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileAccordionValue, setMobileAccordionValue] = useState<string>("");
  const lenis = useLenis();
  const reduced = useReducedMotion();

  useEffect(() => {
    const article = rootRef.current?.closest("article");
    if (!article) return;

    const nodes = Array.from(article.querySelectorAll<HTMLElement>("[data-case-section]")).filter(
      (el) => Boolean(el.id),
    );
    if (!nodes.length) return;

    const entries: SectionEntry[] = nodes.map((el) => ({
      id: el.id,
      index: el.dataset.caseIndex ?? "",
      title: el.dataset.caseTitle ?? "",
    }));

    setSections(entries);
    setActiveId(entries[0].id);

    const visibleIds = new Set<string>();

    const pickActive = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActiveId(entries[entries.length - 1].id);
        return;
      }

      const threshold = Math.min(window.innerHeight * 0.22, 180);
      let current = entries[0].id;
      for (const node of nodes) {
        if (node.getBoundingClientRect().top <= threshold) {
          current = node.id;
        }
      }

      if (current === entries[0].id && visibleIds.size > 0) {
        const lastVisible = [...entries].reverse().find((entry) => visibleIds.has(entry.id));
        if (lastVisible) current = lastVisible.id;
      }
      setActiveId(current);
    };

    const observer = new IntersectionObserver(
      (records) => {
        for (const record of records) {
          if (record.isIntersecting) visibleIds.add(record.target.id);
          else visibleIds.delete(record.target.id);
        }
        pickActive();
      },
      { rootMargin: "-18% 0px -60% 0px", threshold: [0, 0.25] },
    );

    nodes.forEach((node) => observer.observe(node));
    window.addEventListener("scroll", pickActive, { passive: true });
    window.addEventListener("resize", pickActive, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", pickActive);
      window.removeEventListener("resize", pickActive);
    };
  }, []);

  const activeSection = sections.find((section) => section.id === activeId) ?? sections[0];

  const handleJump = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (scrollToId(id, lenis, reduced)) {
      event.preventDefault();
      setActiveId(id);
      setMobileAccordionValue("");
    }
  };

  return (
    <div
      ref={rootRef}
      data-requires-js
      className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:self-start lg:pt-20 xl:pt-24"
    >
      {sections.length > 0 && (
        <>
          {/* Mobile Jump Bar */}
          <div className="pt-8 lg:hidden">
            <Accordion
              type="single"
              collapsible
              value={mobileAccordionValue}
              onValueChange={setMobileAccordionValue}
              className="rounded-sm border border-line bg-surface px-3"
            >
              <AccordionItem value="jump-index" className="border-b-0">
                <AccordionTrigger className="py-2.5 label-mono text-fg">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="text-accent-ink">{activeSection?.index ?? "01"}</span>
                    <span className="truncate">{activeSection?.title ?? "Sections"}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-2">
                  <ol className="divide-y divide-line border-t border-line">
                    {sections.map((section) => {
                      const active = section.id === activeId;
                      return (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            aria-current={active ? "location" : undefined}
                            onClick={(e) => handleJump(e, section.id)}
                            className={cn(
                              "flex min-h-11 items-center gap-3 rounded-sm py-2 label-mono transition-colors duration-[var(--dur-micro)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent-ink focus-visible:outline-solid",
                              active ? "text-fg" : "text-muted hover:text-fg focus-visible:text-fg",
                            )}
                          >
                            <span
                              aria-hidden
                              className={cn(
                                "inline-block size-1.5 shrink-0 bg-accent transition-opacity duration-[var(--dur-micro)]",
                                active ? "opacity-100" : "opacity-0",
                              )}
                            />
                            <span className="shrink-0 tabular-nums">{section.index}</span>
                            <span className="min-w-0 break-words">{section.title}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ol>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Desktop Sticky Rail */}
          <nav aria-label="Case study sections" className="hidden lg:block">
            <p className="mb-3 label-mono text-muted">Index</p>
            <Highlight
              as="ol"
              mode="parent"
              useLayoutId={false}
              controlledItems
              value={activeId}
              containerClassName="space-y-1 border-l border-line pl-2"
              className="pointer-events-none rounded-sm border-l-2 border-accent bg-surface/80"
            >
              {sections.map((section) => {
                const active = section.id === activeId;
                return (
                  <li key={section.id}>
                    <HighlightItem value={section.id} asChild>
                      <a
                        href={`#${section.id}`}
                        aria-current={active ? "location" : undefined}
                        onClick={(e) => handleJump(e, section.id)}
                        className={cn(
                          "relative z-10 flex min-h-11 items-center gap-2 rounded-sm px-2.5 py-1.5 label-mono text-[0.6875rem] leading-snug transition-colors duration-[var(--dur-micro)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent-ink focus-visible:outline-solid",
                          active ? "text-fg" : "text-muted hover:text-fg focus-visible:text-fg",
                        )}
                      >
                        <span
                          aria-hidden
                          className={cn(
                            "inline-block size-[4px] shrink-0 bg-accent transition-opacity duration-[var(--dur-micro)]",
                            active ? "opacity-100" : "opacity-0",
                          )}
                        />
                        <span className="shrink-0 tabular-nums">{section.index}</span>
                        <span className="min-w-0 break-words">{section.title}</span>
                      </a>
                    </HighlightItem>
                  </li>
                );
              })}
            </Highlight>
          </nav>
        </>
      )}
    </div>
  );
}

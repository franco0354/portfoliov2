"use client";

import { useEffect, useRef, useState } from "react";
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
 * Sticky desktop-only section index for case studies.
 * Discovers `[data-case-section]` nodes inside the parent `<article>` on mount,
 * highlights the active section via IntersectionObserver + bottom-edge check,
 * and scrolls via the Lenis-aware `scrollToId` helper.
 */
export function SectionIndex() {
  const navRef = useRef<HTMLElement>(null);
  const [sections, setSections] = useState<SectionEntry[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const lenis = useLenis();
  const reduced = useReducedMotion();

  useEffect(() => {
    const article = navRef.current?.closest("article");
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

      const firstVisible = entries.find((entry) => visibleIds.has(entry.id));
      if (firstVisible) {
        setActiveId(firstVisible.id);
        return;
      }

      // Fallback when scrolling between tall sections: pick last section above threshold.
      const threshold = Math.min(window.innerHeight * 0.35, 280);
      let current = entries[0].id;
      for (const node of nodes) {
        if (node.getBoundingClientRect().top <= threshold) {
          current = node.id;
        }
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

  return (
    <nav
      ref={navRef}
      data-requires-js
      aria-label="Case study sections"
      className="hidden lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:block lg:self-start lg:pt-20 xl:pt-24"
    >
      {sections.length > 0 && (
        <>
          <p className="mb-4 label-mono text-muted">Index</p>
          <ol className="space-y-2.5 border-l border-line pl-3.5">
            {sections.map((section) => {
              const active = section.id === activeId;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={active ? "location" : undefined}
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                      if (scrollToId(section.id, lenis, reduced)) {
                        event.preventDefault();
                        setActiveId(section.id);
                      }
                    }}
                    className={cn(
                      "group flex items-baseline gap-2 label-mono text-[0.6875rem] leading-snug transition-colors duration-[var(--dur-micro)]",
                      active ? "text-fg" : "text-muted hover:text-fg focus-visible:text-fg",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "inline-block size-[4px] shrink-0 -translate-y-px bg-accent transition-opacity duration-[var(--dur-micro)]",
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
        </>
      )}
    </nav>
  );
}

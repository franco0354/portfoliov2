"use client";

import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AnimatedArrowIcon } from "@/components/ui/motion/animate-icon";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { Role } from "@/content/experience";
import { onGsapReady } from "@/lib/gsap";

type Props = {
  items: Role[];
};

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/**
 * Interactive Experience timeline backed by Signal Radix Accordion (CSS Grid
 * 0fr -> 1fr + spring.soft, keepRendered=true). Under `html:not(.js)`, CSS rules
 * keep all role bullets visible and readable without JavaScript.
 */
export function ExperienceAccordion({ items }: Props) {
  const [openValues, setOpenValues] = useState<string[]>(() =>
    items.filter((item) => item.defaultOpen).map((item) => item.company),
  );
  const refreshTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current !== undefined) window.clearTimeout(refreshTimerRef.current);
    };
  }, []);

  const handleValueChange = (next: string[]) => {
    setOpenValues(next);
    if (refreshTimerRef.current !== undefined) window.clearTimeout(refreshTimerRef.current);
    refreshTimerRef.current = window.setTimeout(() => {
      onGsapReady(({ ScrollTrigger }) => ScrollTrigger.refresh());
      refreshTimerRef.current = undefined;
    }, 560);
  };

  return (
    <Accordion asChild type="multiple" value={openValues} onValueChange={handleValueChange}>
      <ol data-reveal-group className="border-t border-line lg:border-t-0">
        {items.map((item) => (
          <AccordionItem
            asChild
            key={item.company}
            value={item.company}
            className="border-b border-line last:border-b"
          >
            <li data-reveal-item>
              <AccordionTrigger
                showArrow={false}
                className="cursor-pointer py-6 transition-colors duration-[var(--dur-micro)] hover:bg-surface/40 focus-visible:outline-offset-[-2px] lg:py-8 fine:hover:text-fg"
              >
                <div className="grid-layout w-full items-baseline gap-y-2">
                  <div className="col-span-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 sm:col-span-3 lg:col-span-2">
                    <span className="label-mono text-muted">{item.period}</span>
                    {item.employment && (
                      <span className="label-mono text-muted">· {item.employment}</span>
                    )}
                  </div>

                  <div className="col-span-1 col-start-4 justify-self-end sm:col-start-8 lg:hidden">
                    <PlusIcon />
                  </div>

                  <div className="col-span-full flex flex-wrap items-baseline gap-x-3 gap-y-1 lg:col-span-4 lg:col-start-3">
                    <span className="font-display text-h3 font-medium text-fg">{item.company}</span>
                    {item.companyNote && (
                      <span className="label-mono text-muted">{item.companyNote}</span>
                    )}
                  </div>

                  <span className="col-span-2 text-sm font-normal text-fg sm:col-span-4 lg:col-span-3 lg:col-start-7 lg:text-base">
                    {item.role}
                  </span>

                  <div className="col-span-2 flex items-center justify-end gap-5 sm:col-span-4 lg:col-span-3 lg:col-start-10">
                    <span className="label-mono text-muted">{item.location}</span>
                    <span className="hidden lg:inline-flex">
                      <PlusIcon />
                    </span>
                  </div>
                </div>
              </AccordionTrigger>

              <AccordionContent keepRendered className="pb-0">
                <div className="grid-layout pb-8 lg:pb-10">
                  <div className="col-span-full space-y-6 lg:col-span-8 lg:col-start-3">
                    <ul className="max-w-[65ch] space-y-3 text-sm text-muted sm:text-base">
                      {item.bullets.map((bullet, i) => (
                        <li key={i} className="flex gap-3.5">
                          <span aria-hidden className="mt-[0.65em] size-1 shrink-0 bg-accent" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
                      <p className="label-mono text-muted">{item.stack.join(" · ")}</p>
                      {item.url && (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/link inline-flex min-h-11 items-center gap-1.5 px-1 label-mono text-fg transition-colors duration-[var(--dur-micro)] hover:text-accent-ink focus-visible:text-accent-ink"
                            >
                              <span className="link-wipe">{item.company}</span>
                              <AnimatedArrowIcon
                                direction="up-right"
                                className="size-3 text-muted [&_svg]:size-3"
                              />
                            </a>
                          </TooltipTrigger>
                          <TooltipContent>
                            Visit {item.company} ({getHostname(item.url)})
                          </TooltipContent>
                        </Tooltip>
                      )}
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </li>
          </AccordionItem>
        ))}
      </ol>
    </Accordion>
  );
}

function PlusIcon() {
  return (
    <span
      aria-hidden
      className="relative inline-flex size-6 items-center justify-center rounded-sm border border-line-strong text-muted transition-colors duration-[var(--dur-micro)] group-hover:border-fg group-hover:text-fg"
    >
      <span className="h-px w-2.5 bg-current" />
      <span className="absolute h-2.5 w-px bg-current transition-transform duration-[var(--dur-spring-snappy)] ease-[var(--ease-spring-snappy)] group-data-[state=open]:scale-y-0" />
    </span>
  );
}

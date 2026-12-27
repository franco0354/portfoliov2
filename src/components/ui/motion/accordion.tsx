"use client";

import type { HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import { Accordion as AccordionPrimitive } from "radix-ui";
import * as React from "react";
import { useControlledState } from "@/hooks/use-controlled-state";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { getStrictContext } from "@/lib/get-strict-context";
import { reducedTransition, spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

type AccordionContextType = {
  value: string | string[] | undefined;
  setValue: (value: string | string[] | undefined) => void;
};

type AccordionItemContextType = {
  value: string;
  isOpen: boolean;
};

const [AccordionProvider, useAccordion] =
  getStrictContext<AccordionContextType>("AccordionContext");

const [AccordionItemProvider, useAccordionItem] =
  getStrictContext<AccordionItemContextType>("AccordionItemContext");

export type AccordionProps = React.ComponentProps<typeof AccordionPrimitive.Root>;

export function Accordion(props: AccordionProps) {
  const [value, setValue] = useControlledState<string | string[] | undefined>({
    value: props?.value,
    defaultValue: props?.defaultValue,
    onChange: props?.onValueChange as ((value: string | string[] | undefined) => void) | undefined,
  });

  return (
    <AccordionProvider value={{ value, setValue }}>
      <AccordionPrimitive.Root data-slot="accordion" {...props} onValueChange={setValue} />
    </AccordionProvider>
  );
}

export type AccordionItemProps = React.ComponentProps<typeof AccordionPrimitive.Item>;

export function AccordionItem(props: AccordionItemProps) {
  const { value } = useAccordion();
  const isOpen = Array.isArray(value) ? value.includes(props.value) : value === props.value;

  return (
    <AccordionItemProvider value={{ isOpen, value: props.value }}>
      <AccordionPrimitive.Item data-slot="accordion-item" {...props} />
    </AccordionItemProvider>
  );
}

export type AccordionHeaderProps = React.ComponentProps<typeof AccordionPrimitive.Header>;

export function AccordionHeader(props: AccordionHeaderProps) {
  return <AccordionPrimitive.Header data-slot="accordion-header" {...props} />;
}

export type AccordionTriggerProps = React.ComponentProps<typeof AccordionPrimitive.Trigger>;

export function AccordionTrigger(props: AccordionTriggerProps) {
  return <AccordionPrimitive.Trigger data-slot="accordion-trigger" {...props} />;
}

export type AccordionContentProps = Omit<
  React.ComponentProps<typeof AccordionPrimitive.Content>,
  "asChild" | "forceMount"
> &
  HTMLMotionProps<"div"> & {
    keepRendered?: boolean;
  };

/**
 * Signal-adapted AccordionContent:
 * - Zero per-frame `height` animation: uses CSS Grid `grid-template-rows: 0fr -> 1fr`
 *   paired with `m.div` `opacity` & `clip-path` (`spring.soft`, `bounce: 0`).
 * - `keepRendered` defaults to `true` so SSR HTML keeps every item readable without JS.
 */
export function AccordionContent({
  keepRendered = true,
  className,
  children,
  transition,
  ...props
}: AccordionContentProps) {
  const { isOpen } = useAccordionItem();
  const reduced = useReducedMotion();
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setHydrated(true);
  }, []);

  if (!keepRendered && !isOpen) {
    return null;
  }

  return (
    <AccordionPrimitive.Content asChild forceMount={keepRendered ? true : undefined}>
      <div
        data-slot="accordion-content"
        data-state={isOpen ? "open" : "closed"}
        inert={hydrated && !isOpen ? true : undefined}
        aria-hidden={hydrated && !isOpen ? true : undefined}
        className={cn("signal-accordion-grid", className)}
      >
        <div className="signal-accordion-inner">
          <m.div
            initial={false}
            animate={
              reduced
                ? { opacity: isOpen ? 1 : 0 }
                : {
                    opacity: isOpen ? 1 : 0,
                    clipPath: isOpen ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
                    y: isOpen ? 0 : -4,
                  }
            }
            transition={reduced ? reducedTransition : (transition ?? spring.soft)}
            {...props}
          >
            {children}
          </m.div>
        </div>
      </div>
    </AccordionPrimitive.Content>
  );
}

export { useAccordion, useAccordionItem, type AccordionContextType, type AccordionItemContextType };

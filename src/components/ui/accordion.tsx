"use client";

import * as React from "react";
import { ChevronDown } from "@/components/ui/icons";
import {
  Accordion as AccordionPrimitive,
  AccordionContent as AccordionContentPrimitive,
  AccordionHeader as AccordionHeaderPrimitive,
  AccordionItem as AccordionItemPrimitive,
  AccordionTrigger as AccordionTriggerPrimitive,
  type AccordionContentProps as AccordionContentPrimitiveProps,
  type AccordionItemProps as AccordionItemPrimitiveProps,
  type AccordionProps as AccordionPrimitiveProps,
  type AccordionTriggerProps as AccordionTriggerPrimitiveProps,
} from "@/components/ui/motion/accordion";
import { cn } from "@/lib/utils";

export type AccordionProps = AccordionPrimitiveProps;

export function Accordion(props: AccordionProps) {
  return <AccordionPrimitive {...props} />;
}

export type AccordionItemProps = AccordionItemPrimitiveProps;

export function AccordionItem({ className, ...props }: AccordionItemProps) {
  return (
    <AccordionItemPrimitive
      className={cn("border-b border-line last:border-b-0", className)}
      {...props}
    />
  );
}

export type AccordionTriggerProps = AccordionTriggerPrimitiveProps & {
  showArrow?: boolean;
};

export function AccordionTrigger({
  className,
  children,
  showArrow = true,
  ...props
}: AccordionTriggerProps) {
  return (
    <AccordionHeaderPrimitive className="flex">
      <AccordionTriggerPrimitive
        className={cn(
          "group flex min-h-11 flex-1 items-center justify-between gap-4 py-4 text-left text-sm font-medium text-fg transition-colors duration-[var(--dur-micro)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink focus-visible:outline-solid disabled:pointer-events-none disabled:opacity-45 fine:hover:text-accent-ink [&[data-state=open]_svg[data-accordion-chevron]]:rotate-180",
          className,
        )}
        {...props}
      >
        {children}
        {showArrow && (
          <ChevronDown
            data-accordion-chevron
            className="pointer-events-none size-4 shrink-0 text-muted transition-transform duration-[var(--dur-spring-snappy)] ease-[var(--ease-spring-snappy)]"
          />
        )}
      </AccordionTriggerPrimitive>
    </AccordionHeaderPrimitive>
  );
}

export type AccordionContentProps = AccordionContentPrimitiveProps;

export function AccordionContent({ className, children, ...props }: AccordionContentProps) {
  return (
    <AccordionContentPrimitive {...props}>
      <div className={cn("pt-0 pb-5 text-sm text-muted", className)}>{children}</div>
    </AccordionContentPrimitive>
  );
}

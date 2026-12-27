"use client";

import { useInView } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { dur, reducedTransition, spring, staggerText } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface NumberTickerProps {
  /** Number to show. Digits roll to it when it changes. */
  value: number;
  /** Digits to pad to (left). */
  pad?: number;
  /** Fraction digits to keep (default 0). */
  decimals?: number;
  /** Stagger between digits in seconds. */
  stagger?: number;
  /** Render only after the element enters the viewport. */
  startOnView?: boolean;
  /** Play the roll on first mount. Default: true */
  animateOnMount?: boolean;
  /** Static text before the number. */
  prefix?: string;
  /** Static text after the number. */
  suffix?: string;
  /** Classes merged onto the root element. */
  className?: string;
  /** Classes merged onto each rolling digit. */
  digitClassName?: string;
  /** Custom formatter. */
  format?: (value: number) => string;
}

const DIGIT_HEIGHT_EM = 1.1;
const DIGITS = Array.from({ length: 10 }, (_, n) => n);

export function NumberTicker({
  value,
  pad,
  decimals = 0,
  stagger = staggerText,
  startOnView = false,
  animateOnMount = true,
  prefix,
  suffix,
  className,
  digitClassName,
  format,
}: NumberTickerProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.4 });
  const [armed, setArmed] = useState(!startOnView || !animateOnMount);

  useEffect(() => {
    if (startOnView && inView) setArmed(true);
  }, [startOnView, inView]);

  const text = useMemo(() => {
    const places = Math.max(0, Math.floor(decimals));
    const factor = 10 ** places;
    const rounded = Math.round(value * factor) / factor;
    const formatted = format ? format(rounded) : rounded.toFixed(places);
    return pad ? formatted.padStart(pad, "0") : formatted;
  }, [value, pad, decimals, format]);

  const glyphs = useMemo(() => {
    const chars = text.split("");
    return chars.map((char, i) => ({ char, id: `g-${chars.length - 1 - i}` }));
  }, [text]);

  const readableText = `${prefix ?? ""}${text}${suffix ?? ""}`;

  const [entered, setEntered] = useState(!animateOnMount);
  useEffect(() => {
    if (!armed || entered) return;
    const total = (dur.row + glyphs.length * stagger) * 1000;
    const t = window.setTimeout(() => setEntered(true), total);
    return () => window.clearTimeout(t);
  }, [armed, entered, stagger, glyphs.length]);

  return (
    <span ref={containerRef} className={cn("inline-flex items-baseline tabular-nums", className)}>
      <span className="sr-only">{readableText}</span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        {prefix ? <span className="whitespace-pre">{prefix}</span> : null}
        {glyphs.map(({ char, id }, i) => {
          const isDigit = /\d/.test(char);
          if (!isDigit) {
            return (
              <span key={id} className="inline-block whitespace-pre">
                {char}
              </span>
            );
          }
          const digit = Number(char);
          return (
            <Digit
              key={id}
              digit={armed ? digit : 0}
              delay={entered ? 0 : i * stagger}
              animateOnMount={animateOnMount}
              className={digitClassName}
            />
          );
        })}
        {suffix ? <span className="whitespace-pre">{suffix}</span> : null}
      </span>
    </span>
  );
}

function Digit({
  digit,
  delay,
  animateOnMount,
  className,
}: {
  digit: number;
  delay: number;
  animateOnMount: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <span
        className={cn("relative inline-block text-center", className)}
        style={{
          height: `${DIGIT_HEIGHT_EM}em`,
          lineHeight: `${DIGIT_HEIGHT_EM}em`,
          width: "1ch",
        }}
      >
        <m.span
          key={digit}
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={reducedTransition}
          className="inline-block"
        >
          {digit}
        </m.span>
      </span>
    );
  }

  return (
    <span
      className={cn("relative inline-block text-center [clip-path:inset(0)]", className)}
      style={{
        height: `${DIGIT_HEIGHT_EM}em`,
        lineHeight: `${DIGIT_HEIGHT_EM}em`,
        width: "1ch",
      }}
    >
      <span className="invisible">{digit}</span>
      <m.span
        initial={{ y: animateOnMount ? 0 : `-${digit * DIGIT_HEIGHT_EM}em` }}
        animate={{ y: `-${digit * DIGIT_HEIGHT_EM}em` }}
        transition={{ ...spring.snappy, delay }}
        className="absolute inset-x-0 top-0 flex flex-col items-center will-change-transform"
      >
        {DIGITS.map((n) => (
          <span key={n} className="flex h-[1.1em] items-center justify-center leading-none">
            {n}
          </span>
        ))}
      </m.span>
    </span>
  );
}

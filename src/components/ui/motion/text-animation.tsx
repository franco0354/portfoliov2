"use client";

import { AnimatePresence, useInView } from "motion/react";
import * as m from "motion/react-m";
import { type ElementType, type ReactNode, useEffect, useRef, useState } from "react";
import { FINE_POINTER, useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import {
  dur,
  ease,
  reducedTransition,
  spring,
  stagger as defaultStagger,
  staggerCascade,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

type SplitMode = "word" | "char";

export interface TextRevealProps {
  text: string | readonly string[];
  as?: ElementType;
  className?: string;
  split?: SplitMode;
  stagger?: number;
  delay?: number;
  yOffset?: string | number;
  once?: boolean;
  whileInView?: boolean;
  children?: ReactNode;
}

type WordGroup = { text: string; trailing: string };

function toWordGroups(line: string): WordGroup[] {
  const chunks = line.match(/\S+\s*|\s+/g) ?? [];
  return chunks.map((chunk) => {
    const text = chunk.replace(/\s+$/, "");
    return { text, trailing: chunk.slice(text.length) };
  });
}

/**
 * Signal-adapted TextReveal: animates `transform` (y) + `opacity` only (zero `filter: blur`),
 * strictly obeying `stagger = 0.06` and `reducedTransition` under reduced motion.
 */
export function TextReveal({
  text,
  as: Comp = "span",
  className,
  split = "word",
  stagger = defaultStagger,
  delay = 0,
  yOffset = "40%",
  once = true,
  whileInView = false,
  children,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once, amount: 0.4 });
  const reduced = useReducedMotion();
  const shouldAnimate = whileInView ? inView : true;

  const lines = Array.isArray(text) ? text : [text];
  let unitIndex = 0;
  const lineCounts = new Map<string, number>();

  const Root = Comp as ElementType;

  return (
    <Root ref={ref} className={cn("block", className)}>
      {lines.map((line) => {
        const lineCount = lineCounts.get(line) ?? 0;
        lineCounts.set(line, lineCount + 1);
        const lineKey = `${line}-${lineCount}`;
        const unitCounts = new Map<string, number>();

        const renderUnit = (unit: string) => {
          const d = delay + unitIndex * stagger;
          unitIndex += 1;
          const unitCount = unitCounts.get(unit) ?? 0;
          unitCounts.set(unit, unitCount + 1);
          const unitKey = `${unit}-${unitCount}`;

          const initial = reduced ? { opacity: 0 } : { y: yOffset, opacity: 0 };
          const animate = shouldAnimate
            ? reduced
              ? { opacity: 1 }
              : { y: 0, opacity: 1 }
            : initial;
          const transition = reduced
            ? { ...reducedTransition, delay: Math.min(d * 0.2, 0.04) }
            : {
                y: { ...spring.soft, delay: d },
                opacity: { duration: dur.row, ease: ease.out, delay: d },
              };

          return (
            <m.span
              key={unitKey}
              initial={initial}
              animate={animate}
              transition={transition}
              className="inline-block whitespace-pre will-change-transform"
            >
              {unit}
            </m.span>
          );
        };

        const groups = toWordGroups(line);
        const groupCounts = new Map<string, number>();

        return (
          <span key={lineKey} className="block">
            {groups.map((group) => {
              const whole = group.text + group.trailing;
              if (split !== "char") return renderUnit(whole);

              const groupCount = groupCounts.get(whole) ?? 0;
              groupCounts.set(whole, groupCount + 1);
              return (
                <span key={`${whole}-${groupCount}`} className="inline-block whitespace-pre">
                  {Array.from(whole).map((char) => renderUnit(char))}
                </span>
              );
            })}
          </span>
        );
      })}
      {children}
    </Root>
  );
}

export interface TextCascadeProps {
  text: string;
  /** Optional trigger token (e.g. hover counter) to replay the subtle cascade. */
  triggerKey?: string | number;
  /** Replay subtly on fine-pointer hover. Default: false */
  animateOnHover?: boolean;
  className?: string;
}

const CASCADE_STAGGER = staggerCascade;

/**
 * Signal-adapted TextCascade: subtle letter-by-letter vertical roll using
 * `transform` + `opacity` only (zero blur, zero bounce).
 */
export function TextCascade({
  text,
  triggerKey,
  animateOnHover = false,
  className,
}: TextCascadeProps) {
  const reduced = useReducedMotion();
  const fine = useMediaQuery(FINE_POINTER);
  const [hoverTick, setHoverTick] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const activeKey = `${text}-${triggerKey ?? ""}-${hoverTick}`;
  const canCascade = mounted && !reduced;

  return (
    <span
      onMouseEnter={
        animateOnHover && fine && !reduced ? () => setHoverTick((n) => n + 1) : undefined
      }
      className={cn(
        "relative -my-[0.08em] inline-block max-w-full overflow-x-visible overflow-y-clip py-[0.08em] align-bottom whitespace-nowrap",
        className,
      )}
    >
      <span aria-hidden className="invisible inline-block whitespace-pre">
        {canCascade
          ? Array.from(text).map((char, i) => (
              <span key={`${i}-${char}`} className="inline-block whitespace-pre">
                {char}
              </span>
            ))
          : text}
      </span>
      <span className="sr-only">{text}</span>
      {canCascade ? (
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span
            key={activeKey}
            aria-hidden
            className="absolute top-[0.08em] left-0 inline-block whitespace-pre"
          >
            {Array.from(text).map((char, i) => (
              <m.span
                key={`${i}-${char}`}
                initial={{ opacity: 0, y: "85%" }}
                animate={{ opacity: 1, y: "0%" }}
                exit={{ opacity: 0, y: "-85%" }}
                transition={{ ...spring.snappy, delay: i * CASCADE_STAGGER }}
                className="inline-block whitespace-pre will-change-transform"
              >
                {char}
              </m.span>
            ))}
          </m.span>
        </AnimatePresence>
      ) : (
        <span aria-hidden className="absolute top-[0.08em] left-0 inline-block whitespace-pre">
          {text}
        </span>
      )}
    </span>
  );
}

export interface RotatingWordProps {
  words: readonly string[];
  intervalMs?: number;
  className?: string;
}

/**
 * Hero rotating role word. Renders `words[0]` on SSR and in reduced-motion / no-JS;
 * uses `inline-grid` with `min-w-[20ch]` so word swaps never shift layout (zero CLS).
 */
export function RotatingWord({ words, intervalMs = 3400, className }: RotatingWordProps) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced || words.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs, reduced, words.length]);

  const current = reduced ? words[0] : (words[index] ?? words[0]);

  if (reduced) {
    return (
      <span className={cn("inline-grid min-w-[20ch] align-baseline", className)}>{words[0]}</span>
    );
  }

  return (
    <span
      className={cn(
        "relative inline-grid min-w-[20ch] overflow-hidden align-baseline [clip-path:inset(-0.1em_0)]",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={current}
          initial={{ opacity: 0, y: "0.35em" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-0.35em" }}
          transition={spring.snappy}
          className="col-start-1 row-start-1 inline-block will-change-transform"
        >
          {current}
        </m.span>
      </AnimatePresence>
    </span>
  );
}

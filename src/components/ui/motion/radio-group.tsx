"use client";

import { AnimatePresence, type HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import * as React from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { getStrictContext } from "@/lib/get-strict-context";
import { reducedTransition, spring } from "@/lib/motion";

type RadioGroupItemContextType = {
  isChecked: boolean;
};

const [RadioGroupItemProvider, useRadioGroupItem] =
  getStrictContext<RadioGroupItemContextType>("RadioGroupItemContext");

export type RadioGroupProps = React.ComponentProps<typeof RadioGroupPrimitive.Root>;

export function RadioGroup(props: RadioGroupProps) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" {...props} />;
}

export type RadioGroupItemProps = Omit<
  React.ComponentProps<typeof RadioGroupPrimitive.Item>,
  "asChild"
> &
  HTMLMotionProps<"button">;

export function RadioGroupItem({
  ref,
  ...props
}: RadioGroupItemProps & { ref?: React.Ref<HTMLButtonElement> }) {
  const [isChecked, setIsChecked] = React.useState(false);
  const localRef = React.useRef<HTMLButtonElement | null>(null);
  React.useImperativeHandle(ref, () => localRef.current as HTMLButtonElement);

  React.useEffect(() => {
    const el = localRef.current;
    if (!el) return;
    const sync = () => setIsChecked(el.getAttribute("data-state") === "checked");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(el, { attributes: true, attributeFilter: ["data-state"] });
    return () => observer.disconnect();
  }, []);

  return (
    <RadioGroupItemProvider value={{ isChecked }}>
      <RadioGroupPrimitive.Item ref={localRef} asChild {...props}>
        <m.button data-slot="radio-group-item" {...props} />
      </RadioGroupPrimitive.Item>
    </RadioGroupItemProvider>
  );
}

export type RadioGroupIndicatorProps = Omit<
  React.ComponentProps<typeof RadioGroupPrimitive.Indicator>,
  "asChild" | "forceMount"
> &
  HTMLMotionProps<"span">;

export function RadioGroupIndicator({ transition, ...props }: RadioGroupIndicatorProps) {
  const { isChecked } = useRadioGroupItem();
  const reduced = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {isChecked && (
        <RadioGroupPrimitive.Indicator forceMount asChild>
          <m.span
            data-slot="radio-group-indicator"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.4 }}
            transition={reduced ? reducedTransition : (transition ?? spring.snappy)}
            {...props}
          />
        </RadioGroupPrimitive.Indicator>
      )}
    </AnimatePresence>
  );
}

export { useRadioGroupItem, type RadioGroupItemContextType };

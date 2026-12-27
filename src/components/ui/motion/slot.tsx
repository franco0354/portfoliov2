"use client";

import { isValidMotionProp, type HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import * as React from "react";
import { cn } from "@/lib/utils";

type AnyProps = Record<string, unknown>;

type DOMMotionProps<T extends HTMLElement = HTMLElement> = Omit<HTMLMotionProps<"div">, "ref"> & {
  children?: React.ReactNode;
  ref?: React.Ref<T>;
};

type SlotProps<T extends HTMLElement = HTMLElement> = DOMMotionProps<T> & {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  children?: React.ReactElement<any>;
};

export type WithAsChild<Base extends object> =
  (Base & { asChild: true; children: React.ReactElement }) | (Base & { asChild?: false });

const motionComponentCache = new Map<React.ElementType, React.ComponentType<AnyProps>>();

function getMotionComponent(type: React.ElementType): React.ComponentType<AnyProps> {
  const existing = motionComponentCache.get(type);
  if (existing) return existing;
  const created = m.create(type) as unknown as React.ComponentType<AnyProps>;
  motionComponentCache.set(type, created);
  return created;
}

function mergeRefs<T>(...refs: (React.Ref<T> | undefined)[]): React.RefCallback<T> {
  return (node) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === "function") {
        ref(node);
      } else {
        (ref as React.MutableRefObject<T | null>).current = node;
      }
    }
  };
}

function mergeProps(childProps: AnyProps, slotProps: AnyProps): AnyProps {
  const merged: AnyProps = { ...childProps, ...slotProps };

  if (childProps.className || slotProps.className) {
    merged.className = cn(
      childProps.className as string | undefined,
      slotProps.className as string | undefined,
    );
  }

  if (childProps.style || slotProps.style) {
    merged.style = {
      ...(childProps.style as React.CSSProperties | undefined),
      ...(slotProps.style as React.CSSProperties | undefined),
    };
  }

  return merged;
}

export function Slot<T extends HTMLElement = HTMLElement>({
  children,
  ref,
  ...props
}: SlotProps<T>) {
  const valid = React.isValidElement(children);
  const childType = valid ? (children.type as React.ElementType) : null;

  const isAlreadyMotion =
    typeof childType === "object" &&
    childType !== null &&
    isValidMotionProp(childType as unknown as string);

  const Base = React.useMemo(() => {
    if (!childType) return null;
    return isAlreadyMotion ? childType : getMotionComponent(childType);
  }, [isAlreadyMotion, childType]);

  if (!valid || !Base) return null;

  const childProps = (children.props ?? {}) as AnyProps & { ref?: React.Ref<T> };
  const merged = mergeProps(childProps, props as AnyProps);

  return React.createElement(Base, {
    ...merged,
    ref: mergeRefs(childProps.ref, ref),
  });
}

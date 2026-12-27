"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import {
  createContext,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { Check, ChevronDown } from "@/components/ui/icons";
import { useControlledState } from "@/hooks/use-controlled-state";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { reducedTransition, spring } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { type DismissReason, useDismiss } from "./_utils";

type RegisteredOption = {
  value: string;
  label: string;
  disabled: boolean;
};

type RefCountedOption = RegisteredOption & { count: number };

type SelectContextValue = {
  value: string | undefined;
  setValue: (next: string) => void;
  open: boolean;
  setOpen: (next: boolean) => void;
  disabled: boolean;
  register: (opt: RegisteredOption) => void;
  unregister: (value: string) => void;
  labelFor: (value: string | undefined) => string | undefined;
  options: RegisteredOption[];
  activeValue: string | null;
  setActiveValue: (val: string | null) => void;
  triggerId: string;
  listId: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  reduce: boolean;
};

const SelectContext = createContext<SelectContextValue | null>(null);

function useSelectContext(name: string) {
  const ctx = useContext(SelectContext);
  if (!ctx) throw new Error(`${name} must be used within <Select>`);
  return ctx;
}

export interface SelectProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

export function Select({
  value: controlledValue,
  defaultValue,
  onValueChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  className,
  children,
}: SelectProps) {
  const reduce = useReducedMotion();
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const [value, setValueState] = useControlledState<string | undefined>({
    value: controlledValue,
    defaultValue,
    onChange: onValueChange as ((v: string | undefined) => void) | undefined,
  });
  const [open, setOpenState] = useControlledState<boolean>({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const [optionsMap, setOptionsMap] = useState<Map<string, RefCountedOption>>(() => new Map());
  const [activeValue, setActiveValue] = useState<string | null>(null);

  const register = useCallback((opt: RegisteredOption) => {
    setOptionsMap((prev) => {
      const existing = prev.get(opt.value);
      const next = new Map(prev);
      next.set(opt.value, { ...opt, count: (existing?.count ?? 0) + 1 });
      return next;
    });
  }, []);

  const unregister = useCallback((val: string) => {
    setOptionsMap((prev) => {
      const existing = prev.get(val);
      if (!existing) return prev;
      const next = new Map(prev);
      if (existing.count <= 1) next.delete(val);
      else next.set(val, { ...existing, count: existing.count - 1 });
      return next;
    });
  }, []);

  const options = useMemo(() => Array.from(optionsMap.values()), [optionsMap]);

  const setOpen = useCallback(
    (next: boolean) => {
      if (disabled && next) return;
      setOpenState(next);
      if (next) {
        setActiveValue(value ?? options.find((o) => !o.disabled)?.value ?? null);
      }
    },
    [disabled, options, setOpenState, value],
  );

  const setValue = useCallback(
    (next: string) => {
      setValueState(next);
      setOpenState(false);
      requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
    },
    [setOpenState, setValueState],
  );

  const dismiss = useCallback(
    (reason: DismissReason) => {
      setOpenState(false);
      if (reason === "escape") {
        requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
      }
    },
    [setOpenState],
  );
  useDismiss(Boolean(open), dismiss, rootRef, { focusOutside: true });

  const ctx = useMemo<SelectContextValue>(
    () => ({
      value,
      setValue,
      open: Boolean(open),
      setOpen,
      disabled,
      register,
      unregister,
      labelFor: (v) => (v === undefined ? undefined : optionsMap.get(v)?.label),
      options,
      activeValue,
      setActiveValue,
      triggerId: `${baseId}-trigger`,
      listId: `${baseId}-list`,
      triggerRef,
      reduce,
    }),
    [
      activeValue,
      baseId,
      disabled,
      open,
      options,
      optionsMap,
      reduce,
      register,
      setOpen,
      setValue,
      unregister,
      value,
    ],
  );

  return (
    <SelectContext.Provider value={ctx}>
      <div ref={rootRef} className={cn("relative inline-block", className)}>
        {children}
      </div>
    </SelectContext.Provider>
  );
}

export interface SelectTriggerProps {
  children?: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function SelectTrigger({ children, className, ariaLabel }: SelectTriggerProps) {
  const ctx = useSelectContext("SelectTrigger");

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    const enabled = ctx.options.filter((o) => !o.disabled);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!ctx.open) {
        ctx.setOpen(true);
        return;
      }
      if (!enabled.length) return;
      const idx = enabled.findIndex((o) => o.value === ctx.activeValue);
      const dir = event.key === "ArrowDown" ? 1 : -1;
      const next = enabled[(idx + dir + enabled.length) % enabled.length];
      if (next) ctx.setActiveValue(next.value);
    } else if (event.key === "Home" && ctx.open && enabled.length) {
      event.preventDefault();
      ctx.setActiveValue(enabled[0].value);
    } else if (event.key === "End" && ctx.open && enabled.length) {
      event.preventDefault();
      ctx.setActiveValue(enabled[enabled.length - 1].value);
    } else if (event.key === "Enter" || event.key === " ") {
      if (ctx.open && ctx.activeValue) {
        event.preventDefault();
        ctx.setValue(ctx.activeValue);
      }
    } else if (event.key === "Escape" && ctx.open) {
      event.preventDefault();
      ctx.setOpen(false);
    }
  };

  return (
    <button
      ref={ctx.triggerRef}
      id={ctx.triggerId}
      type="button"
      role="combobox"
      aria-haspopup="listbox"
      aria-expanded={ctx.open}
      aria-controls={ctx.listId}
      aria-activedescendant={
        ctx.open && ctx.activeValue ? `${ctx.listId}-opt-${ctx.activeValue}` : undefined
      }
      aria-label={ariaLabel}
      disabled={ctx.disabled}
      onClick={() => ctx.setOpen(!ctx.open)}
      onKeyDown={handleKeyDown}
      className={cn(
        "inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-sm border border-line-strong bg-surface px-3 py-2 text-sm text-fg transition-colors duration-[var(--dur-micro)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink focus-visible:outline-solid disabled:pointer-events-none disabled:opacity-45 fine:hover:border-fg/40",
        className,
      )}
    >
      <span className="min-w-0 truncate">{children}</span>
      <ChevronDown
        aria-hidden
        className={cn(
          "size-4 shrink-0 text-muted transition-transform duration-[var(--dur-micro)]",
          ctx.open && "rotate-180",
        )}
      />
    </button>
  );
}

export function SelectValue({
  placeholder = "Select…",
  className,
}: {
  placeholder?: string;
  className?: string;
}) {
  const ctx = useSelectContext("SelectValue");
  const label = ctx.labelFor(ctx.value);

  return (
    <span className={cn(label ? "text-fg" : "text-muted", className)}>{label ?? placeholder}</span>
  );
}

export function SelectContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ctx = useSelectContext("SelectContent");

  return (
    <>
      {!ctx.open && (
        <div hidden aria-hidden>
          {children}
        </div>
      )}
      <AnimatePresence>
        {ctx.open && (
          <m.div
            id={ctx.listId}
            role="listbox"
            aria-labelledby={ctx.triggerId}
            initial={ctx.reduce ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={ctx.reduce ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
            transition={ctx.reduce ? reducedTransition : spring.snappy}
            className={cn(
              "absolute right-0 left-0 z-50 mt-1.5 min-w-[10rem] overflow-hidden rounded-sm border border-line-strong bg-surface p-1 text-fg",
              className,
            )}
          >
            {children}
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function SelectGroup({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div role="group" className={cn("py-0.5", className)}>
      {children}
    </div>
  );
}

export function SelectLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("px-2.5 py-1.5 label-mono text-muted", className)}>{children}</div>;
}

export function SelectItem({
  value,
  label,
  disabled = false,
  children,
  className,
}: {
  value: string;
  label?: string;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const ctx = useSelectContext("SelectItem");
  const { register, unregister, listId, setActiveValue, setValue } = ctx;
  const resolvedLabel = label ?? (typeof children === "string" ? children : value);

  useEffect(() => {
    register({ value, label: resolvedLabel, disabled });
    return () => unregister(value);
  }, [register, unregister, value, resolvedLabel, disabled]);

  const selected = ctx.value === value;
  const active = ctx.activeValue === value;

  return (
    <div
      id={`${listId}-opt-${value}`}
      role="option"
      aria-selected={selected}
      aria-disabled={disabled}
      onMouseEnter={() => {
        if (!disabled) setActiveValue(value);
      }}
      onClick={() => {
        if (!disabled) setValue(value);
      }}
      className={cn(
        "flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-sm transition-colors duration-[var(--dur-micro)] select-none",
        active && "bg-bg text-fg",
        selected && !active && "text-fg",
        !selected && !active && "text-muted",
        disabled && "pointer-events-none opacity-45",
        className,
      )}
    >
      <span className="min-w-0 truncate">{children}</span>
      {selected && <Check className="size-3.5 shrink-0 text-accent-ink" />}
    </div>
  );
}

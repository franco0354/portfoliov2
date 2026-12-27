"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import {
  createContext,
  type KeyboardEvent as ReactKeyboardEvent,
  type MutableRefObject,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { MotionMaxScope } from "@/components/providers/motion-max-scope";
import { Check, ChevronDown, X } from "@/components/ui/icons";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { reducedTransition, spring } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { type DismissReason, useDismiss } from "./_utils";

export type RegisteredMultiSelectItem = {
  value: string;
  label: string;
  disabled: boolean;
};

type RefCountedItem = RegisteredMultiSelectItem & { count: number };

type MultiSelectGroupContextValue = {
  register: (value: string) => void;
  unregister: (value: string) => void;
};

export type MultiSelectFilter = (value: string, query: string, label: string) => boolean;

function defaultOptionFilter(value: string, query: string, label: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return label.toLowerCase().includes(q) || value.toLowerCase().includes(q);
}

export type MultiSelectContextValue = {
  open: boolean;
  setOpen: (open: boolean, restoreFocus?: boolean) => void;
  values: string[];
  toggle: (value: string) => void;
  remove: (value: string) => void;
  query: string;
  setQuery: (query: string) => void;
  activeValue: string | null;
  setActiveValue: (value: string | null) => void;
  moveActive: (direction: 1 | -1 | "first" | "last") => void;
  toggleActive: () => void;
  registerItem: (item: RegisteredMultiSelectItem) => void;
  unregisterItem: (value: string) => void;
  labelFor: (value: string) => string;
  isVisible: (value: string) => boolean;
  visibleCount: number;
  activeItemId: string | undefined;
  triggerId: string;
  listId: string;
  inputId: string;
  disabled: boolean;
  reduce: boolean;
  triggerRef: MutableRefObject<HTMLDivElement | null>;
  contentRef: MutableRefObject<HTMLDivElement | null>;
  inputRef: MutableRefObject<HTMLInputElement | null>;
};

const MultiSelectContext = createContext<MultiSelectContextValue | null>(null);
const MultiSelectGroupContext = createContext<MultiSelectGroupContextValue | null>(null);

export function useMultiSelectContext(component: string) {
  const context = useContext(MultiSelectContext);
  if (!context) {
    throw new Error(`${component} must be used within <MultiSelect>`);
  }
  return context;
}

export interface MultiSelectProps {
  children: ReactNode;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  query?: string;
  defaultQuery?: string;
  onQueryChange?: (query: string) => void;
  filter?: MultiSelectFilter;
  disabled?: boolean;
  className?: string;
}

export function MultiSelect({
  children,
  value: controlledValue,
  defaultValue = [],
  onValueChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  query: controlledQuery,
  defaultQuery = "",
  onQueryChange,
  filter = defaultOptionFilter,
  disabled = false,
  className,
}: MultiSelectProps) {
  const reduce = useReducedMotion();
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [internalValue, setInternalValue] = useState(defaultValue);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [internalQuery, setInternalQuery] = useState(defaultQuery);
  const [itemsMap, setItemsMap] = useState<Map<string, RefCountedItem>>(() => new Map());
  const [activeValue, setActiveValue] = useState<string | null>(null);

  const valueControlled = controlledValue !== undefined;
  const openControlled = controlledOpen !== undefined;
  const queryControlled = controlledQuery !== undefined;
  const values = controlledValue ?? internalValue;
  const open = controlledOpen ?? internalOpen;
  const query = controlledQuery ?? internalQuery;

  const updateQuery = useCallback(
    (next: string) => {
      if (!queryControlled) setInternalQuery(next);
      onQueryChange?.(next);
    },
    [onQueryChange, queryControlled],
  );

  const updateOpen = useCallback(
    (next: boolean, restoreFocus = false) => {
      if (disabled && next) return;
      if (next !== open) {
        if (!openControlled) setInternalOpen(next);
        onOpenChange?.(next);
      }
      if (!next) updateQuery("");
      if (restoreFocus) {
        requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
      }
    },
    [disabled, onOpenChange, open, openControlled, updateQuery],
  );

  const registerItem = useCallback((item: RegisteredMultiSelectItem) => {
    setItemsMap((prev) => {
      const existing = prev.get(item.value);
      const next = new Map(prev);
      next.set(item.value, { ...item, count: (existing?.count ?? 0) + 1 });
      return next;
    });
  }, []);

  const unregisterItem = useCallback((itemValue: string) => {
    setItemsMap((prev) => {
      const existing = prev.get(itemValue);
      if (!existing) return prev;
      const next = new Map(prev);
      if (existing.count <= 1) next.delete(itemValue);
      else next.set(itemValue, { ...existing, count: existing.count - 1 });
      return next;
    });
  }, []);

  const visibleItems = useMemo(() => {
    const list: RegisteredMultiSelectItem[] = [];
    for (const item of itemsMap.values()) {
      if (!query.trim() || filter(item.value, query, item.label)) {
        list.push(item);
      }
    }
    return list;
  }, [itemsMap, query, filter]);

  const visibleValues = useMemo(() => new Set(visibleItems.map((i) => i.value)), [visibleItems]);

  const enabledVisible = useMemo(() => visibleItems.filter((i) => !i.disabled), [visibleItems]);

  useEffect(() => {
    if (!open) {
      setActiveValue(null);
      return;
    }
    if (activeValue && visibleValues.has(activeValue)) return;
    setActiveValue(enabledVisible[0]?.value ?? null);
  }, [open, activeValue, visibleValues, enabledVisible]);

  const moveActive = useCallback(
    (direction: 1 | -1 | "first" | "last") => {
      if (enabledVisible.length === 0) {
        setActiveValue(null);
        return;
      }
      if (direction === "first") {
        setActiveValue(enabledVisible[0].value);
        return;
      }
      if (direction === "last") {
        setActiveValue(enabledVisible[enabledVisible.length - 1].value);
        return;
      }
      const idx = enabledVisible.findIndex((i) => i.value === activeValue);
      if (idx === -1) {
        setActiveValue(
          direction === 1
            ? enabledVisible[0].value
            : enabledVisible[enabledVisible.length - 1].value,
        );
        return;
      }
      const nextIdx = (idx + direction + enabledVisible.length) % enabledVisible.length;
      setActiveValue(enabledVisible[nextIdx].value);
    },
    [enabledVisible, activeValue],
  );

  const commitValue = useCallback(
    (next: string[]) => {
      if (!valueControlled) setInternalValue(next);
      onValueChange?.(next);
    },
    [onValueChange, valueControlled],
  );

  const toggle = useCallback(
    (next: string) => {
      if (itemsMap.get(next)?.disabled) return;
      commitValue(values.includes(next) ? values.filter((v) => v !== next) : [...values, next]);
      updateQuery("");
      requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
    },
    [commitValue, itemsMap, updateQuery, values],
  );

  const remove = useCallback(
    (itemValue: string) => {
      if (!values.includes(itemValue)) return;
      commitValue(values.filter((v) => v !== itemValue));
    },
    [commitValue, values],
  );

  const toggleActive = useCallback(() => {
    if (activeValue) toggle(activeValue);
  }, [activeValue, toggle]);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [open]);

  const insideContent = useCallback(
    (target: Element) => Boolean(contentRef.current?.contains(target)),
    [],
  );
  const dismiss = useCallback(
    (reason: DismissReason) => updateOpen(false, reason === "escape"),
    [updateOpen],
  );
  useDismiss(open, dismiss, rootRef, { focusOutside: true, ignore: insideContent });

  const activeItemId = activeValue ? `${baseId}-item-${activeValue}` : undefined;

  const context = useMemo<MultiSelectContextValue>(
    () => ({
      open,
      setOpen: updateOpen,
      values,
      toggle,
      remove,
      query,
      setQuery: updateQuery,
      activeValue,
      setActiveValue,
      moveActive,
      toggleActive,
      registerItem,
      unregisterItem,
      labelFor: (itemValue) => itemsMap.get(itemValue)?.label ?? itemValue,
      isVisible: (itemValue) => !query.trim() || visibleValues.has(itemValue),
      visibleCount: visibleItems.length,
      activeItemId,
      triggerId: `${baseId}-trigger`,
      listId: `${baseId}-list`,
      inputId: `${baseId}-input`,
      disabled,
      reduce,
      triggerRef,
      contentRef,
      inputRef,
    }),
    [
      activeItemId,
      activeValue,
      baseId,
      disabled,
      itemsMap,
      moveActive,
      open,
      query,
      reduce,
      registerItem,
      remove,
      toggle,
      toggleActive,
      unregisterItem,
      updateOpen,
      updateQuery,
      values,
      visibleItems.length,
      visibleValues,
    ],
  );

  return (
    <MotionMaxScope>
      <MultiSelectContext.Provider value={context}>
        <div ref={rootRef} className={cn("relative w-full", className)}>
          {children}
        </div>
      </MultiSelectContext.Provider>
    </MotionMaxScope>
  );
}

/* ── Trigger, Chips & Input ─────────────────────────────────────────────── */

export interface MultiSelectTriggerProps {
  children: ReactNode;
  className?: string;
}

export function MultiSelectTrigger({ children, className }: MultiSelectTriggerProps) {
  const context = useMultiSelectContext("MultiSelectTrigger");

  return (
    <div
      ref={context.triggerRef}
      id={context.triggerId}
      data-slot="multi-select-trigger"
      data-state={context.open ? "open" : "closed"}
      onPointerDown={(event) => {
        const target = event.target as HTMLElement;
        if (
          context.disabled ||
          target === context.inputRef.current ||
          target.closest("[data-multi-select-remove]")
        ) {
          return;
        }
        event.preventDefault();
        context.inputRef.current?.focus({ preventScroll: true });
        context.setOpen(!context.open);
      }}
      className={cn(
        "relative z-20 flex min-h-11 w-full min-w-52 cursor-text items-center gap-2 rounded-sm border border-line-strong bg-surface px-2.5 py-1.5 text-sm text-fg transition-colors duration-[var(--dur-micro)] fine:hover:border-fg/40",
        "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent-ink focus-within:outline-solid",
        context.disabled && "pointer-events-none opacity-50",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">{children}</div>
      <ChevronDown
        aria-hidden="true"
        className={cn(
          "size-4 shrink-0 text-muted transition-transform duration-[var(--dur-micro)]",
          context.open && "rotate-180",
        )}
      />
    </div>
  );
}

export interface MultiSelectValueProps {
  placeholder?: ReactNode;
  children?: (value: string, label: string) => ReactNode;
  className?: string;
  chipClassName?: string;
}

export function MultiSelectValue({
  placeholder = "Select…",
  children,
  className,
  chipClassName,
}: MultiSelectValueProps) {
  const context = useMultiSelectContext("MultiSelectValue");
  const showPlaceholder = context.values.length === 0 && !context.open;

  return (
    <div className={cn("contents", className)}>
      <AnimatePresence initial={false} mode="popLayout">
        {showPlaceholder && (
          <span
            key="multi-select-placeholder"
            className="pointer-events-none label-mono text-muted"
          >
            {placeholder}
          </span>
        )}
        {context.values.map((val) => {
          const label = context.labelFor(val);
          return (
            <m.span
              layout={context.reduce ? false : "position"}
              key={`ms-chip-${val}`}
              initial={context.reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={context.reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 4 }}
              transition={context.reduce ? reducedTransition : spring.snappy}
              className={cn(
                "inline-flex min-h-7 items-center gap-1.5 rounded-sm border border-line-strong bg-bg px-2 py-0.5 label-mono text-fg",
                chipClassName,
              )}
            >
              {children ? children(val, label) : <span>{label}</span>}
              <button
                type="button"
                data-multi-select-remove
                aria-label={`Remove ${label}`}
                onClick={(event) => {
                  event.stopPropagation();
                  context.remove(val);
                }}
                className="relative inline-flex size-4 items-center justify-center rounded-sm text-muted transition-colors outline-none after:absolute after:-inset-3.5 focus-visible:text-accent-ink focus-visible:outline-2 focus-visible:outline-accent-ink focus-visible:outline-solid fine:hover:text-accent-ink"
              >
                <X className="size-3" />
              </button>
            </m.span>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export interface MultiSelectInputProps {
  placeholder?: string;
  className?: string;
  ariaLabel?: string;
}

export function MultiSelectInput({
  placeholder = "Filter…",
  className,
  ariaLabel = "Filter options",
}: MultiSelectInputProps) {
  const context = useMultiSelectContext("MultiSelectInput");

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!context.open) context.setOpen(true);
      else context.moveActive(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!context.open) context.setOpen(true);
      else context.moveActive(-1);
    } else if (event.key === "Home" && context.open) {
      event.preventDefault();
      context.moveActive("first");
    } else if (event.key === "End" && context.open) {
      event.preventDefault();
      context.moveActive("last");
    } else if (event.key === "Enter" && context.open) {
      event.preventDefault();
      context.toggleActive();
    } else if (event.key === "Escape" && context.open) {
      event.preventDefault();
      context.setOpen(false, true);
    } else if (event.key === "Backspace" && !context.query && context.values.length > 0) {
      context.remove(context.values[context.values.length - 1]);
    }
  };

  return (
    <input
      ref={context.inputRef}
      id={context.inputId}
      type="text"
      role="combobox"
      aria-autocomplete="list"
      aria-expanded={context.open}
      aria-controls={context.listId}
      aria-activedescendant={context.open ? context.activeItemId : undefined}
      aria-label={ariaLabel}
      disabled={context.disabled}
      value={context.query}
      placeholder={context.values.length === 0 && !context.open ? "" : placeholder}
      onFocus={() => context.setOpen(true)}
      onClick={() => {
        if (!context.open && !context.disabled) {
          context.setOpen(true);
        }
      }}
      onChange={(event) => {
        context.setQuery(event.target.value);
        if (!context.open) context.setOpen(true);
      }}
      onKeyDown={handleKeyDown}
      className={cn(
        "min-w-14 flex-1 bg-transparent py-1 text-sm text-fg outline-none placeholder:text-muted",
        className,
      )}
    />
  );
}

/* ── Content & Lightweight Positioner ───────────────────────────────────── */

export interface MultiSelectContentProps {
  children: ReactNode;
  className?: string;
}

export function MultiSelectContent({ children, className }: MultiSelectContentProps) {
  const context = useMultiSelectContext("MultiSelectContent");
  const [portalTarget, setPortalTarget] = useState<Element | null>(null);
  const [coords, setCoords] = useState<{
    top: number;
    left: number;
    width: number;
  } | null>(null);

  useEffect(() => {
    setPortalTarget(document.body);
  }, []);

  const updatePosition = useCallback(() => {
    const trigger = context.triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    setCoords({
      top: rect.bottom + 6,
      left: rect.left,
      width: rect.width,
    });
  }, [context.triggerRef]);

  useLayoutEffect(() => {
    if (!context.open) return;
    updatePosition();
    window.addEventListener("resize", updatePosition, { passive: true });
    window.addEventListener("scroll", updatePosition, { passive: true, capture: true });
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, { capture: true });
    };
  }, [context.open, updatePosition]);

  const panel = (
    <AnimatePresence>
      {context.open && coords && (
        <m.div
          ref={context.contentRef}
          data-slot="multi-select-content"
          initial={context.reduce ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={context.reduce ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
          transition={context.reduce ? reducedTransition : spring.snappy}
          style={{
            position: "fixed",
            top: coords.top,
            left: coords.left,
            width: coords.width,
            zIndex: 80,
          }}
          className={cn(
            "overflow-hidden rounded-sm border border-line-strong bg-surface text-fg",
            className,
          )}
        >
          {children}
        </m.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {/* Single closed hidden registrar keeps labels alive while dropdown is closed */}
      {!context.open && (
        <div hidden aria-hidden>
          {children}
        </div>
      )}
      {portalTarget ? createPortal(panel, portalTarget) : null}
    </>
  );
}

/* ── List, Group, Label, Item, Empty, Separator ─────────────────────────── */

export interface MultiSelectListProps {
  children: ReactNode;
  className?: string;
}

export function MultiSelectList({ children, className }: MultiSelectListProps) {
  const context = useMultiSelectContext("MultiSelectList");
  return (
    <div
      id={context.listId}
      role="listbox"
      aria-multiselectable="true"
      className={cn("max-h-64 overflow-y-auto overscroll-contain p-1", className)}
    >
      {children}
    </div>
  );
}

export interface MultiSelectGroupProps {
  children: ReactNode;
  className?: string;
}

export function MultiSelectGroup({ children, className }: MultiSelectGroupProps) {
  const context = useMultiSelectContext("MultiSelectGroup");
  const [memberValues, setMemberValues] = useState<string[]>([]);

  const register = useCallback((v: string) => {
    setMemberValues((prev) => (prev.includes(v) ? prev : [...prev, v]));
  }, []);

  const unregister = useCallback((v: string) => {
    setMemberValues((prev) => (prev.includes(v) ? prev.filter((item) => item !== v) : prev));
  }, []);

  const groupValue = useMemo(() => ({ register, unregister }), [register, unregister]);
  const visible = !context.query.trim() || memberValues.some((v) => context.isVisible(v));

  return (
    <MultiSelectGroupContext.Provider value={groupValue}>
      <div role="group" hidden={!visible} className={cn("py-1", className)}>
        {children}
      </div>
    </MultiSelectGroupContext.Provider>
  );
}

export interface MultiSelectLabelProps {
  children: ReactNode;
  className?: string;
}

export function MultiSelectLabel({ children, className }: MultiSelectLabelProps) {
  return <div className={cn("px-2.5 py-1.5 label-mono text-muted", className)}>{children}</div>;
}

export interface MultiSelectItemProps {
  value: string;
  label?: string;
  disabled?: boolean;
  children?: ReactNode;
  className?: string;
}

export function MultiSelectItem({
  value,
  label,
  disabled = false,
  children,
  className,
}: MultiSelectItemProps) {
  const context = useMultiSelectContext("MultiSelectItem");
  const { registerItem, unregisterItem } = context;
  const groupCtx = useContext(MultiSelectGroupContext);
  const resolvedLabel = label ?? (typeof children === "string" ? children : value);

  useEffect(() => {
    registerItem({ value, label: resolvedLabel, disabled });
    return () => unregisterItem(value);
  }, [registerItem, unregisterItem, value, resolvedLabel, disabled]);

  useEffect(() => {
    if (!groupCtx) return;
    groupCtx.register(value);
    return () => groupCtx.unregister(value);
  }, [groupCtx, value]);

  const visible = context.isVisible(value);
  if (!visible) return null;

  const selected = context.values.includes(value);
  const active = context.activeValue === value;

  return (
    <div
      id={`${context.triggerId.replace("-trigger", "")}-item-${value}`}
      role="option"
      aria-selected={selected}
      aria-disabled={disabled}
      data-active={active ? "true" : "false"}
      data-selected={selected ? "true" : "false"}
      onMouseEnter={() => {
        if (!disabled) context.setActiveValue(value);
      }}
      onMouseDown={(event) => {
        event.preventDefault();
        if (!disabled) context.toggle(value);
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
      <span className="min-w-0 truncate">{children ?? resolvedLabel}</span>
      <span
        aria-hidden
        className={cn(
          "inline-flex size-4 shrink-0 items-center justify-center rounded-sm border",
          selected ? "border-accent bg-accent text-on-accent" : "border-line-strong",
        )}
      >
        {selected && <Check className="size-3" />}
      </span>
    </div>
  );
}

export interface MultiSelectEmptyProps {
  children?: ReactNode;
  className?: string;
}

export function MultiSelectEmpty({
  children = "No matching tags.",
  className,
}: MultiSelectEmptyProps) {
  const context = useMultiSelectContext("MultiSelectEmpty");
  if (context.visibleCount > 0) return null;

  return (
    <div className={cn("px-3 py-4 text-center label-mono text-muted", className)}>{children}</div>
  );
}

export interface MultiSelectSeparatorProps {
  className?: string;
}

export function MultiSelectSeparator({ className }: MultiSelectSeparatorProps) {
  return <div role="separator" className={cn("my-1 h-px bg-line", className)} />;
}

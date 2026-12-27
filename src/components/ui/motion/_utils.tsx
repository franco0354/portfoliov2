"use client";

import { useIsPresent } from "motion/react";
import * as React from "react";
import { useLenis } from "@/hooks/use-lenis";

/* ── useDataState (from Animate UI) ─────────────────────────────────────── */

type DataStateValue = string | boolean | null;

function parseDatasetValue(value: string | null): DataStateValue {
  if (value === null) return null;
  if (value === "" || value === "true") return true;
  if (value === "false") return false;
  return value;
}

export function useDataState<T extends HTMLElement = HTMLElement>(
  key: string,
  forwardedRef?: React.Ref<T | null>,
  onChange?: (value: DataStateValue) => void,
): [DataStateValue, React.RefObject<T | null>] {
  const localRef = React.useRef<T | null>(null);
  React.useImperativeHandle(forwardedRef, () => localRef.current as T);

  const [value, setValue] = React.useState<DataStateValue>(null);
  const onChangeRef = React.useRef(onChange);
  React.useLayoutEffect(() => {
    onChangeRef.current = onChange;
  });

  React.useEffect(() => {
    const el = localRef.current;
    if (!el) return;

    const attrName = `data-${key}`;
    const read = () => {
      const next = parseDatasetValue(el.getAttribute(attrName));
      setValue(next);
      onChangeRef.current?.(next);
    };

    read();

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "attributes" && m.attributeName === attrName) {
          read();
        }
      }
    });

    observer.observe(el, { attributes: true, attributeFilter: [attrName] });
    return () => observer.disconnect();
  }, [key]);

  return [value, localRef];
}

/* ── PresenceGate (from beUI) ───────────────────────────────────────────── */

export interface PresenceGateRenderProps {
  isPresent: boolean;
  gate: { style: { pointerEvents: "auto" | "none" } };
}

export function PresenceGate({
  children,
}: {
  children: (props: PresenceGateRenderProps) => React.ReactNode;
}) {
  const isPresent = useIsPresent();
  return (
    <>
      {children({
        isPresent,
        gate: { style: { pointerEvents: isPresent ? "auto" : "none" } },
      })}
    </>
  );
}

/* ── useDismiss (from beUI) ─────────────────────────────────────────────── */

export type DismissReason = "escape" | "outside-pointer" | "outside-focus";

export function useDismiss(
  open: boolean,
  onDismiss: (reason: DismissReason) => void,
  containerRef: React.RefObject<HTMLElement | null>,
  options?: {
    focusOutside?: boolean;
    ignore?: (target: Element) => boolean;
  },
) {
  const dismissRef = React.useRef(onDismiss);
  const ignoreRef = React.useRef(options?.ignore);
  React.useLayoutEffect(() => {
    dismissRef.current = onDismiss;
    ignoreRef.current = options?.ignore;
  });

  const focusOutside = options?.focusOutside ?? false;

  React.useEffect(() => {
    if (!open) return;

    const isInside = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      if (containerRef.current?.contains(target)) return true;
      return Boolean(ignoreRef.current?.(target));
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        dismissRef.current("escape");
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!isInside(event.target)) {
        dismissRef.current("outside-pointer");
      }
    };

    const onFocusIn = (event: FocusEvent) => {
      if (focusOutside && !isInside(event.target)) {
        dismissRef.current("outside-focus");
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown, true);
    if (focusOutside) {
      document.addEventListener("focusin", onFocusIn, true);
    }

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown, true);
      if (focusOutside) {
        document.removeEventListener("focusin", onFocusIn, true);
      }
    };
  }, [open, containerRef, focusOutside]);
}

/* ── Focusables & useFocusTrap (from beUI) ──────────────────────────────── */

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not(:disabled)",
  "input:not(:disabled):not([type='hidden'])",
  "select:not(:disabled)",
  "textarea:not(:disabled)",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export function focusablesIn(container: Element | null | undefined) {
  return Array.from(container?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? []).filter(
    (element) => element.tabIndex >= 0 && !element.closest("[inert]"),
  );
}

export function focusFirstIn(panel: HTMLElement | null | undefined) {
  (focusablesIn(panel)[0] ?? panel)?.focus({ preventScroll: true });
}

export function useFocusTrap(
  open: boolean,
  panel: React.RefObject<HTMLElement | null>,
  { onEscape }: { onEscape?: () => void } = {},
) {
  const escapeRef = React.useRef(onEscape);
  React.useLayoutEffect(() => {
    escapeRef.current = onEscape;
  });

  React.useEffect(() => {
    if (!open || !panel.current) return;
    const node = panel.current;
    const returnFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    if (!node.contains(document.activeElement)) {
      focusFirstIn(node);
    }

    const isTopDialog = () => {
      const dialogs = Array.from(document.querySelectorAll<HTMLElement>("[role='dialog']"));
      const topDialog = dialogs[dialogs.length - 1];
      return !topDialog || topDialog === node || topDialog.contains(node);
    };

    const onFocusIn = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Node) || !panel.current) return;
      if (!isTopDialog()) return;
      if (panel.current.closest("[inert]") || panel.current.contains(target)) return;
      focusFirstIn(panel.current);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (!escapeRef.current || event.defaultPrevented) return;
        if (!isTopDialog()) return;
        event.preventDefault();
        event.stopPropagation();
        escapeRef.current();
        return;
      }

      if (event.key !== "Tab" || !panel.current) return;
      const elements = focusablesIn(panel.current);
      const first = elements[0];
      const last = elements[elements.length - 1];
      const active = document.activeElement;

      if (!first || !last) {
        event.preventDefault();
        panel.current.focus({ preventScroll: true });
      } else if (event.shiftKey && (active === first || active === panel.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("keydown", onKeyDown);
      if (returnFocus?.isConnected && !returnFocus.closest("[inert]")) {
        returnFocus.focus({ preventScroll: true });
      }
    };
  }, [open, panel]);
}

/* ── Coordinated Ref-Counted Scroll Lock (with Lenis integration) ─────── */

let scrollLockCount = 0;
let savedBodyOverflow = "";

export function acquireScrollLock(lenis: { stop: () => void } | null | undefined) {
  if (scrollLockCount === 0) {
    savedBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
  }
  scrollLockCount += 1;
}

export function releaseScrollLock(lenis: { start: () => void } | null | undefined) {
  if (scrollLockCount <= 0) return;
  scrollLockCount -= 1;
  if (scrollLockCount === 0) {
    document.body.style.overflow = savedBodyOverflow;
    lenis?.start();
  }
}

export function syncScrollLock() {
  if (scrollLockCount === 0) {
    document.body.style.overflow = savedBodyOverflow;
  } else {
    document.body.style.overflow = "hidden";
  }
}

export function useScrollLock(active: boolean) {
  const lenis = useLenis();
  const lenisRef = React.useRef(lenis);
  React.useLayoutEffect(() => {
    lenisRef.current = lenis;
  });

  React.useEffect(() => {
    if (!active) return;
    acquireScrollLock(lenisRef.current);
    return () => {
      releaseScrollLock(lenisRef.current);
    };
  }, [active]);
}

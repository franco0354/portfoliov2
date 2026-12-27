"use client";

import * as React from "react";
import { Check, ChevronRight } from "@/components/ui/icons";
import {
  DropdownMenu as DropdownMenuPrimitive,
  DropdownMenuCheckboxItem as DropdownMenuCheckboxItemPrimitive,
  DropdownMenuContent as DropdownMenuContentPrimitive,
  DropdownMenuGroup as DropdownMenuGroupPrimitive,
  DropdownMenuHighlight as DropdownMenuHighlightPrimitive,
  DropdownMenuHighlightItem as DropdownMenuHighlightItemPrimitive,
  DropdownMenuItem as DropdownMenuItemPrimitive,
  DropdownMenuItemIndicator as DropdownMenuItemIndicatorPrimitive,
  DropdownMenuLabel as DropdownMenuLabelPrimitive,
  DropdownMenuRadioGroup as DropdownMenuRadioGroupPrimitive,
  DropdownMenuRadioItem as DropdownMenuRadioItemPrimitive,
  DropdownMenuSeparator as DropdownMenuSeparatorPrimitive,
  DropdownMenuShortcut as DropdownMenuShortcutPrimitive,
  DropdownMenuSub as DropdownMenuSubPrimitive,
  DropdownMenuSubContent as DropdownMenuSubContentPrimitive,
  DropdownMenuSubTrigger as DropdownMenuSubTriggerPrimitive,
  DropdownMenuTrigger as DropdownMenuTriggerPrimitive,
  type DropdownMenuCheckboxItemProps as DropdownMenuCheckboxItemPrimitiveProps,
  type DropdownMenuContentProps as DropdownMenuContentPrimitiveProps,
  type DropdownMenuGroupProps as DropdownMenuGroupPrimitiveProps,
  type DropdownMenuItemProps as DropdownMenuItemPrimitiveProps,
  type DropdownMenuLabelProps as DropdownMenuLabelPrimitiveProps,
  type DropdownMenuProps as DropdownMenuPrimitiveProps,
  type DropdownMenuRadioGroupProps as DropdownMenuRadioGroupPrimitiveProps,
  type DropdownMenuRadioItemProps as DropdownMenuRadioItemPrimitiveProps,
  type DropdownMenuSeparatorProps as DropdownMenuSeparatorPrimitiveProps,
  type DropdownMenuShortcutProps as DropdownMenuShortcutPrimitiveProps,
  type DropdownMenuSubContentProps as DropdownMenuSubContentPrimitiveProps,
  type DropdownMenuSubProps as DropdownMenuSubPrimitiveProps,
  type DropdownMenuSubTriggerProps as DropdownMenuSubTriggerPrimitiveProps,
  type DropdownMenuTriggerProps as DropdownMenuTriggerPrimitiveProps,
} from "@/components/ui/motion/dropdown-menu";
import { cn } from "@/lib/utils";

export type DropdownMenuProps = DropdownMenuPrimitiveProps;
export function DropdownMenu(props: DropdownMenuProps) {
  return <DropdownMenuPrimitive {...props} />;
}

export type DropdownMenuTriggerProps = DropdownMenuTriggerPrimitiveProps;
export function DropdownMenuTrigger(props: DropdownMenuTriggerProps) {
  return <DropdownMenuTriggerPrimitive {...props} />;
}

export type DropdownMenuContentProps = DropdownMenuContentPrimitiveProps;
export function DropdownMenuContent({
  sideOffset = 6,
  className,
  children,
  ...props
}: DropdownMenuContentProps) {
  return (
    <DropdownMenuContentPrimitive
      sideOffset={sideOffset}
      className={cn(
        "z-[85] max-h-(--radix-dropdown-menu-content-available-height) min-w-[11rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-sm border border-line-strong bg-surface p-1 text-fg outline-none",
        className,
      )}
      {...props}
    >
      <DropdownMenuHighlightPrimitive className="rounded-sm bg-bg">
        {children}
      </DropdownMenuHighlightPrimitive>
    </DropdownMenuContentPrimitive>
  );
}

export type DropdownMenuGroupProps = DropdownMenuGroupPrimitiveProps;
export function DropdownMenuGroup(props: DropdownMenuGroupProps) {
  return <DropdownMenuGroupPrimitive {...props} />;
}

export type DropdownMenuItemProps = DropdownMenuItemPrimitiveProps & {
  inset?: boolean;
};

export function DropdownMenuItem({ className, inset, disabled, ...props }: DropdownMenuItemProps) {
  return (
    <DropdownMenuHighlightItemPrimitive disabled={disabled}>
      <DropdownMenuItemPrimitive
        disabled={disabled}
        data-inset={inset}
        className={cn(
          "relative flex min-h-11 cursor-pointer items-center gap-2 rounded-sm px-2.5 py-2 text-sm text-fg outline-none select-none focus:text-fg focus-visible:outline-2 focus-visible:outline-accent-ink focus-visible:outline-solid data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-45 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0",
          className,
        )}
        {...props}
      />
    </DropdownMenuHighlightItemPrimitive>
  );
}

export type DropdownMenuCheckboxItemProps = DropdownMenuCheckboxItemPrimitiveProps;
export function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  disabled,
  ...props
}: DropdownMenuCheckboxItemProps) {
  return (
    <DropdownMenuHighlightItemPrimitive disabled={disabled}>
      <DropdownMenuCheckboxItemPrimitive
        disabled={disabled}
        checked={checked}
        className={cn(
          "relative flex min-h-11 cursor-pointer items-center gap-2 rounded-sm py-2 pr-2.5 pl-8 text-sm text-fg outline-none select-none focus-visible:outline-2 focus-visible:outline-accent-ink focus-visible:outline-solid data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0",
          className,
        )}
        {...props}
      >
        <span className="pointer-events-none absolute left-2.5 flex size-4 items-center justify-center">
          <DropdownMenuItemIndicatorPrimitive
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Check className="size-3.5 text-accent-ink" />
          </DropdownMenuItemIndicatorPrimitive>
        </span>
        {children}
      </DropdownMenuCheckboxItemPrimitive>
    </DropdownMenuHighlightItemPrimitive>
  );
}

export type DropdownMenuRadioGroupProps = DropdownMenuRadioGroupPrimitiveProps;
export function DropdownMenuRadioGroup(props: DropdownMenuRadioGroupProps) {
  return <DropdownMenuRadioGroupPrimitive {...props} />;
}

export type DropdownMenuRadioItemProps = DropdownMenuRadioItemPrimitiveProps;
export function DropdownMenuRadioItem({
  className,
  children,
  disabled,
  ...props
}: DropdownMenuRadioItemProps) {
  return (
    <DropdownMenuHighlightItemPrimitive disabled={disabled}>
      <DropdownMenuRadioItemPrimitive
        disabled={disabled}
        className={cn(
          "relative flex min-h-11 cursor-pointer items-center gap-2 rounded-sm py-2 pr-2.5 pl-8 text-sm text-fg outline-none select-none focus-visible:outline-2 focus-visible:outline-accent-ink focus-visible:outline-solid data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0",
          className,
        )}
        {...props}
      >
        <span className="pointer-events-none absolute left-2.5 flex size-4 items-center justify-center">
          <DropdownMenuItemIndicatorPrimitive>
            <span className="block size-1.5 rounded-full bg-accent" />
          </DropdownMenuItemIndicatorPrimitive>
        </span>
        {children}
      </DropdownMenuRadioItemPrimitive>
    </DropdownMenuHighlightItemPrimitive>
  );
}

export type DropdownMenuLabelProps = DropdownMenuLabelPrimitiveProps & {
  inset?: boolean;
};

export function DropdownMenuLabel({ className, inset, ...props }: DropdownMenuLabelProps) {
  return (
    <DropdownMenuLabelPrimitive
      data-inset={inset}
      className={cn("px-2.5 py-1.5 label-mono text-muted data-[inset]:pl-8", className)}
      {...props}
    />
  );
}

export type DropdownMenuSeparatorProps = DropdownMenuSeparatorPrimitiveProps;
export function DropdownMenuSeparator({ className, ...props }: DropdownMenuSeparatorProps) {
  return (
    <DropdownMenuSeparatorPrimitive
      className={cn("-mx-1 my-1 h-px bg-line", className)}
      {...props}
    />
  );
}

export type DropdownMenuShortcutProps = DropdownMenuShortcutPrimitiveProps;
export function DropdownMenuShortcut({ className, ...props }: DropdownMenuShortcutProps) {
  return (
    <DropdownMenuShortcutPrimitive
      className={cn("ml-auto label-mono text-muted", className)}
      {...props}
    />
  );
}

export type DropdownMenuSubProps = DropdownMenuSubPrimitiveProps;
export function DropdownMenuSub(props: DropdownMenuSubProps) {
  return <DropdownMenuSubPrimitive {...props} />;
}

export type DropdownMenuSubTriggerProps = DropdownMenuSubTriggerPrimitiveProps & {
  inset?: boolean;
};

export function DropdownMenuSubTrigger({
  disabled,
  className,
  inset,
  children,
  ...props
}: DropdownMenuSubTriggerProps) {
  return (
    <DropdownMenuHighlightItemPrimitive disabled={disabled}>
      <DropdownMenuSubTriggerPrimitive
        disabled={disabled}
        data-inset={inset}
        className={cn(
          "flex min-h-11 cursor-pointer items-center rounded-sm px-2.5 py-2 text-sm text-fg outline-none select-none focus-visible:outline-2 focus-visible:outline-accent-ink focus-visible:outline-solid data-[inset]:pl-8",
          className,
        )}
        {...props}
      >
        {children}
        <ChevronRight className="ml-auto size-4 text-muted" />
      </DropdownMenuSubTriggerPrimitive>
    </DropdownMenuHighlightItemPrimitive>
  );
}

export type DropdownMenuSubContentProps = DropdownMenuSubContentPrimitiveProps;
export function DropdownMenuSubContent({ className, ...props }: DropdownMenuSubContentProps) {
  return (
    <DropdownMenuSubContentPrimitive
      className={cn(
        "z-[86] min-w-[9rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden rounded-sm border border-line-strong bg-surface p-1 text-fg outline-none",
        className,
      )}
      {...props}
    />
  );
}

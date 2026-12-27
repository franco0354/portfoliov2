"use client";

import { AnimatePresence, type HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import * as React from "react";
import { useControlledState } from "@/hooks/use-controlled-state";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { getStrictContext } from "@/lib/get-strict-context";
import { reducedTransition, spring } from "@/lib/motion";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
  type AccordionContentProps,
  type AccordionHeaderProps,
  type AccordionItemProps,
  type AccordionProps,
  type AccordionTriggerProps,
} from "./accordion";
import {
  Highlight,
  HighlightItem,
  type HighlightItemProps,
  type ParentHighlightProps,
} from "./highlight";

type FilesContextType = {
  open: string[];
};

type FolderContextType = {
  isOpen: boolean;
};

const [FilesProvider, useFiles] = getStrictContext<FilesContextType>("FilesContext");
const [FolderProvider, useFolder] = getStrictContext<FolderContextType>("FolderContext");

type BaseFilesProps = {
  children: React.ReactNode;
} & Omit<AccordionProps, "type" | "defaultValue" | "value" | "onValueChange">;

type ControlledFilesProps = {
  defaultOpen?: never;
  open?: string[];
  onOpenChange?: (open: string[]) => void;
};

type UncontrolledFilesProps = {
  defaultOpen?: string[];
  open?: never;
  onOpenChange?: never;
};

export type FilesProps = BaseFilesProps & (ControlledFilesProps | UncontrolledFilesProps);

export function Files({
  children,
  defaultOpen = [],
  open,
  onOpenChange,
  style,
  ...props
}: FilesProps) {
  const [openValue, setOpenValue] = useControlledState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  return (
    <FilesProvider value={{ open: openValue ?? [] }}>
      <Accordion
        data-slot="files"
        type="multiple"
        defaultValue={defaultOpen}
        value={open}
        onValueChange={setOpenValue}
        style={{
          position: "relative",
          ...style,
        }}
        {...props}
      >
        {children}
      </Accordion>
    </FilesProvider>
  );
}

export type FilesHighlightProps = ParentHighlightProps;

export function FilesHighlight({ hover = true, transition, ...props }: FilesHighlightProps) {
  const reduced = useReducedMotion();

  return (
    <Highlight
      data-slot="files-highlight"
      controlledItems
      mode="parent"
      useLayoutId={false}
      hover={hover}
      transition={reduced ? reducedTransition : (transition ?? spring.snappy)}
      {...props}
    />
  );
}

export type FolderItemProps = AccordionItemProps;

export function FolderItem({ value, ...props }: FolderItemProps) {
  const { open } = useFiles();

  return (
    <FolderProvider value={{ isOpen: open.includes(value) }}>
      <AccordionItem data-slot="folder-item" value={value} {...props} />
    </FolderProvider>
  );
}

export type FolderHeaderProps = AccordionHeaderProps;

export function FolderHeader(props: FolderHeaderProps) {
  return <AccordionHeader data-slot="folder-header" {...props} />;
}

export type FolderTriggerProps = AccordionTriggerProps;

export function FolderTrigger(props: FolderTriggerProps) {
  return <AccordionTrigger data-slot="folder-trigger" {...props} />;
}

export type FolderContentProps = AccordionContentProps;

export function FolderContent({ keepRendered = true, ...props }: FolderContentProps) {
  return <AccordionContent data-slot="folder-content" keepRendered={keepRendered} {...props} />;
}

export type FolderHighlightProps = HighlightItemProps;

export function FolderHighlight(props: FolderHighlightProps) {
  return <HighlightItem data-slot="folder-highlight" {...props} />;
}

export type FolderProps = React.ComponentProps<"div">;

export function Folder(props: FolderProps) {
  return <div data-slot="folder" {...props} />;
}

export type FolderIconProps = HTMLMotionProps<"span"> & {
  closeIcon: React.ReactNode;
  openIcon: React.ReactNode;
};

export function FolderIcon({ closeIcon, openIcon, transition, ...props }: FolderIconProps) {
  const { isOpen } = useFolder();
  const reduced = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.span
        key={isOpen ? "open" : "close"}
        data-slot="folder-icon"
        initial={reduced ? { opacity: 0.7 } : { scale: 0.9, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={reduced ? { opacity: 0.7 } : { scale: 0.9, opacity: 0.7 }}
        transition={reduced ? reducedTransition : (transition ?? spring.snappy)}
        {...props}
      >
        {isOpen ? openIcon : closeIcon}
      </m.span>
    </AnimatePresence>
  );
}

export type FolderLabelProps = React.ComponentProps<"span">;

export function FolderLabel(props: FolderLabelProps) {
  return <span data-slot="folder-label" {...props} />;
}

export type FileHighlightProps = HighlightItemProps;

export function FileHighlight(props: FileHighlightProps) {
  return <HighlightItem data-slot="file-highlight" {...props} />;
}

export type FileProps = React.ComponentProps<"div">;

export function File(props: FileProps) {
  return <div data-slot="file" {...props} />;
}

export type FileIconProps = React.ComponentProps<"span">;

export function FileIcon(props: FileIconProps) {
  return <span data-slot="file-icon" {...props} />;
}

export type FileLabelProps = React.ComponentProps<"span">;

export function FileLabel(props: FileLabelProps) {
  return <span data-slot="file-label" {...props} />;
}

export { useFiles, useFolder, type FilesContextType, type FolderContextType };

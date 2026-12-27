"use client";

import * as React from "react";
import { File, Folder, FolderOpen } from "@/components/ui/icons";
import {
  FileHighlight as FileHighlightPrimitive,
  FileIcon as FileIconPrimitive,
  FileLabel as FileLabelPrimitive,
  File as FilePrimitive,
  FilesHighlight as FilesHighlightPrimitive,
  Files as FilesPrimitive,
  FolderContent as FolderContentPrimitive,
  FolderHeader as FolderHeaderPrimitive,
  FolderHighlight as FolderHighlightPrimitive,
  FolderIcon as FolderIconPrimitive,
  FolderItem as FolderItemPrimitive,
  Folder as FolderPrimitive,
  FolderTrigger as FolderTriggerPrimitive,
  type FileLabelProps as FileLabelPrimitiveProps,
  type FileProps as FilePrimitiveProps,
  type FilesProps as FilesPrimitiveProps,
  type FolderContentProps as FolderContentPrimitiveProps,
  type FolderItemProps as FolderItemPrimitiveProps,
} from "@/components/ui/motion/files";
import { cn } from "@/lib/utils";

export type FilesProps = FilesPrimitiveProps & {
  highlightClassName?: string;
};

export function Files({ className, highlightClassName, children, ...props }: FilesProps) {
  return (
    <FilesPrimitive className={cn("w-full", className)} {...props}>
      <FilesHighlightPrimitive className={cn("rounded-sm bg-surface", highlightClassName)}>
        {children}
      </FilesHighlightPrimitive>
    </FilesPrimitive>
  );
}

export type SubFilesProps = FilesPrimitiveProps;
export function SubFiles(props: SubFilesProps) {
  return <FilesPrimitive {...props} />;
}

export type FolderItemProps = FolderItemPrimitiveProps;
export function FolderItem({ className, ...props }: FolderItemProps) {
  return (
    <FolderItemPrimitive
      className={cn("border-b border-line last:border-b-0", className)}
      {...props}
    />
  );
}

export type FolderTriggerProps = FileLabelPrimitiveProps & {
  meta?: string;
};

export function FolderTrigger({ children, meta, className, ...props }: FolderTriggerProps) {
  return (
    <FolderHeaderPrimitive>
      <FolderTriggerPrimitive className="w-full text-start outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-ink focus-visible:outline-solid">
        <FolderHighlightPrimitive>
          <FolderPrimitive className="pointer-events-none flex min-h-11 items-center justify-between gap-3 px-2.5 py-2">
            <div className="flex min-w-0 items-center gap-2.5 text-fg">
              <FolderIconPrimitive
                closeIcon={<Folder className="size-4 shrink-0 text-muted" />}
                openIcon={<FolderOpen className="size-4 shrink-0 text-accent-ink" />}
              />
              <FileLabelPrimitive
                className={cn("truncate text-sm font-medium text-fg", className)}
                {...props}
              >
                {children}
              </FileLabelPrimitive>
            </div>
            {meta && <span className="shrink-0 label-mono text-muted">{meta}</span>}
          </FolderPrimitive>
        </FolderHighlightPrimitive>
      </FolderTriggerPrimitive>
    </FolderHeaderPrimitive>
  );
}

export type FolderContentProps = FolderContentPrimitiveProps;

export function FolderContent({ className, ...props }: FolderContentProps) {
  return (
    <div className={cn("relative ml-5 border-l border-line pl-3", className)}>
      <FolderContentPrimitive {...props} />
    </div>
  );
}

export type FileItemProps = FilePrimitiveProps & {
  icon?: React.ElementType;
  meta?: string;
};

export function FileItem({
  icon: Icon = File,
  meta,
  className,
  children,
  ...props
}: FileItemProps) {
  return (
    <FileHighlightPrimitive>
      <FilePrimitive className="pointer-events-none flex min-h-10 items-center justify-between gap-2 px-2.5 py-1.5 text-muted">
        <div className="flex min-w-0 items-center gap-2.5">
          <FileIconPrimitive>
            <Icon className="size-3.5 shrink-0 text-muted" />
          </FileIconPrimitive>
          <FileLabelPrimitive className={cn("truncate text-sm text-fg", className)} {...props}>
            {children}
          </FileLabelPrimitive>
        </div>
        {meta && <span className="shrink-0 label-mono text-muted">{meta}</span>}
      </FilePrimitive>
    </FileHighlightPrimitive>
  );
}

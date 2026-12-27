"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FileItem, Files, FolderContent, FolderItem, FolderTrigger } from "@/components/ui/files";
import type { ProjectStructureData } from "@/content/work-structure";
import { onGsapReady } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface ProjectStructureProps {
  structure: ProjectStructureData;
  className?: string;
}

/**
 * Interactive architecture dossier rendered with Signal `Files` tree.
 * Keeps all folder items rendered in SSR (`keepRendered`) and refreshes
 * ScrollTrigger positions after each folder toggle settles.
 */
export function ProjectStructure({ structure, className }: ProjectStructureProps) {
  const [open, setOpen] = useState<string[]>(structure.defaultOpen);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setOpen(structure.defaultOpen);
  }, [structure.defaultOpen]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleOpenChange = useCallback((nextOpen: string[]) => {
    setOpen(nextOpen);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      onGsapReady(({ ScrollTrigger }) => {
        ScrollTrigger.refresh();
      });
    }, 580);
  }, []);

  return (
    <div className={cn("rounded-sm border border-line bg-bg", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
        <span className="label-mono text-fg">Documented Modules</span>
        <span className="label-mono text-muted">{structure.label}</span>
      </div>

      <Files open={open} onOpenChange={handleOpenChange} className="p-2">
        {structure.folders.map((folder) => (
          <FolderItem key={folder.id} value={folder.id}>
            <FolderTrigger meta={folder.meta}>{folder.name}</FolderTrigger>
            <FolderContent>
              {folder.files.map((file) => (
                <FileItem key={file.name} meta={file.meta}>
                  {file.name}
                </FileItem>
              ))}
            </FolderContent>
          </FolderItem>
        ))}
      </Files>
    </div>
  );
}

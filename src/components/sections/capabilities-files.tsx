"use client";

import { useEffect, useRef, useState } from "react";
import { FileItem, Files, FolderContent, FolderItem, FolderTrigger } from "@/components/ui/files";
import type { CapabilityGroup } from "@/content/capabilities";
import { onGsapReady } from "@/lib/gsap";

type Props = {
  groups: CapabilityGroup[];
};

/**
 * Interactive Capabilities stack tree backed by Signal Radix Files (4 folders =
 * capability groups, files = production tools, 4-column desktop grid). All
 * folders render `keepRendered` so SSR & no-JS visitors see every tool cleanly.
 */
export function CapabilitiesFiles({ groups }: Props) {
  const [openGroups, setOpenGroups] = useState<string[]>(() => groups.map((group) => group.title));
  const refreshTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current !== undefined) window.clearTimeout(refreshTimerRef.current);
    };
  }, []);

  const handleOpenChange = (next: string[]) => {
    setOpenGroups(next);
    if (refreshTimerRef.current !== undefined) window.clearTimeout(refreshTimerRef.current);
    refreshTimerRef.current = window.setTimeout(() => {
      onGsapReady(({ ScrollTrigger }) => ScrollTrigger.refresh());
      refreshTimerRef.current = undefined;
    }, 560);
  };

  return (
    <Files open={openGroups} onOpenChange={handleOpenChange}>
      <div
        data-reveal-group
        className="grid grid-cols-1 gap-x-gutter gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
      >
        {groups.map((group) => (
          <FolderItem
            key={group.title}
            value={group.title}
            data-reveal-item
            className="border-t border-b-0 border-line pt-4 last:border-b-0"
          >
            <FolderTrigger meta={group.index} className="font-display text-lead font-medium">
              {group.title}
            </FolderTrigger>
            <FolderContent keepRendered className="mt-2 ml-3 pl-3">
              <div className="space-y-0.5 pt-1 pb-2">
                {group.items.map((item) => (
                  <FileItem key={item}>{item}</FileItem>
                ))}
              </div>
            </FolderContent>
          </FolderItem>
        ))}
      </div>
    </Files>
  );
}

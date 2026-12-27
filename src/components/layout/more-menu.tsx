"use client";

import dynamic from "next/dynamic";
import { useTransitionRouter } from "next-view-transitions";
import { useRef, useState } from "react";
import { useUi } from "@/components/providers/ui-provider";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Download, ExternalLink, File, MoreHorizontal, Search } from "@/components/ui/icons";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { profile } from "@/content/profile";
import { trackResumeOpen } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { markRouteTransition } from "@/lib/view-transition";

const LazyResumePreviewDialog = dynamic(
  () => import("@/components/ui/resume-preview-dialog").then((mod) => mod.ResumePreviewDialog),
  { ssr: false },
);

export function MoreMenu({ className, isMac = true }: { className?: string; isMac?: boolean }) {
  const router = useTransitionRouter();
  const {
    setPaletteOpen,
    reduceMotion,
    setReduceMotion,
    cursorEnabled,
    toggleCursor,
    gridVisible,
    toggleGrid,
  } = useUi();
  const [previewRequested, setPreviewRequested] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const openingPreviewRef = useRef(false);

  const navigate = (href: string) => {
    markRouteTransition();
    router.push(href);
  };

  return (
    <>
      <DropdownMenu>
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="More links and preferences"
                data-requires-js
                className={cn("size-11 min-h-11 min-w-11 text-muted fine:hover:text-fg", className)}
              >
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent>More options</TooltipContent>
        </Tooltip>

        <DropdownMenuContent
          align="end"
          className="min-w-[14rem]"
          onCloseAutoFocus={(event) => {
            if (openingPreviewRef.current) {
              event.preventDefault();
              openingPreviewRef.current = false;
            }
          }}
        >
          <DropdownMenuLabel>Documents &amp; writing</DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem onSelect={() => navigate("/resume")}>
              <File className="size-3.5 text-muted" />
              <span>Web résumé</span>
            </DropdownMenuItem>

            <DropdownMenuItem
              onSelect={() => {
                trackResumeOpen("palette");
                window.open(profile.resume, "_blank", "noopener,noreferrer");
              }}
            >
              <Download className="size-3.5 text-muted" />
              <span>Résumé PDF</span>
            </DropdownMenuItem>

            <DropdownMenuItem
              onSelect={() => {
                openingPreviewRef.current = true;
                setPreviewRequested(true);
                requestAnimationFrame(() => setPreviewOpen(true));
              }}
            >
              <File className="size-3.5 text-muted" />
              <span>Preview résumé</span>
            </DropdownMenuItem>

            <DropdownMenuItem onSelect={() => navigate("/notes")}>
              <File className="size-3.5 text-muted" />
              <span>Notes</span>
            </DropdownMenuItem>

            <DropdownMenuItem
              onSelect={() => {
                window.open("/notes/rss.xml", "_blank", "noopener,noreferrer");
              }}
            >
              <ExternalLink className="size-3.5 text-muted" />
              <span>RSS feed</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuLabel>Elsewhere</DropdownMenuLabel>
          <DropdownMenuGroup>
            {profile.socials.map((social) => (
              <DropdownMenuItem
                key={social.href}
                onSelect={() => {
                  window.open(social.href, "_blank", "noopener,noreferrer");
                }}
              >
                <ExternalLink className="size-3.5 text-muted" />
                <span>{social.label}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuLabel>Preferences</DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuCheckboxItem checked={reduceMotion} onCheckedChange={setReduceMotion}>
              Reduce motion
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={cursorEnabled} onCheckedChange={toggleCursor}>
              Custom cursor
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={gridVisible} onCheckedChange={toggleGrid}>
              Layout grid
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onSelect={() => {
              openingPreviewRef.current = true;
              requestAnimationFrame(() => setPaletteOpen(true));
            }}
          >
            <Search className="size-3.5 text-muted" />
            <span>Command menu</span>
            <DropdownMenuShortcut>{isMac ? "⌘K" : "Ctrl K"}</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {previewRequested && (
        <LazyResumePreviewDialog open={previewOpen} onOpenChange={setPreviewOpen} />
      )}
    </>
  );
}

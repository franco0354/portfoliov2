"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { Button, RippleButton } from "@/components/ui/button";
import { Printer } from "@/components/ui/icons";
import { AnimatedDownloadIcon } from "@/components/ui/motion/animate-icon";
import { trackResumeOpen } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const LazyResumePreviewDialog = dynamic(
  () => import("@/components/ui/resume-preview-dialog").then((mod) => mod.ResumePreviewDialog),
  { ssr: false },
);

export interface ResumeActionsProps {
  resumeHref: string;
  className?: string;
}

/**
 * Interactive résumé toolbar (`RippleButton` Download PDF + `Button` Print +
 * lazy `ResumePreviewDialog`). Hidden in `@media print` and without JS (where
 * the static `TrackedAnchor` PDF link in `/resume` takes over).
 */
export function ResumeActions({ resumeHref, className }: ResumeActionsProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [hasOpenedPreview, setHasOpenedPreview] = useState(false);
  const pdfAnchorRef = useRef<HTMLAnchorElement>(null);

  const handleDownload = () => {
    trackResumeOpen("resume_page");
    pdfAnchorRef.current?.click();
  };

  return (
    <div
      data-requires-js
      data-print-hidden
      className={cn("flex flex-wrap items-center gap-2.5 print:hidden", className)}
    >
      <a
        ref={pdfAnchorRef}
        href={resumeHref}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
      />

      <RippleButton type="button" variant="primary" onClick={handleDownload}>
        <AnimatedDownloadIcon />
        <span>Download PDF</span>
      </RippleButton>

      <Button type="button" variant="outline" onClick={() => window.print()}>
        <Printer className="size-3.5" />
        <span>Print résumé</span>
      </Button>

      <Button
        type="button"
        variant="outline"
        onClick={() => {
          setHasOpenedPreview(true);
          setPreviewOpen(true);
        }}
      >
        <span>Preview résumé</span>
      </Button>

      {hasOpenedPreview && (
        <LazyResumePreviewDialog open={previewOpen} onOpenChange={setPreviewOpen} />
      )}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { Button } from "@/components/ui/button";
import { AnimatedCopyCheckIcon, AnimatedDownloadIcon } from "@/components/ui/motion/animate-icon";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { profile } from "@/content/profile";
import { trackEmailCopy, trackResumeOpen } from "@/lib/analytics";
import { copyText } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

type Props = { className?: string; showDetail?: boolean };

/**
 * Pulsing status dot plus label wrapped in a Signal Popover showing timezone
 * overlap and quick contact actions. Status text renders without `data-requires-js`
 * so it remains readable with JS disabled.
 */
export function Availability({ className, showDetail = false }: Props) {
  const { open, label, detail } = profile.availability;
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    const ok = await copyText(profile.email);
    if (ok) {
      trackEmailCopy();
      setCopied(true);
      toast("Email copied", { description: profile.email, status: "success" });
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = undefined;
      }, 2000);
    } else {
      toast("Copy failed. Select and copy manually.", {
        status: "error",
      });
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={`${label}, open availability details`}
          className={cn(
            "group -my-3 inline-flex min-h-11 items-center gap-2.5 rounded-sm px-1 label-mono whitespace-nowrap text-fg transition-colors duration-[var(--dur-micro)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink focus-visible:outline-solid fine:hover:text-accent-ink",
            className,
          )}
        >
          <span aria-hidden className="relative flex size-1.5 shrink-0">
            {open && (
              <span className="absolute inset-0 rounded-full bg-live motion-safe:animate-[live-pulse_2.4s_var(--ease-out-expo)_infinite]" />
            )}
            <span className={cn("relative size-1.5 rounded-full", open ? "bg-live" : "bg-muted")} />
          </span>
          <span>{label}</span>
          {showDetail && <span className="text-muted">· {detail}</span>}
        </button>
      </PopoverTrigger>

      <PopoverContent align="end" sideOffset={10} className="w-80 space-y-4">
        <div className="space-y-1.5 border-b border-line pb-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 label-mono text-fg">
              <span
                aria-hidden
                className={cn("size-1.5 rounded-full", open ? "bg-live" : "bg-muted")}
              />
              {open ? "Available" : "Unavailable"}
            </span>
            <span className="label-mono text-accent-ink">{detail}</span>
          </div>
          <p className="text-sm text-muted">Daily overlap with US, AU and NZ engineering teams.</p>
        </div>

        <div className="flex flex-col gap-2">
          <Button
            type="button"
            variant="surface"
            size="sm"
            onClick={handleCopyEmail}
            className="w-full justify-between"
          >
            <span>{copied ? "Email copied" : "Copy email"}</span>
            <AnimatedCopyCheckIcon copied={copied} className="size-3.5 [&_svg]:size-3.5" />
          </Button>

          <Button asChild variant="outline" size="sm" className="w-full justify-between">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackResumeOpen("hero")}
            >
              <span>Download résumé</span>
              <AnimatedDownloadIcon className="size-3.5 text-accent-ink [&_svg]:size-3.5" />
            </a>
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

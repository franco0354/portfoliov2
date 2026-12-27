"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { Button } from "@/components/ui/button";
import { AnimatedCopyCheckIcon } from "@/components/ui/motion/animate-icon";
import { copyText } from "@/lib/clipboard";

export interface CopyNoteLinkButtonProps {
  url: string;
}

/**
 * Copy-link button for `/notes/[slug]` backed by `AnimatedCopyCheckIcon`
 * and `useToast()` (`AnimatedToastStack`).
 */
export function CopyNoteLinkButton({ url }: CopyNoteLinkButtonProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = useCallback(async () => {
    const targetUrl = typeof window !== "undefined" ? window.location.href : url;
    const ok = await copyText(targetUrl);
    if (ok) {
      setCopied(true);
      toast("Link copied", {
        description: targetUrl,
        status: "success",
        duration: 3000,
      });
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 2000);
    } else {
      toast("Copy failed. Select and copy manually.", {
        status: "error",
      });
    }
  }, [toast, url]);

  return (
    <Button type="button" variant="outline" size="sm" data-requires-js onClick={handleCopy}>
      <AnimatedCopyCheckIcon copied={copied} />
      <span>{copied ? "Link copied" : "Copy link"}</span>
    </Button>
  );
}

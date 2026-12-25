"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "@/components/ui/icons";
import { useMagnetic } from "@/hooks/use-magnetic";
import { trackEmailCopy } from "@/lib/analytics";
import { copyText } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

type Props = { email: string };

/**
 * Oversized clickable email. With JS, clicking copies to clipboard and swaps
 * the icon (`Copy` -> `Check`, 200ms) and inline status to "COPIED ✓" for ~2s
 * with a polite screen-reader announcement. Without JS, works natively as `mailto:`.
 */
export function CopyEmail({ email }: Props) {
  const ref = useMagnetic<HTMLAnchorElement>({ strength: 0.16, max: 8 });
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onClick = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);

    const ok = await copyText(email);
    if (ok) trackEmailCopy();
    setStatus(ok ? "copied" : "failed");
    timerRef.current = window.setTimeout(() => {
      setStatus("idle");
      timerRef.current = undefined;
    }, 2000);
  };

  const copied = status === "copied";

  return (
    <div className="contact-email-wrap">
      <a
        ref={ref}
        href={`mailto:${email}`}
        onClick={onClick}
        aria-label={`Copy email address ${email}`}
        className="group inline-block max-w-full font-display font-medium text-fg transition-colors duration-[var(--dur-mark)] hover:text-accent-ink"
      >
        <span className="contact-email link-wipe block break-all sm:break-normal">{email}</span>
      </a>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <span
          data-requires-js
          className={cn(
            "inline-flex items-center gap-2 label-mono transition-colors duration-[var(--dur-micro)]",
            copied ? "text-accent-ink" : "text-muted",
          )}
        >
          <span className="relative inline-flex size-3.5 shrink-0 items-center justify-center">
            <Copy
              className={cn(
                "absolute inset-0 size-3.5 text-accent-ink transition-[opacity,transform] duration-[var(--dur-micro)] ease-[var(--ease-out-expo)]",
                copied ? "opacity-0 motion-safe:scale-75" : "scale-100 opacity-100",
              )}
            />
            <Check
              className={cn(
                "absolute inset-0 size-3.5 text-accent-ink transition-[opacity,transform] duration-[var(--dur-micro)] ease-[var(--ease-out-expo)]",
                copied ? "scale-100 opacity-100" : "opacity-0 motion-safe:scale-75",
              )}
            />
          </span>
          {copied
            ? "Copied ✓"
            : status === "failed"
              ? "Could not copy — use mail link"
              : "Click email to copy"}
        </span>

        <span role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {copied
            ? "Email address copied to clipboard."
            : status === "failed"
              ? "Unable to copy email automatically. Use the mail client link instead."
              : ""}
        </span>

        <a
          href={`mailto:${email}`}
          data-requires-js
          className="group label-mono text-muted transition-colors duration-[var(--dur-micro)] hover:text-fg"
        >
          <span className="link-wipe">Or open mail client</span>
        </a>
      </div>
    </div>
  );
}

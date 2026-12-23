"use client";

import { useEffect, useRef, useState } from "react";
import { Copy } from "@/components/ui/icons";
import { useMagnetic } from "@/hooks/use-magnetic";
import { copyText } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

type Props = { email: string };

/**
 * Oversized clickable email. With JS, clicking copies to clipboard and swaps
 * the inline status to "COPIED ✓" for ~2s with a polite screen-reader
 * announcement. Without JS, it works natively as a `mailto:` link.
 */
export function CopyEmail({ email }: Props) {
  const ref = useMagnetic<HTMLAnchorElement>({ strength: 0.16, max: 10 });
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
    setStatus(ok ? "copied" : "failed");
    timerRef.current = window.setTimeout(() => {
      setStatus("idle");
      timerRef.current = undefined;
    }, 2000);
  };

  return (
    <div className="contact-email-wrap">
      <a
        ref={ref}
        href={`mailto:${email}`}
        onClick={onClick}
        aria-label={`Copy email address ${email}`}
        className="group inline-block max-w-full font-display font-medium text-fg transition-colors duration-300 hover:text-accent-ink"
      >
        <span className="contact-email link-wipe block break-all sm:break-normal">{email}</span>
      </a>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <span
          data-requires-js
          className={cn(
            "inline-flex items-center gap-2 label-mono transition-colors duration-200",
            status === "copied" ? "text-accent-ink" : "text-muted",
          )}
        >
          <Copy className="size-3.5 text-accent-ink" />
          {status === "copied"
            ? "Copied ✓"
            : status === "failed"
              ? "Could not copy — use mail link"
              : "Click email to copy"}
        </span>

        <span role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {status === "copied"
            ? "Email address copied to clipboard."
            : status === "failed"
              ? "Unable to copy email automatically. Use the mail client link instead."
              : ""}
        </span>

        <a
          href={`mailto:${email}`}
          data-requires-js
          className="group label-mono text-muted transition-colors hover:text-fg"
        >
          <span className="link-wipe">Or open mail client</span>
        </a>
      </div>
    </div>
  );
}

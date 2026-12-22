"use client";

import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { Copy } from "@/components/ui/icons";
import { useMagnetic } from "@/hooks/use-magnetic";
import { copyText } from "@/lib/clipboard";

type Props = { email: string };

/**
 * Oversized clickable email. With JS, clicking copies to clipboard and fires a
 * toast (and triggers the custom "Copy" cursor + magnetic pull). Without JS,
 * it works natively as a `mailto:` link.
 */
export function CopyEmail({ email }: Props) {
  const ref = useMagnetic<HTMLAnchorElement>({ strength: 0.16, max: 10 });
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const onClick = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const ok = await copyText(email);
    toast(ok ? "Email copied to clipboard" : email);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="contact-email-wrap">
      <a
        ref={ref}
        href={`mailto:${email}`}
        onClick={onClick}
        data-cursor={copied ? "Copied" : "Copy"}
        aria-label={`Copy email address ${email}`}
        className="group inline-block max-w-full font-display font-medium text-fg transition-colors duration-300 hover:text-accent-ink"
      >
        <span className="contact-email link-wipe block break-all sm:break-normal">{email}</span>
      </a>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <span data-requires-js className="inline-flex items-center gap-2 label-mono text-muted">
          <Copy className="size-3.5 text-accent-ink" />
          {copied ? "Copied to clipboard" : "Click email to copy"}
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

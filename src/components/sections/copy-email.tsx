"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { buttonVariants, LiquidButton } from "@/components/ui/button";
import { AnimatedArrowIcon, AnimatedCopyCheckIcon } from "@/components/ui/motion/animate-icon";
import { LiquidButton as LiquidButtonPrimitive } from "@/components/ui/motion/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useMagnetic } from "@/hooks/use-magnetic";
import { trackEmailCopy } from "@/lib/analytics";
import { copyText } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

type Props = { email: string };

/**
 * Oversized clickable email + LiquidButton copy/mail actions. With JS, clicking
 * copies to clipboard, swaps `Copy` -> `Check`, and triggers `AnimatedToastStack`.
 * Without JS, the giant email and "Open mail client" remain native `mailto:` links.
 */
export function CopyEmail({ email }: Props) {
  const ref = useMagnetic<HTMLAnchorElement>({ strength: 0.16, max: 8 });
  const { toast } = useToast();
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    };
  }, []);

  const performCopy = useCallback(async () => {
    if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);

    const ok = await copyText(email);
    if (ok) {
      trackEmailCopy();
      toast("Email copied", { description: email, status: "success" });
    } else {
      toast("Copy failed. Select and copy manually.", {
        status: "error",
      });
    }
    setStatus(ok ? "copied" : "failed");
    timerRef.current = window.setTimeout(() => {
      setStatus("idle");
      timerRef.current = undefined;
    }, 2000);
  }, [email, toast]);

  const onAnchorClick = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    await performCopy();
  };

  const copied = status === "copied";

  return (
    <div className="contact-email-wrap">
      <Tooltip>
        <TooltipTrigger asChild>
          <a
            ref={ref}
            href={`mailto:${email}`}
            onClick={onAnchorClick}
            aria-label={`Copy email address ${email}`}
            className="group inline-flex min-h-11 max-w-full items-center rounded-sm font-display font-medium text-fg transition-colors duration-[var(--dur-mark)] outline-none hover:text-accent-ink focus-visible:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink focus-visible:outline-solid"
          >
            <span className="contact-email link-wipe block break-all sm:break-normal">{email}</span>
          </a>
        </TooltipTrigger>
        <TooltipContent>{copied ? "Email copied" : "Copy email"}</TooltipContent>
      </Tooltip>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Tooltip>
          <TooltipTrigger asChild>
            <LiquidButton
              type="button"
              data-requires-js
              variant="surface"
              onClick={() => void performCopy()}
            >
              <AnimatedCopyCheckIcon copied={copied} className="size-3.5 [&_svg]:size-3.5" />
              <span>{copied ? "Copied" : status === "failed" ? "Copy failed" : "Copy email"}</span>
            </LiquidButton>
          </TooltipTrigger>
          <TooltipContent>Copy {email}</TooltipContent>
        </Tooltip>

        <span role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {copied
            ? "Email copied"
            : status === "failed"
              ? "Copy failed. Select and copy manually."
              : ""}
        </span>

        <a
          href={`mailto:${email}`}
          className="group inline-flex rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink focus-visible:outline-solid"
        >
          <LiquidButtonPrimitive
            asChild
            className={cn(
              buttonVariants({ variant: "outline" }),
              "group-focus-visible:border-fg fine:group-hover:border-fg",
            )}
          >
            <span>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-[var(--dur-spring-snappy)] ease-[var(--ease-spring-snappy)] group-focus-visible:scale-y-100 fine:group-hover:scale-y-100"
              />
              <span className="relative z-10 inline-flex items-center gap-2 transition-colors duration-[var(--dur-micro)] group-focus-visible:text-on-accent fine:group-hover:text-on-accent">
                <span>Open mail client</span>
                <AnimatedArrowIcon direction="up-right" className="size-3.5 [&_svg]:size-3.5" />
              </span>
            </span>
          </LiquidButtonPrimitive>
        </a>
      </div>
    </div>
  );
}

"use client";

import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button";
import { ArrowUpRight, Star } from "@/components/ui/icons";
import { NumberTicker } from "@/components/ui/motion/number-ticker";
import { TrackedAnchor } from "@/components/ui/tracked-anchor";
import { cn } from "@/lib/utils";

export interface GitHubStarsButtonProps extends VariantProps<typeof buttonVariants> {
  href: string;
  stars: number | null;
  projectSlug: string;
  className?: string;
}

/**
 * Conditional GitHub Stars button.
 * Renders the animated star count via `NumberTicker` ONLY when server-fetched
 * `stars !== null && stars > 0`; falls back to a standard Signal `Button` link otherwise.
 */
export function GitHubStarsButton({
  href,
  stars,
  projectSlug,
  variant = "outline",
  size = "default",
  className,
}: GitHubStarsButtonProps) {
  const showStars = stars !== null && stars > 0;

  return (
    <TrackedAnchor
      event={{ name: "outbound_click", project: projectSlug, kind: "github" }}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants({ variant, size }), "group", className)}
    >
      <span>GitHub</span>
      {showStars ? (
        <span className="inline-flex items-center gap-1 border-l border-line-strong pl-2 text-fg">
          <Star className="size-3.5 text-accent-ink" />
          <NumberTicker value={stars} startOnView={false} />
        </span>
      ) : (
        <ArrowUpRight className="size-3.5 text-muted transition-transform duration-[var(--dur-micro)] fine:group-hover:translate-x-0.5 fine:group-hover:-translate-y-0.5" />
      )}
    </TrackedAnchor>
  );
}

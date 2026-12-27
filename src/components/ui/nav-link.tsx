"use client";

import { usePathname } from "next/navigation";
import { Link } from "next-view-transitions";
import type { ComponentProps } from "react";
import { TextCascade } from "@/components/ui/motion/text-animation";
import { useLenis } from "@/hooks/use-lenis";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { scrollToId } from "@/lib/scroll";
import { markRouteTransition } from "@/lib/view-transition";

type Props = ComponentProps<typeof Link> & {
  href: string;
  onNavigate?: () => void;
  /** Opt-in subtle letter cascade on fine-pointer hover when children is a string. */
  cascade?: boolean;
};

/**
 * Internal link. Same-page hash links (`/#work`) smooth-scroll with Lenis and
 * move focus. Other routes go through View Transitions. It's a plain
 * <a href> underneath, so it still works without JS.
 */
export function NavLink({ href, onNavigate, onClick, cascade = false, children, ...props }: Props) {
  const pathname = usePathname();
  const lenis = useLenis();
  const reduced = useReducedMotion();

  const content =
    cascade && typeof children === "string" ? (
      <TextCascade text={children} animateOnHover />
    ) : (
      children
    );

  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
        const [path, hash] = href.split("#");
        const samePage = (path === "" || path === pathname) && Boolean(hash);
        if (samePage && hash && scrollToId(hash, lenis, reduced)) {
          event.preventDefault();
        } else if (path && path !== pathname) {
          markRouteTransition();
        }
        onNavigate?.();
      }}
      {...props}
    >
      {content}
    </Link>
  );
}

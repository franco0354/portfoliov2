import { cn } from "@/lib/utils";

type Props = {
  items: string[];
  reverse?: boolean;
  className?: string;
};

/**
 * Pure CSS infinite marquee. Pauses on hover/focus; collapses into a static
 * wrapped list under prefers-reduced-motion (duplicate track hidden).
 */
export function Marquee({ items, reverse = false, className }: Props) {
  return (
    <div
      data-reverse={reverse ? "true" : undefined}
      className={cn("marquee border-y border-line py-4 sm:py-5", className)}
    >
      <Track items={items} />
      <Track items={items} duplicate />
    </div>
  );
}

function Track({ items, duplicate = false }: { items: string[]; duplicate?: boolean }) {
  return (
    <ul aria-hidden={duplicate || undefined} className="marquee-track">
      {items.map((item) => (
        <li
          key={item}
          className="flex shrink-0 items-center font-display text-h3 font-medium tracking-[-0.025em] whitespace-nowrap text-muted transition-colors duration-200 hover:text-fg"
        >
          <span className="px-5 sm:px-7">{item}</span>
          <span aria-hidden className="size-1 bg-accent/70" />
        </li>
      ))}
    </ul>
  );
}

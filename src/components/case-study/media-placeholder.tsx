import { cn } from "@/lib/utils";

type Props = {
  label: string;
  title: string;
  todo: string;
  compact?: boolean;
  className?: string;
};

/**
 * Swiss-grid editorial placeholder for project screenshots awaiting real
 * product captures. Renders cleanly in full-size frames, hover previews, and
 * compact gallery thumbnails without fabricating UI or displaying zero-state screens.
 */
export function MediaPlaceholder({ label, title, todo, compact = false, className }: Props) {
  if (compact) {
    return (
      <div
        className={cn(
          "portrait-backdrop flex size-full flex-col justify-between bg-surface p-2.5 text-left",
          className,
        )}
      >
        <span className="truncate label-mono text-[0.5625rem] text-accent-ink">{label}</span>
        <span className="line-clamp-2 font-display text-[0.6875rem] leading-tight font-medium text-fg">
          {title}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "portrait-backdrop flex size-full flex-col justify-between bg-surface p-5 text-left sm:p-8 lg:p-10",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
        <span className="label-mono text-accent-ink">{label}</span>
        <span className="label-mono text-muted">Capture pending</span>
      </div>

      <div className="my-auto max-w-[46ch] py-4">
        <p className="font-display text-lead font-medium text-fg">{title}</p>
        <p className="mt-2 font-mono text-xs leading-relaxed text-muted">{todo}</p>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-3 label-mono text-muted">
        <span>Real in-app screen slot</span>
        <span>16:9</span>
      </div>
    </div>
  );
}

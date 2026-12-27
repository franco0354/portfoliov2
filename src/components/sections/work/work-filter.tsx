"use client";

import { Button } from "@/components/ui/button";
import { X } from "@/components/ui/icons";
import { NumberTicker } from "@/components/ui/motion/number-ticker";
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectEmpty,
  MultiSelectGroup,
  MultiSelectInput,
  MultiSelectItem,
  MultiSelectLabel,
  MultiSelectList,
  MultiSelectTrigger,
  MultiSelectValue,
} from "@/components/ui/multi-select";
import { pad } from "@/lib/utils";

export type TagOption = {
  value: string;
  count: number;
};

type Props = {
  options: TagOption[];
  selected: string[];
  onChange: (next: string[]) => void;
  filteredCount: number;
  totalCount: number;
};

/**
 * Searchable stack filter for Selected Work backed by beUI MultiSelect
 * (lazy-loaded with MotionMaxScope) + NumberTicker live match count + Clear CTA.
 */
export function WorkFilter({ options, selected, onChange, filteredCount, totalCount }: Props) {
  const hasSelection = selected.length > 0;

  return (
    <div
      data-requires-js
      className="container-x mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="w-full max-w-md">
        <MultiSelect value={selected} onValueChange={onChange}>
          <MultiSelectTrigger>
            <MultiSelectValue placeholder="Filter by stack…" />
            <MultiSelectInput
              placeholder="Search stack…"
              ariaLabel="Filter projects by technology stack"
            />
          </MultiSelectTrigger>

          <MultiSelectContent>
            <MultiSelectList>
              <MultiSelectEmpty>No matching tags. Clear search to see all.</MultiSelectEmpty>
              <MultiSelectGroup>
                <MultiSelectLabel>Stack ({pad(options.length)})</MultiSelectLabel>
                {options.map((opt) => (
                  <MultiSelectItem key={opt.value} value={opt.value} label={opt.value}>
                    <span className="inline-flex items-center gap-2">
                      <span>{opt.value}</span>
                      <span className="label-mono text-muted">({opt.count})</span>
                    </span>
                  </MultiSelectItem>
                ))}
              </MultiSelectGroup>
            </MultiSelectList>
          </MultiSelectContent>
        </MultiSelect>
      </div>

      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <p className="inline-flex items-baseline gap-1.5 label-mono text-muted">
          <NumberTicker value={filteredCount} pad={2} animateOnMount={false} className="text-fg" />
          <span>/</span>
          <span>{pad(totalCount)}</span>
          <span className="ml-1">projects</span>
        </p>

        {hasSelection && (
          <Button type="button" variant="outline" size="sm" onClick={() => onChange([])}>
            <X className="size-3.5" />
            <span>Clear filters</span>
          </Button>
        )}
      </div>
    </div>
  );
}

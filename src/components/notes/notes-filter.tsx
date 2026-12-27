"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "@/components/ui/icons";
import { NumberTicker } from "@/components/ui/motion/number-ticker";
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectEmpty,
  MultiSelectInput,
  MultiSelectItem,
  MultiSelectList,
  MultiSelectTrigger,
  MultiSelectValue,
} from "@/components/ui/multi-select";
import { NavLink } from "@/components/ui/nav-link";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { NoteItem } from "@/content/notes";
import { onGsapReady } from "@/lib/gsap";

export type SerializedNote = NoteItem & {
  formattedDate: string;
};

export interface NotesFilterProps {
  notes: SerializedNote[];
}

type SortOrder = "newest" | "oldest";

/**
 * Interactive Notes filter bar (`MultiSelect` tags + `Select` sort + `NumberTicker`)
 * and filtered entry list. Only mounted when `published.length > 0`.
 */
export function NotesFilter({ notes }: NotesFilterProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const note of notes) {
      for (const tag of note.tags) {
        set.add(tag);
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [notes]);

  const filtered = useMemo(() => {
    const matched =
      selectedTags.length === 0
        ? notes
        : notes.filter((note) => selectedTags.every((tag) => note.tags.includes(tag)));
    return matched
      .slice()
      .sort((a, b) =>
        sortOrder === "newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date),
      );
  }, [notes, selectedTags, sortOrder]);

  useEffect(() => {
    onGsapReady(({ ScrollTrigger }) => {
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    });
  }, [filtered.length, sortOrder]);

  return (
    <div data-requires-js className="space-y-8">
      <div className="flex flex-col gap-3 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          {allTags.length > 0 && (
            <div className="w-full sm:max-w-xs">
              <MultiSelect value={selectedTags} onValueChange={setSelectedTags}>
                <MultiSelectTrigger>
                  <MultiSelectValue placeholder="Filter by tag…" />
                  <MultiSelectInput ariaLabel="Filter notes by tag" placeholder="Add tag…" />
                </MultiSelectTrigger>
                <MultiSelectContent>
                  <MultiSelectList>
                    {allTags.map((tag) => (
                      <MultiSelectItem key={tag} value={tag} label={tag}>
                        {tag}
                      </MultiSelectItem>
                    ))}
                    <MultiSelectEmpty>No matching tags. Try another search.</MultiSelectEmpty>
                  </MultiSelectList>
                </MultiSelectContent>
              </MultiSelect>
            </div>
          )}

          <div className="w-full sm:w-44">
            <Select
              value={sortOrder}
              onValueChange={(next) => setSortOrder(next === "oldest" ? "oldest" : "newest")}
            >
              <SelectTrigger ariaLabel="Sort notes">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest" label="Newest first">
                  Newest first
                </SelectItem>
                <SelectItem value="oldest" label="Oldest first">
                  Oldest first
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {selectedTags.length > 0 && (
            <Button type="button" variant="outline" size="sm" onClick={() => setSelectedTags([])}>
              <span>Clear</span>
            </Button>
          )}
        </div>

        <p className="shrink-0 label-mono text-muted">
          <NumberTicker value={filtered.length} pad={2} className="text-fg" /> /{" "}
          <span>{String(notes.length).padStart(2, "0")}</span> Entries
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-start gap-4 border-b border-line py-10">
          <p className="text-sm text-muted">
            No notes match those tags. Clear filters to see all entries.
          </p>
          <Button type="button" variant="outline" size="sm" onClick={() => setSelectedTags([])}>
            <span>Clear filters</span>
          </Button>
        </div>
      ) : (
        <ol className="border-t border-line">
          {filtered.map((note) => (
            <li key={note.slug} className="border-b border-line">
              <NavLink
                href={`/notes/${note.slug}`}
                className="group grid-layout items-baseline gap-y-2 py-7 transition-colors duration-[var(--dur-micro)] focus-visible:bg-surface/40 fine:hover:bg-surface/40"
              >
                <time
                  dateTime={note.date}
                  className="col-span-full label-mono text-muted lg:col-span-2"
                >
                  {note.formattedDate}
                </time>
                <div className="col-span-full space-y-2 lg:col-span-8 lg:col-start-3">
                  <h3 className="font-display text-lead font-medium text-fg transition-transform duration-[var(--dur-row)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:translate-x-1 motion-safe:fine:group-hover:translate-x-1">
                    {note.title}
                  </h3>
                  <p className="max-w-[65ch] text-sm text-muted sm:text-base">{note.summary}</p>
                  {note.tags.length > 0 && (
                    <p className="label-mono text-muted">{note.tags.join(" · ")}</p>
                  )}
                </div>
                <div className="col-span-full flex items-center lg:col-span-2 lg:col-start-11 lg:justify-end">
                  <ArrowRight className="size-4 text-muted transition-[transform,color] duration-[var(--dur-row)] ease-[var(--ease-out-expo)] group-focus-visible:text-accent-ink motion-safe:group-focus-visible:translate-x-1 fine:group-hover:text-accent-ink motion-safe:fine:group-hover:translate-x-1" />
                </div>
              </NavLink>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

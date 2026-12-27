"use client";

import dynamic from "next/dynamic";
import type { NotesFilterProps } from "@/components/notes/notes-filter";

const LazyNotesFilter = dynamic(
  () => import("@/components/notes/notes-filter").then((mod) => mod.NotesFilter),
  { ssr: false },
);

export function NotesFilterHost(props: NotesFilterProps) {
  return <LazyNotesFilter {...props} />;
}

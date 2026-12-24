import { readFile } from "node:fs/promises";
import path from "node:path";

const SAFE_SLUG = /^[a-z0-9-]+$/;
const WORDS_PER_MINUTE = 220;

export type MdxCollection = "work" | "notes";

/** Strip MDX comments, imports/exports, JSX tags and markdown syntax noise before counting words. */
export function estimateReadingTime(rawMdx: string): number {
  const cleaned = rawMdx
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, " ")
    .replace(/^\s*(import|export)\s+.*$/gm, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/[`*_~#>|]/g, " ")
    .replace(/\{[^}]*\}/g, " ");

  const words = cleaned.match(/\S+/g)?.length ?? 0;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

export async function getReadingTimeMinutes(
  collection: MdxCollection,
  slug: string,
): Promise<number> {
  if (!SAFE_SLUG.test(slug)) return 1;
  const filePath = path.join(process.cwd(), "src", "content", collection, `${slug}.mdx`);
  const raw = await readFile(filePath, "utf8");
  return estimateReadingTime(raw);
}

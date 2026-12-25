import { readFile } from "node:fs/promises";
import path from "node:path";

type OgFont = {
  name: string;
  data: Buffer;
  weight: 500;
  style: "normal";
};

const fontsDir = path.join(process.cwd(), "src/assets/fonts/og");

let cachedFonts: Promise<OgFont[]> | undefined;

/** Loads and caches OG font buffers once per module instance. */
export function loadOgFonts(): Promise<OgFont[]> {
  cachedFonts ??= Promise.all([
    readFile(path.join(fontsDir, "GeneralSans-Medium.ttf")),
    readFile(path.join(fontsDir, "GeistMono-Medium.ttf")),
  ]).then(([display, mono]) => [
    { name: "General Sans", data: display, weight: 500, style: "normal" },
    { name: "Geist Mono", data: mono, weight: 500, style: "normal" },
  ]);
  return cachedFonts;
}

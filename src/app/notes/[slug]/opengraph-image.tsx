import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { formatNoteDate, getAllPublishedNoteSlugs, getPublishedNoteBySlug } from "@/lib/notes";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPublishedNoteSlugs();
}

export default async function NoteOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getPublishedNoteBySlug(slug);
  const base = path.join(process.cwd(), "src/assets/fonts/og");
  const [display, mono] = await Promise.all([
    readFile(path.join(base, "GeneralSans-Medium.ttf")),
    readFile(path.join(base, "GeistMono-Medium.ttf")),
  ]);

  const title = note?.title ?? "Notes";
  const summary = note?.summary ?? profile.description;
  const dateLabel = note ? formatNoteDate(note.date) : profile.name;
  const tags = note ? note.tags.slice(0, 4).join(" · ") : "";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0B0B0C",
        color: "#EDEDEC",
        padding: "56px 64px",
        fontFamily: "General Sans",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid rgba(255,255,255,0.12)",
          paddingBottom: "22px",
          fontFamily: "Geist Mono",
          fontSize: "16px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        <span style={{ color: "#EDEDEC" }}>{profile.name}</span>
        <span style={{ color: "#FF5B1F" }}>Note</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
        <div style={{ fontSize: "72px", lineHeight: 0.98, letterSpacing: "-0.035em" }}>{title}</div>
        <div style={{ fontSize: "26px", lineHeight: 1.4, color: "#8A8A8E", maxWidth: "960px" }}>
          {summary}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255,255,255,0.12)",
          paddingTop: "22px",
          fontFamily: "Geist Mono",
          fontSize: "15px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#8A8A8E",
        }}
      >
        <span style={{ color: "#EDEDEC" }}>{dateLabel}</span>
        <span>{tags}</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "General Sans", data: display, weight: 500, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}

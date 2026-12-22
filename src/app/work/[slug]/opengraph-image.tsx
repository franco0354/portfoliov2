import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { getWorkBySlug, workItems } from "@/content/work";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return workItems.map((item) => ({ slug: item.slug }));
}

export default async function WorkOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getWorkBySlug(slug);
  const base = path.join(process.cwd(), "src/assets/fonts/og");
  const [display, mono] = await Promise.all([
    readFile(path.join(base, "GeneralSans-Medium.ttf")),
    readFile(path.join(base, "GeistMono-Medium.ttf")),
  ]);

  const title = item?.title ?? "Case Study";
  const summary = item?.summary ?? profile.positioning;
  const index = item?.index ?? "00";
  const role = item ? `${item.role} · ${item.year}` : profile.role;
  const stack = item ? item.stack.slice(0, 5).join(" · ") : "";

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
        <span style={{ color: "#FF5B1F" }}>Case Study ({index})</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
        <div style={{ fontSize: "84px", lineHeight: 0.96, letterSpacing: "-0.035em" }}>{title}</div>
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
        <span style={{ color: "#EDEDEC" }}>{role}</span>
        <span>{stack}</span>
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

import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadOgFonts() {
  const base = path.join(process.cwd(), "src/assets/fonts/og");
  const [display, mono] = await Promise.all([
    readFile(path.join(base, "GeneralSans-Medium.ttf")),
    readFile(path.join(base, "GeistMono-Medium.ttf")),
  ]);
  return [
    { name: "General Sans", data: display, weight: 500 as const, style: "normal" as const },
    { name: "Geist Mono", data: mono, weight: 500 as const, style: "normal" as const },
  ];
}

export default async function OpenGraphImage() {
  const fonts = await loadOgFonts();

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
        <span style={{ color: "#8A8A8E" }}>
          {profile.location.city}, {profile.location.countryCode} · {profile.location.utcLabel}
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div
          style={{
            fontSize: "68px",
            lineHeight: 1.04,
            letterSpacing: "-0.035em",
            display: "flex",
          }}
        >
          I build data-heavy web products,
        </div>
        <div
          style={{
            fontSize: "68px",
            lineHeight: 1.04,
            letterSpacing: "-0.035em",
            display: "flex",
            alignItems: "flex-end",
          }}
        >
          <span>from the warehouse to the pixel</span>
          <span
            style={{
              width: "13px",
              height: "13px",
              background: "#FF5B1F",
              marginLeft: "8px",
              marginBottom: "10px",
              display: "flex",
            }}
          />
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
        <span style={{ color: "#EDEDEC" }}>{profile.role}</span>
        <span>Next.js · TypeScript · React Native · BigQuery · dbt</span>
        <span>francogregorio.com</span>
      </div>
    </div>,
    { ...size, fonts },
  );
}

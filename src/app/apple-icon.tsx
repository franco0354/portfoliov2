import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0B0B0C",
      }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 32 32">
        <path fill="#EDEDEC" d="M9 7h12v3.6h-8.2v3.6H19v3.5h-6.2V25H9z" />
        <circle cx="23" cy="22.5" r="2.5" fill="#FF5B1F" />
      </svg>
    </div>,
    size,
  );
}

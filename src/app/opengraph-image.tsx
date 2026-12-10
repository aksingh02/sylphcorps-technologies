import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background:
            "radial-gradient(ellipse at 80% 20%, rgba(28,28,30,0.10), transparent 55%), #F1EBE0",
          color: "#1C1C1E",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="9" fill="#1C1C1E" />
            <path
              d="M22.5 8.5H13a4.25 4.25 0 0 0 0 8.5h6a4.25 4.25 0 0 1 0 8.5H9.5"
              fill="none"
              stroke="#F1EBE0"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="22.5" cy="8.5" r="1.9" fill="#F1EBE0" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 30, letterSpacing: 8, fontWeight: 700 }}>SYLPHCORPS</span>
            <span style={{ fontSize: 14, letterSpacing: 10, color: "#57544F" }}>TECHNOLOGIES</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 72, lineHeight: 1.02, letterSpacing: -2, maxWidth: 900 }}>
            We Build Digital Experiences That Move Businesses Forward.
          </span>
          <span style={{ marginTop: 28, fontSize: 26, color: "#57544F" }}>
            Websites · Web Applications · Mobile Apps · SaaS · AI Solutions
          </span>
        </div>
        <span style={{ fontSize: 24, color: "#57544F", fontStyle: "italic" }}>{site.tagline}</span>
      </div>
    ),
    size,
  );
}

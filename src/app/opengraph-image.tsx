import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#060814",
          backgroundImage:
            "radial-gradient(circle at 15% 0%, rgba(109,93,252,0.35), transparent 55%), radial-gradient(circle at 100% 100%, rgba(177,78,240,0.3), transparent 55%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#43e5c5",
            fontSize: 24,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <span style={{ color: "#8b91b0" }}>&gt;</span> portfolio
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 72,
            fontWeight: 700,
            color: "#f5f6fd",
          }}
        >
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 32, color: "#c7cae3" }}>
          {siteConfig.role}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            gap: 12,
          }}
        >
          {["Next.js", "TypeScript", "PostgreSQL", "AWS"].map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.14)",
                color: "#c7cae3",
                fontSize: 22,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}

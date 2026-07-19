import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.fullName} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#050505",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 10, height: 10, borderRadius: 999, background: "#F5CA56" }} />
          <div style={{ color: "#B3B3B3", fontSize: 22, letterSpacing: 6, textTransform: "uppercase" }}>
            {profile.location}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#FFFFFF",
              fontSize: 92,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: -3,
              textTransform: "uppercase",
            }}
          >
            {profile.fullName}
          </div>
          <div style={{ color: "#F5CA56", fontSize: 34, marginTop: 24, letterSpacing: -1 }}>
            {profile.title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 28,
            color: "#B3B3B3",
            fontSize: 22,
          }}
        >
          <div>Flutter · Firebase · Spring Boot · Node.js</div>
          <div>{profile.email}</div>
        </div>
      </div>
    ),
    size
  );
}

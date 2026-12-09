import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F4F1EA",
          color: "#141311",
          padding: "56px 64px",
          fontFamily: "Georgia, serif",
          border: "12px solid #141311",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: "0.16em",
            color: "#B83B28",
            fontFamily: "monospace",
          }}
        >
          <span>LOGOS ATLAS · EDITION I · 3,500 YEARS</span>
          <span style={{ color: "#4E4A42" }}>338,733 CROSS-REFS · KA + EN</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 880 }}>
          <div
            style={{
              fontSize: 66,
              lineHeight: 1.04,
              fontWeight: 600,
              letterSpacing: "-0.025em",
              color: "#141311",
            }}
          >
            Scripture, Church Fathers & Philosophy on One Living Map.
          </div>
          <div style={{ fontSize: 23, color: "#4E4A42", lineHeight: 1.45, fontFamily: "sans-serif" }}>
            Old Testament · Greek Antiquity · New Testament · Gelati Academy · Modernity
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            fontSize: 16,
            fontFamily: "sans-serif",
            borderTop: "1px solid rgba(20,19,17,0.22)",
            paddingTop: 22,
          }}
        >
          {[
            { label: "Old Testament", color: "#9B6B14" },
            { label: "Antiquity", color: "#166960" },
            { label: "New Testament", color: "#B83B28" },
            { label: "Church Fathers & Gelati", color: "#1E4E8C" },
            { label: "Modern Philosophy", color: "#8F4830" },
          ].map((era) => (
            <div key={era.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 11, height: 11, background: era.color }} />
              <span style={{ color: "#141311" }}>{era.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}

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
          background: "#08090C",
          color: "#F5F4F0",
          padding: "56px 64px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        {/* Top Eyebrow */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: "0.18em",
            color: "#E8BE67",
            fontFamily: "monospace",
          }}
        >
          <span>LOGOS ATLAS · 3,500 YEARS</span>
          <span style={{ color: "#9CA3B2" }}>KA + EN · 77 / 66 CANON</span>
        </div>

        {/* Center Editorial Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 820 }}>
          <div
            style={{
              fontSize: 66,
              lineHeight: 1.06,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "#F5F4F0",
            }}
          >
            Scripture, Church Fathers & Philosophy on One Living Map
          </div>
          <div style={{ fontSize: 24, color: "#9CA3B2", lineHeight: 1.45, fontFamily: "sans-serif" }}>
            Old Testament · Greek Antiquity · New Testament · Gelati Academy · Modernity
          </div>
        </div>

        {/* 5 Preserved Jewel Pigments Legend Strip */}
        <div style={{ display: "flex", alignItems: "center", gap: 28, fontSize: 16, fontFamily: "sans-serif" }}>
          {[
            { label: "Old Testament", color: "#E8BE67" },
            { label: "Antiquity", color: "#52CFC2" },
            { label: "New Testament", color: "#EB6F5B" },
            { label: "Church Fathers & Gelati", color: "#6BAEF0" },
            { label: "Modern Philosophy", color: "#DF977A" },
          ].map((era) => (
            <div key={era.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 999,
                  background: era.color,
                }}
              />
              <span style={{ color: "#D4D7DF" }}>{era.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}

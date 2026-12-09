"use client";

import React, { useState } from "react";
import { serializeSvgForExport } from "@/domain/posterExport";
import { UI_STRINGS } from "@/data/ui-strings";
import { useAtlas } from "@/state/AtlasContext";

interface PosterExportButtonProps {
  svgRef: React.RefObject<SVGSVGElement | null>;
}

export function PosterExportButton({ svgRef }: PosterExportButtonProps) {
  const { lang, theme, canon, engine } = useAtlas();
  const t = UI_STRINGS[lang];
  const [status, setStatus] = useState<"idle" | "svg" | "png">("idle");

  if (engine !== "circos" && engine !== "bible66") return null;

  const getSvgText = () => {
    const svgEl = svgRef.current;
    if (!svgEl) return null;
    const title =
      engine === "bible66"
        ? lang === "ka"
          ? "66 წიგნი · 338,733 კავშირი (OpenBible.info)"
          : "66 Books · 338,733 Cross-References (OpenBible.info)"
        : lang === "ka"
          ? `3,500 წელი · ${canon} კანონი`
          : `3,500 Years · ${canon}-Book Canon`;
    return serializeSvgForExport(svgEl, title, theme);
  };

  const handleExportSvg = () => {
    const svgText = getSvgText();
    if (!svgText) return;
    const blob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `logos-atlas-${engine}-${canon}-${theme}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatus("svg");
    setTimeout(() => setStatus("idle"), 1800);
  };

  const handleExportPng = () => {
    const svgText = getSvgText();
    if (!svgText) return;
    const svgBlob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const width = 3200;
      const height = 2100;
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = theme === "dark" ? "#08090C" : "#F7F4EE";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob((pngBlob) => {
          if (!pngBlob) return;
          const pngUrl = URL.createObjectURL(pngBlob);
          const a = document.createElement("a");
          a.href = pngUrl;
          a.download = `logos-atlas-${engine}-${canon}-${theme}-2x.png`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(pngUrl);
          setStatus("png");
          setTimeout(() => setStatus("idle"), 1800);
        }, "image/png");
      }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;
  };

  return (
    <div className="inline-flex shrink-0 items-center gap-1">
      <button
        type="button"
        onClick={handleExportSvg}
        title={t.toolbar.exportPoster}
        className="inline-flex h-[30px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-transparent px-2.5 text-[11.5px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
      >
        <span>{status === "svg" ? (lang === "ka" ? "შენახულია" : "Saved") : "SVG"}</span>
      </button>
      <button
        type="button"
        onClick={handleExportPng}
        title={lang === "ka" ? "2x მაღალი გარჩევადობის PNG პოსტერი" : "Export 2x Retina PNG Poster"}
        className="inline-flex h-[30px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-transparent px-2.5 text-[11.5px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
      >
        <span>{status === "png" ? (lang === "ka" ? "PNG მზადაა" : "Saved PNG") : "PNG 2x"}</span>
      </button>
    </div>
  );
}

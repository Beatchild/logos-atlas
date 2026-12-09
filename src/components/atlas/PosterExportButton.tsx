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
  const [exported, setExported] = useState(false);

  if (engine !== "circos" && engine !== "bible66") return null;

  const handleExport = () => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const title =
      lang === "ka"
        ? `3,500 წელი · ${canon} კანონი`
        : `3,500 Years · ${canon}-Book Canon`;
    const svgText = serializeSvgForExport(svgEl, title, theme);
    const blob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `logos-atlas-${engine}-${canon}-${theme}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleExport}
      title={t.toolbar.exportPoster}
      className="inline-flex h-[30px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-transparent px-2.5 text-[12px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
    >
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 2.5v7.5m0 0L5.2 7.2M8 10l2.8-2.8M3 12.5h10"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>{exported ? (lang === "ka" ? "შენახულია" : "Saved SVG") : t.toolbar.exportPoster}</span>
    </button>
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import { AtlasProvider, useAtlas } from "@/state/AtlasContext";
import { CircosCanvas } from "@/components/atlas/CircosCanvas";
import { InspectionDrawer } from "@/components/atlas/InspectionDrawer";
import { trackEvent } from "@/lib/analytics";

function EmbedAtlasInner() {
  const { lang, setGuideOpen, setDailyVisible } = useAtlas();
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    setGuideOpen(false);
    setDailyVisible(false);
  }, [setGuideOpen, setDailyVisible]);

  return (
    <div className="relative flex h-dvh w-screen overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div className="relative min-w-0 flex-1">
        <CircosCanvas svgRef={svgRef} />
        <a
          href="/?utm_source=embed&utm_medium=widget&utm_campaign=logos_atlas"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("share_action", { type: "embed_iframe" })}
          className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-2 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-glass)] px-3 py-1 font-mono-num text-[11px] text-[var(--text-secondary)] backdrop-blur-md transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
        >
          <span>LOGOS ATLAS</span>
          <span className="text-[var(--accent-bright)]">
            {lang === "ka" ? "სრული ატლასი ↗" : "Open Full Atlas ↗"}
          </span>
        </a>
      </div>
      <InspectionDrawer />
    </div>
  );
}

export default function EmbedPage() {
  return (
    <AtlasProvider>
      <EmbedAtlasInner />
    </AtlasProvider>
  );
}

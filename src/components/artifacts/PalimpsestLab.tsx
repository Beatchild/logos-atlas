"use client";

import React, { useState } from "react";
import { PALIMPSEST_MANUSCRIPTS } from "@/data/artifacts";
import { NODE_BY_ID } from "@/data/knowledge";
import { useAtlas } from "@/state/AtlasContext";

export function PalimpsestLab() {
  const { lang, eraColors, setLens, selectNode } = useAtlas();
  const [msId, setMsId] = useState<string>(PALIMPSEST_MANUSCRIPTS[0].id);
  const [uvReveal, setUvReveal] = useState<number>(38);
  const [lensPos, setLensPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 52,
    y: 48,
    active: false,
  });

  const ms = PALIMPSEST_MANUSCRIPTS.find((m) => m.id === msId) ?? PALIMPSEST_MANUSCRIPTS[0];
  const loc = ms[lang];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setLensPos({ x, y, active: true });
  };

  const jumpToNode = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  // Combine slider global UV reveal with interactive circular pointer lens
  const underOpacity = Math.max(0.14, uvReveal / 100);
  const upperOpacity = Math.max(0.16, 1 - (uvReveal / 100) * 0.78);

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
            {ms.shelfmark} · {ms.underCentury} ← {ms.upperCentury}
          </div>
          <h2 className="font-display mt-1 text-[26px] font-semibold text-[var(--text-primary)]">
            {loc.title}
          </h2>
          <p className="text-[12.5px] text-[var(--text-secondary)]">{loc.location}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PALIMPSEST_MANUSCRIPTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMsId(item.id)}
              className={[
                "rounded-full border px-3 py-1 font-mono-num text-[11px] transition",
                item.id === ms.id
                  ? "border-[var(--chrome-active-bg)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
              ].join(" ")}
            >
              {item.shelfmark.split(" ")[0]} · {item.underCentury.split("/")[0].trim()}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Dual-Layer Parchment & Multispectral UV Reveal Surface */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setLensPos((p) => ({ ...p, active: false }))}
        className="relative mt-5 cursor-crosshair overflow-hidden rounded-xl border border-[var(--border-hover)] bg-[var(--bg-canvas)] p-6 select-none md:p-8"
      >
        {/* Subtle parchment folio ruling lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, var(--border-hairline) 31px, var(--border-hairline) 32px)",
          }}
        />

        {/* Upper 10th-Century Overwritten Layer */}
        <div
          style={{ opacity: upperOpacity }}
          className="relative z-10 space-y-3 transition-opacity duration-150"
        >
          <div className="font-mono-num text-[10px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
            {loc.upperLabel}
          </div>
          {loc.upperLines.map((line, i) => (
            <p
              key={i}
              className="font-serif-ed text-[15.5px] leading-relaxed text-[var(--text-primary)]"
            >
              {line}
            </p>
          ))}
        </div>

        {/* Hidden 5th–7th Century Georgian Khanmeti Under-Text (Global UV + Pointer Lens) */}
        <div
          style={{
            opacity: lensPos.active ? 1 : underOpacity,
            clipPath: lensPos.active
              ? `circle(125px at ${lensPos.x}% ${lensPos.y}%)`
              : `inset(0 ${100 - uvReveal}% 0 0)`,
          }}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-center bg-[var(--bg-elevated)]/95 p-6 transition-[clip-path] duration-75 md:p-8"
        >
          <div className="font-mono-num mb-2 text-[10px] tracking-[0.1em] text-[var(--era-antiquity)] uppercase">
            UV MULTISPECTRAL · {loc.underLabel}
          </div>
          <div className="space-y-3">
            {loc.underLines.map((line, i) => (
              <p
                key={i}
                className="font-mono-num text-[14.5px] leading-relaxed font-medium tracking-[0.04em] text-[var(--era-ot)]"
              >
                {line}
              </p>
            ))}
          </div>
        </div>

        {/* Crisp 1px Multispectral UV Lens Ring */}
        {lensPos.active && (
          <div
            aria-hidden="true"
            style={{
              left: `${lensPos.x}%`,
              top: `${lensPos.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            className="pointer-events-none absolute z-30 h-[250px] w-[250px] rounded-full border border-[var(--era-antiquity)]/70"
          />
        )}
      </div>

      {/* UV Reveal Slider Control */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
          {lang === "ka" ? "UV ფენის გამოვლენა (ან გადაატარე კურსორი):" : "UV Layer Reveal (or hover parchment):"}
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={uvReveal}
          onChange={(e) => setUvReveal(Number(e.target.value))}
          className="h-1 flex-1 cursor-pointer accent-[var(--era-antiquity)]"
        />
        <span className="font-mono-num w-10 text-right text-[11px] text-[var(--era-antiquity)]">
          {uvReveal}%
        </span>
      </div>

      {/* Historical Significance & Linked Atlas Nodes */}
      <div className="mt-4 grid gap-3 border-t border-[var(--border-hairline)] pt-4 md:grid-cols-[1fr_auto] md:items-end">
        <div className="space-y-1.5">
          <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {loc.significance}
          </p>
          <p className="font-mono-num text-[11.5px] text-[var(--accent-bright)]">{loc.glyphNote}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ms.linkedNodes.map((id) => {
            const node = NODE_BY_ID[id];
            if (!node) return null;
            return (
              <button
                key={id}
                type="button"
                onClick={() => jumpToNode(id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11.5px] text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: eraColors[node.era] }}
                />
                {node[lang].shortName} →
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

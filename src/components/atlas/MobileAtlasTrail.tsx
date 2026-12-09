"use client";

import React, { useMemo } from "react";
import { ERA_ORDER } from "@/domain/types";
import { KNOWLEDGE_GRAPH } from "@/data/knowledge";
import { UI_STRINGS } from "@/data/ui-strings";
import { useAtlas } from "@/state/AtlasContext";

function formatYear(y: number, lang: "ka" | "en"): string {
  if (y < 0) return lang === "ka" ? `${Math.abs(y)} ძვ.წ.` : `${Math.abs(y)} BC`;
  return lang === "ka" ? `${y} ახ.წ.` : `${y} AD`;
}

export function MobileAtlasTrail() {
  const {
    lang,
    visibleNodes,
    visibleEdges,
    eraColors,
    eraFilter,
    lifeTheme,
    timeCutoff,
    toggleEraFilter,
    setLifeTheme,
    setTimeCutoff,
    selectNode,
    setCmdOpen,
    setLens,
    isNodeInLifeTheme,
  } = useAtlas();

  const resetFilters = () => {
    if (eraFilter) toggleEraFilter(eraFilter);
    setLifeTheme("all");
    setTimeCutoff(2000);
  };

  const t = UI_STRINGS[lang];

  const degreeMap = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const e of visibleEdges) {
      counts[e.source] = (counts[e.source] ?? 0) + 1;
      counts[e.target] = (counts[e.target] ?? 0) + 1;
    }
    return counts;
  }, [visibleEdges]);

  const filtered = useMemo(
    () =>
      visibleNodes
        .filter(
          (n) =>
            n.yearNum <= timeCutoff &&
            (!eraFilter || n.era === eraFilter) &&
            isNodeInLifeTheme(n.id)
        )
        .slice()
        .sort((a, b) => a.yearNum - b.yearNum),
    [visibleNodes, timeCutoff, eraFilter, isNodeInLifeTheme]
  );

  return (
    <div
      style={{ paddingBottom: "calc(5.5rem + env(safe-area-inset-bottom))" }}
      className="flex h-full w-full flex-col overflow-y-auto px-4 pt-4 md:hidden"
    >
      {/* Compact Header & Search */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <div className="font-mono-num text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
            {filtered.length} / {visibleNodes.length} ·{" "}
            {lang === "ka" ? "ქრონოლოგიური ბილიკი" : "CHRONOLOGICAL TRAIL"}
          </div>
          <h1 className="font-display text-[22px] font-semibold text-[var(--text-primary)]">
            {t.brand}
          </h1>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLens("reading")}
            className="rounded-[6px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1.5 font-mono-num text-[11px] font-medium text-[var(--accent-bright)]"
          >
            {lang === "ka" ? "338k მუხლი" : "338k Refs"}
          </button>
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-[12px] text-[var(--text-secondary)]"
          >
            {t.searchShort}
          </button>
        </div>
      </div>

      {/* 5-Era Filter Pills */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {ERA_ORDER.map((era) => {
          const active = eraFilter === era;
          return (
            <button
              key={era}
              type="button"
              onClick={() => toggleEraFilter(era)}
              className={[
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition",
                active
                  ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]",
              ].join(" ")}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: eraColors[era] }}
              />
              {t.eras[era]}
            </button>
          );
        })}
      </div>

      {/* Life Theme & Time Scrubber */}
      <div className="mb-4 space-y-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
        <select
          aria-label={lang === "ka" ? "ადამიანური თემა" : "Human Life Theme"}
          value={lifeTheme}
          onChange={(e) => setLifeTheme(e.target.value)}
          className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-[12.5px] text-[var(--text-primary)]"
        >
          {KNOWLEDGE_GRAPH.lifeThemes.map((lt) => (
            <option key={lt.id} value={lt.id}>
              {lt[lang]}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2.5">
          <span className="font-mono-num w-20 shrink-0 text-[11px] text-[var(--accent-bright)]">
            ≤ {formatYear(timeCutoff, lang)}
          </span>
          <input
            type="range"
            min={-1400}
            max={2000}
            step={20}
            value={timeCutoff}
            onChange={(e) => setTimeCutoff(Number(e.target.value))}
            className="h-1 flex-1 accent-[var(--accent)]"
          />
        </div>
      </div>

      {/* Vertical Editorial Trail Cards or Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-center">
          <p className="text-[13.5px] font-medium text-[var(--text-primary)]">
            {lang === "ka"
              ? "ამ ფილტრებით კვანძები არ მოიძებნა"
              : "No nodes match the current filters"}
          </p>
          <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
            {lang === "ka"
              ? "გაასუფთავე ეპოქის, თემის ან დროის სლაიდერის ფილტრი."
              : "Clear the era, life theme, or chronological cutoff filter."}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 rounded-[6px] border border-[var(--border-strong)] bg-[var(--chrome-active-bg)] px-4 py-1.5 text-[12px] font-medium text-[var(--chrome-active-ink)]"
          >
            {lang === "ka" ? "ფილტრების გასუფთავება" : "Reset Filters"}
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => selectNode(node.id)}
              className="flex w-full items-start gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-left transition active:scale-[0.99]"
            >
              <span
                className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ background: eraColors[node.era] }}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-num text-[10.5px] text-[var(--text-muted)]">
                    {node.year} · {node.geo[lang]}
                  </span>
                  <span className="font-mono-num text-[10.5px] text-[var(--text-muted)]">
                    {degreeMap[node.id] ?? 0} {lang === "ka" ? "კავშირი" : "links"}
                  </span>
                </div>
                <div className="mt-0.5 text-[14.5px] font-semibold text-[var(--text-primary)]">
                  {node[lang].name}
                </div>
                <div className="mt-0.5 line-clamp-2 text-[12px] text-[var(--text-secondary)]">
                  {node[lang].subtitle}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

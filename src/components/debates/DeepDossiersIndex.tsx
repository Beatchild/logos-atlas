"use client";

import React, { useMemo, useState } from "react";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { resolveEdgeDossier } from "@/domain/edgeDossier";
import type { EdgeRelationType } from "@/domain/types";
import { useAtlas } from "@/state/AtlasContext";

const GEORGIAN_IDS = new Set([
  "st-nino",
  "grigol-khandzteli",
  "ioane-zosime",
  "giorgi-mtatsmindeli",
  "ephrem-mtsire",
  "arsen-ikaltoeli",
  "petritsi",
  "rustaveli",
  "mamardashvili",
]);

type DossierFilter = "all" | "georgian" | EdgeRelationType;

export function DeepDossiersIndex() {
  const { lang, eraColors, setLens, selectLink, selectNode } = useAtlas();
  const [filter, setFilter] = useState<DossierFilter>("all");

  const curatedEdges = useMemo(() => {
    return KNOWLEDGE_GRAPH.edges
      .filter((e) => Boolean(e.dossier))
      .filter((e) => {
        if (filter === "all") return true;
        if (filter === "georgian") return GEORGIAN_IDS.has(e.source) || GEORGIAN_IDS.has(e.target);
        return e.type === filter;
      });
  }, [filter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-1.5">
        {(
          [
            ["all", lang === "ka" ? "ყველა ღრმა დოსიე" : "All Deep Dossiers"],
            ["georgian", lang === "ka" ? "ქართული ხიდები" : "Georgian Bridges"],
            ["philosophy", lang === "ka" ? "ფილოსოფია" : "Philosophy"],
            ["patristic", lang === "ka" ? "წმინდა მამები" : "Church Fathers"],
            ["typology", lang === "ka" ? "ბიბლიური ტიპოლოგია" : "Typology"],
            ["tension", lang === "ka" ? "პოლემიკა" : "Polemics"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={[
              "cursor-pointer rounded-[6px] border px-3 py-1 text-[12px] font-medium transition",
              filter === key
                ? "border-[var(--border-strong)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]",
            ].join(" ")}
          >
            {label}
          </button>
        ))}
        <span className="ml-auto font-mono-num text-[11px] text-[var(--text-muted)]">
          {curatedEdges.length} {lang === "ka" ? "დოსიე" : "dossiers"}
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {curatedEdges.map((edge) => {
          const src = NODE_BY_ID[edge.source];
          const tgt = NODE_BY_ID[edge.target];
          if (!src || !tgt) return null;
          const dossier = resolveEdgeDossier(edge, src, tgt);

          return (
            <article
              key={edge.id}
              className="flex flex-col justify-between rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition hover:border-[var(--border-hover)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-num text-[10.5px] text-[var(--text-muted)]">
                  <span className="text-[var(--accent-bright)]">{dossier.bridgeTerm}</span>
                  <span className="uppercase">{edge.type}</span>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[15px] font-semibold text-[var(--text-primary)]">
                  <button
                    type="button"
                    onClick={() => {
                      setLens("atlas");
                      selectNode(src.id);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 hover:text-[var(--accent-bright)]"
                  >
                    <span className="is-dot h-2 w-2" style={{ background: eraColors[src.era] }} />
                    {src[lang].shortName}
                  </button>
                  <span className="text-[var(--text-muted)]">→</span>
                  <button
                    type="button"
                    onClick={() => {
                      setLens("atlas");
                      selectNode(tgt.id);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 hover:text-[var(--accent-bright)]"
                  >
                    <span className="is-dot h-2 w-2" style={{ background: eraColors[tgt.era] }} />
                    {tgt[lang].shortName}
                  </button>
                </div>

                <blockquote className="mt-3 rounded-[6px] border-l-2 border-[var(--accent)] bg-[var(--bg-canvas)] px-3 py-2 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                  {dossier.sourceQuote.original && (
                    <div className="font-serif-ed mb-0.5 text-[11.5px] italic text-[var(--accent-bright)]">
                      {dossier.sourceQuote.original}
                    </div>
                  )}
                  {dossier.sourceQuote[lang]}
                </blockquote>

                <p className="mt-2.5 line-clamp-3 text-[12.5px] leading-[1.65] text-[var(--text-primary)]">
                  {dossier.analysis[lang]}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3">
                <div className="flex flex-wrap gap-1">
                  {dossier.ideas[lang].slice(0, 2).map((idea, idx) => (
                    <span
                      key={idx}
                      className="rounded-[4px] bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[10.5px] text-[var(--text-secondary)]"
                    >
                      {idea}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectLink(edge.id);
                  }}
                  className="shrink-0 cursor-pointer font-mono-num text-[11px] font-medium text-[var(--accent-bright)] hover:underline"
                >
                  {lang === "ka" ? "სრული დოსიე →" : "Full Dossier →"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

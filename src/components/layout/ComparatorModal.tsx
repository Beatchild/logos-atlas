"use client";

import React, { useMemo, useState } from "react";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { CURATED_JOURNEYS } from "@/data/journeys";
import { resolveEdgeDossier } from "@/domain/edgeDossier";
import { computeShortestPath } from "@/domain/graph";
import { useAtlas } from "@/state/AtlasContext";

const COMPARE_PRESETS: Array<{ a: string; b: string; ka: string; en: string }> = [
  { a: "petritsi", b: "aquinas", ka: "პეტრიწი vs აქვინელი", en: "Petritsi vs. Aquinas" },
  { a: "john-damascus", b: "baudrillard", ka: "დამასკელი vs ბოდრიარი", en: "Damascus vs. Baudrillard" },
  { a: "evagrius", b: "mamardashvili", ka: "ევაგრე vs მამარდაშვილი", en: "Evagrius vs. Mamardashvili" },
  { a: "pascal", b: "turing", ka: "პასკალი vs ტიურინგი / AI", en: "Pascal vs. Turing / AI" },
];

export function ComparatorModal({ onClose }: { onClose: () => void }) {
  const { lang, canon, visibleNodes, visibleEdges, eraColors, setLens, setEngine, selectNode, runShortestPath } = useAtlas();
  const [tab, setTab] = useState<"compare" | "journeys">("compare");
  const [idA, setIdA] = useState<string>("john-damascus");
  const [idB, setIdB] = useState<string>("baudrillard");

  const nodeA = NODE_BY_ID[idA] ?? visibleNodes[0];
  const nodeB = NODE_BY_ID[idB] ?? visibleNodes[1];

  const directEdge = useMemo(() => {
    if (!nodeA || !nodeB) return null;
    return (
      visibleEdges.find(
        (e) =>
          (e.source === nodeA.id && e.target === nodeB.id) ||
          (e.source === nodeB.id && e.target === nodeA.id)
      ) ?? null
    );
  }, [nodeA, nodeB, visibleEdges]);

  const directDossier = useMemo(() => {
    if (!directEdge) return null;
    const s = NODE_BY_ID[directEdge.source];
    const t = NODE_BY_ID[directEdge.target];
    return s && t ? resolveEdgeDossier(directEdge, s, t) : null;
  }, [directEdge]);

  const shortestPath = useMemo(() => {
    if (!nodeA || !nodeB || nodeA.id === nodeB.id) return null;
    return computeShortestPath(KNOWLEDGE_GRAPH.nodes, KNOWLEDGE_GRAPH.edges, nodeA.id, nodeB.id, { canon });
  }, [nodeA, nodeB, canon]);

  const sharedNeighbors = useMemo(() => {
    if (!nodeA || !nodeB) return [];
    const nA = new Set<string>();
    for (const e of visibleEdges) {
      if (e.source === nodeA.id) nA.add(e.target);
      if (e.target === nodeA.id) nA.add(e.source);
    }
    const shared: string[] = [];
    for (const e of visibleEdges) {
      const peer = e.source === nodeB.id ? e.target : e.target === nodeB.id ? e.source : null;
      if (peer && nA.has(peer) && !shared.includes(peer)) {
        shared.push(peer);
      }
    }
    return shared.map((id) => NODE_BY_ID[id]).filter(Boolean);
  }, [nodeA, nodeB, visibleEdges]);

  const launchJourney = (nodes: string[]) => {
    setLens("atlas");
    setEngine("circos");
    if (nodes.length >= 2) {
      runShortestPath(nodes[0], nodes[nodes.length - 1]);
    }
    if (nodes[0]) selectNode(nodes[0]);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal flex max-h-[88vh] w-full max-w-[920px] flex-col overflow-hidden rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_24px_60px_rgba(20,19,17,0.22)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-[6px] bg-[var(--bg-elevated)] p-0.5">
              <button
                type="button"
                onClick={() => setTab("compare")}
                className={`cursor-pointer rounded-[5px] px-3 py-1 text-[12px] font-medium ${
                  tab === "compare"
                    ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(20,19,17,0.1)]"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                {lang === "ka" ? "შედარების მაგიდა" : "Side-by-Side Compare"}
              </button>
              <button
                type="button"
                onClick={() => setTab("journeys")}
                className={`cursor-pointer rounded-[5px] px-3 py-1 text-[12px] font-medium ${
                  tab === "journeys"
                    ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(20,19,17,0.1)]"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                {lang === "ka" ? "4 თემატური მარშრუტი" : "4 Curated Journeys"}
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[6px] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
          >
            ×
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-6">
          {tab === "journeys" ? (
            <div className="grid gap-4 md:grid-cols-2">
              {CURATED_JOURNEYS.map((j, idx) => (
                <div
                  key={j.id}
                  className="flex flex-col justify-between rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 transition hover:border-[var(--border-hover)]"
                >
                  <div>
                    <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
                      0{idx + 1} · {j.nodes.length} {lang === "ka" ? "სადგური" : "STOPS"}
                    </div>
                    <h3 className="font-display mt-1 text-[21px] font-semibold text-[var(--text-primary)]">
                      {j[lang].title}
                    </h3>
                    <p className="mt-1 text-[12.5px] text-[var(--text-secondary)]">
                      {j[lang].subtitle}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {j.nodes.map((nid) => {
                        const n = NODE_BY_ID[nid];
                        if (!n) return null;
                        return (
                          <span
                            key={nid}
                            className="inline-flex items-center gap-1 rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] text-[var(--text-primary)]"
                          >
                            <span
                              className="is-dot h-1.5 w-1.5"
                              style={{ background: eraColors[n.era] }}
                            />
                            {n[lang].shortName}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => launchJourney(j.nodes)}
                    className="mt-4 inline-flex h-[34px] cursor-pointer items-center justify-center rounded-[6px] bg-[var(--chrome-active-bg)] px-4 text-[12px] font-medium text-[var(--chrome-active-ink)] hover:opacity-90"
                  >
                    {lang === "ka" ? "გაშალე რუკაზე →" : "Launch on Map →"}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {/* Presets */}
              <div className="flex flex-wrap gap-1.5">
                {COMPARE_PRESETS.map((p) => (
                  <button
                    key={`${p.a}-${p.b}`}
                    type="button"
                    onClick={() => {
                      setIdA(p.a);
                      setIdB(p.b);
                    }}
                    className="cursor-pointer rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent-bright)]"
                  >
                    {p[lang]}
                  </button>
                ))}
              </div>

              {/* Dual Selectors */}
              <div className="grid gap-3 md:grid-cols-2">
                <select
                  aria-label="Thinker A"
                  value={idA}
                  onChange={(e) => setIdA(e.target.value)}
                  className="h-[38px] rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[13px] font-medium text-[var(--text-primary)]"
                >
                  {visibleNodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n[lang].name} ({n.year})
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Thinker B"
                  value={idB}
                  onChange={(e) => setIdB(e.target.value)}
                  className="h-[38px] rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[13px] font-medium text-[var(--text-primary)]"
                >
                  {visibleNodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n[lang].name} ({n.year})
                    </option>
                  ))}
                </select>
              </div>

              {/* Bridge / Shortest Path Banner */}
              {nodeA && nodeB && (
                <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
                      {lang === "ka" ? "დროითი მანძილი:" : "TIME SPAN:"}{" "}
                      {Math.abs(nodeB.yearNum - nodeA.yearNum)} {lang === "ka" ? "წელი" : "YRS"}
                      {directDossier ? ` · ${directDossier.bridgeTerm}` : ""}
                    </span>
                    {shortestPath && (
                      <button
                        type="button"
                        onClick={() => {
                          setLens("atlas");
                          runShortestPath(nodeA.id, nodeB.id);
                          onClose();
                        }}
                        className="cursor-pointer font-mono-num text-[11px] font-medium text-[var(--accent-bright)] hover:underline"
                      >
                        {lang === "ka" ? "მონიშნე გზა რუკაზე →" : "Trace Path on Map →"}
                      </button>
                    )}
                  </div>

                  {directDossier ? (
                    <p className="mt-2 text-[13px] leading-[1.65] text-[var(--text-primary)]">
                      {directDossier.analysis[lang]}
                    </p>
                  ) : shortestPath && shortestPath.length > 1 ? (
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[12px]">
                      {shortestPath.map((pid, i) => {
                        const pn = NODE_BY_ID[pid];
                        if (!pn) return null;
                        return (
                          <React.Fragment key={pid}>
                            <span className="rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-medium">
                              {pn[lang].shortName}
                            </span>
                            {i < shortestPath.length - 1 && <span className="text-[var(--text-muted)]">→</span>}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  ) : null}

                  {sharedNeighbors.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[var(--border-hairline)] pt-2.5 text-[11.5px]">
                      <span className="font-mono-num text-[10px] text-[var(--text-muted)] uppercase">
                        {lang === "ka" ? "საერთო ხიდები:" : "SHARED BRIDGES:"}
                      </span>
                      {sharedNeighbors.slice(0, 6).map((sn) => (
                        <button
                          key={sn.id}
                          type="button"
                          onClick={() => {
                            setLens("atlas");
                            selectNode(sn.id);
                            onClose();
                          }}
                          className="cursor-pointer rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          {sn[lang].shortName}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Side-by-Side Columns */}
              {nodeA && nodeB && (
                <div className="grid gap-4 md:grid-cols-2">
                  {[nodeA, nodeB].map((n) => (
                    <div
                      key={n.id}
                      className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
                    >
                      <div className="flex items-center gap-2 font-mono-num text-[10.5px] text-[var(--text-muted)]">
                        <span className="is-dot h-2 w-2" style={{ background: eraColors[n.era] }} />
                        <span>{n.year}</span>
                        <span>·</span>
                        <span>{n.geo[lang]}</span>
                      </div>
                      <h3 className="font-display mt-1 text-[22px] font-semibold text-[var(--text-primary)]">
                        {n[lang].name}
                      </h3>
                      {n.original && (
                        <div className="font-serif-ed mt-1 text-[12px] italic text-[var(--accent-bright)]">
                          {n.original}
                        </div>
                      )}
                      <p className="mt-2.5 text-[13px] leading-[1.65] text-[var(--text-primary)]">
                        {n[lang].essence}
                      </p>
                      <div className="mt-3 space-y-2 border-t border-[var(--border-hairline)] pt-2.5 text-[12px] text-[var(--text-secondary)]">
                        <div>
                          <span className="font-mono-num text-[10px] text-[var(--text-muted)] uppercase">
                            {lang === "ka" ? "ტრადიცია: " : "Tradition: "}
                          </span>
                          {n[lang].tradition}
                        </div>
                        <div>
                          <span className="font-mono-num text-[10px] text-[var(--text-muted)] uppercase">
                            {lang === "ka" ? "ფილოსოფია: " : "Philosophy: "}
                          </span>
                          {n[lang].secular}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { UI_STRINGS } from "@/data/ui-strings";
import { useAtlas } from "@/state/AtlasContext";
import { ChurchRiverTree } from "./ChurchRiverTree";
import { DesertPsychologyBridge } from "./DesertPsychologyBridge";
import { CosmologyEvolution } from "./CosmologyEvolution";
import { DeepDossiersIndex } from "./DeepDossiersIndex";
import { ScrollytellingView } from "./ScrollytellingView";

type SubTab = "debates" | "dossiers" | "scrolly" | "river" | "psychology" | "cosmology" | "concepts" | "essays";

export function DebatesAndEssaysView() {
  const { lang, eraColors, setLens, selectNode } = useAtlas();
  const t = UI_STRINGS[lang];
  const [subTab, setSubTab] = useState<SubTab>("debates");
  const [openEssayId, setOpenEssayId] = useState<string>(KNOWLEDGE_GRAPH.essays[0]?.id ?? "");

  const jumpToNode = (nodeId: string) => {
    setLens("atlas");
    selectNode(nodeId);
  };

  return (
    <div className="h-full w-full flex-1 overflow-y-auto px-5 py-7 pb-24 md:px-10 md:py-9">
      <div className="mx-auto max-w-[1060px]">
        {/* Editorial Header */}
        <div className="mb-7 flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-6 md:flex-row md:items-end">
          <div>
            <div className="font-mono-num text-[11px] tracking-[0.12em] text-[var(--accent-bright)] uppercase">
              {lang === "ka"
                ? `${KNOWLEDGE_GRAPH.debates.length} დიდი პოლემიკა · ღრმა კავშირების დოსიეები · ცნებები · ესეები`
                : `${KNOWLEDGE_GRAPH.debates.length} GREAT DEBATES · DEEP CONNECTION DOSSIERS · CONCEPTS · ESSAYS`}
            </div>
            <h1 className="font-display mt-1 text-[34px] leading-[1.1] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[40px]">
              {t.lenses.debates}
            </h1>
          </div>

          <div className="inline-flex flex-wrap gap-1 self-start rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
            {(
              [
                ["debates", lang === "ka" ? `დებატები (${KNOWLEDGE_GRAPH.debates.length})` : `Debates (${KNOWLEDGE_GRAPH.debates.length})`],
                ["dossiers", lang === "ka" ? "კავშირების დოსიეები" : "Deep Dossiers"],
                ["scrolly", lang === "ka" ? "Scrollytelling" : "Scrollytelling"],
                ["river", lang === "ka" ? "2000 წლის მდინარე" : "2,000-Year River"],
                ["psychology", lang === "ka" ? "უდაბნო ↔ ფსიქოლოგია" : "Desert ↔ Psych"],
                ["cosmology", lang === "ka" ? "კოსმოლოგია და მეცნიერება" : "Cosmology & Science"],
                ["concepts", lang === "ka" ? "ცნებები (6)" : "Concepts (6)"],
                ["essays", lang === "ka" ? "ესეები (3)" : "Essays (3)"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSubTab(key)}
                className={[
                  "whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] font-medium transition",
                  subTab === key
                    ? "bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                ].join(" ")}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Curated Deep Connection Dossiers Library */}
        {subTab === "dossiers" && <DeepDossiersIndex />}

        {/* The Pudding-Inspired Interactive Visual Scrollytelling */}
        {subTab === "scrolly" && <ScrollytellingView />}

        {/* 13 Great Historical & Contemporary Debates */}
        {subTab === "debates" && (
          <div className="space-y-5">
            {KNOWLEDGE_GRAPH.debates.map((d) => {
              const loc = d[lang];
              return (
                <article
                  key={d.id}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition hover:border-[var(--border-hover)] md:p-6"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono-num text-[11px] text-[var(--accent-bright)]">
                        {d.year}
                      </span>
                      <h2 className="font-display mt-0.5 text-[23px] font-semibold text-[var(--text-primary)]">
                        {loc.title}
                      </h2>
                      <p className="text-[12.5px] text-[var(--text-secondary)]">{loc.subtitle}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {d.participants.map((pid) => {
                        const node = NODE_BY_ID[pid];
                        if (!node) return null;
                        return (
                          <button
                            key={pid}
                            type="button"
                            onClick={() => jumpToNode(pid)}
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

                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                      <div className="font-mono-num text-[10.5px] tracking-[0.06em] text-[var(--era-patristic)] uppercase">
                        {loc.sideA.name}
                      </div>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                        {loc.sideA.thesis}
                      </p>
                      <div className="mt-2 font-mono-num text-[11px] text-[var(--text-muted)]">
                        {loc.sideA.root}
                      </div>
                    </div>

                    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                      <div className="font-mono-num text-[10.5px] tracking-[0.06em] text-[var(--era-nt)] uppercase">
                        {loc.sideB.name}
                      </div>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                        {loc.sideB.thesis}
                      </p>
                      <div className="mt-2 font-mono-num text-[11px] text-[var(--text-muted)]">
                        {loc.sideB.root}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3.5 border-t border-[var(--border-hairline)] pt-3 text-[12.5px] text-[var(--text-secondary)]">
                    <strong className="font-medium text-[var(--text-primary)]">
                      {lang === "ka" ? "მემკვიდრეობა:" : "Legacy:"}
                    </strong>{" "}
                    {loc.legacy}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* 2,000-Year Ecumenical Councils & Denominations Tree */}
        {subTab === "river" && <ChurchRiverTree />}

        {/* Desert Fathers <-> Modern Psychology Mirror */}
        {subTab === "psychology" && <DesertPsychologyBridge />}

        {/* Science & Evolution of Cosmologies */}
        {subTab === "cosmology" && <CosmologyEvolution />}

        {/* 6 Concept Biographies */}
        {subTab === "concepts" && (
          <div className="grid gap-5 md:grid-cols-2">
            {KNOWLEDGE_GRAPH.concepts.map((c) => {
              const loc = c[lang];
              return (
                <article
                  key={c.id}
                  className="flex flex-col rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
                >
                  <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                    <h2 className="font-display text-[24px] font-semibold text-[var(--text-primary)]">
                      {loc.title}
                    </h2>
                    <span className="font-serif-ed text-[13px] text-[var(--accent-bright)]">
                      {c.term}
                    </span>
                  </div>

                  <ol className="relative ml-2 space-y-3 border-l border-[var(--border-hairline)] pl-4">
                    {loc.stages.map((st, idx) => (
                      <li key={idx} className="relative">
                        <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-[var(--accent)]" />
                        <div className="font-mono-num text-[10.5px] text-[var(--text-muted)] uppercase">
                          {st.era}
                        </div>
                        <p className="mt-0.5 text-[13px] leading-relaxed text-[var(--text-primary)]">
                          {st.text}
                        </p>
                      </li>
                    ))}
                  </ol>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {c.relatedNodes.map((nid) => {
                      const node = NODE_BY_ID[nid];
                      if (!node) return null;
                      return (
                        <button
                          key={nid}
                          type="button"
                          onClick={() => jumpToNode(nid)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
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
                </article>
              );
            })}
          </div>
        )}

        {/* 3 Visual Essays (Curated Interactive Narratives) */}
        {subTab === "essays" && (
          <div className="grid gap-6 lg:grid-cols-[290px_1fr]">
            <div className="space-y-2.5">
              {KNOWLEDGE_GRAPH.essays.map((essay) => {
                const active = essay.id === openEssayId;
                return (
                  <button
                    key={essay.id}
                    type="button"
                    onClick={() => setOpenEssayId(essay.id)}
                    className={[
                      "w-full rounded-xl border p-4 text-left transition",
                      active
                        ? "border-[var(--accent-border)] bg-[var(--bg-elevated)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-hover)]",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between font-mono-num text-[10.5px] text-[var(--text-muted)]">
                      <span style={{ color: eraColors[essay.era] }}>{t.eras[essay.era]}</span>
                      <span>{essay.readTime}</span>
                    </div>
                    <div className="font-display mt-1 text-[19px] leading-snug font-semibold text-[var(--text-primary)]">
                      {essay[lang].title}
                    </div>
                    <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
                      {essay[lang].subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {(() => {
              const essay =
                KNOWLEDGE_GRAPH.essays.find((e) => e.id === openEssayId) ??
                KNOWLEDGE_GRAPH.essays[0];
              if (!essay) return null;
              return (
                <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 md:p-8">
                  <div className="mb-2 flex items-center gap-2 font-mono-num text-[11px]">
                    <span style={{ color: eraColors[essay.era] }}>{t.eras[essay.era]}</span>
                    <span className="text-[var(--text-muted)]">· {essay.readTime}</span>
                  </div>
                  <h2 className="font-display text-[30px] leading-[1.15] font-semibold text-[var(--text-primary)]">
                    {essay[lang].title}
                  </h2>
                  <p className="mt-2 text-[14px] text-[var(--text-secondary)]">
                    {essay[lang].subtitle}
                  </p>

                  <div className="mt-6 space-y-6">
                    {essay[lang].sections.map((sec, idx) => {
                      const focusNode = sec.focusNodeId ? NODE_BY_ID[sec.focusNodeId] : null;
                      return (
                        <section
                          key={idx}
                          className="border-t border-[var(--border-hairline)] pt-5"
                        >
                          <h3 className="font-display text-[21px] font-semibold text-[var(--text-primary)]">
                            {sec.heading}
                          </h3>
                          <p className="font-serif-ed mt-2 text-[15.5px] leading-[1.75] text-[var(--text-primary)]">
                            {sec.body}
                          </p>
                          {focusNode && (
                            <button
                              type="button"
                              onClick={() => jumpToNode(focusNode.id)}
                              className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[12px] font-medium text-[var(--accent-bright)] transition hover:opacity-90"
                            >
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ background: eraColors[focusNode.era] }}
                              />
                              {lang === "ka" ? "ნახე ატლასზე:" : "Inspect on Atlas:"}{" "}
                              {focusNode[lang].name} →
                            </button>
                          )}
                        </section>
                      );
                    })}
                  </div>
                </article>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
}

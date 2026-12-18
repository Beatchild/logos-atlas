"use client";

import React, { useMemo, useState } from "react";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { useAtlas } from "@/state/AtlasContext";
import {
  CONCEPT_DNA_THREADS,
  FEATURED_INFLUENCE_PAIRS,
  buildConceptGraphLayout,
  findInfluenceChain,
} from "@/domain/conceptDna";

export function ConceptDnaGraphStudio() {
  const { lang, eraColors, setLens, selectNode } = useAtlas();
  const [mode, setMode] = useState<"dna" | "path">("dna");
  const [activeThreadId, setActiveThreadId] = useState<string>(CONCEPT_DNA_THREADS[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(CONCEPT_DNA_THREADS[0].nodeIds[0]);

  const [startId, setStartId] = useState<string>("plato");
  const [endId, setEndId] = useState<string>("rustaveli");

  const sortedNodes = useMemo(
    () => [...KNOWLEDGE_GRAPH.nodes].sort((a, b) => a.yearNum - b.yearNum),
    []
  );

  const activeThread = useMemo(
    () => CONCEPT_DNA_THREADS.find((t) => t.id === activeThreadId) ?? CONCEPT_DNA_THREADS[0],
    [activeThreadId]
  );

  const dnaLayout = useMemo(
    () => buildConceptGraphLayout(activeThread.nodeIds, 960, 340),
    [activeThread]
  );

  const influenceChain = useMemo(
    () => findInfluenceChain(startId, endId),
    [startId, endId]
  );

  const pathLayout = useMemo(
    () =>
      buildConceptGraphLayout(
        influenceChain.steps.map((s) => s.node.id),
        960,
        300
      ),
    [influenceChain]
  );

  const inspectedNode =
    NODE_BY_ID[selectedNodeId] ??
    (mode === "dna" ? dnaLayout.nodes[0]?.node : influenceChain.steps[0]?.node) ??
    null;

  const handleOpenInAtlas = (nodeId: string) => {
    setLens("atlas");
    selectNode(nodeId);
  };

  return (
    <section
      id="debates-concept-dna"
      className="scroll-mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
    >
      {/* Header + Mode Switch */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent)]">
            {lang === "ka"
              ? "იდეების დნმ · ცოცხალი სემანტიკური გრაფი · 3,500-წლიანი კავშირები"
              : "CONCEPT DNA · SEMANTIC KNOWLEDGE GRAPH · 3,500-YEAR LINEAGE"}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[26px]">
            {lang === "ka"
              ? "იდეების გენეალოგია და გავლენის ჯაჭვის მაძიებელი"
              : "Concept Genealogy & Influence Path Finder"}
          </h2>
          <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "გაჰყევი 8 დიდ იდეას ათასწლეულებში ან აირჩიე ნებისმიერი ორი მოაზროვნე და იპოვე მათ შორის უმოკლესი ინტელექტუალური ხიდი."
              : "Trace 8 foundational ideas across 3,500 years, or select any two thinkers to discover the shortest intellectual bridge between them."}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode("dna")}
            className={`btn-ed-chip ${
              mode === "dna"
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : ""
            }`}
          >
            {lang === "ka" ? "8 იდეის დნმ" : "8 Concept Threads"}
          </button>
          <button
            type="button"
            onClick={() => setMode("path")}
            className={`btn-ed-chip ${
              mode === "path"
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : ""
            }`}
          >
            {lang === "ka" ? "გავლენის ჯაჭვი (A → B)" : "Influence Path (A → B)"}
          </button>
        </div>
      </div>

      {/* MODE 1: CONCEPT DNA THREADS */}
      {mode === "dna" && (
        <div className="mt-4 space-y-4">
          {/* 8 Thread Pills */}
          <div className="flex flex-wrap gap-1.5">
            {CONCEPT_DNA_THREADS.map((thread) => {
              const active = thread.id === activeThread.id;
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => {
                    setActiveThreadId(thread.id);
                    setSelectedNodeId(thread.nodeIds[0]);
                  }}
                  className={`btn-ed-chip text-[12px] ${
                    active
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : ""
                  }`}
                >
                  {lang === "ka" ? thread.titleKa : thread.titleEn}
                </button>
              );
            })}
          </div>

          {/* Active Thread Summary Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-3">
            <div>
              <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                {lang === "ka" ? activeThread.titleKa : activeThread.titleEn}
              </div>
              <p className="mt-0.5 text-[12.5px] text-[var(--text-secondary)]">
                {lang === "ka" ? activeThread.subtitleKa : activeThread.subtitleEn}
              </p>
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
              <span>{activeThread.spanLabel}</span>
              <span>·</span>
              <span className="tabular-nums text-[var(--accent)]">
                {dnaLayout.nodes.length} {lang === "ka" ? "კვანძი" : "nodes"} · {dnaLayout.edges.length}{" "}
                {lang === "ka" ? "კავშირი" : "links"}
              </span>
            </div>
          </div>

          {/* Interactive SVG Graph */}
          <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
            <svg
              viewBox="0 0 960 340"
              className="h-[280px] w-full min-w-[680px] select-none md:h-[320px]"
              role="img"
              aria-label={lang === "ka" ? activeThread.titleKa : activeThread.titleEn}
            >
              {/* Subtle horizontal timeline axis */}
              <line
                x1="48"
                y1="170"
                x2="912"
                y2="170"
                stroke="var(--border-hairline)"
                strokeDasharray="3 5"
              />

              {/* Curved Edges */}
              {dnaLayout.edges.map((le, idx) => {
                const midX = (le.from.x + le.to.x) / 2;
                const curveLift = le.isThreadLink ? -26 : -62;
                const midY = (le.from.y + le.to.y) / 2 + curveLift;
                const d = `M ${le.from.x} ${le.from.y} Q ${midX} ${midY} ${le.to.x} ${le.to.y}`;
                const touchesSelected =
                  inspectedNode &&
                  (le.from.node.id === inspectedNode.id || le.to.node.id === inspectedNode.id);
                return (
                  <path
                    key={`${le.from.node.id}-${le.to.node.id}-${idx}`}
                    d={d}
                    fill="none"
                    stroke={
                      touchesSelected || le.isThreadLink
                        ? "var(--accent)"
                        : "var(--text-muted)"
                    }
                    strokeWidth={touchesSelected ? 2.4 : le.isThreadLink ? 1.8 : 1.1}
                    strokeOpacity={touchesSelected ? 0.95 : le.isThreadLink ? 0.55 : 0.25}
                    strokeDasharray={le.isThreadLink ? undefined : "4 4"}
                  />
                );
              })}

              {/* Interactive Nodes */}
              {dnaLayout.nodes.map((ln) => {
                const isSelected = inspectedNode?.id === ln.node.id;
                const eraColor = eraColors[ln.node.era] ?? "var(--accent)";
                const label = ln.node[lang].shortName || ln.node[lang].name;
                const labelY = ln.y < 170 ? ln.y - 22 : ln.y + 30;
                const yearY = ln.y < 170 ? ln.y - 36 : ln.y + 44;

                return (
                  <g
                    key={ln.node.id}
                    onClick={() => setSelectedNodeId(ln.node.id)}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <circle
                        cx={ln.x}
                        cy={ln.y}
                        r={19}
                        fill="var(--accent-soft)"
                        stroke="var(--accent)"
                        strokeWidth={1.5}
                      />
                    )}
                    <circle
                      cx={ln.x}
                      cy={ln.y}
                      r={isSelected ? 11 : 8.5}
                      fill="var(--bg-surface)"
                      stroke={isSelected ? "var(--accent)" : eraColor}
                      strokeWidth={isSelected ? 2.6 : 2}
                    />
                    <circle
                      cx={ln.x}
                      cy={ln.y}
                      r={3.2}
                      fill={isSelected ? "var(--accent)" : eraColor}
                    />
                    <text
                      x={ln.x}
                      y={labelY}
                      textAnchor="middle"
                      fontSize={isSelected ? "11.5" : "10.5"}
                      fontWeight={isSelected ? "600" : "500"}
                      fill={isSelected ? "var(--text-primary)" : "var(--text-secondary)"}
                    >
                      {label.length > 18 ? `${label.slice(0, 17)}…` : label}
                    </text>
                    <text
                      x={ln.x}
                      y={yearY}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="monospace"
                      fill="var(--text-muted)"
                    >
                      {ln.node.year}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}

      {/* MODE 2: SHORTEST INFLUENCE PATH FINDER */}
      {mode === "path" && (
        <div className="mt-4 space-y-4">
          {/* Controls */}
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-[1fr_auto_1fr]">
            <select
              value={startId}
              onChange={(e) => {
                setStartId(e.target.value);
                setSelectedNodeId(e.target.value);
              }}
              aria-label={lang === "ka" ? "საწყისი კვანძი" : "Start node"}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-[13px] text-[var(--text-primary)] focus:border-[var(--accent-border)] focus:outline-none"
            >
              {sortedNodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n[lang].name} ({n.year})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => {
                setStartId(endId);
                setEndId(startId);
              }}
              className="btn-ed-secondary px-4"
              title={lang === "ka" ? "მიმართულების შეცვლა" : "Swap"}
            >
              ⇄
            </button>

            <select
              value={endId}
              onChange={(e) => {
                setEndId(e.target.value);
                setSelectedNodeId(e.target.value);
              }}
              aria-label={lang === "ka" ? "საბოლოო კვანძი" : "End node"}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-[13px] text-[var(--text-primary)] focus:border-[var(--accent-border)] focus:outline-none"
            >
              {sortedNodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n[lang].name} ({n.year})
                </option>
              ))}
            </select>
          </div>

          {/* 6 Featured Pairs */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {lang === "ka" ? "მაგალითები:" : "Examples:"}
            </span>
            {FEATURED_INFLUENCE_PAIRS.map((p) => {
              const active = startId === p.startId && endId === p.endId;
              return (
                <button
                  key={`${p.startId}-${p.endId}`}
                  type="button"
                  onClick={() => {
                    setStartId(p.startId);
                    setEndId(p.endId);
                    setSelectedNodeId(p.startId);
                  }}
                  className={`btn-ed-chip text-[11.5px] ${
                    active
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : ""
                  }`}
                >
                  {lang === "ka" ? p.labelKa : p.labelEn}
                </button>
              );
            })}
          </div>

          {!influenceChain.found ? (
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-6 text-center text-[13px] text-[var(--text-secondary)]">
              {lang === "ka"
                ? "ამ ორ კვანძს შორის პირდაპირი ბილიკი ვერ მოიძებნა — სცადე სხვა წყვილი."
                : "No direct path found between these two nodes — try another pair."}
            </div>
          ) : (
            <>
              {/* Summary Metrics */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2.5 font-mono text-[11.5px]">
                <span className="text-[var(--text-primary)]">
                  {lang === "ka"
                    ? `ნაპოვნია უმოკლესი ჯაჭვი: ${influenceChain.hops} ნაბიჯი (${influenceChain.steps.length} კვანძი)`
                    : `Shortest chain found: ${influenceChain.hops} hops (${influenceChain.steps.length} nodes)`}
                </span>
                <span className="tabular-nums text-[var(--accent)]">
                  Δ {influenceChain.yearSpan.toLocaleString()} {lang === "ka" ? "წელი" : "years"}
                </span>
              </div>

              {/* Path SVG */}
              <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
                <svg
                  viewBox="0 0 960 300"
                  className="h-[220px] w-full min-w-[600px] select-none"
                  role="img"
                  aria-label="Shortest Influence Chain"
                >
                  {pathLayout.edges
                    .filter((e) => e.isThreadLink)
                    .map((le, idx) => {
                      const midX = (le.from.x + le.to.x) / 2;
                      const midY = (le.from.y + le.to.y) / 2 - 28;
                      return (
                        <path
                          key={`p-edge-${idx}`}
                          d={`M ${le.from.x} ${le.from.y} Q ${midX} ${midY} ${le.to.x} ${le.to.y}`}
                          fill="none"
                          stroke="var(--accent)"
                          strokeWidth={2.2}
                          strokeOpacity={0.8}
                        />
                      );
                    })}
                  {pathLayout.nodes.map((ln) => {
                    const isSelected = inspectedNode?.id === ln.node.id;
                    const eraColor = eraColors[ln.node.era] ?? "var(--accent)";
                    const label = ln.node[lang].shortName || ln.node[lang].name;
                    const labelY = ln.y < 150 ? ln.y - 22 : ln.y + 30;
                    const yearY = ln.y < 150 ? ln.y - 36 : ln.y + 44;
                    return (
                      <g
                        key={ln.node.id}
                        onClick={() => setSelectedNodeId(ln.node.id)}
                        className="cursor-pointer"
                      >
                        {isSelected && (
                          <circle
                            cx={ln.x}
                            cy={ln.y}
                            r={19}
                            fill="var(--accent-soft)"
                            stroke="var(--accent)"
                            strokeWidth={1.5}
                          />
                        )}
                        <circle
                          cx={ln.x}
                          cy={ln.y}
                          r={10.5}
                          fill="var(--bg-surface)"
                          stroke={isSelected ? "var(--accent)" : eraColor}
                          strokeWidth={2.4}
                        />
                        <text
                          x={ln.x}
                          y={ln.y + 3.5}
                          textAnchor="middle"
                          fontSize="9.5"
                          fontFamily="monospace"
                          fontWeight="700"
                          fill="var(--text-primary)"
                        >
                          {ln.index + 1}
                        </text>
                        <text
                          x={ln.x}
                          y={labelY}
                          textAnchor="middle"
                          fontSize="11.5"
                          fontWeight="600"
                          fill="var(--text-primary)"
                        >
                          {label.length > 20 ? `${label.slice(0, 19)}…` : label}
                        </text>
                        <text
                          x={ln.x}
                          y={yearY}
                          textAnchor="middle"
                          fontSize="9.5"
                          fontFamily="monospace"
                          fill="var(--text-muted)"
                        >
                          {ln.node.year}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Step-by-step Chain Explanation */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {influenceChain.steps.map((step, i) => (
                  <button
                    key={step.node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(step.node.id)}
                    className={`rounded-xl border p-3.5 text-left transition-colors ${
                      inspectedNode?.id === step.node.id
                        ? "border-[var(--accent-border)] bg-[var(--accent-soft)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-border)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                      <span className="font-semibold text-[var(--accent)]">
                        #{i + 1} · {step.node.year}
                      </span>
                      {step.edgeFromPrev && (
                        <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[9.5px] uppercase text-[var(--text-muted)]">
                          {step.edgeFromPrev.type}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-[14px] font-semibold text-[var(--text-primary)]">
                      {step.node[lang].name}
                    </div>
                    <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                      {step.edgeFromPrev?.[lang] ?? step.node[lang].essence}
                    </p>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Inspected Node Footer Card */}
      {inspectedNode && (
        <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--accent)]">
              <span>{inspectedNode.year}</span>
              <span>·</span>
              <span>{inspectedNode.era}</span>
            </div>
            <div className="mt-0.5 text-[16px] font-semibold text-[var(--text-primary)]">
              {inspectedNode[lang].name}
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
              {inspectedNode[lang].essence}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleOpenInAtlas(inspectedNode.id)}
            className="btn-ed-primary shrink-0 self-start sm:self-center"
          >
            {lang === "ka" ? "გახსნა ატლასში →" : "Open in Atlas →"}
          </button>
        </div>
      )}
    </section>
  );
}

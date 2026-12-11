"use client";

import React, { useMemo, useState } from "react";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { useAtlas } from "@/state/AtlasContext";
import { BeginnerThesesSection } from "@/components/simple/BeginnerThesesSection";

export function ConceptsGlossaryModal({
  onClose,
  initialTab = "theses",
}: {
  onClose: () => void;
  initialTab?: "theses" | "concepts";
}) {
  const { lang, eraColors, setLens, setSimpleMode, selectNode } = useAtlas();
  const [tab, setTab] = useState<"theses" | "concepts">(initialTab);
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string>(KNOWLEDGE_GRAPH.concepts[0]?.id ?? "logos");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return KNOWLEDGE_GRAPH.concepts;
    return KNOWLEDGE_GRAPH.concepts.filter(
      (c) =>
        c.term.toLowerCase().includes(q) ||
        c.ka.title.toLowerCase().includes(q) ||
        c.en.title.toLowerCase().includes(q) ||
        c.ka.stages.some((s) => s.text.toLowerCase().includes(q)) ||
        c.en.stages.some((s) => s.text.toLowerCase().includes(q))
    );
  }, [query]);

  const active =
    filtered.find((c) => c.id === activeId) ?? filtered[0] ?? KNOWLEDGE_GRAPH.concepts[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal flex max-h-[88vh] w-full max-w-[980px] flex-col overflow-hidden rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
      >
        {/* Header with 2-Tab Switch: 12 Beginner Theses vs 16 Core Concepts */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-6 py-4">
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setTab("theses")}
              className={`cursor-pointer border-b-[1.5px] pb-1 text-[14px] transition ${
                tab === "theses"
                  ? "border-[var(--accent)] font-semibold text-[var(--text-primary)]"
                  : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {lang === "ka" ? "12 მთავარი თეზისი · დამწყებთათვის" : "12 Core Theses · Beginners"}
            </button>
            <button
              type="button"
              onClick={() => setTab("concepts")}
              className={`cursor-pointer border-b-[1.5px] pb-1 text-[14px] transition ${
                tab === "concepts"
                  ? "border-[var(--accent)] font-semibold text-[var(--text-primary)]"
                  : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {lang === "ka"
                ? `16 ფუნდამენტური ცნება (${KNOWLEDGE_GRAPH.concepts.length})`
                : `16 Core Concepts (${KNOWLEDGE_GRAPH.concepts.length})`}
            </button>
          </div>
          <div className="flex items-center gap-2">
            {tab === "concepts" && (
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === "ka" ? "მოძებნე იდეა..." : "Filter concepts..."}
                className="h-[32px] w-[190px] rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="btn-outline h-8 w-8 p-0 text-[15px]"
            >
              ×
            </button>
          </div>
        </div>

        {/* Body: Either 12 Beginner Theses OR 16 Concept Biographies */}
        {tab === "theses" ? (
          <div className="min-h-0 flex-1 overflow-y-auto bg-[var(--bg-canvas)] p-6">
            <BeginnerThesesSection compact onJumpNode={onClose} />
          </div>
        ) : (
        <div className="grid min-h-0 flex-1 md:grid-cols-[0.42fr_0.58fr]">
          {/* Left Index */}
          <div className="overflow-y-auto border-b border-[var(--border-hairline)] md:border-r md:border-b-0">
            {filtered.map((c) => {
              const selected = active?.id === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveId(c.id)}
                  className={`block w-full cursor-pointer border-b border-[var(--border-hairline)] px-5 py-3 text-left transition ${
                    selected
                      ? "bg-[var(--bg-canvas)]"
                      : "hover:bg-[var(--bg-canvas)]/60"
                  }`}
                >
                  <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                    {c.term}
                  </div>
                  <div
                    className={`mt-0.5 text-[13.5px] leading-snug ${
                      selected ? "font-semibold text-[var(--text-primary)]" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {c[lang].title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Explanation Detail */}
          {active && (
            <div key={active.id} className="anim-drawer-reveal overflow-y-auto p-6">
              <div className="font-mono-num text-[11px] text-[var(--accent-bright)]">
                {active.term}
              </div>
              <h3 className="font-display mt-1 text-[24px] leading-tight font-semibold text-[var(--text-primary)]">
                {active[lang].title}
              </h3>

              <ol className="mt-5 space-y-4 border-l border-[var(--border-hairline)] pl-4">
                {active[lang].stages.map((st, idx) => (
                  <li key={idx}>
                    <div className="font-mono-num text-[10.5px] font-semibold text-[var(--text-muted)] uppercase">
                      0{idx + 1} · {st.era}
                    </div>
                    <p className="mt-1 text-[13.5px] leading-[1.68] text-[var(--text-primary)]">
                      {st.text}
                    </p>
                  </li>
                ))}
              </ol>

              {/* Related Nodes */}
              <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
                <div className="mb-2 font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  {lang === "ka" ? "დაკავშირებული კვანძები ატლასში" : "RELATED NODES IN ATLAS"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {active.relatedNodes.map((nid) => {
                    const n = NODE_BY_ID[nid];
                    if (!n) return null;
                    return (
                      <button
                        key={nid}
                        type="button"
                        onClick={() => {
                          setSimpleMode(false);
                          setLens("atlas");
                          selectNode(nid);
                          onClose();
                        }}
                        className="btn-outline h-[28px] gap-1.5 bg-[var(--bg-canvas)] px-2.5 text-[12px]"
                      >
                        <span className="is-dot h-2 w-2" style={{ background: eraColors[n.era] }} />
                        {n[lang].shortName} →
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
        )}
      </div>
    </div>
  );
}

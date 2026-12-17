"use client";

import React, { useState } from "react";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { BIBLE_77_BOOKS } from "@/data/knowledge/bible-77-passports";
import { CHRISTIAN_GLOSSARY, ECUMENICAL_COUNCILS } from "@/data/knowledge/christian-grand-expansion";
import type { ResearcherAnswer } from "@/domain/atlasResearcher";
import { useAtlas } from "@/state/AtlasContext";

const SUGGESTED_PROMPTS = {
  ka: [
    "რა კავშირია პლატონსა და იოანე პეტრიწს შორის?",
    "რას ნიშნავს აკედია და ევაგრე პონტოელი?",
    "არსენ იყალთოელი და გელათი",
    "JHN.1.1 ლოგოსი და დაბადება",
  ],
  en: [
    "How do Plato and Ioane Petritsi connect?",
    "What is Acedia in Evagrius of Pontus?",
    "Arsen of Ikalto and Gelati Academy",
    "JHN.1.1 Logos and Genesis",
  ],
};

export function AskAtlasModal() {
  const { lang, canon, askOpen, setAskOpen, setLens, selectNode } = useAtlas();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState<ResearcherAnswer | null>(null);

  if (!askOpen) return null;

  const runQuery = async (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setQuery(trimmed);
    setLoading(true);
    const buildGroundedLocal = (): ResearcherAnswer => {
      const tokens = trimmed
        .toLowerCase()
        .split(/[\s,?.!—\-:()„“"']+/)
        .filter((tok) => tok.length >= 3);

      const scoreText = (haystack: string) => {
        const lower = haystack.toLowerCase();
        let score = 0;
        if (lower.includes(trimmed.toLowerCase())) score += 8;
        for (const tok of tokens) {
          if (lower.includes(tok)) score += 2;
        }
        return score;
      };

      const scoredNodes = KNOWLEDGE_GRAPH.nodes
        .map((n) => ({
          node: n,
          score: scoreText(
            `${n.ka.name} ${n.en.name} ${n.ka.subtitle} ${n.en.subtitle} ${n.ka.essence} ${n.en.essence} ${n.original ?? ""}`
          ),
        }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);

      const matchedIds = new Set(scoredNodes.map((x) => x.node.id));
      const matchedConnections = KNOWLEDGE_GRAPH.edges
        .filter((e) => matchedIds.has(e.source) || matchedIds.has(e.target))
        .slice(0, 4)
        .map((e) => ({
          from: NODE_BY_ID[e.source]?.[lang].shortName ?? e.source,
          to: NODE_BY_ID[e.target]?.[lang].shortName ?? e.target,
          text: e[lang],
        }));

      const extraNotes: string[] = [];
      for (const g of CHRISTIAN_GLOSSARY) {
        if (scoreText(`${g.ka.term} ${g.en.term} ${g.original} ${g.ka.plain} ${g.en.plain}`) >= 2) {
          extraNotes.push(`${g[lang].term} (${g.original}): ${g[lang].plain}`);
          if (extraNotes.length >= 2) break;
        }
      }
      for (const c of ECUMENICAL_COUNCILS) {
        if (scoreText(`${c.ka.name} ${c.en.name} ${c.ka.question} ${c.en.question} ${c.ka.decision}`) >= 2) {
          extraNotes.push(`${c[lang].name} (${c.year}): ${c[lang].decision}`);
          if (extraNotes.length >= 3) break;
        }
      }
      for (const b of BIBLE_77_BOOKS) {
        if (scoreText(`${b.ka.name} ${b.en.name} ${b.ka.summary} ${b.en.summary}`) >= 2) {
          extraNotes.push(`${b[lang].name}: ${b[lang].summary}`);
          if (extraNotes.length >= 4) break;
        }
      }

      const matchedNodes = scoredNodes.map(({ node: n }) => ({
        id: n.id,
        name: n[lang].name,
        year: n.year,
        era: n.era,
        essence: n[lang].essence,
        citations: n.citations,
      }));

      const parts = [
        ...matchedNodes.slice(0, 3).map((m) => `${m.name} (${m.year}): ${m.essence}`),
        ...extraNotes,
      ];

      return {
        query: trimmed,
        lang,
        mode: "local-grounded",
        summary:
          parts.length > 0
            ? parts.join(" · ")
            : lang === "ka"
              ? "სცადეთ მოაზროვნის, ტერმინის, კრების ან ბიბლიური წიგნის სახელი (მაგ. პლატონი, პეტრიწი, თეოსისი, ნიკეა, იობი)."
              : "Try a thinker, term, council, or Bible book name (e.g., Plato, Petritsi, Theosis, Nicaea, Job).",
        matchedNodes,
        matchedConnections,
      };
    };

    const isStaticEdge =
      typeof window !== "undefined" &&
      (window.location.hostname.endsWith(".workers.dev") ||
        window.location.hostname.endsWith(".pages.dev"));

    if (isStaticEdge) {
      setAnswer(buildGroundedLocal());
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: trimmed, lang, canon }),
      });
      if (res.ok) {
        const data = (await res.json()) as ResearcherAnswer;
        setAnswer(data);
      } else {
        setAnswer(buildGroundedLocal());
      }
    } catch {
      setAnswer(buildGroundedLocal());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === "ka" ? "ჰკითხე ატლასს" : "Ask Logos Atlas"}
      onClick={(e) => {
        if (e.target === e.currentTarget) setAskOpen(false);
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div className="animate-modal flex max-h-[86vh] w-full max-w-[700px] flex-col overflow-hidden rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)]">
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-3.5">
          <div>
            <h2 className="font-display text-[21px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "ჰკითხე ატლასს" : "Ask the Atlas"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setAskOpen(false)}
            aria-label={lang === "ka" ? "დახურვა" : "Close"}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            ×
          </button>
        </div>

        <div className="overflow-y-auto p-5 space-y-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void runQuery(query);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === "ka"
                  ? "დასვი კითხვა მოაზროვნეზე, ცნებაზე, კრებაზე ან მუხლზე (მაგ. JHN.1.1)..."
                  : "Ask about a thinker, concept, council, or verse (e.g., JHN.1.1)..."
              }
              className="h-10 flex-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
            <button
              type="submit"
              disabled={loading}
              className="h-10 shrink-0 rounded-xl bg-[var(--chrome-active-bg)] px-4 text-[12.5px] font-medium text-[var(--chrome-active-ink)] transition hover:opacity-90 disabled:opacity-50"
            >
              {loading
                ? lang === "ka"
                  ? "ძიება..."
                  : "Searching..."
                : lang === "ka"
                  ? "პასუხი"
                  : "Ask"}
            </button>
          </form>

          {/* Suggested Prompts */}
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_PROMPTS[lang].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => void runQuery(p)}
                className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1 text-[11.5px] text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Grounded Result */}
          {answer && (
            <div className="space-y-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <div className="flex items-center justify-between font-mono-num text-[10px] text-[var(--accent-bright)] uppercase">
                <span>
                  {answer.mode === "gemini-grounded"
                    ? "GEMINI · CITATION-LOCKED"
                    : lang === "ka"
                      ? "ვერიფიცირებული ცოდნის გრაფი"
                      : "VERIFIED KNOWLEDGE GRAPH"}
                </span>
                <span>{answer.matchedNodes.length} {lang === "ka" ? "წყარო" : "sources"}</span>
              </div>

              <p className="font-serif-ed text-[15.5px] leading-[1.7] text-[var(--text-primary)]">
                {answer.summary}
              </p>

              {answer.matchedNodes.length > 0 && (
                <div className="space-y-2 border-t border-[var(--border-hairline)] pt-3">
                  <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                    {lang === "ka" ? "დამოწმებული კვანძები (დააჭირე ატლასზე სანახავად)" : "CITED ATLAS NODES"}
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {answer.matchedNodes.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          setLens("atlas");
                          selectNode(n.id);
                          setAskOpen(false);
                        }}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-left transition hover:border-[var(--border-hover)]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-semibold text-[var(--text-primary)]">
                            {n.name}
                          </span>
                          <span className="font-mono-num text-[10px] text-[var(--text-muted)]">
                            {n.year}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-[11.5px] text-[var(--text-secondary)]">
                          {n.essence}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {answer.matchedConnections.length > 0 && (
                <div className="space-y-1.5 border-t border-[var(--border-hairline)] pt-3">
                  <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                    {lang === "ka" ? "დაკავშირებული ძაფები" : "VERIFIED CONNECTIONS"}
                  </div>
                  {answer.matchedConnections.map((c, idx) => (
                    <div key={idx} className="text-[12px] text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">
                        {c.from} ↔ {c.to}:
                      </strong>{" "}
                      {c.text}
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

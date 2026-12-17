"use client";

import React, { useState } from "react";
import { KNOWLEDGE_GRAPH } from "@/data/knowledge";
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
        throw new Error("static fallback");
      }
    } catch {
      const qLower = trimmed.toLowerCase();
      const matchedNodes = KNOWLEDGE_GRAPH.nodes
        .filter((n) =>
          `${n.ka.name} ${n.en.name} ${n.ka.subtitle} ${n.en.subtitle} ${n.ka.essence} ${n.en.essence} ${n.original ?? ""}`
            .toLowerCase()
            .includes(qLower)
        )
        .slice(0, 5)
        .map((n) => ({
          id: n.id,
          name: n[lang].name,
          year: n.year,
          era: n.era,
          essence: n[lang].essence,
          citations: n.citations,
        }));
      setAnswer({
        query: trimmed,
        lang,
        mode: "local-grounded",
        summary:
          matchedNodes.length > 0
            ? matchedNodes.map((m) => `${m.name} (${m.year}): ${m.essence}`).join(" · ")
            : lang === "ka"
              ? "სცადეთ მოაზროვნის ან წიგნის სახელი (მაგ. პლატონი, პეტრიწი, პასკალი, დაბადება)."
              : "Try a thinker or book name (e.g., Plato, Petritsi, Pascal, Genesis).",
        matchedNodes,
        matchedConnections: [],
      });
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

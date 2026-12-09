"use client";

import React, { useEffect, useState } from "react";
import { KNOWLEDGE_GRAPH } from "@/data/knowledge";
import { normalizeOsisRef } from "@/domain/versification";
import { useAtlas } from "@/state/AtlasContext";
import { EusebianCanons } from "./EusebianCanons";

interface CrossRefApiEntry {
  to: string;
  votes: number;
}

interface CrossRefApiResponse {
  ref: string;
  lxxRef: string;
  mtRef: string;
  canon: number;
  crossRefs: CrossRefApiEntry[];
}

function renderMarkedText(
  text: string,
  onSelectNote: (key: string) => void
): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /<mark\s+data-note=['"]([^'"]+)['"]>([^<]+)<\/mark>/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const noteKey = match[1];
    const label = match[2];
    parts.push(
      <button
        key={`${noteKey}-${idx++}`}
        type="button"
        onClick={() => onSelectNote(noteKey)}
        className="verse-mark mx-0.5 inline font-medium"
      >
        {label}
      </button>
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

export function ReadingPrismView() {
  const { lang, canon, activePassageId, openReadingPassage } = useAtlas();
  const [selectedNoteKey, setSelectedNoteKey] = useState<string | null>(null);
  const [prismTab, setPrismTab] = useState<"literal" | "allegorical" | "moral" | "anagogical">(
    "literal"
  );
  const [crossRefData, setCrossRefData] = useState<CrossRefApiResponse | null>(null);

  const passage =
    KNOWLEDGE_GRAPH.passages.find((p) => p.id === activePassageId) ??
    KNOWLEDGE_GRAPH.passages[0];
  const loc = passage[lang];

  const noteKeys = Object.keys(loc.notes);
  const activeNoteKey = selectedNoteKey && loc.notes[selectedNoteKey] ? selectedNoteKey : noteKeys[0];

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/crossrefs/${encodeURIComponent(passage.osisRef)}?canon=${canon}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: CrossRefApiResponse | null) => {
        if (!cancelled) setCrossRefData(data);
      })
      .catch(() => {
        if (!cancelled) setCrossRefData(null);
      });
    return () => {
      cancelled = true;
    };
  }, [passage.osisRef, canon]);

  const mappedRef = normalizeOsisRef(passage.osisRef, canon);

  return (
    <div className="h-full w-full flex-1 overflow-y-auto px-5 py-7 pb-24 md:px-10 md:py-9">
      <div className="mx-auto max-w-[1120px] space-y-6">
        {/* Top Passage Switcher */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-5 md:flex-row md:items-end">
          <div>
            <div className="font-mono-num text-[11px] tracking-[0.12em] text-[var(--accent-bright)] uppercase">
              {lang === "ka"
                ? `თარგმანების შედარება · ხიაზმი · 4-შრიანი პრიზმა · ${canon} კანონი`
                : `TRANSLATION DIFF · CHIASM · 4-FOLD QUADRIGA · ${canon} CANON`}
            </div>
            <h1 className="font-display mt-1 text-[32px] leading-[1.15] font-semibold text-[var(--text-primary)]">
              {loc.title}
            </h1>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {KNOWLEDGE_GRAPH.passages.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  openReadingPassage(p.id);
                  setSelectedNoteKey(null);
                }}
                className={[
                  "rounded-full border px-3 py-1.5 font-mono-num text-[11.5px] transition",
                  p.id === passage.id
                    ? "border-[var(--chrome-active-bg)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]",
                ].join(" ")}
              >
                {p.code}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Translation Diff */}
        <div className="grid gap-4 lg:grid-cols-3">
          {(
            [
              [
                lang === "ka" ? "ძველი ქართული (მთაწმინდელის რედაქცია)" : "Old Georgian (11th-c. Athonite)",
                loc.oldGeorgian,
              ],
              [
                lang === "ka" ? "თანამედროვე თარგმანი" : "Modern Translation",
                loc.modern,
              ],
              [
                lang === "ka" ? "ორიგინალი (ბერძნული / ებრაული)" : "Original (Greek / Hebrew)",
                loc.original,
              ],
            ] as const
          ).map(([colTitle, verses], colIdx) => (
            <section
              key={colIdx}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
            >
              <div className="mb-3 border-b border-[var(--border-hairline)] pb-2 font-mono-num text-[10.5px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                {colTitle}
              </div>
              <div className="font-serif-ed space-y-2.5 text-[15px] leading-[1.7] text-[var(--text-primary)]">
                {verses.map((line) => (
                  <p key={line.v}>
                    <sup className="font-mono-num mr-1.5 text-[10.5px] text-[var(--text-muted)]">
                      {line.v}
                    </sup>
                    {renderMarkedText(line.text, (k) => setSelectedNoteKey(k))}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Interactive Lexical Diff Note Bar */}
        {activeNoteKey && loc.notes[activeNoteKey] && (
          <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
                {lang === "ka" ? "ლექსიკური შენიშვნა" : "LEXICAL NOTE"}
              </span>
              <div className="flex flex-wrap gap-1">
                {noteKeys.map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setSelectedNoteKey(k)}
                    className={[
                      "rounded px-2 py-0.5 font-mono-num text-[10.5px] transition",
                      k === activeNoteKey
                        ? "bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                        : "border border-[var(--border-hairline)] text-[var(--text-secondary)]",
                    ].join(" ")}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-[13.5px] leading-relaxed text-[var(--text-primary)]">
              {loc.notes[activeNoteKey]}
            </p>
          </div>
        )}

        {/* Chiasm Mirror & 4-Fold Quadriga Prism */}
        <div className="grid gap-5 lg:grid-cols-2">
          {/* Chiasm Mirror Diagram */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div className="mb-1 font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
              {lang === "ka" ? "ლიტერატურული სარკე" : "LITERARY SYMMETRY"}
            </div>
            <h2 className="font-display mb-4 text-[22px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "ხიაზმური სტრუქტურა (A–B–C–B'–A')" : "Chiastic Mirror (A–B–C–B'–A')"}
            </h2>
            <div className="space-y-2">
              {loc.chiasm.map((row, idx) => (
                <div
                  key={idx}
                  style={{ marginLeft: `${row.level * 22}px` }}
                  className={[
                    "flex items-center gap-3 rounded-lg border px-3 py-2 text-[13px]",
                    row.highlight
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]",
                  ].join(" ")}
                >
                  <span className="font-mono-num w-6 shrink-0 font-semibold text-[var(--accent-bright)]">
                    {row.code}
                  </span>
                  <span>{row.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 4-Fold Quadriga Prism */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div className="mb-1 font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
              {lang === "ka" ? "კითხვის 4-შრიანი პრიზმა (QUADRIGA)" : "4-FOLD READING PRISM (QUADRIGA)"}
            </div>
            <h2 className="font-display mb-4 text-[22px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "ერთი ტექსტი — ოთხი აზრობრივი სიღრმე" : "One Text — Four Layers of Meaning"}
            </h2>

            <div className="mb-4 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {(["literal", "allegorical", "moral", "anagogical"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setPrismTab(k)}
                  className={[
                    "rounded-lg border px-2.5 py-2 text-left text-[11.5px] font-medium transition",
                    prismTab === k
                      ? "border-[var(--chrome-active-bg)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  ].join(" ")}
                >
                  {loc.prism[k].label}
                </button>
              ))}
            </div>

            <p className="font-serif-ed rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-[15px] leading-[1.7] text-[var(--text-primary)]">
              {loc.prism[prismTab].text}
            </p>
          </section>
        </div>

        {/* Live OpenBible.info Cross-References via /api/crossrefs/[ref] */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                OPENBIBLE.INFO · API /api/crossrefs/{passage.osisRef}?canon={canon}
              </div>
              <h2 className="font-display mt-0.5 text-[21px] font-semibold text-[var(--text-primary)]">
                {lang === "ka"
                  ? "ავტომატური ბიბლიური პარალელები (Cross-References)"
                  : "Live Biblical Cross-References"}
              </h2>
            </div>
            <span className="font-mono-num rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1 text-[11px] text-[var(--text-secondary)]">
              LXX: {mappedRef.lxxRef} · MT: {mappedRef.mtRef}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {crossRefData && crossRefData.crossRefs.length > 0 ? (
              crossRefData.crossRefs.map((cr, idx) => (
                <div
                  key={`${cr.to}-${idx}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono-num text-[12px]"
                >
                  <span className="font-medium text-[var(--text-primary)]">{cr.to}</span>
                  <span className="text-[10.5px] text-[var(--accent-bright)]">
                    +{cr.votes}
                  </span>
                </div>
              ))
            ) : (
              <span className="text-[12.5px] text-[var(--text-muted)]">
                {lang === "ka" ? "პარალელები იტვირთება..." : "Loading cross-references..."}
              </span>
            )}
          </div>
        </section>

        {/* Eusebian 4th-Century Canon Tables & 4-Gospel Synoptic Matrix */}
        <EusebianCanons />
      </div>
    </div>
  );
}

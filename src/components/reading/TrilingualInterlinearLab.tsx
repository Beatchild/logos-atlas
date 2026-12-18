"use client";

import React, { useMemo, useState } from "react";
import { BIBLE_INTERLINEAR_25 } from "@/data/knowledge/bible-interlinear-25";
import { useAtlas } from "@/state/AtlasContext";

export function TrilingualInterlinearLab() {
  const { lang } = useAtlas();
  const [filter, setFilter] = useState<"ALL" | "OT" | "NT">("ALL");
  const [passageId, setPassageId] = useState<string>("jhn-1-1");
  const [wordIdx, setWordIdx] = useState<number>(2);

  const visiblePassages = useMemo(() => {
    if (filter === "ALL") return BIBLE_INTERLINEAR_25;
    return BIBLE_INTERLINEAR_25.filter((p) => p.testament === filter);
  }, [filter]);

  const activePassage = useMemo(
    () =>
      visiblePassages.find((p) => p.id === passageId) ??
      visiblePassages[0] ??
      BIBLE_INTERLINEAR_25[0],
    [visiblePassages, passageId]
  );

  const activeWord = activePassage.words[wordIdx] ?? activePassage.words[0];

  const handleOpenInBible = () => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("logos-bible-jump", {
        detail: {
          bookCode: activePassage.bookCode,
          chapter: activePassage.chapter,
          verse: activePassage.verse,
        },
      })
    );
    document.getElementById("reading-full-bible")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="reading-interlinear"
      className="scroll-mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent)]">
            {lang === "ka"
              ? "სიტყვების ატლასი · 25 საკვანძო პასაჟი · ებრაული/ბერძნული · ძველქართული · თანამედროვე"
              : "ATLAS OF WORDS · 25 LANDMARK PASSAGES · HEBREW/GREEK · OLD GEORGIAN · MODERN"}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[26px]">
            {lang === "ka"
              ? "3-ენოვანი ბიბლიური ინტერლინეარი (ორიგინალების ლაბორატორია)"
              : "Trilingual Biblical Interlinear Laboratory"}
          </h2>
          <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "დააკლიკე ნებისმიერ ებრაულ ან ბერძნულ სიტყვას — ნახე მისი Strong-ის კოდი, ძველქართული (ოშკი/გელათი) თარგმანი და ზუსტი ფილოლოგიური მნიშვნელობა."
              : "Click any Hebrew or Koine Greek word tile to inspect its Strong's number, Classical Georgian rendering, and philological nuance."}
          </p>
        </div>

        {/* Testament Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "ALL", ka: "ყველა (25)", en: "All (25)" },
              { id: "OT", ka: "ებრაული (12)", en: "Hebrew OT (12)" },
              { id: "NT", ka: "ბერძნული (13)", en: "Greek NT (13)" },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFilter(f.id);
                setWordIdx(0);
              }}
              className={`btn-ed-chip ${
                filter === f.id
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : ""
              }`}
            >
              {lang === "ka" ? f.ka : f.en}
            </button>
          ))}
        </div>
      </div>

      {/* 25 Passage Selector Chips */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {visiblePassages.map((p) => {
          const active = p.id === activePassage.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPassageId(p.id);
                setWordIdx(0);
              }}
              className={`btn-ed-chip !px-2.5 !py-1 text-[11.5px] ${
                active
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : ""
              }`}
            >
              {lang === "ka" ? p.refKa : p.refEn}
            </button>
          );
        })}
      </div>

      {/* Active Passage Banner */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-3">
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--accent)]">
            {lang === "ka" ? activePassage.refKa : activePassage.refEn} ·{" "}
            {activePassage.sourceLang}
          </div>
          <div className="mt-0.5 text-[15px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? activePassage.titleKa : activePassage.titleEn}
          </div>
        </div>
        <button
          type="button"
          onClick={handleOpenInBible}
          className="btn-ed-secondary text-[12px]"
        >
          {lang === "ka" ? "თავის გახსნა ბიბლიაში →" : "Open Chapter in Bible →"}
        </button>
      </div>

      {/* 3-Layer Interlinear Word Tiles */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {activePassage.words.map((w, idx) => {
          const selected = idx === wordIdx;
          return (
            <button
              key={`${activePassage.id}-${idx}`}
              type="button"
              onClick={() => setWordIdx(idx)}
              className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-colors ${
                selected
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-border)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--accent)]">
                    {w.strongs}
                  </span>
                  <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                    {w.translit}
                  </span>
                </div>
                <div
                  className="mt-2 font-serif text-[21px] font-semibold tracking-tight text-[var(--text-primary)]"
                  dir={activePassage.sourceLang === "Hebrew" ? "rtl" : "ltr"}
                >
                  {w.original}
                </div>
              </div>

              <div className="mt-3 space-y-1 border-t border-[var(--border-hairline)] pt-2.5">
                <div className="text-[12.5px] font-medium text-[var(--accent)]">
                  {w.oldGeorgian}
                </div>
                <div className="text-[12.5px] text-[var(--text-secondary)]">
                  {lang === "ka" ? w.modernKa : w.modernEn}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Philological Word Inspector */}
      {activeWord && (
        <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-serif text-[18px] font-semibold text-[var(--text-primary)]">
                {activeWord.original}
              </span>
              <span className="font-mono text-[11.5px] text-[var(--accent)]">
                ({activeWord.translit} · {activeWord.strongs})
              </span>
              <span className="text-[12.5px] text-[var(--text-muted)]">→</span>
              <span className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                {activeWord.oldGeorgian} / {lang === "ka" ? activeWord.modernKa : activeWord.modernEn}
              </span>
            </div>

            {activeWord.concordRoot && (
              <button
                type="button"
                onClick={() => {
                  document.getElementById("reading-concordance")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-ed-ghost text-[11.5px] text-[var(--accent)]"
              >
                {lang === "ka"
                  ? `კონკორდანსში („${activeWord.concordRoot}“) →`
                  : `Concordance (“${activeWord.concordRoot}”) →`}
              </button>
            )}
          </div>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka" ? activeWord.noteKa : activeWord.noteEn}
          </p>
        </div>
      )}
    </section>
  );
}

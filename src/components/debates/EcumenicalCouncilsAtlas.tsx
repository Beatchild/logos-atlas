"use client";

import React, { useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import {
  ECUMENICAL_COUNCILS,
  type CouncilScriptureRef,
} from "@/data/knowledge/ecumenical-councils";

export function EcumenicalCouncilsAtlas() {
  const { lang, setLens } = useAtlas();
  const [selectedId, setSelectedId] = useState<string>(ECUMENICAL_COUNCILS[0].id);

  const active =
    ECUMENICAL_COUNCILS.find((c) => c.id === selectedId) ?? ECUMENICAL_COUNCILS[0];

  const handleOpenRef = (ref: CouncilScriptureRef) => {
    setLens("reading");
    if (typeof window !== "undefined") {
      setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("logos-bible-jump", {
            detail: {
              bookCode: ref.bookCode,
              chapter: ref.chapter,
              verse: ref.verse,
            },
          })
        );
        const el = document.getElementById("reading-full-bible");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  };

  return (
    <section
      id="debates-ecumenical-councils"
      className="scroll-mt-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 md:p-8"
    >
      {/* Quiet Editorial Header */}
      <div className="border-b border-[var(--border-hairline)] pb-5">
        <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent)]">
          {lang === "ka"
            ? "დოგმატური ისტორიის ატლასი · 325–1103 · 7 მსოფლიო კრება + რუის-ურბნისი"
            : "ATLAS OF ECUMENICAL COUNCILS · AD 325–1103 · 7 COUNCILS + RUIS-URBNISI"}
        </div>
        <h2 className="font-display mt-1.5 text-[24px] font-semibold tracking-[-0.025em] text-[var(--text-primary)] md:text-[28px]">
          {lang === "ka"
            ? "შვიდი მსოფლიო კრება და რუის-ურბნისის კრება (1103)"
            : "The Seven Ecumenical Councils & Ruis-Urbnisi (1103)"}
        </h2>
        <p className="mt-1.5 max-w-[65ch] text-[14px] leading-[1.72] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "როგორ ჩამოყალიბდა ქრისტიანული აზროვნების ფუნდამენტური ფორმულები — ნიკეის მრწამსიდან ქალკედონის ოთხ ზმნიზედამდე, მაქსიმეს თავისუფლებამდე და დავით აღმაშენებლის რეფორმამდე."
            : "How the foundational formulas of Christian thought took shape—from the Nicene Creed and Chalcedon to Maximus's defense of freedom and Georgia's Ruis-Urbnisi reform."}
        </p>
      </div>

      {/* Horizontal Hairline Chronological Tabs (Stripe Press / Sefaria style) */}
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[var(--border-hairline)]">
        {ECUMENICAL_COUNCILS.map((c) => {
          const isAct = c.id === active.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`-mb-px cursor-pointer border-b-2 pb-3 text-left transition-colors ${
                isAct
                  ? "border-[var(--accent)] text-[var(--text-primary)]"
                  : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
              }`}
            >
              <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                {c.numeral}
              </span>
              <span className="ml-1.5 font-mono text-[12px] tabular-nums">
                {c.year}
              </span>
            </button>
          );
        })}
      </div>

      {/* Spacious Editorial Stage */}
      <div className="mt-6 space-y-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <h3 className="font-display text-[22px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? active.titleKa : active.titleEn}
          </h3>
          <span className="font-mono text-[11.5px] text-[var(--text-muted)]">
            {active.year} · {lang === "ka" ? active.locationKa : active.locationEn}
          </span>
        </div>

        {/* Unfenced Serif Dogmatic Formula Sculpture */}
        <blockquote className="border-y border-[var(--border-hairline)] py-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
            {lang === "ka" ? "დოგმატური ფორმულა" : "DOGMATIC DEFINITION"}
          </div>
          <p className="font-serif-ed mt-2 max-w-[46ch] text-[20px] leading-[1.55] italic text-[var(--text-primary)] sm:text-[22px]">
            {active.formulaOriginal}
          </p>
          <p className="mt-2.5 max-w-[65ch] text-[14.5px] leading-[1.78] text-[var(--text-secondary)]">
            {lang === "ka" ? active.formulaKa : active.formulaEn}
          </p>
        </blockquote>

        {/* Clean 2-Column Hairline Layout: Historical Crisis | Georgian Reception */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {lang === "ka" ? "ისტორიული კრიზისი" : "HISTORICAL CRISIS"}
            </div>
            <p className="mt-2 text-[14.5px] leading-[1.78] text-[var(--text-primary)]">
              {lang === "ka" ? active.crisisKa : active.crisisEn}
            </p>
          </div>

          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
              {lang === "ka" ? "ქართული რეცეფცია და მემკვიდრეობა" : "GEORGIAN RECEPTION & LEGACY"}
            </div>
            <p className="mt-2 text-[14.5px] leading-[1.78] text-[var(--text-secondary)]">
              {lang === "ka" ? active.georgianReceptionKa : active.georgianReceptionEn}
            </p>
          </div>
        </div>

        {/* Key Fathers + Verified 1-Click Bible Foundation Links */}
        <div className="flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[var(--text-secondary)]">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {lang === "ka" ? "მთავარი მამები:" : "Key Figures:"}
            </span>
            {(lang === "ka" ? active.keyFathersKa : active.keyFathersEn).map((f) => (
              <span
                key={f}
                className="border-b border-[var(--border-hairline)] pb-0.5 text-[var(--text-primary)]"
              >
                {f}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {active.refs.map((ref) => (
              <button
                key={`${ref.bookCode}-${ref.chapter}-${ref.verse}`}
                type="button"
                onClick={() => handleOpenRef(ref)}
                className="cursor-pointer rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-[11px] text-[var(--accent)] transition hover:opacity-85"
              >
                {lang === "ka" ? ref.labelKa : ref.labelEn} →
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

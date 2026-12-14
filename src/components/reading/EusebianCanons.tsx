"use client";

import React, { useState } from "react";
import { EUSEBIAN_CANONS } from "@/data/artifacts";
import { useAtlas } from "@/state/AtlasContext";

const GOSPELS: Array<{ id: "MT" | "MRK" | "LUK" | "JHN"; ka: string; en: string }> = [
  { id: "MT", ka: "მათე", en: "Matthew" },
  { id: "MRK", ka: "მარკოზი", en: "Mark" },
  { id: "LUK", ka: "ლუკა", en: "Luke" },
  { id: "JHN", ka: "იოანე", en: "John" },
];

export function EusebianCanons() {
  const { lang } = useAtlas();
  const [selectedNumeral, setSelectedNumeral] = useState<string>(EUSEBIAN_CANONS[0].numeral);

  const active =
    EUSEBIAN_CANONS.find((c) => c.numeral === selectedNumeral) ?? EUSEBIAN_CANONS[0];
  const loc = active[lang];

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
            {lang === "ka"
              ? "IV ს. პირველი ჰიპერტექსტი · ჯრუჭისა და გელათის კამარები"
              : "4TH-CENTURY FIRST HYPERTEXT · JRUCHI & GELATI ARCHES"}
          </div>
          <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {lang === "ka"
              ? "ევსების კანონები და 4 სახარების სინოპტიკური მატრიცა"
              : "Eusebian Canon Tables & 4-Gospel Synoptic Matrix"}
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {EUSEBIAN_CANONS.map((c) => (
            <button
              key={c.numeral}
              type="button"
              onClick={() => setSelectedNumeral(c.numeral)}
              className={[
                "rounded-full border px-3 py-1 font-mono-num text-[11.5px] font-medium transition",
                c.numeral === active.numeral
                  ? "border-[var(--chrome-active-bg)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
              ].join(" ")}
            >
              {lang === "ka" ? `კანონი ${c.numeral}` : `Canon ${c.numeral}`}
            </button>
          ))}
        </div>
      </div>

      {/* Minimalist Architectural Canon Arch + 4-Column Gospel Matrix */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <div className="font-mono-num text-[11px] text-[var(--accent-bright)]">
              CANON {active.numeral} · {active.sectionCount}{" "}
              {lang === "ka" ? "სინოპტიკური მონაკვეთი" : "SYNOPTIC SECTIONS"}
            </div>
            <h3 className="font-display text-[21px] font-semibold text-[var(--text-primary)]">
              {loc.title}
            </h3>
          </div>
        </div>

        {/* 4 Gospel Columns */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {GOSPELS.map((g) => {
            const included = active.gospels.includes(g.id);
            return (
              <div
                key={g.id}
                className={[
                  "rounded-t-2xl rounded-b-lg border px-3 py-3 text-center transition",
                  included
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] opacity-35",
                ].join(" ")}
              >
                <div className="font-mono-num text-[10px] tracking-[0.12em] text-[var(--accent-bright)]">
                  {g.id}
                </div>
                <div className="font-display mt-0.5 text-[18px] font-semibold">{g[lang]}</div>
                <div className="mt-1 font-mono-num text-[10px] text-[var(--text-muted)]">
                  {included
                    ? lang === "ka"
                      ? "● თანხვედრა"
                      : "● ALIGNED"
                    : lang === "ka"
                      ? "— არაა"
                      : "— OMITTED"}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 space-y-1.5 border-t border-[var(--border-hairline)] pt-3.5 text-[13px]">
          <div className="font-medium text-[var(--text-primary)]">{loc.example}</div>
          <div className="font-mono-num text-[11.5px] text-[var(--accent-bright)]">{loc.refs}</div>
          <p className="text-[12.5px] text-[var(--text-secondary)]">{loc.note}</p>
        </div>
      </div>
    </section>
  );
}

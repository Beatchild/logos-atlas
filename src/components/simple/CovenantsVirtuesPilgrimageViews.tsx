"use client";

import React from "react";
import {
  PILGRIMAGE_ROUTES,
  SEVEN_COVENANTS,
  VIRTUES_HEALING_MAP,
} from "@/data/knowledge/covenants-virtues-pilgrimage";
import { useAtlas } from "@/state/AtlasContext";

/**
 * 1. The 7 Great Covenants of Scripture (Genesis -> Revelation)
 *    Mounted inside ReadingPrismView.
 */
export function SevenCovenantsSection() {
  const { lang, setLens, selectNode } = useAtlas();

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "დაბადებიდან გამოცხადებამდე · 7 დიდი აღთქმა" : "GENESIS TO REVELATION · 7 GREAT COVENANTS"}
        </div>
        <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
          {lang === "ka" ? "მთელი ბიბლიის დრამატურგია 7 აღთქმაში" : "The Entire Arc of Scripture in 7 Covenants"}
        </h2>
      </div>

      <ol className="divide-y divide-[var(--border-hairline)]">
        {SEVEN_COVENANTS.map((c) => {
          const loc = c[lang];
          return (
            <li key={c.number} className="grid gap-3 py-3.5 md:grid-cols-[0.34fr_0.66fr]">
              <div>
                <div className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)]">
                  {c.number} / 07 · {c.ref}
                </div>
                <h3 className="font-display mt-0.5 text-[18px] font-semibold text-[var(--text-primary)]">{loc.name}</h3>
                <div className="text-[11.5px] text-[var(--text-muted)]">
                  {loc.partner} · <span className="text-[var(--accent-bright)]">{c.sign}</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[13px] text-[var(--text-primary)]">{loc.promise}</p>
                <p className="border-l-2 border-[var(--accent)] pl-2.5 text-[12.5px] text-[var(--text-secondary)]">
                  {loc.fulfillment}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(c.relatedNodeId);
                  }}
                  className="cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                >
                  {lang === "ka" ? "ატლასში →" : "Open →"}
                </button>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/**
 * 2. Map of the Soul — 8 Logismoi vs. 8 Healing Virtues
 *    Mounted inside DebatesAndEssaysView ("ცნებები და ფსიქოლოგია").
 */
export function VirtuesHealingMapSection() {
  const { lang, setLens, selectNode } = useAtlas();

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "სულის რუკა · ევაგრე პონტოელი და იოანე კლიმაქსი" : "MAP OF THE SOUL · 8 PASSIONS VS. 8 HEALING VIRTUES"}
        </div>
        <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
          {lang === "ka" ? "8 შინაგანი სნეულება ↔ 8 გამკურნებელი სათნოება" : "Eight Inner Traps & Their Eight Healing Virtues"}
        </h2>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {VIRTUES_HEALING_MAP.map((v) => {
          const loc = v[lang];
          return (
            <article key={v.number} className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <div>
                <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
                  {v.number} · {v.greek}
                </div>
                <div className="mt-1 text-[13px] text-[var(--text-muted)] line-through decoration-[var(--border-strong)]">
                  {loc.passion}
                </div>
                <h3 className="font-display mt-0.5 text-[17.5px] font-semibold text-[var(--text-primary)]">
                  → {loc.healingVirtue}
                </h3>
                <p className="mt-1.5 border-l-2 border-[var(--accent)] pl-2.5 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
                  {loc.dailyPractice}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(v.relatedNodeId);
                }}
                className="mt-2 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
              >
                {lang === "ka" ? "ატლასში →" : "Open →"}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/**
 * 3. Five Historic Pilgrimage & Cultural Heritage Routes
 *    Mounted inside ArtifactsView ("გეორუკა და გზები").
 */
export function PilgrimageRoutesSection() {
  const { lang, setLens, selectNode } = useAtlas();

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "პილიგრიმული და კულტურული მარშრუტები · 5 ცოცხალი გზა" : "5 HISTORIC PILGRIMAGE & HERITAGE ROUTES"}
        </div>
        <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
          {lang === "ka" ? "სად ვიმოგზაუროთ საქართველოსა და მის ფარგლებს გარეთ" : "Cultural & Sacred Routes Across Georgia & Abroad"}
        </h2>
      </div>

      <div className="space-y-3.5">
        {PILGRIMAGE_ROUTES.map((r) => {
          const loc = r[lang];
          return (
            <article key={r.id} className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                    {r.region} · {r.duration}
                  </span>
                  <h3 className="font-display text-[19px] font-semibold text-[var(--text-primary)]">{loc.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(r.relatedNodeId);
                  }}
                  className="cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                >
                  {lang === "ka" ? "ატლასში →" : "Open →"}
                </button>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {loc.stops.map((st, idx) => (
                  <React.Fragment key={idx}>
                    <span className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11.5px] font-medium text-[var(--text-primary)]">
                      {st}
                    </span>
                    {idx < loc.stops.length - 1 && <span className="text-[var(--accent-bright)]">→</span>}
                  </React.Fragment>
                ))}
              </div>

              <p className="mt-2.5 text-[13px] leading-[1.62] text-[var(--text-primary)]">{loc.story}</p>
              <p className="mt-1.5 text-[12px] text-[var(--text-secondary)]">{loc.highlight}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

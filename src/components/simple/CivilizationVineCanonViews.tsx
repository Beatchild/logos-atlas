"use client";

import React, { useMemo, useState } from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import {
  CIVILIZATION_PILLARS,
  CURATED_MASTERPIECES,
  VINE_AND_ECOLOGY_CARDS,
  type CuratedMasterpiece,
} from "@/data/knowledge/civilization-vine-canon";
import { useAtlas } from "@/state/AtlasContext";

/**
 * 1. Georgian Monastic Vine, Qvevri & Theology of Nature (#60 + #70)
 *    Mounted inside ArtifactsView ("ხელნაწერები და ქართული").
 */
export function VineAndEcologySection() {
  const { lang, setLens, selectNode } = useAtlas();

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "მონასტერი, ვაზი და ბუნების თეოლოგია" : "MONASTERY, VINE & THEOLOGY OF NATURE"}
        </div>
        <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "ქართული ქვევრის 1500-წლიანი ეკოსისტემა და წმინდა კორომები"
            : "Georgia's 1,500-Year Monastic Vine Ecosystem & Sacred Ecology"}
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {VINE_AND_ECOLOGY_CARDS.map((c) => {
          const loc = c[lang];
          return (
            <article
              key={c.id}
              className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
            >
              <div>
                <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
                  {c.century} · {loc.location}
                </div>
                <h3 className="font-display mt-1 text-[17.5px] font-semibold text-[var(--text-primary)]">
                  {loc.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-primary)]">{loc.story}</p>
                <p className="mt-2 border-l border-[var(--accent)] pl-2.5 text-[12px] leading-[1.56] text-[var(--text-secondary)]">
                  {loc.insight}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(c.relatedNodeId);
                }}
                className="mt-2.5 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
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
 * 2. Three Civilizational Pillars: Law, Medicine & University (#68 + #69)
 *    Mounted inside DebatesAndEssaysView ("ცნებები და ფსიქოლოგია").
 */
export function CivilizationPillarsSection() {
  const { lang, setLens, selectNode } = useAtlas();

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "ცივილიზაციის 3 საყრდენი · მედიცინა, სამართალი, უნივერსიტეტი" : "3 PILLARS OF CIVILIZATION · MEDICINE, LAW, UNIVERSITY"}
        </div>
        <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
          {lang === "ka" ? "როგორ შექმნა ქრისტიანულმა ჰუმანიზმმა თანამედროვე ინსტიტუტები" : "How Christian Humanism Shaped Modern Institutions"}
        </h2>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {CIVILIZATION_PILLARS.map((p) => {
          const loc = p[lang];
          return (
            <article
              key={p.id}
              className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
            >
              <div>
                <h3 className="font-display text-[19px] font-semibold text-[var(--text-primary)]">
                  {loc.title}
                </h3>
                <ol className="mt-3 space-y-1.5 border-l border-[var(--border-hairline)] pl-3 text-[12.5px] text-[var(--text-primary)]">
                  {loc.chain.map((step, idx) => (
                    <li key={idx}>
                      <span className="font-mono-num text-[10px] text-[var(--accent-bright)]">0{idx + 1}. </span>
                      {step}
                    </li>
                  ))}
                </ol>
                <p className="mt-3 border-l-2 border-[var(--accent)] pl-2.5 text-[12px] leading-[1.58] text-[var(--text-primary)]">
                  {loc.georgianLink}
                </p>
                <p className="mt-2 text-[12px] text-[var(--text-secondary)]">{loc.legacy}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(p.relatedNodeId);
                }}
                className="mt-3 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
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
 * 3. Curated Watchlist & Listening Room — 12 World & Georgian Masterpieces
 *    Mounted inside SimpleAtlasView ("მარშრუტი").
 */
export function MasterpiecesWatchlistSection() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [medium, setMedium] = useState<"all" | CuratedMasterpiece["medium"]>("all");

  const list = useMemo(
    () => (medium === "all" ? CURATED_MASTERPIECES : CURATED_MASTERPIECES.filter((m) => m.medium === medium)),
    [medium]
  );

  const jump = (id: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(id);
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "კურატორული სია · მუსიკა, კინო, ლიტერატურა (12 შედევრი)" : "CURATED WATCHLIST & LISTENING ROOM · 12 MASTERWORKS"}
          </div>
          <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "რას მოვუსმინოთ, ვუყუროთ და წავიკითხოთ" : "What to Listen To, Watch & Read Next"}
          </h2>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
          {(
            [
              ["all", lang === "ka" ? "ყველა (12)" : "All (12)"],
              ["music", lang === "ka" ? "მუსიკა (4)" : "Music (4)"],
              ["film", lang === "ka" ? "კინო (4)" : "Film (4)"],
              ["literature", lang === "ka" ? "წიგნები (4)" : "Books (4)"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMedium(key)}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
                medium === key
                  ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((m) => {
          const loc = m[lang];
          const node = NODE_BY_ID[m.relatedNodeId];
          return (
            <article
              key={m.id}
              className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
            >
              <div>
                <div className="flex items-center justify-between font-mono-num text-[10px]">
                  <span className="text-[var(--accent-bright)]">{m.year}</span>
                  <span className="text-[var(--text-muted)] uppercase">{m.medium}</span>
                </div>
                <h3 className="font-display mt-1 text-[17.5px] font-semibold text-[var(--text-primary)]">
                  {loc.title}
                </h3>
                <div className="text-[11.5px] text-[var(--text-muted)]">{loc.creator}</div>
                <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-primary)]">
                  {loc.whyExperience}
                </p>
              </div>
              {node && (
                <button
                  type="button"
                  onClick={() => jump(m.relatedNodeId)}
                  className="mt-2.5 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                >
                  {node[lang].shortName} →
                </button>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import {
  BIBLICAL_SACRED_MOUNTAINS,
  BIBLICAL_SACRED_NUMBERS,
  GEORGIAN_10_REGIONS,
  GEORGIAN_SPIRITUAL_POETRY,
} from "@/data/knowledge/georgia-regions-numbers-poetry";

/** 1. Spiritual Map of 10 Georgian Regions — for ArtifactsView -> map */
export function GeorgianTenRegionsSection() {
  const { lang, selectNode, setLens } = useAtlas();
  const [activeId, setActiveId] = useState<string>(GEORGIAN_10_REGIONS[0].id);
  const current = GEORGIAN_10_REGIONS.find((r) => r.id === activeId) ?? GEORGIAN_10_REGIONS[0];
  const loc = current[lang];

  return (
    <section className="space-y-4 border-t border-[var(--border-hairline)] pt-7">
      <div className="space-y-1">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "საქართველოს რეგიონული მემკვიდრეობა · 10 ისტორიული კუთხე"
            : "Regional Heritage of Georgia · 10 Historic Provinces"}
        </div>
        <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka" ? "საქართველოს 10 კუთხის სულიერი რუკა" : "Spiritual Map of Georgia's 10 Regions"}
        </h2>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {GEORGIAN_10_REGIONS.map((r) => {
          const active = r.id === current.id;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => setActiveId(r.id)}
              className={`tactile-press cursor-pointer rounded-[6px] border px-3 py-1.5 text-[12px] ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span className="font-mono-num mr-1.5 text-[10px] text-[var(--accent-bright)]">
                {r.number}
              </span>
              {r[lang].region}
            </button>
          );
        })}
      </div>

      <article
        key={current.id}
        className="editorial-enter rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
          <div>
            <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
              {current.number} / 10
            </div>
            <h3 className="font-display mt-0.5 text-[22px] font-semibold text-[var(--text-primary)]">
              {loc.region}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setLens("atlas");
              selectNode(current.relatedNodeId);
            }}
            className="tactile-press cursor-pointer font-mono-num text-[11px] text-[var(--accent-bright)] hover:underline"
          >
            {lang === "ka" ? "ატლასში ნახვა →" : "Open in Atlas →"}
          </button>
        </div>

        <p className="mt-3.5 border-l-2 border-[var(--accent)] pl-3.5 text-[14px] leading-[1.65] text-[var(--text-primary)]">
          {loc.highlight}
        </p>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
            <div className="font-mono-num text-[9.5px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {lang === "ka" ? "მთავარი ტაძრები" : "Flagship Monuments"}
            </div>
            <p className="mt-1 text-[12.5px] leading-[1.58] text-[var(--text-primary)]">
              {loc.flagshipMonuments}
            </p>
          </div>
          <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
            <div className="font-mono-num text-[9.5px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {lang === "ka" ? "წმინდანები და მოღვაწეები" : "Saints & Thinkers"}
            </div>
            <p className="mt-1 text-[12.5px] leading-[1.58] text-[var(--text-primary)]">
              {loc.patronOrThinker}
            </p>
          </div>
          <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
            <div className="font-mono-num text-[9.5px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {lang === "ka" ? "გალობა და ხელოვნება" : "Chant & Sacred Art"}
            </div>
            <p className="mt-1 text-[12.5px] leading-[1.58] text-[var(--text-primary)]">
              {loc.artAndChant}
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}

/** 2. Biblical Symbolic Numbers & 8 Sacred Mountains — for ReadingPrismView */
export function BiblicalNumbersAndMountainsSection() {
  const { lang, selectNode, setLens } = useAtlas();

  return (
    <section className="space-y-6 border-t border-[var(--border-hairline)] pt-7">
      {/* Part A: 6 Symbolic Numbers */}
      <div className="space-y-3">
        <div>
          <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
            {lang === "ka"
              ? "სიმბოლური ენა · რატომ მეორდება ეს რიცხვები?"
              : "Symbolic Code · Why These Numbers Repeat"}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {lang === "ka" ? "ბიბლიური რიცხვების გასაღები" : "Key to Biblical Sacred Numbers"}
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BIBLICAL_SACRED_NUMBERS.map((n) => {
            const loc = n[lang];
            return (
              <article
                key={n.number}
                className="tactile-card flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono-num text-[26px] font-semibold tabular-nums text-[var(--accent-bright)]">
                      {n.number}
                    </span>
                    <span className="text-[12px] font-semibold text-[var(--text-primary)]">
                      {loc.symbol}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[var(--text-primary)]">
                    {loc.meaning}
                  </p>
                  <p className="mt-2 text-[11.5px] leading-[1.55] text-[var(--text-muted)]">
                    {loc.examples}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(n.relatedNodeId);
                  }}
                  className="mt-2.5 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                >
                  {lang === "ka" ? "ატლასში →" : "Atlas →"}
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Part B: 8 Sacred Mountains & Waters */}
      <div className="space-y-3">
        <div>
          <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
            {lang === "ka" ? "წმინდა გეოგრაფია · 8 მთა და მდინარე" : "Sacred Geography · 8 Mountains & Waters"}
          </div>
          <h3 className="font-display mt-1 text-[20px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "სად ხდება ბიბლიის მთავარი შეხვედრები?" : "Where Scripture's Pivotal Moments Happen"}
          </h3>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {BIBLICAL_SACRED_MOUNTAINS.map((m) => {
            const loc = m[lang];
            return (
              <article
                key={m.id}
                className="tactile-card flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5"
              >
                <div>
                  <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
                    {m.elevation}
                  </div>
                  <h4 className="font-display mt-1 text-[16px] font-semibold text-[var(--text-primary)]">
                    {loc.name}
                  </h4>
                  <p className="mt-1.5 text-[12px] leading-[1.58] text-[var(--text-secondary)]">
                    {loc.whatHappened}
                  </p>
                  <p className="mt-1.5 border-l-2 border-[var(--accent)] pl-2 text-[12px] text-[var(--text-primary)]">
                    {loc.meaning}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(m.relatedNodeId);
                  }}
                  className="mt-2.5 self-start cursor-pointer font-mono-num text-[10px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                >
                  {lang === "ka" ? "ატლასში →" : "Atlas →"}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** 3. Anthology of Georgian Spiritual Poetry & Literature — for ArtifactsView -> manuscripts */
export function GeorgianSpiritualPoetrySection() {
  const { lang, selectNode, setLens } = useAtlas();

  return (
    <section className="space-y-4 border-t border-[var(--border-hairline)] pt-7">
      <div className="space-y-1">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "ქართული სულიერი პოეზია და სიტყვიერება · X–XIX საუკუნეები"
            : "Georgian Spiritual Poetry & Literature · 10th–19th Centuries"}
        </div>
        <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka"
            ? "მიქაელ მოდრეკილიდან ვაჟა-ფშაველამდე: 7 მწვერვალი"
            : "From Modrekili to Vazha-Pshavela: 7 Literary Peaks"}
        </h2>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2">
        {GEORGIAN_SPIRITUAL_POETRY.map((p) => {
          const loc = p[lang];
          return (
            <article
              key={p.id}
              className="tactile-card flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-num text-[10px]">
                  <span className="font-semibold text-[var(--accent-bright)]">{p.century}</span>
                  <span className="truncate text-[var(--text-muted)]">{loc.work}</span>
                </div>
                <h3 className="font-display mt-1 text-[18px] font-semibold text-[var(--text-primary)]">
                  {loc.author}
                </h3>
                <blockquote className="font-serif-ed mt-2 border-l-2 border-[var(--accent)] pl-3 text-[13.5px] italic leading-[1.65] text-[var(--text-primary)]">
                  {loc.excerpt}
                </blockquote>
                <p className="mt-2 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
                  {loc.modernMeaning}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(p.relatedNodeId);
                }}
                className="mt-3 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
              >
                {lang === "ka" ? "ატლასში →" : "Open in Atlas →"}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

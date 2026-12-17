"use client";

import React from "react";
import {
  FOUR_GREAT_FASTS,
  LITURGICAL_COLORS,
  TEN_MYTHS_VS_REALITY,
  TWELVE_PARABLES_TWISTS,
} from "@/data/knowledge/myths-colors-parables";
import { useAtlas } from "@/state/AtlasContext";

/**
 * 1. Liturgical Colors & 4 Great Fasts Guide
 *    Mounted inside ChristianTraditionSection.
 */
export function LiturgicalColorsAndFastsSection() {
  const { lang } = useAtlas();

  return (
    <div className="space-y-8">
      {/* 6 Liturgical Colors */}
      <div className="space-y-3">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "სამღვდელო სამოსის 6 ფერი · სიმბოლური ენა" : "6 LITURGICAL COLORS · VISUAL LANGUAGE"}
          </div>
          <h3 className="font-display mt-1 text-[22px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "რას ნიშნავს ტაძრის ფერები წლის განმავლობაში?" : "What Do the Colors in Church Mean?"}
          </h3>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LITURGICAL_COLORS.map((c) => {
            const loc = c[lang];
            return (
              <article key={c.id} className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-5 w-5 shrink-0 rounded-full border border-[var(--border-strong)]"
                    style={{ background: c.hex }}
                  />
                  <h4 className="font-display text-[17.5px] font-semibold text-[var(--text-primary)]">
                    {loc.colorName}
                  </h4>
                </div>
                <div className="mt-1.5 font-mono-num text-[10.5px] text-[var(--accent-bright)]">{loc.whenUsed}</div>
                <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">{loc.meaning}</p>
              </article>
            );
          })}
        </div>
      </div>

      {/* 4 Great Fasts */}
      <div className="space-y-3">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "საეკლესიო წლის 4 დიდი მარხვა" : "THE 4 GREAT FASTING SEASONS"}
          </div>
          <h3 className="font-display mt-1 text-[22px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "მარხვა როგორც თავისუფლება და არა დიეტა" : "Fasting as Inner Freedom, Never Mere Diet"}
          </h3>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {FOUR_GREAT_FASTS.map((f) => {
            const loc = f[lang];
            return (
              <article key={f.number} className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
                <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                  {f.number} · {f.season} · {loc.duration}
                </div>
                <h4 className="font-display mt-0.5 text-[18.5px] font-semibold text-[var(--text-primary)]">{loc.name}</h4>
                <p className="mt-1.5 text-[13px] leading-[1.62] text-[var(--text-secondary)]">{loc.truePurpose}</p>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * 2. Twelve Great Parables & Their Surprising Plot Twists
 *    Mounted inside ReadingPrismView.
 */
export function TwelveParablesTwistsSection() {
  const { lang, setLens, selectNode } = useAtlas();

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "იესოს 12 დიდი იგავი · მოულოდნელი შემობრუნება" : "12 GREAT PARABLES · THE SURPRISING PLOT TWIST"}
        </div>
        <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
          {lang === "ka" ? "რატომ ამსხვრევს თითოეული იგავი ჩვენს მოლოდინს?" : "How Every Parable Turns Expectations Upside Down"}
        </h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TWELVE_PARABLES_TWISTS.map((p) => {
          const loc = p[lang];
          return (
            <article key={p.number} className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
              <div>
                <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
                  {p.number} · {p.ref}
                </div>
                <h3 className="font-display mt-1 text-[17.5px] font-semibold text-[var(--text-primary)]">{loc.title}</h3>
                <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{loc.setup}</p>
                <p className="mt-1.5 border-l-2 border-[var(--accent)] pl-2.5 text-[12.5px] leading-[1.58] text-[var(--text-primary)]">
                  {loc.plotTwist}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(p.relatedNodeId);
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
 * 3. Ten Historical Myths vs. Evidence-Based Reality
 *    Mounted inside DebatesAndEssaysView ("დებატები და დოსიეები").
 */
export function TenMythsVsRealitySection() {
  const { lang, setLens, selectNode } = useAtlas();

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "10 პოპულარული მითი vs ისტორიული ფაქტი" : "10 POPULAR MYTHS VS. HISTORICAL EVIDENCE"}
        </div>
        <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
          {lang === "ka" ? "რას გვეუბნება რეალური ისტორია და ხელნაწერები" : "What Primary Sources & History Actually Show"}
        </h2>
      </div>

      <ol className="divide-y divide-[var(--border-hairline)]">
        {TEN_MYTHS_VS_REALITY.map((m) => {
          const loc = m[lang];
          return (
            <li key={m.number} className="grid gap-3 py-4 md:grid-cols-[0.42fr_0.58fr]">
              <div>
                <div className="font-mono-num text-[10px] font-semibold text-rose-600 dark:text-rose-400">
                  {lang === "ka" ? `მითი ${m.number}` : `MYTH ${m.number}`}
                </div>
                <h3 className="font-display mt-0.5 text-[17.5px] font-semibold text-[var(--text-primary)]">
                  {loc.myth}
                </h3>
              </div>
              <div className="space-y-1.5">
                <p className="border-l-2 border-emerald-600 pl-3 text-[13px] leading-[1.64] text-[var(--text-primary)]">
                  {loc.reality}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pl-3 font-mono-num text-[10.5px] text-[var(--text-muted)]">
                  <span>{loc.evidence}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setLens("atlas");
                      selectNode(m.relatedNodeId);
                    }}
                    className="cursor-pointer text-[var(--accent-bright)] hover:underline"
                  >
                    {lang === "ka" ? "წყარო ატლასში →" : "Source in Atlas →"}
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import {
  BIBLICAL_ERAS_RIBBON,
  CHURCH_AND_POWER_MODELS,
  GOLDEN_QUOTES_TREASURY,
  INTERTESTAMENTAL_BRIDGE,
  type GoldenQuote,
} from "@/data/knowledge/bridge-power-treasury";
import { useAtlas } from "@/state/AtlasContext";

/**
 * 1. Biblical Eras Chronological Ribbon + 400-Year Intertestamental Bridge
 *    Mounted inside ReadingPrismView.
 */
export function BridgeAndBiblicalRibbonSection() {
  const { lang, setLens, selectNode } = useAtlas();

  const jump = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  return (
    <div className="space-y-6">
      {/* Biblical Eras Chronological Ribbon (2000 BC -> 100 AD) */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "2000 ძვ.წ. – 100 ახ.წ. · ბიბლიის 8 ეპოქა" : "2000 BC – 100 AD · 8 BIBLICAL ERAS"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "ბიბლიური დროის ერთიანი ლენტა" : "Biblical History in 8 Clear Eras"}
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BIBLICAL_ERAS_RIBBON.map((e) => {
            const loc = e[lang];
            return (
              <article key={e.order} className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                <div>
                  <div className="font-mono-num text-[10px] font-semibold text-[var(--accent-bright)]">
                    {e.order} · {e.years}
                  </div>
                  <h3 className="font-display mt-1 text-[17px] font-semibold text-[var(--text-primary)]">{loc.era}</h3>
                  <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">{loc.keyFigures}</div>
                  <p className="mt-1.5 text-[12px] leading-[1.58] text-[var(--text-primary)]">{loc.coreStory}</p>
                </div>
                <button
                  type="button"
                  onClick={() => jump(e.relatedNodeId)}
                  className="mt-2 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                >
                  {lang === "ka" ? "ატლასში →" : "Open →"}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* 400-Year Intertestamental Bridge */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "ხიდის ეპოქა · 400 წელი ძველ და ახალ აღთქმას შორის" : "THE 400-YEAR INTERTESTAMENTAL BRIDGE"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "რა მოხდა მალაქიასა და სახარებებს შორის?" : "What Happened Between the Old & New Testaments?"}
          </h2>
        </div>

        <ol className="divide-y divide-[var(--border-hairline)]">
          {INTERTESTAMENTAL_BRIDGE.map((c) => {
            const loc = c[lang];
            return (
              <li key={c.number} className="grid gap-3 py-4 md:grid-cols-[0.34fr_0.66fr]">
                <div>
                  <div className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)]">
                    {c.number} · {c.period}
                  </div>
                  <h3 className="font-display mt-0.5 text-[18px] font-semibold text-[var(--text-primary)]">{loc.title}</h3>
                </div>
                <div className="space-y-1.5">
                  <p className="text-[13px] leading-[1.62] text-[var(--text-primary)]">{loc.whatHappened}</p>
                  <p className="border-l-2 border-[var(--accent)] pl-3 text-[12.5px] leading-[1.58] text-[var(--text-secondary)]">
                    {loc.whyMattersForNt}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

/**
 * 2. Church & Power — 5 Historical Models (#40)
 *    Mounted inside DebatesAndEssaysView ("ისტორია და თხრობა").
 */
export function ChurchAndPowerSection() {
  const { lang, setLens, selectNode } = useAtlas();

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "ეკლესია და ძალაუფლება · 5 ისტორიული მოდელი (33–2026 წწ.)" : "CHURCH & POWER · 5 HISTORICAL MODELS"}
        </div>
        <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
          {lang === "ka" ? "კატაკომბებიდან სიმფონიამდე და სინდისის თავისუფლებამდე" : "From Catacombs to Symphonia & Freedom of Conscience"}
        </h2>
      </div>

      <ol className="divide-y divide-[var(--border-hairline)]">
        {CHURCH_AND_POWER_MODELS.map((m) => {
          const loc = m[lang];
          return (
            <li key={m.number} className="grid gap-3 py-4 md:grid-cols-[0.32fr_0.68fr]">
              <div>
                <div className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)]">
                  {m.number} · {m.period}
                </div>
                <h3 className="font-display mt-0.5 text-[18.5px] font-semibold text-[var(--text-primary)]">{loc.model}</h3>
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(m.relatedNodeId);
                  }}
                  className="mt-1.5 cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                >
                  {lang === "ka" ? "ატლასში →" : "Open →"}
                </button>
              </div>
              <div className="space-y-1.5 text-[13px]">
                <p className="text-[var(--text-primary)]">{loc.howWorked}</p>
                <p className="text-[12.5px] text-emerald-700 dark:text-emerald-400">
                  <strong>{lang === "ka" ? "ძლიერი მხარე: " : "Strength: "}</strong>
                  {loc.strength}
                </p>
                <p className="text-[12.5px] text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">{lang === "ka" ? "რისკი: " : "Risk: "}</strong>
                  {loc.risk}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/**
 * 3. Treasury of 30 Timeless Quotes (Searchable + Theme Filter + 1-Click Copy)
 *    Mounted inside SimpleAtlasView ("მარშრუტი").
 */
export function GoldenQuotesTreasurySection() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [theme, setTheme] = useState<"all" | GoldenQuote["theme"]>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const list = useMemo(
    () => (theme === "all" ? GOLDEN_QUOTES_TREASURY : GOLDEN_QUOTES_TREASURY.filter((q) => q.theme === theme)),
    [theme]
  );

  const copyQuote = (q: GoldenQuote) => {
    const loc = q[lang];
    const text = `„${loc.quote}“ — ${loc.author} (${loc.source}) · Logos Atlas`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(q.id);
    setTimeout(() => setCopiedId((cur) => (cur === q.id ? null : cur)), 1600);
  };

  const jump = (id: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(id);
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 lg:flex-row lg:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "ოქროს გამონათქვამების საგანძური · 30 ციტატა" : "TREASURY OF 30 TIMELESS QUOTES"}
          </div>
          <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {lang === "ka" ? "საუკუნეების ფრაზები — 1 კლიკით გასაზიარებლად" : "Words Across 3,500 Years — One Click to Copy"}
          </h2>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
          {(
            [
              ["all", lang === "ka" ? "ყველა (30)" : "All (30)"],
              ["love", lang === "ka" ? "სიყვარული" : "Love"],
              ["freedom", lang === "ka" ? "თავისუფლება" : "Freedom"],
              ["stillness", lang === "ka" ? "სიმშვიდე" : "Stillness"],
              ["truth", lang === "ka" ? "სიმართლე" : "Truth"],
              ["friendship", lang === "ka" ? "მეგობრობა" : "Friendship"],
              ["suffering", lang === "ka" ? "იმედი" : "Hope"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTheme(key)}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] transition ${
                theme === key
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
        {list.map((q) => {
          const loc = q[lang];
          const node = NODE_BY_ID[q.relatedNodeId];
          return (
            <article key={q.id} className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <div>
                <p className="font-serif-ed text-[14.5px] leading-[1.65] italic text-[var(--text-primary)]">
                  „{loc.quote}“
                </p>
                <div className="mt-2.5 font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)]">
                  {loc.author} · {q.year}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">{loc.source}</div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2">
                <button
                  type="button"
                  onClick={() => copyQuote(q)}
                  className="cursor-pointer font-mono-num text-[10.5px] text-[var(--text-secondary)] hover:text-[var(--accent-bright)]"
                >
                  {copiedId === q.id
                    ? lang === "ka"
                      ? "✓ დაკოპირდა"
                      : "✓ Copied"
                    : lang === "ka"
                      ? "კოპირება"
                      : "Copy"}
                </button>
                {node && (
                  <button
                    type="button"
                    onClick={() => jump(q.relatedNodeId)}
                    className="cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
                  >
                    {node[lang].shortName} →
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

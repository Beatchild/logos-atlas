"use client";

import React, { useState } from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import { NODE_ARTWORKS } from "@/data/knowledge/node-artworks";
import {
  BEATITUDES_LIST,
  DESERT_SAYINGS,
  GREAT_FEASTS,
  LITURGY_STEPS,
  NICENE_CREED_ARTICLES,
  SEVEN_MYSTERIES,
} from "@/data/knowledge/christian-living-tradition";
import { useAtlas } from "@/state/AtlasContext";
import { PrayersAndHolyWeekSection } from "./GrandChristianExpansion";
import { LiturgicalTodayBanner, WomenSaintsGallerySection } from "./MonumentalExpansionViews";
import { CommandmentsAndLordsPrayerSection } from "./ScriptureEthicsViews";
import { LiturgicalColorsAndFastsSection } from "./MythsColorsParablesViews";
import { LiturgyOfTheHoursSection } from "./HolyLandHoursScienceViews";
import { LiturgicalYearCompassSection } from "./DialoguesAndCompassViews";

type TraditionTab = "liturgy" | "creed" | "feasts" | "beatitudes" | "mysteries" | "desert" | "prayers" | "women" | "commandments";

export function ChristianTraditionSection() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [tab, setTab] = useState<TraditionTab>("liturgy");

  const jump = (id: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(id);
  };

  const tabs: Array<{ id: TraditionTab; ka: string; en: string }> = [
    { id: "liturgy", ka: "ლიტურგია", en: "Liturgy" },
    { id: "creed", ka: "მრწამსი", en: "Creed" },
    { id: "feasts", ka: "დღესასწაულები", en: "Feasts" },
    { id: "beatitudes", ka: "ნეტარებანი", en: "Beatitudes" },
    { id: "mysteries", ka: "7 საიდუმლო", en: "7 Mysteries" },
    { id: "desert", ka: "უდაბნოს მამები", en: "Desert Fathers" },
    { id: "prayers", ka: "ლოცვები და შვიდეული", en: "Prayers & Holy Week" },
    { id: "commandments", ka: "10 მცნება და მამაო ჩვენო", en: "10 Commandments & Lord's Prayer" },
    { id: "women", ka: "ქალები და წმინდანები", en: "Women & Saints" },
  ];

  return (
    <section className="space-y-6">
      <LiturgicalTodayBanner />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13.5px] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "ცოცხალი ქრისტიანული ტრადიცია — რა ხდება ტაძარში, რას ნიშნავს მრწამსი, დღესასწაულები და უდაბნოს მამების იგავები."
            : "Living Christian tradition — what happens in the Liturgy, the Nicene Creed, Great Feasts, Beatitudes, Mysteries, and Desert Fathers."}
        </p>

        <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`cursor-pointer whitespace-nowrap rounded-[5px] px-3 py-1 text-[12px] transition ${
                tab === t.id
                  ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {t[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Step-by-Step Divine Liturgy Guide + 7 Daily Hours */}
      {tab === "liturgy" && (
        <div className="space-y-8">
        <ol className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {LITURGY_STEPS.map((st) => {
            const loc = st[lang];
            return (
              <li key={st.number} className="grid gap-4 p-5 md:grid-cols-[0.34fr_0.66fr]">
                <div>
                  <div className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)]">
                    {st.number} / 08
                  </div>
                  <h3 className="font-display mt-1 text-[19px] font-semibold text-[var(--text-primary)]">
                    {loc.name}
                  </h3>
                  <p className="font-serif-ed mt-1.5 text-[12.5px] italic text-[var(--text-muted)]">
                    {loc.whatWeHear}
                  </p>
                </div>
                <div className="space-y-2.5">
                  <p className="text-[13.5px] leading-[1.66] text-[var(--text-secondary)]">
                    <strong className="font-medium text-[var(--text-primary)]">
                      {lang === "ka" ? "რას ვხედავთ: " : "What we see: "}
                    </strong>
                    {loc.whatWeSee}
                  </p>
                  <p className="border-l-2 border-[var(--accent)] pl-3 text-[13.5px] leading-[1.66] text-[var(--text-primary)]">
                    {loc.meaning}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
        <LiturgyOfTheHoursSection />
        </div>
      )}

      {/* 2. Nicene-Constantinopolitan Creed Unpacked */}
      {tab === "creed" && (
        <ol className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {NICENE_CREED_ARTICLES.map((a) => {
            const loc = a[lang];
            return (
              <li key={a.number} className="grid gap-4 p-5 md:grid-cols-[0.44fr_0.56fr]">
                <div>
                  <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                    {a.number} · {a.year}
                  </div>
                  <h3 className="font-serif-ed mt-1 text-[17px] leading-snug font-medium text-[var(--text-primary)]">
                    {loc.line}
                  </h3>
                </div>
                <div className="space-y-2">
                  <p className="text-[13.5px] leading-[1.68] text-[var(--text-primary)]">
                    {loc.meaning}
                  </p>
                  <p className="border-l border-[var(--border-hover)] pl-3 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
                    {loc.whyWritten}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {/* 3. Great Feasts + Liturgical Year Compass + Liturgical Colors & 4 Great Fasts */}
      {tab === "feasts" && (
        <div className="space-y-8">
        <LiturgicalYearCompassSection />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {GREAT_FEASTS.map((f) => {
            const loc = f[lang];
            const art = NODE_ARTWORKS[f.relatedNodeId];
            return (
              <article
                key={f.number}
                className="flex flex-col overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
              >
                {art && (
                  <img
                    src={art.src}
                    alt={loc.name}
                    style={{ objectPosition: art.objectPosition ?? "center 24%" }}
                    className="aspect-[16/9] w-full object-cover"
                  />
                )}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
                      {f.number} · {lang === "ka" ? f.seasonKa : f.seasonEn}
                    </div>
                    <h3 className="font-display mt-0.5 text-[19px] font-semibold text-[var(--text-primary)]">
                      {loc.name}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.64] text-[var(--text-secondary)]">
                      {loc.story}
                    </p>
                    <p className="mt-2 border-l-2 border-[var(--accent)] pl-3 text-[13px] leading-[1.6] text-[var(--text-primary)]">
                      {loc.meaning}
                    </p>
                  </div>
                  <p className="mt-3 border-t border-[var(--border-hairline)] pt-2.5 text-[11.5px] text-[var(--text-muted)]">
                    {loc.iconKey}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
          <LiturgicalColorsAndFastsSection />
        </div>
      )}

      {/* 4. Beatitudes */}
      {tab === "beatitudes" && (
        <ol className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {BEATITUDES_LIST.map((b) => {
            const loc = b[lang];
            return (
              <li key={b.number} className="grid gap-4 p-5 md:grid-cols-[0.4fr_0.6fr]">
                <div>
                  <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                    {b.number} · {b.greekTerm}
                  </div>
                  <h3 className="font-serif-ed mt-1 text-[17.5px] leading-snug font-medium text-[var(--text-primary)]">
                    {loc.verse}
                  </h3>
                  <div className="mt-1 text-[12px] text-[var(--text-muted)]">{loc.paradox}</div>
                </div>
                <div className="space-y-2">
                  <p className="text-[13.5px] leading-[1.68] text-[var(--text-primary)]">
                    {loc.meaning}
                  </p>
                  <p className="border-l border-[var(--border-hover)] pl-3 text-[12.5px] italic text-[var(--text-secondary)]">
                    {loc.fatherEcho}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {/* 5. Seven Mysteries */}
      {tab === "mysteries" && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SEVEN_MYSTERIES.map((m) => {
            const loc = m[lang];
            return (
              <article
                key={m.number}
                className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
              >
                <div>
                  <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                    {m.number} · {loc.lifeStage}
                  </div>
                  <h3 className="font-display mt-1 text-[20px] font-semibold text-[var(--text-primary)]">
                    {loc.name}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.66] text-[var(--text-primary)]">
                    {loc.essence}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5">
                  <span className="font-mono-num text-[10.5px] text-[var(--text-muted)]">
                    {loc.root}
                  </span>
                  {NODE_BY_ID[m.relatedNodeId] && (
                    <button
                      type="button"
                      onClick={() => jump(m.relatedNodeId)}
                      className="cursor-pointer font-mono-num text-[11px] text-[var(--accent-bright)] hover:underline"
                    >
                      →
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* 6. Desert Fathers Short Stories (Apophthegmata) */}
      {tab === "desert" && (
        <div className="grid gap-4 md:grid-cols-2">
          {DESERT_SAYINGS.map((d) => {
            const loc = d[lang];
            return (
              <article
                key={d.id}
                className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
              >
                <div>
                  <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                    {d.century} · {loc.elder}
                  </div>
                  <h3 className="font-display mt-1 text-[19px] font-semibold text-[var(--text-primary)]">
                    {loc.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[var(--text-primary)]">
                    {loc.story}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                  <p className="text-[12.5px] font-medium text-[var(--text-secondary)]">
                    {loc.takeaway}
                  </p>
                  {NODE_BY_ID[d.relatedNodeId] && (
                    <button
                      type="button"
                      onClick={() => jump(d.relatedNodeId)}
                      className="shrink-0 cursor-pointer font-mono-num text-[11px] text-[var(--accent-bright)] hover:underline"
                    >
                      →
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* 7. Annotated Prayers & 7-Day Holy Week Guide */}
      {tab === "prayers" && <PrayersAndHolyWeekSection />}

      {/* 8. Women Thinkers, Mystics & Saints Gallery */}
      {tab === "women" && <WomenSaintsGallerySection />}

      {/* 9. Ten Commandments & Lord's Prayer 7 Petitions */}
      {tab === "commandments" && <CommandmentsAndLordsPrayerSection />}
    </section>
  );
}

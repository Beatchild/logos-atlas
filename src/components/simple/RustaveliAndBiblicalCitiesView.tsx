"use client";

import React, { useMemo, useState } from "react";
import {
  RUSTAVELI_40_STANZAS,
  type RustaveliTheme,
} from "@/data/knowledge/rustaveli-40-atlas";
import {
  BIBLICAL_CITIES_50,
  type BiblicalCityRegion,
} from "@/data/knowledge/biblical-cities-50";
import { downloadVersePosterPng } from "@/domain/versePosterExport";
import { useAtlas } from "@/state/AtlasContext";

export function RustaveliAndBiblicalCitiesView() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [tab, setTab] = useState<"rustaveli" | "cities">("rustaveli");
  const [query, setQuery] = useState<string>("");

  // Rustaveli state
  const [rusTheme, setRusTheme] = useState<"all" | RustaveliTheme>("all");
  const [activeRusId, setActiveRusId] = useState<string>(RUSTAVELI_40_STANZAS[0].id);
  const [copied, setCopied] = useState<boolean>(false);

  // Cities state
  const [cityRegion, setCityRegion] = useState<"all" | BiblicalCityRegion>("all");
  const [activeCityId, setActiveCityId] = useState<string>(BIBLICAL_CITIES_50[0].id);

  const visibleStanzas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RUSTAVELI_40_STANZAS.filter((s) => {
      if (rusTheme !== "all" && s.theme !== rusTheme) return false;
      if (!q) return true;
      return (
        s.quoteKa.toLowerCase().includes(q) ||
        s.quoteEn.toLowerCase().includes(q) ||
        s.echoSourceKa.toLowerCase().includes(q) ||
        s.insightKa.toLowerCase().includes(q)
      );
    });
  }, [rusTheme, query]);

  const activeStanza =
    visibleStanzas.find((s) => s.id === activeRusId) ??
    visibleStanzas[0] ??
    RUSTAVELI_40_STANZAS[0];

  const visibleCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BIBLICAL_CITIES_50.filter((c) => {
      if (cityRegion !== "all" && c.region !== cityRegion) return false;
      if (!q) return true;
      return (
        c.nameKa.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.summaryKa.toLowerCase().includes(q) ||
        c.archaeologyKa.toLowerCase().includes(q)
      );
    });
  }, [cityRegion, query]);

  const activeCity =
    visibleCities.find((c) => c.id === activeCityId) ??
    visibleCities[0] ??
    BIBLICAL_CITIES_50[0];

  function copyStanza() {
    const text = `${lang === "ka" ? activeStanza.quoteKa : activeStanza.quoteEn} — შოთა რუსთაველი (${activeStanza.stanzaRef})`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <section
      id="encyclopedia-rustaveli-cities"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "v6.0 კორპუსი · რუსთაველი (40) · ბიბლიური ქალაქები (50)"
              : "v6.0 Corpus · Rustaveli Atlas (40) · Biblical Cities (50)"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {tab === "rustaveli"
              ? lang === "ka"
                ? "„ვეფხისტყაოსნის“ ფილოსოფიურ-ბიბლიური ატლასი (40 სტროფი)"
                : "Philosophical & Biblical Atlas of Rustaveli (40 Stanzas)"
              : lang === "ka"
                ? "50 ბიბლიური ქალაქისა და წმინდა ადგილის გეო-ენციკლოპედია"
                : "Geo-Encyclopedia of 50 Biblical Cities & Sacred Places"}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-active={tab === "rustaveli" ? "true" : "false"}
            onClick={() => {
              setTab("rustaveli");
              setQuery("");
            }}
            className="btn-ed-chip"
          >
            {lang === "ka" ? "ვეფხისტყაოსანი (40)" : "Rustaveli (40)"}
          </button>
          <button
            type="button"
            data-active={tab === "cities" ? "true" : "false"}
            onClick={() => {
              setTab("cities");
              setQuery("");
            }}
            className="btn-ed-chip"
          >
            {lang === "ka" ? "50 ბიბლიური ქალაქი" : "50 Biblical Cities"}
          </button>
        </div>
      </div>

      {/* Sub-filters + Search */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {tab === "rustaveli"
            ? (
                [
                  { id: "all", ka: "ყველა (40)", en: "All (40)" },
                  { id: "cosmology", ka: "კოსმოლოგია (10)", en: "Cosmology (10)" },
                  { id: "love", ka: "მიჯნურობა (10)", en: "Love (10)" },
                  { id: "friendship", ka: "მეგობრობა (10)", en: "Friendship (10)" },
                  { id: "courage", ka: "სიმამაცე (10)", en: "Courage (10)" },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  data-active={rusTheme === f.id ? "true" : "false"}
                  onClick={() => setRusTheme(f.id)}
                  className="btn-ed-chip !px-3 !py-1 !text-[12px]"
                >
                  {lang === "ka" ? f.ka : f.en}
                </button>
              ))
            : (
                [
                  { id: "all", ka: "ყველა (50)", en: "All (50)" },
                  { id: "holy-land", ka: "წმინდა მიწა (20)", en: "Holy Land (20)" },
                  { id: "egypt-mesopotamia", ka: "ეგვიპტე და სინა (12)", en: "Egypt & Sinai (12)" },
                  { id: "mediterranean", ka: "საბერძნეთი და რომი (13)", en: "Greece & Rome (13)" },
                  { id: "georgian-bridge", ka: "ქართული ხიდი (5)", en: "Georgian Bridge (5)" },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  data-active={cityRegion === f.id ? "true" : "false"}
                  onClick={() => setCityRegion(f.id)}
                  className="btn-ed-chip !px-3 !py-1 !text-[12px]"
                >
                  {lang === "ka" ? f.ka : f.en}
                </button>
              ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            tab === "rustaveli"
              ? lang === "ka"
                ? "ძიება 40 სტროფში..."
                : "Search 40 stanzas..."
              : lang === "ka"
                ? "ძიება 50 ქალაქში..."
                : "Search 50 cities..."
          }
          className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)] sm:w-56"
        />
      </div>

      {/* Content 2-Column Editorial View */}
      {tab === "rustaveli" ? (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="max-h-[460px] divide-y divide-[var(--border-hairline)] overflow-y-auto border-y border-[var(--border-hairline)] lg:col-span-5">
            {visibleStanzas.map((s) => {
              const selected = s.id === activeStanza.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveRusId(s.id)}
                  className={`flex w-full cursor-pointer items-start justify-between gap-3 px-3 py-3 text-left transition ${
                    selected ? "bg-[var(--bg-surface)]" : "hover:bg-[var(--bg-surface)]/60"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-mono-num text-[10.5px] text-[var(--accent)]">
                      {s.stanzaRef} · {lang === "ka" ? s.echoSourceKa : s.echoSourceEn}
                    </div>
                    <div
                      className={`mt-0.5 line-clamp-2 text-[13.5px] leading-snug ${
                        selected
                          ? "font-semibold text-[var(--text-primary)]"
                          : "font-medium text-[var(--text-secondary)]"
                      }`}
                    >
                      {lang === "ka" ? s.quoteKa : s.quoteEn}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <article className="flex flex-col justify-between gap-6 border-t border-[var(--border-hairline)] pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="space-y-5">
              <div className="font-mono-num text-[11.5px] text-[var(--accent)]">
                {activeStanza.stanzaRef} ·{" "}
                {lang === "ka" ? activeStanza.echoSourceKa : activeStanza.echoSourceEn}
              </div>

              <blockquote className="border-l-2 border-[var(--accent)] pl-4 font-serif text-[21px] leading-[1.6] text-[var(--text-primary)]">
                „{lang === "ka" ? activeStanza.quoteKa : activeStanza.quoteEn}“
              </blockquote>

              <div className="border-t border-[var(--border-hairline)] pt-4">
                <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  {lang === "ka"
                    ? "ფილოსოფიურ-ბიბლიური პარალელი"
                    : "Philosophical & Biblical Echo"}
                </div>
                <p className="mt-1.5 text-[14.5px] leading-[1.75] text-[var(--text-secondary)]">
                  {lang === "ka" ? activeStanza.insightKa : activeStanza.insightEn}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-4">
              <button type="button" onClick={copyStanza} className="btn-ed-secondary">
                {copied
                  ? lang === "ka"
                    ? "დაკოპირდა ✓"
                    : "Copied ✓"
                  : lang === "ka"
                    ? "სტროფის კოპირება"
                    : "Copy Stanza"}
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadVersePosterPng({
                    bookTitle: `შოთა რუსთაველი · ${activeStanza.stanzaRef}`,
                    chapter: 1,
                    verse: 1,
                    text: lang === "ka" ? activeStanza.quoteKa : activeStanza.quoteEn,
                    lang,
                  })
                }
                className="btn-ed-secondary"
              >
                {lang === "ka" ? "PNG პოსტერი" : "PNG Poster"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSimpleMode(false);
                  setLens("atlas");
                  selectNode(activeStanza.nodeId);
                }}
                className="btn-ed-primary"
              >
                {lang === "ka" ? "გახსენი ატლასში →" : "Open in Atlas →"}
              </button>
            </div>
          </article>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="max-h-[460px] divide-y divide-[var(--border-hairline)] overflow-y-auto border-y border-[var(--border-hairline)] lg:col-span-5">
            {visibleCities.map((c) => {
              const selected = c.id === activeCity.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCityId(c.id)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-3 text-left transition ${
                    selected ? "bg-[var(--bg-surface)]" : "hover:bg-[var(--bg-surface)]/60"
                  }`}
                >
                  <div className="min-w-0">
                    <div
                      className={`text-[14px] leading-snug ${
                        selected
                          ? "font-semibold text-[var(--text-primary)]"
                          : "font-medium text-[var(--text-secondary)]"
                      }`}
                    >
                      {lang === "ka" ? c.nameKa : c.nameEn}
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">
                      {c.era}
                    </div>
                  </div>
                  <span className="font-mono-num shrink-0 text-[11px] text-[var(--accent)]">
                    {c.keyRef}
                  </span>
                </button>
              );
            })}
          </div>

          <article className="flex flex-col justify-between gap-5 border-t border-[var(--border-hairline)] pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-[var(--text-muted)]">
                <span className="font-mono-num font-semibold text-[var(--accent)]">
                  {activeCity.keyRef}
                </span>
                <span>·</span>
                <span>{activeCity.era}</span>
              </div>

              <h3 className="font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                {lang === "ka" ? activeCity.nameKa : activeCity.nameEn}
              </h3>

              <p className="text-[14.5px] leading-[1.75] text-[var(--text-primary)]">
                {lang === "ka" ? activeCity.summaryKa : activeCity.summaryEn}
              </p>

              <div className="border-t border-[var(--border-hairline)] pt-4">
                <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  {lang === "ka" ? "არქეოლოგია და ძეგლი დღეს" : "Archaeology & Heritage Today"}
                </div>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                  {lang === "ka" ? activeCity.archaeologyKa : activeCity.archaeologyEn}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-4">
              <button
                type="button"
                onClick={() => {
                  setSimpleMode(false);
                  setLens("atlas");
                  selectNode(activeCity.nodeId);
                }}
                className="btn-ed-primary"
              >
                {lang === "ka" ? "გახსენი ატლასში →" : "Open in Atlas →"}
              </button>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import {
  PRAYER_HYMN_TREASURY,
  type PrayerCategory,
} from "@/data/knowledge/prayer-hymn-treasury-24";
import {
  GREAT_LENT_STAGES,
  LITURGICAL_12_FEASTS_AND_PASCHA,
} from "@/data/knowledge/liturgical-12-feasts-lent";
import { downloadVersePosterPng } from "@/domain/versePosterExport";
import { useAtlas } from "@/state/AtlasContext";

const PRAYER_TABS: Array<{ id: "all" | PrayerCategory; ka: string; en: string }> = [
  { id: "all", ka: "ყველა (40)", en: "All (40)" },
  { id: "scripture", ka: "წმინდა წერილი", en: "Scripture" },
  { id: "daily", ka: "ყოველდღიური", en: "Daily" },
  { id: "patristic", ka: "წმინდა მამები", en: "Patristic" },
  { id: "georgian", ka: "ქართული გალობა", en: "Georgian Hymns" },
];

export function PrayerHymnTreasuryView() {
  const { lang, setLens, selectNode } = useAtlas();
  const [sectionTab, setSectionTab] = useState<"prayers" | "feasts" | "lent">("prayers");
  const [cat, setCat] = useState<"all" | PrayerCategory>("all");
  const [query, setQuery] = useState<string>("");
  const [activeId, setActiveId] = useState<string>(PRAYER_HYMN_TREASURY[0].id);
  const [copied, setCopied] = useState<boolean>(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRAYER_HYMN_TREASURY.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (!q) return true;
      return (
        p.titleKa.toLowerCase().includes(q) ||
        p.titleEn.toLowerCase().includes(q) ||
        p.textKa.toLowerCase().includes(q) ||
        p.originKa.toLowerCase().includes(q)
      );
    });
  }, [cat, query]);

  const active = visible.find((p) => p.id === activeId) ?? visible[0] ?? PRAYER_HYMN_TREASURY[0];

  function handleCopy() {
    const title = lang === "ka" ? active.titleKa : active.titleEn;
    const body = lang === "ka" ? active.textKa : active.textEn;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(`${title}\n\n${body}`).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section
      id="reading-prayer-treasury"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      {/* Editorial Header + 3-Way Liturgical Mode Switch */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "ლიტურგიკული წელი და ლოცვანი · 40 ტექსტი · 12 დღესასწაული"
              : "Liturgical Year & Prayer Treasury · 40 Texts · 12 Great Feasts"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "ლოცვანი, ქართული ჰიმნოგრაფია და დღესასწაულები"
              : "Prayers, Georgian Hymns & Liturgical Calendar"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "მამაო ჩვენოდან და ქართული იამბიკოებიდან 12 დიდ დღესასწაულამდე, ტროპარებამდე და დიდი მარხვის კვირიაკეებამდე."
              : "From the Lord's Prayer and Georgian hymns to the Twelve Great Feasts, Pascha, and the journey of Great Lent."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            data-active={sectionTab === "prayers" ? "true" : "false"}
            onClick={() => setSectionTab("prayers")}
            className="btn-ed-chip"
          >
            {lang === "ka" ? "ლოცვანი და ჰიმნები (40)" : "Prayers & Hymns (40)"}
          </button>
          <button
            type="button"
            data-active={sectionTab === "feasts" ? "true" : "false"}
            onClick={() => setSectionTab("feasts")}
            className="btn-ed-chip"
          >
            {lang === "ka" ? "12 დღესასწაული და აღდგომა" : "12 Great Feasts & Pascha"}
          </button>
          <button
            type="button"
            data-active={sectionTab === "lent" ? "true" : "false"}
            onClick={() => setSectionTab("lent")}
            className="btn-ed-chip"
          >
            {lang === "ka" ? "დიდი მარხვის გზა" : "Great Lent Navigator"}
          </button>
        </div>
      </div>

      {/* MODE 1: 40 Prayers & Hymns */}
      {sectionTab === "prayers" && (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {PRAYER_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  data-active={cat === t.id ? "true" : "false"}
                  onClick={() => setCat(t.id)}
                  className="btn-ed-chip"
                >
                  {lang === "ka" ? t.ka : t.en}
                </button>
              ))}
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === "ka" ? "ძიება 40 ლოცვაში..." : "Search 40 prayers..."}
              className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)] sm:w-56"
            />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Index */}
            <div className="max-h-[480px] divide-y divide-[var(--border-hairline)] overflow-y-auto pr-2 lg:col-span-5">
              {visible.map((p) => {
                const isActive = p.id === active.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveId(p.id)}
                    className={`block w-full py-3 text-left transition-colors ${
                      isActive
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-primary)] hover:text-[var(--accent)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[14px] ${isActive ? "font-semibold" : "font-medium"}`}>
                        {lang === "ka" ? p.titleKa : p.titleEn}
                      </span>
                      {isActive && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />}
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">
                      {lang === "ka" ? p.originKa : p.originEn}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Reading Spread */}
            <div className="flex flex-col justify-between border-t border-[var(--border-hairline)] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
              <div>
                <p className="text-[11.5px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
                  {lang === "ka" ? active.originKa : active.originEn}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-medium text-[var(--text-primary)] md:text-[28px]">
                  {lang === "ka" ? active.titleKa : active.titleEn}
                </h3>

                <blockquote className="mt-5 font-serif text-[17.5px] leading-[1.85] text-[var(--text-primary)] md:text-[19px]">
                  {lang === "ka" ? active.textKa : active.textEn}
                </blockquote>

                <p className="mt-5 border-l-2 border-[var(--accent-border)] pl-4 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {lang === "ka" ? active.noteKa : active.noteEn}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-4">
                <button type="button" onClick={handleCopy} className="btn-ed-chip">
                  {copied
                    ? lang === "ka"
                      ? "დაკოპირდა"
                      : "Copied"
                    : lang === "ka"
                    ? "ტექსტის კოპირება"
                    : "Copy text"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadVersePosterPng({
                      bookTitle: lang === "ka" ? active.titleKa : active.titleEn,
                      chapter: 1,
                      verse: 1,
                      text: lang === "ka" ? active.textKa : active.textEn,
                      lang,
                    })
                  }
                  className="btn-ed-ghost"
                >
                  {lang === "ka" ? "შენახვა (PNG)" : "Save image"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(active.nodeId);
                  }}
                  className="btn-ed-ghost"
                >
                  {lang === "ka" ? "იხილე ატლასში" : "Inspect in Atlas"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: 12 Great Feasts + Pascha */}
      {sectionTab === "feasts" && (
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
          {LITURGICAL_12_FEASTS_AND_PASCHA.map((f) => (
            <article
              key={f.id}
              className="flex flex-col justify-between border-t border-[var(--border-hairline)] pt-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-num text-[11.5px] font-medium text-[var(--accent)]">
                    {f.order} · {lang === "ka" ? f.dateKa : f.dateEn}
                  </span>
                  <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                    {lang === "ka" ? f.gospelLabelKa : f.gospelLabelEn}
                  </span>
                </div>
                <h3 className="mt-1.5 font-serif text-lg font-medium text-[var(--text-primary)]">
                  {lang === "ka" ? f.titleKa : f.titleEn}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {lang === "ka" ? f.meaningKa : f.meaningEn}
                </p>
                <p className="mt-2.5 border-l-2 border-[var(--accent-border)] pl-3 font-serif text-[13px] italic leading-relaxed text-[var(--text-muted)]">
                  „{lang === "ka" ? f.troparionKa : f.troparionEn}“
                </p>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(f.nodeId);
                  }}
                  className="btn-ed-ghost -ml-2 h-7 px-2 text-xs text-[var(--accent)]"
                >
                  {lang === "ka" ? "იხილე ატლასში" : "Inspect in Atlas"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* MODE 3: Great Lent 10-Stage Navigator */}
      {sectionTab === "lent" && (
        <div className="mt-6 divide-y divide-[var(--border-hairline)]">
          {GREAT_LENT_STAGES.map((st, idx) => (
            <article
              key={st.id}
              className="grid grid-cols-1 gap-3 py-4 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-3">
                <div className="font-mono-num text-[11.5px] font-medium text-[var(--accent)]">
                  {String(idx + 1).padStart(2, "0")} · {lang === "ka" ? st.weekKa : st.weekEn}
                </div>
                <div className="mt-0.5 font-mono-num text-[11px] text-[var(--text-muted)]">
                  {lang === "ka" ? st.gospelRefKa : st.gospelRefEn}
                </div>
              </div>
              <div className="md:col-span-7">
                <h3 className="font-serif text-[16.5px] font-medium text-[var(--text-primary)]">
                  {lang === "ka" ? st.titleKa : st.titleEn}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                  {lang === "ka" ? st.themeKa : st.themeEn}
                </p>
              </div>
              <div className="md:col-span-2 md:text-right">
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(st.nodeId);
                  }}
                  className="btn-ed-ghost h-7 px-2 text-xs"
                >
                  {lang === "ka" ? "ატლასში" : "Atlas"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

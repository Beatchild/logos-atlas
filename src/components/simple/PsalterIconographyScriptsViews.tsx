"use client";

import React, { useMemo, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import { AnimatedCounter } from "@/components/ui/EditorialMotion";
import {
  GEORGIAN_META_BY_CHAR,
  GEORGIAN_SCRIPT_SPECIMENS,
  ICONOGRAPHY_CODES,
  LIVING_PSALTER,
  toAsomtavruli,
  toNuskhuri,
} from "@/data/knowledge/psalter-iconography-scripts";

/** 1. The Living Psalter — 12 Psalms for 12 Human States (for ReadingPrismView) */
export function LivingPsalterSection() {
  const { lang, selectNode, setLens } = useAtlas();
  const [activeId, setActiveId] = useState<string>(LIVING_PSALTER[0].id);
  const current = LIVING_PSALTER.find((p) => p.id === activeId) ?? LIVING_PSALTER[0];
  const loc = current[lang];

  return (
    <section className="space-y-4 border-t border-[var(--border-hairline)] pt-7">
      <div className="space-y-1">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "წმ. ათანასე დიდის ტრადიცია · 12 ადამიანური მდგომარეობა"
            : "St. Athanasius's Tradition · 12 Human States"}
        </div>
        <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka" ? "ფსალმუნთა ცოცხალი სარკე" : "The Living Psalter"}
        </h2>
        <p className="max-w-[68ch] text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "აირჩიე მდგომარეობა, რომელსაც ახლა განიცდი — ნახე რომელი ფსალმუნი პასუხობს მას, როგორ განმარტავენ მამები და რა პრაქტიკული ნაბიჯით დაიწყო დღე."
            : "Select what you are experiencing right now—discover the matching Psalm (LXX & Hebrew numbering), patristic insight, and one grounded daily practice."}
        </p>
      </div>

      {/* 12 State Selector Pills */}
      <div className="flex flex-wrap gap-1.5">
        {LIVING_PSALTER.map((entry) => {
          const active = entry.id === current.id;
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => setActiveId(entry.id)}
              className={`cursor-pointer rounded-[6px] border px-3 py-1.5 text-[12px] transition ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              {entry[lang].state}
            </button>
          );
        })}
      </div>

      {/* Focused Psalm Card */}
      <article
        key={current.id}
        className="editorial-enter rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-num rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-bright)]">
              {current.lxxRef}
            </span>
            <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
              {current.mtRef}
            </span>
            <span className="text-[12px] text-[var(--text-muted)]">·</span>
            <span className="text-[13px] font-semibold text-[var(--text-primary)]">
              {loc.state}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setLens("atlas");
              selectNode(current.relatedNodeId);
            }}
            className="inline-flex cursor-pointer items-center gap-1 text-[11.5px] font-medium text-[var(--accent-bright)] hover:underline"
          >
            {lang === "ka" ? "ატლასში ნახვა →" : "Open in Atlas →"}
          </button>
        </div>

        <blockquote className="font-serif-ed mt-4 border-l-2 border-[var(--accent)] pl-4 text-[16px] leading-[1.7] text-[var(--text-primary)] md:text-[17.5px]">
          {loc.verse}
        </blockquote>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 p-4">
            <div className="font-mono-num text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {lang === "ka" ? "მამებისა და ტრადიციის ხედვა" : "Patristic Insight"}
            </div>
            <p className="mt-1.5 text-[13px] leading-[1.65] text-[var(--text-secondary)]">
              {loc.patristicNote}
            </p>
          </div>
          <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 p-4">
            <div className="font-mono-num text-[10px] uppercase tracking-[0.12em] text-[var(--accent-bright)]">
              {lang === "ka" ? "1-წუთიანი პრაქტიკა დღეს" : "1-Minute Practice Today"}
            </div>
            <p className="mt-1.5 text-[13px] leading-[1.65] text-[var(--text-primary)]">
              {loc.dailyPractice}
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}

/** 2. Iconography Decoder — 8 Visual Codes Inside Every Icon (for ArtifactsView -> cathedral) */
export function IconographyDecoderSection() {
  const { lang, selectNode, setLens } = useAtlas();
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const active = ICONOGRAPHY_CODES[selectedIdx] ?? ICONOGRAPHY_CODES[0];
  const loc = active[lang];

  return (
    <section className="space-y-4 border-t border-[var(--border-hairline)] pt-7">
      <div className="space-y-1">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "როგორ წავიკითხოთ ხატი · 8 ვიზუალური კოდი"
            : "How to Read an Icon · 8 Visual Codes"}
        </div>
        <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka" ? "ხატწერის ანატომია: 8 საიდუმლო ნიშანი" : "Iconography Decoder: 8 Hidden Visual Codes"}
        </h2>
        <p className="max-w-[68ch] text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "ხატი პორტრეტი არ არის — ის ფერებით დაწერილი წიგნია. დააწექი თითოეულ კოდს და გაიგე, რას ნიშნავს შარავანდედის ასოები, თითების მოყვანილობა და ფერების ენა."
            : "An icon is not a portrait—it is theology written in pigment and gold. Click any code below to decode its meaning and Georgian heritage."}
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.42fr_0.58fr]">
        {/* Left: 8 Numbered Code Selectors */}
        <div className="divide-y divide-[var(--border-hairline)] overflow-hidden rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {ICONOGRAPHY_CODES.map((code, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={code.number}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition ${
                  isSelected
                    ? "bg-[var(--accent-soft)] text-[var(--text-primary)]"
                    : "hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono-num text-[11px] font-semibold text-[var(--accent-bright)]">
                    {code.number}
                  </span>
                  <span className={`text-[13px] ${isSelected ? "font-semibold" : "font-medium"}`}>
                    {code[lang].title}
                  </span>
                </div>
                <span className="font-mono-num shrink-0 text-[10.5px] text-[var(--text-muted)]">
                  {code.symbol}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Decoded Detail Plate */}
        <article
          key={active.number}
          className="editorial-enter flex flex-col justify-between rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
              <div>
                <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                  {active.number} / 08 · {active.symbol}
                </div>
                <h3 className="font-display mt-1 text-[20px] font-semibold text-[var(--text-primary)]">
                  {loc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(active.relatedNodeId);
                }}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[5px] border border-[var(--border-hairline)] px-2.5 py-1 text-[11px] font-medium text-[var(--accent-bright)] hover:border-[var(--border-hover)]"
              >
                {lang === "ka" ? "ატლასში →" : "Atlas →"}
              </button>
            </div>

            <div>
              <div className="font-mono-num text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {lang === "ka" ? "რას ვხედავთ ხატზე" : "What You See"}
              </div>
              <p className="mt-1 text-[13.5px] leading-[1.68] text-[var(--text-secondary)]">
                {loc.whatYouSee}
              </p>
            </div>

            <div className="border-l-2 border-[var(--accent)] pl-4">
              <div className="font-mono-num text-[10px] uppercase tracking-[0.12em] text-[var(--accent-bright)]">
                {lang === "ka" ? "საიდუმლო მნიშვნელობა" : "Hidden Theological Meaning"}
              </div>
              <p className="mt-1 text-[14px] leading-[1.68] text-[var(--text-primary)]">
                {loc.hiddenMeaning}
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/70 px-4 py-3">
            <span className="font-mono-num text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {lang === "ka" ? "ქართული შედევრი: " : "Georgian Masterpiece: "}
            </span>
            <span className="text-[12.5px] font-medium text-[var(--text-primary)]">
              {loc.georgianExample}
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}

/** 3. Live 3-Script Georgian Paleography & Isopsephy Lab (for ArtifactsView -> manuscripts) */
export function GeorgianScriptsLabSection() {
  const { lang, selectNode, setLens } = useAtlas();
  const [selectedSpecimenId, setSelectedSpecimenId] = useState<string>(GEORGIAN_SCRIPT_SPECIMENS[0].id);
  const [text, setText] = useState<string>(GEORGIAN_SCRIPT_SPECIMENS[1].text);

  const specimen =
    GEORGIAN_SCRIPT_SPECIMENS.find((s) => s.id === selectedSpecimenId) ??
    GEORGIAN_SCRIPT_SPECIMENS[0];

  const asomtavruli = useMemo(() => toAsomtavruli(text), [text]);
  const nuskhuri = useMemo(() => toNuskhuri(text), [text]);

  const letterBreakdown = useMemo(() => {
    const items: Array<{
      char: string;
      asom: string;
      nusk: string;
      nameKa: string;
      nameEn: string;
      value: number;
    }> = [];
    for (const ch of Array.from(text)) {
      const meta = GEORGIAN_META_BY_CHAR[ch];
      if (meta) {
        items.push({
          char: ch,
          asom: toAsomtavruli(ch),
          nusk: toNuskhuri(ch),
          nameKa: meta.nameKa,
          nameEn: meta.nameEn,
          value: meta.numericValue,
        });
      }
    }
    return items;
  }, [text]);

  const isopsephySum = useMemo(
    () => letterBreakdown.reduce((acc, item) => acc + item.value, 0),
    [letterBreakdown]
  );

  return (
    <section className="space-y-4 border-t border-[var(--border-hairline)] pt-7">
      <div className="space-y-1">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "UNESCO-ს ცოცხალი მემკვიდრეობა · პალეოგრაფიის ლაბორატორია"
            : "UNESCO Living Heritage · Georgian Paleography Lab"}
        </div>
        <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka"
            ? "ქართული დამწერლობის 3 საფეხური და ასო-ციფრები"
            : "Three Georgian Scripts & Classical Isopsephy Lab"}
        </h2>
        <p className="max-w-[68ch] text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "აკრიფე შენი სახელი ან ნებისმიერი ქართული ფრაზა (ან აირჩიე უძველესი წარწერა) და მყისიერად ნახე V საუკუნის ასომთავრულში, IX საუკუნის ნუსხურში და კლასიკურ ასო-ციფრებში."
            : "Type any Georgian word or select a historical inscription below to render it live in 5th-century Asomtavruli, 9th-century Nuskhuri, and classical Georgian numeric values."}
        </p>
      </div>

      {/* Historical Specimen Presets */}
      <div className="flex flex-wrap gap-1.5">
        {GEORGIAN_SCRIPT_SPECIMENS.map((item) => {
          const active = item.id === selectedSpecimenId && text === item.text;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedSpecimenId(item.id);
                setText(item.text);
              }}
              className={`cursor-pointer rounded-[6px] border px-2.5 py-1.5 text-[11.5px] transition ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span className="font-mono-num mr-1.5 text-[10px] text-[var(--accent-bright)]">
                {item.date}
              </span>
              {item[lang].title}
            </button>
          );
        })}
      </div>

      {/* Interactive Input + Historical Note */}
      <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 md:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <label className="flex-1">
            <span className="font-mono-num block text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {lang === "ka" ? "შეიყვანე ქართული ტექსტი (მხედრულით)" : "Enter Georgian Text (Mkhedruli)"}
            </span>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={lang === "ka" ? "მაგ: პირველითგან იყო სიტყუაჲ" : "e.g. პირველითგან იყო სიტყუაჲ"}
              className="mt-1.5 w-full rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-[15px] text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
            />
          </label>

          <div className="flex shrink-0 items-center gap-3 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2.5">
            <div>
              <div className="font-mono-num text-[9.5px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {lang === "ka" ? "ასო-ციფრთა ჯამი" : "Isopsephy Sum"}
              </div>
              <div className="font-mono-num text-[20px] font-semibold tabular-nums text-[var(--accent-bright)]">
                <AnimatedCounter value={isopsephySum} />
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(specimen.relatedNodeId);
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-[5px] border border-[var(--border-hairline)] px-2 py-1 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              title={specimen[lang].title}
            >
              {lang === "ka" ? "წყარო →" : "Source →"}
            </button>
          </div>
        </div>

        {/* 3 Live Script Renderers */}
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 p-4">
            <div className="flex items-center justify-between font-mono-num text-[10px] text-[var(--accent-bright)]">
              <span>{lang === "ka" ? "I. ასომთავრული" : "I. Asomtavruli"}</span>
              <span>V ს. / 5th c.</span>
            </div>
            <div className="mt-2.5 break-words text-[20px] leading-[1.6] tracking-[0.04em] text-[var(--text-primary)]">
              {asomtavruli
                ? Array.from(asomtavruli).map((ch, idx) => (
                    <span
                      key={`${selectedSpecimenId}-${idx}-${ch}`}
                      className={idx < 18 ? "calligraphy-glyph" : undefined}
                      style={idx < 18 ? { animationDelay: `${Math.min(idx * 16, 220)}ms` } : undefined}
                    >
                      {ch === " " ? "\u00A0" : ch}
                    </span>
                  ))
                : "—"}
            </div>
          </div>

          <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 p-4">
            <div className="flex items-center justify-between font-mono-num text-[10px] text-[var(--accent-bright)]">
              <span>{lang === "ka" ? "II. ნუსხური" : "II. Nuskhuri"}</span>
              <span>IX ს. / 9th c.</span>
            </div>
            <div className="mt-2.5 break-words text-[20px] leading-[1.6] tracking-[0.03em] text-[var(--text-primary)]">
              {nuskhuri || "—"}
            </div>
          </div>

          <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 p-4">
            <div className="flex items-center justify-between font-mono-num text-[10px] text-[var(--accent-bright)]">
              <span>{lang === "ka" ? "III. მხედრული" : "III. Mkhedruli"}</span>
              <span>X–XXI სს.</span>
            </div>
            <div className="mt-2.5 break-words text-[19px] leading-[1.6] text-[var(--text-primary)]">
              {text || "—"}
            </div>
          </div>
        </div>

        {/* Letter-by-letter numeric breakdown (capped cleanly at first 18 letters for readability) */}
        {letterBreakdown.length > 0 && (
          <div className="mt-4 border-t border-[var(--border-hairline)] pt-3.5">
            <div className="mb-2 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              <span>
                {lang === "ka"
                  ? "ასო-ნიშნების ძველი სახელწოდება და რიცხვითი მნიშვნელობა (ძველ ქართულში თარიღები ასოებით იწერებოდა):"
                  : "Classical letter names & numeric values (medieval Georgian manuscripts dated years using letters):"}
              </span>
              {letterBreakdown.length > 18 && (
                <span className="font-mono-num text-[10.5px]">
                  18 / {letterBreakdown.length}
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {letterBreakdown.slice(0, 18).map((item, i) => (
                <div
                  key={`${item.char}-${i}`}
                  className="flex items-center gap-1.5 rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-1 text-[11.5px]"
                >
                  <span className="font-semibold text-[var(--text-primary)]">{item.asom}</span>
                  <span className="text-[var(--text-secondary)]">{item.char}</span>
                  <span className="text-[10.5px] text-[var(--text-muted)]">
                    {lang === "ka" ? item.nameKa : item.nameEn}
                  </span>
                  <span className="font-mono-num text-[10.5px] font-semibold tabular-nums text-[var(--accent-bright)]">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

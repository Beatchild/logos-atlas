"use client";

import React, { useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import {
  BIBLICAL_GENRES_GUIDE,
  GEORGIAN_STATECRAFT_PILLARS,
  SACRED_ARCHITECTURE_STYLES,
} from "@/data/knowledge/genres-architecture-statecraft";

/** 1. How to Read the 8 Literary Genres of the Bible — for ReadingPrismView */
export function BiblicalGenresGuideSection() {
  const { lang, selectNode, setLens } = useAtlas();
  const [selectedId, setSelectedId] = useState<string>(BIBLICAL_GENRES_GUIDE[0].id);
  const current =
    BIBLICAL_GENRES_GUIDE.find((g) => g.id === selectedId) ?? BIBLICAL_GENRES_GUIDE[0];
  const loc = current[lang];

  return (
    <section className="space-y-4 border-t border-[var(--border-hairline)] pt-7">
      <div className="space-y-1">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "ჰერმენევტიკის გასაღები · ბიბლიის 8 ლიტერატურული ჟანრი"
            : "Hermeneutics Key · 8 Literary Genres of Scripture"}
        </div>
        <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka"
            ? "როგორ წავიკითხოთ ბიბლიის სხვადასხვა წიგნი სწორად?"
            : "How to Read Each Literary Genre of the Bible"}
        </h2>
        <p className="max-w-[68ch] text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "ბიბლია ერთი წიგნი არ არის — ეს 77 წიგნის ბიბლიოთეკაა. პოეზია არ იკითხება კანონივით, ხოლო აპოკალიფსი — გაზეთივით. აირჩიე ჟანრი და ნახე წაკითხვის გასაღები."
            : "The Bible is a library of 77 books, not a single genre. Poetry is not read like law, nor apocalyptic like journalism. Pick a genre to see its reading key."}
        </p>
      </div>

      {/* 8 Genre Pills */}
      <div className="flex flex-wrap gap-1.5">
        {BIBLICAL_GENRES_GUIDE.map((g) => {
          const active = g.id === current.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedId(g.id)}
              className={`cursor-pointer rounded-[6px] border px-3 py-1.5 text-[12px] transition ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span className="font-mono-num mr-1.5 text-[10px] text-[var(--accent-bright)]">
                {g.number}
              </span>
              {g[lang].name}
            </button>
          );
        })}
      </div>

      {/* Focused Genre Card */}
      <article className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
          <div>
            <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
              {current.number} / 08 · {current.examples}
            </div>
            <h3 className="font-display mt-1 text-[20px] font-semibold text-[var(--text-primary)]">
              {loc.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setLens("atlas");
              selectNode(current.relatedNodeId);
            }}
            className="cursor-pointer font-mono-num text-[11px] text-[var(--accent-bright)] hover:underline"
          >
            {lang === "ka" ? "ატლასში ნახვა →" : "Open in Atlas →"}
          </button>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 p-4">
            <div className="font-mono-num text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {lang === "ka" ? "ხშირი შეცდომა კითხვისას" : "Common Reading Mistake"}
            </div>
            <p className="mt-1.5 text-[13px] leading-[1.65] text-[var(--text-secondary)]">
              {loc.commonMistake}
            </p>
          </div>
          <div className="rounded-[6px] border border-[var(--accent)]/40 bg-[var(--bg-elevated)]/60 p-4">
            <div className="font-mono-num text-[10px] uppercase tracking-[0.12em] text-[var(--accent-bright)]">
              {lang === "ka" ? "სწორი წაკითხვის გასაღები" : "The Reading Key"}
            </div>
            <p className="mt-1.5 text-[13px] leading-[1.65] text-[var(--text-primary)]">
              {loc.readingKey}
            </p>
          </div>
        </div>

        <p className="mt-4 border-l-2 border-[var(--accent)] pl-3.5 text-[13.5px] leading-[1.65] text-[var(--text-primary)]">
          <strong className="font-medium text-[var(--text-primary)]">
            {lang === "ka" ? "მაგალითი: " : "Example: "}
          </strong>
          {loc.sampleInsight}
        </p>
      </article>
    </section>
  );
}

/** 2. Six Great Sacred Architecture Styles Compared — for ArtifactsView -> cathedral */
export function SacredArchitectureStylesSection() {
  const { lang, selectNode, setLens } = useAtlas();

  return (
    <section className="space-y-4 border-t border-[var(--border-hairline)] pt-7">
      <div className="space-y-1">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "ქვაში ნათქვამი თეოლოგია · 6 არქიტექტურული სტილი"
            : "Theology in Stone · 6 Sacred Architecture Styles"}
        </div>
        <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka"
            ? "როგორ ამოვიცნოთ ტაძრის სტილი ერთი შეხედვით?"
            : "How to Recognize 6 Great Church Architecture Styles"}
        </h2>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
        {SACRED_ARCHITECTURE_STYLES.map((st) => {
          const loc = st[lang];
          return (
            <article
              key={st.id}
              className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-num text-[10px]">
                  <span className="font-semibold text-[var(--accent-bright)]">{st.era}</span>
                  <span className="truncate text-[var(--text-muted)]">{st.signature}</span>
                </div>
                <h3 className="font-display mt-1.5 text-[17.5px] leading-snug font-semibold text-[var(--text-primary)]">
                  {loc.name}
                </h3>
                <p className="mt-2 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
                  <strong className="font-medium text-[var(--text-primary)]">
                    {lang === "ka" ? "ნიშანი: " : "Spot it: "}
                  </strong>
                  {loc.howToSpot}
                </p>
                <p className="mt-2 border-l-2 border-[var(--accent)] pl-2.5 text-[12.5px] leading-[1.6] text-[var(--text-primary)]">
                  {loc.theologyInStone}
                </p>
                <div className="mt-2.5 text-[11.5px] text-[var(--text-muted)]">
                  {loc.examples}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(st.relatedNodeId);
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

/** 3. Eight Pillars of Georgian Christian Statecraft & Ethics — for ArtifactsView -> manuscripts */
export function GeorgianStatecraftSection() {
  const { lang, selectNode, setLens } = useAtlas();

  return (
    <section className="space-y-4 border-t border-[var(--border-hairline)] pt-7">
      <div className="space-y-1">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "სახელმწიფო, ღირსება და ეთიკა · IV–XX საუკუნეები"
            : "Statecraft, Dignity & Ethics · 4th–20th Centuries"}
        </div>
        <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka"
            ? "ქართული ქრისტიანული სახელმწიფოებრიობის 8 საყრდენი"
            : "8 Pillars of Georgian Christian Statecraft & Ethics"}
        </h2>
        <p className="max-w-[68ch] text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "მეფეები, დედოფლები და მოაზროვნეები, რომლებმაც რწმენა გადააქციეს განათლებად, შემწყნარებლობად, სამართლიანობად და თავგანწირვად."
            : "Kings, queens, and thinkers who translated Christian conscience into academies, civic tolerance, legal humanism, and personal courage."}
        </p>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2">
        {GEORGIAN_STATECRAFT_PILLARS.map((fig) => {
          const loc = fig[lang];
          return (
            <article
              key={fig.id}
              className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-num text-[10px]">
                  <span className="font-semibold text-[var(--accent-bright)]">{fig.years}</span>
                  <span className="text-[var(--text-muted)]">{loc.title}</span>
                </div>
                <h3 className="font-display mt-1 text-[18px] font-semibold text-[var(--text-primary)]">
                  {loc.name}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                  {loc.legacy}
                </p>
                <p className="mt-2 border-l-2 border-[var(--accent)] pl-2.5 text-[12.5px] leading-[1.6] text-[var(--text-primary)]">
                  {loc.ethicalBreakthrough}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(fig.relatedNodeId);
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

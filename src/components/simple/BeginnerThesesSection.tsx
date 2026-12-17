"use client";

import React, { useMemo, useState } from "react";
import {
  CHRISTIANITY_THESES,
  THESIS_CATEGORIES,
  type BeginnerThesis,
  type ThesisCategory,
} from "@/data/knowledge/christianity-theses";
import { NODE_BY_ID } from "@/data/knowledge";
import { NODE_ARTWORKS } from "@/data/knowledge/node-artworks";
import { downloadMuseumCardPng } from "@/domain/museumCardExport";
import { useAtlas } from "@/state/AtlasContext";

export function BeginnerThesesSection({
  compact = false,
  onJumpNode,
}: {
  compact?: boolean;
  onJumpNode?: () => void;
}) {
  const { lang, eraColors, setSimpleMode, setLens, selectNode } = useAtlas();
  const [category, setCategory] = useState<ThesisCategory | "all">("all");
  const [activeId, setActiveId] = useState<string>(CHRISTIANITY_THESES[0].id);
  const [speaking, setSpeaking] = useState<boolean>(false);

  const filtered = useMemo(
    () =>
      category === "all"
        ? CHRISTIANITY_THESES
        : CHRISTIANITY_THESES.filter((item) => item.category === category),
    [category]
  );

  const active: BeginnerThesis =
    filtered.find((item) => item.id === activeId) ?? filtered[0] ?? CHRISTIANITY_THESES[0];

  const activeIdx = filtered.findIndex((item) => item.id === active.id);
  const prevThesis = activeIdx > 0 ? filtered[activeIdx - 1] : null;
  const nextThesis = activeIdx >= 0 && activeIdx < filtered.length - 1 ? filtered[activeIdx + 1] : null;

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  const selectThesis = (id: string) => {
    stopSpeech();
    setActiveId(id);
  };

  const toggleSpeak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speaking) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const loc = active[lang];
    const utter = new SpeechSynthesisUtterance(`${loc.question}. ${loc.thesis} ${loc.explanation}`);
    utter.lang = lang === "ka" ? "ka-GE" : "en-US";
    utter.rate = 0.94;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const jumpToAtlasNode = (nodeId: string) => {
    stopSpeech();
    setSimpleMode(false);
    setLens("atlas");
    selectNode(nodeId);
    onJumpNode?.();
  };

  const loc = active[lang];
  const thesisArtwork =
    active.relatedNodes.map((id) => NODE_ARTWORKS[id]).find(Boolean) ?? null;

  return (
    <section
      id="christianity-theses"
      className={compact ? "space-y-4" : "border-b border-[var(--border-hairline)] pb-10"}
    >
      {/* When embedded in Simple Mode (compact), skip duplicate H2 and show a single calm filter strip */}
      {compact ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[13.5px] text-[var(--text-secondary)]">
            {lang === "ka"
              ? "12 მოკლე თეზისი რთული ტერმინების გარეშე — აირჩიე თემა ან იკითხე თანმიმდევრობით."
              : "12 plain-language theses without jargon — filter by topic or read in order."}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {THESIS_CATEGORIES.map((cat) => {
              const selected = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setCategory(cat.id);
                  }}
                  className={`cursor-pointer whitespace-nowrap rounded-[5px] px-2.5 py-1 text-[12px] transition ${
                    selected
                      ? "bg-[var(--chrome-active-bg)] font-medium text-[var(--chrome-active-ink)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {cat[lang]}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
              {lang === "ka"
                ? "12 მთავარი თეზისი · გზამკვლევი დამწყებთათვის"
                : "12 CORE THESES · BEGINNER GUIDE TO CHRISTIANITY"}
            </div>
            <h2 className="font-display mt-1 text-[26px] leading-tight font-semibold text-[var(--text-primary)] md:text-[30px]">
              {lang === "ka"
                ? "ქრისტიანობის მთავარი იდეები — მარტივად და გულწრფელად"
                : "Core Ideas of Christianity — Clearly & Honestly"}
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {THESIS_CATEGORIES.map((cat) => {
              const selected = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setCategory(cat.id);
                  }}
                  className={`cursor-pointer whitespace-nowrap rounded-[5px] px-2.5 py-1 text-[12px] transition ${
                    selected
                      ? "bg-[var(--chrome-active-bg)] font-medium text-[var(--chrome-active-ink)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {cat[lang]}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Two-Column Editorial Book Index + Thesis Reading Plate */}
      <div className="mt-5 grid gap-6 lg:grid-cols-[0.4fr_0.6fr]">
        {/* Left: Crisp Numbered Thesis Index */}
        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] lg:self-start">
          {filtered.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectThesis(item.id)}
                className={`group flex w-full cursor-pointer items-baseline gap-3 px-4 py-3 text-left transition ${
                  isSelected
                    ? "bg-[var(--bg-canvas)] text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)]/60 hover:text-[var(--text-primary)]"
                }`}
              >
                <span
                  className={`font-mono-num shrink-0 text-[11px] font-semibold transition-transform duration-200 group-hover:translate-x-0.5 ${
                    isSelected ? "text-[var(--accent-bright)]" : "text-[var(--text-muted)] group-hover:text-[var(--accent-bright)]"
                  }`}
                >
                  {item.number}
                </span>
                <span
                  className={`text-[13.5px] leading-snug transition-transform duration-200 group-hover:translate-x-1 ${
                    isSelected ? "font-semibold" : "font-normal"
                  }`}
                >
                  {item[lang].shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Calm Archival Thesis Reading Sheet */}
        <article
          key={active.id}
          className="anim-drawer-reveal flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 md:p-7"
        >
          <div>
            {thesisArtwork && (
              <figure className="mb-5">
                <div className="overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                  <img
                    src={thesisArtwork.src}
                    alt={lang === "ka" ? thesisArtwork.titleKa : thesisArtwork.titleEn}
                    style={{ objectPosition: thesisArtwork.objectPosition ?? "center 24%" }}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-1.5 flex items-baseline justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                  <span>
                    {lang === "ka" ? thesisArtwork.titleKa : thesisArtwork.titleEn}
                  </span>
                  <span className="shrink-0 font-mono-num text-[10px]">
                    {lang === "ka" ? thesisArtwork.creditKa : thesisArtwork.creditEn}
                  </span>
                </figcaption>
              </figure>
            )}
            {/* Top Meta + Read Aloud */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono-num text-[11px] text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--accent-bright)]">
                  {lang === "ka" ? `თეზისი ${active.number} / 12` : `THESIS ${active.number} / 12`}
                </span>
                <span>·</span>
                <span>{active.scriptureRef}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleSpeak}
                  className={
                    speaking
                      ? "btn-primary h-[30px] px-3 font-mono-num text-[11px]"
                      : "btn-outline h-[30px] px-3 font-mono-num text-[11px]"
                  }
                >
                  {speaking
                    ? lang === "ka"
                      ? "■ გაჩერება"
                      : "■ Stop"
                    : lang === "ka"
                      ? "▶ წამიკითხე"
                      : "▶ Read Aloud"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    void downloadMuseumCardPng({
                      title: loc.question,
                      subtitle: `${active.scriptureRef} · ${lang === "ka" ? `თეზისი ${active.number} / 12` : `Thesis ${active.number} / 12`}`,
                      eraLabel: lang === "ka" ? "12 თეზისი" : "12 Theses",
                      year: active.scriptureRef,
                      body: `${loc.thesis} ${loc.explanation}`,
                      imageUrl: thesisArtwork?.src,
                      lang,
                      filename: `logos-atlas-thesis-${active.number}`,
                    });
                  }}
                  title={lang === "ka" ? "ჩამოტვირთე 1080×1350 PNG ბარათი" : "Download 1080×1350 PNG Card"}
                  className="btn-outline h-[30px] px-2.5 font-mono-num text-[11px]"
                >
                  PNG ↓
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  title={lang === "ka" ? "დაბეჭდე A4 სასწავლო ფურცლად" : "Print A4 Study Sheet"}
                  className="btn-outline hidden h-[30px] px-2.5 font-mono-num text-[11px] sm:inline-flex"
                >
                  A4
                </button>
              </div>
            </div>

            {/* Question Heading */}
            <h3 className="font-display mt-3 text-[24px] leading-[1.22] font-semibold text-[var(--text-primary)] md:text-[27px]">
              {loc.question}
            </h3>

            {/* Highlighted 1-Sentence Thesis */}
            <blockquote className="mt-5 border-l-2 border-[var(--accent)] bg-[var(--bg-canvas)] px-4 py-3.5 text-[15.5px] leading-[1.68] font-medium text-[var(--text-primary)]">
              {loc.thesis}
            </blockquote>

            {/* Plain-Language Explanation (clean book prose, zero redundant uppercase label) */}
            <p className="mt-5 text-[14.5px] leading-[1.76] text-[var(--text-secondary)]">
              {loc.explanation}
            </p>

            {/* Dictionary of Free Speech-Style Frameless Hairline Myth vs. Reality */}
            <div className="mt-6 grid gap-5 border-t border-[var(--border-hairline)] pt-5 sm:grid-cols-2 sm:gap-6">
              <div className="border-l border-[var(--border-hover)] pl-3.5">
                <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  {lang === "ka" ? "ხშირი მითი" : "COMMON MYTH"}
                </div>
                <p className="mt-1.5 text-[13.5px] leading-[1.62] text-[var(--text-secondary)]">
                  {loc.myth}
                </p>
              </div>
              <div className="border-l-2 border-[var(--accent)] pl-3.5">
                <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
                  {lang === "ka" ? "რეალური აზრი" : "REAL MEANING"}
                </div>
                <p className="mt-1.5 text-[13.5px] leading-[1.62] text-[var(--text-primary)]">
                  {loc.reality}
                </p>
              </div>
            </div>

            {/* Practical Daily Takeaway (quiet book colophon line) */}
            <p className="mt-5 border-t border-[var(--border-hairline)] pt-4 text-[13.5px] font-medium text-[var(--text-primary)]">
              {loc.dailyTakeaway}
            </p>
          </div>

          {/* Footer: Related Atlas Nodes + Prev/Next Thesis Navigation */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {active.relatedNodes.map((nid) => {
                const n = NODE_BY_ID[nid];
                if (!n) return null;
                return (
                  <button
                    key={nid}
                    type="button"
                    onClick={() => jumpToAtlasNode(nid)}
                    className="btn-outline h-[28px] gap-1.5 bg-[var(--bg-canvas)] px-2.5 text-[11.5px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-[1px]" style={{ background: eraColors[n.era] }} />
                    {n[lang].shortName} →
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={!prevThesis}
                onClick={() => prevThesis && selectThesis(prevThesis.id)}
                className="btn-outline h-[30px] px-2.5 text-[12px] disabled:opacity-35"
              >
                ← {lang === "ka" ? "წინა" : "Prev"}
              </button>
              <button
                type="button"
                disabled={!nextThesis}
                onClick={() => nextThesis && selectThesis(nextThesis.id)}
                className="btn-primary h-[30px] px-3 text-[12px] disabled:opacity-35"
              >
                {lang === "ka" ? "შემდეგი" : "Next"} →
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

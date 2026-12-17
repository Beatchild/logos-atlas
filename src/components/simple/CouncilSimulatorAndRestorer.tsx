"use client";

import React, { useState } from "react";
import {
  COUNCIL_SIMULATIONS,
  GLOBAL_WORLDS_AND_INNOVATION,
  MANUSCRIPT_FRAGMENTS,
} from "@/data/knowledge/councils-restorer-global";
import { useAtlas } from "@/state/AtlasContext";

/**
 * 1. Historical Ecumenical Council Simulator (#89)
 *    Mounted inside DebatesAndEssaysView ("ისტორია და თხრობა").
 */
export function CouncilSimulatorSection() {
  const { lang, setLens, selectNode } = useAtlas();
  const [simId, setSimId] = useState(COUNCIL_SIMULATIONS[0].id);
  const [pickedChoiceId, setPickedChoiceId] = useState<string | null>(null);

  const sim = COUNCIL_SIMULATIONS.find((c) => c.id === simId) ?? COUNCIL_SIMULATIONS[0];
  const loc = sim[lang];
  const picked = loc.choices.find((c) => c.id === pickedChoiceId) ?? null;

  return (
    <section className="rounded-[6px] border border-[var(--accent-border)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "ისტორიული კრების სიმულაცია · რა მოხდებოდა, სხვა პოზიციას რომ გაემარჯვა?" : "HISTORICAL COUNCIL SIMULATOR · WHAT IF?"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {loc.title}
          </h2>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-[7px] bg-[var(--bg-elevated)] p-1">
          {COUNCIL_SIMULATIONS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setSimId(c.id);
                setPickedChoiceId(null);
              }}
              className={`cursor-pointer rounded-[5px] px-2.5 py-1 font-mono-num text-[11px] transition ${
                c.id === sim.id
                  ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {c.year}
            </button>
          ))}
        </div>
      </div>

      <p className="text-[13.5px] leading-[1.68] text-[var(--text-primary)]">{loc.crisis}</p>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {loc.choices.map((ch) => {
          const active = pickedChoiceId === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => setPickedChoiceId(ch.id)}
              className={`cursor-pointer rounded-[6px] border p-4 text-left transition ${
                active
                  ? "border-[var(--accent)] bg-[var(--bg-elevated)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-hover)]"
              }`}
            >
              <div className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                {ch[lang].label}
              </div>
              <p className="mt-1.5 text-[12.5px] leading-[1.58] text-[var(--text-secondary)]">
                {ch[lang].argument}
              </p>
            </button>
          );
        })}
      </div>

      {picked && (
        <div className="mt-4 rounded-[6px] border border-[var(--accent)] bg-[var(--bg-canvas)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)] uppercase">
              {picked.isHistoricConsensus
                ? lang === "ka"
                  ? "✓ ისტორიული კრების გადაწყვეტილება"
                  : "✓ HISTORIC COUNCIL CONSENSUS"
                : lang === "ka"
                  ? "↺ ალტერნატიული ისტორია (რა შეიცვლებოდა)"
                  : "↺ COUNTERFACTUAL HISTORY"}
            </span>
            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(sim.relatedNodeId);
              }}
              className="cursor-pointer font-mono-num text-[11px] text-[var(--accent-bright)] hover:underline"
            >
              {lang === "ka" ? "გახსენი ატლასში →" : "Open in Atlas →"}
            </button>
          </div>
          <p className="mt-2 text-[13.5px] leading-[1.68] text-[var(--text-primary)]">
            {picked[lang].consequence}
          </p>
        </div>
      )}
    </section>
  );
}

/**
 * 2. Interactive Manuscript Restorer (#83)
 *    Mounted inside ArtifactsView ("ხელნაწერები და ქართული").
 */
export function ManuscriptRestorerSection() {
  const { lang, setLens, selectNode } = useAtlas();
  const [fragIdx, setFragIdx] = useState(0);
  const [chosenOpt, setChosenOpt] = useState<number | null>(null);
  const [restoredCount, setRestoredCount] = useState(0);

  const frag = MANUSCRIPT_FRAGMENTS[fragIdx] ?? MANUSCRIPT_FRAGMENTS[0];
  const loc = frag[lang];

  const handlePick = (idx: number) => {
    if (chosenOpt !== null) return;
    setChosenOpt(idx);
    if (idx === frag.correctOptionIdx) setRestoredCount((c) => c + 1);
  };

  const nextFrag = () => {
    setChosenOpt(null);
    setFragIdx((i) => (i + 1) % MANUSCRIPT_FRAGMENTS.length);
  };

  return (
    <section className="rounded-[6px] border border-[var(--accent-border)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "ხელნაწერის რესტავრატორი · პალეოგრაფიის ლაბორატორია" : "MANUSCRIPT RESTORER · PALEOGRAPHY LAB"}
          </div>
          <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
            {loc.manuscript} <span className="text-[16px] font-normal text-[var(--text-muted)]">({frag.century})</span>
          </h2>
        </div>

        <span className="font-mono-num text-[11.5px] text-[var(--text-secondary)]">
          {fragIdx + 1} / {MANUSCRIPT_FRAGMENTS.length} · {lang === "ka" ? `აღდგენილი: ${restoredCount}` : `Restored: ${restoredCount}`}
        </span>
      </div>

      {/* Damaged Parchment Fragment */}
      <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
        <div className="font-mono-num text-[10.5px] text-[var(--text-muted)]">{frag.sourceRef}</div>
        <p className="font-serif-ed mt-2.5 text-[18px] leading-[1.7] text-[var(--text-primary)]">
          „{loc.beforeBlank}
          <span
            className={`mx-1 inline-block rounded-[4px] border px-2.5 py-0.5 font-sans text-[15px] font-semibold not-italic ${
              chosenOpt === null
                ? "border-dashed border-[var(--accent)] bg-[var(--bg-elevated)] text-[var(--accent-bright)]"
                : chosenOpt === frag.correctOptionIdx
                  ? "border-emerald-600 bg-emerald-600/15 text-emerald-700 dark:text-emerald-300"
                  : "border-rose-500 bg-rose-500/15 text-[var(--text-primary)]"
            }`}
          >
            {chosenOpt === null ? "[ ... ]" : loc.options[frag.correctOptionIdx]}
          </span>
          {loc.afterBlank}“
        </p>
        <p className="mt-2.5 font-mono-num text-[11px] text-[var(--accent-bright)]">
          {lang === "ka" ? "მინიშნება: " : "Clue: "}
          {loc.clue}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {loc.options.map((opt, idx) => {
          const isCorrect = chosenOpt !== null && idx === frag.correctOptionIdx;
          const isWrong = chosenOpt === idx && idx !== frag.correctOptionIdx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handlePick(idx)}
              className={`cursor-pointer rounded-[6px] border px-4 py-1.5 text-[13px] font-medium transition ${
                isCorrect
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : isWrong
                    ? "border-rose-500 bg-rose-500/15 text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)]"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {chosenOpt !== null && (
        <div className="mt-4 flex flex-col justify-between gap-3 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:flex-row sm:items-center">
          <p className="text-[13px] leading-[1.6] text-[var(--text-primary)]">{loc.explanation}</p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(frag.relatedNodeId);
              }}
              className="cursor-pointer rounded-[6px] border border-[var(--border-hairline)] px-3 py-1.5 font-mono-num text-[11px] text-[var(--text-secondary)] hover:text-[var(--accent-bright)]"
            >
              {lang === "ka" ? "ატლასში →" : "Atlas →"}
            </button>
            <button
              type="button"
              onClick={nextFrag}
              className="cursor-pointer rounded-[6px] bg-[var(--chrome-active-bg)] px-3.5 py-1.5 font-mono-num text-[11px] font-medium text-[var(--chrome-active-ink)]"
            >
              {lang === "ka" ? "შემდეგი ფრაგმენტი →" : "Next Fragment →"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

/**
 * 3. Forgotten Global Christian Worlds, Monastic Innovation & Apophatic Dialogue (#38, #64, #29)
 *    Mounted inside ArtifactsView ("არქეოლოგია და სამყაროები").
 */
export function GlobalWorldsAndDialogueSection() {
  const { lang, setLens, selectNode } = useAtlas();

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
          {lang === "ka" ? "გლობალური მემკვიდრეობა · ჩინეთიდან ნუბიამდე, ინდოეთამდე და ეთიოპიამდე" : "GLOBAL CHRISTIAN HORIZONS · CHINA, NUBIA, INDIA, ETHIOPIA"}
        </div>
        <h2 className="font-display mt-1 text-[23px] font-semibold text-[var(--text-primary)]">
          {lang === "ka" ? "დავიწყებული ქრისტიანული სამყაროები, ინოვაცია და დიალოგი" : "Forgotten Worlds, Monastic Innovation & Philosophical Dialogue"}
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {GLOBAL_WORLDS_AND_INNOVATION.map((g) => {
          const loc = g[lang];
          return (
            <article
              key={g.id}
              className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
            >
              <div>
                <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                  {g.region} · {g.era}
                </div>
                <h3 className="font-display mt-1 text-[18.5px] font-semibold text-[var(--text-primary)]">
                  {loc.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.64] text-[var(--text-primary)]">{loc.story}</p>
                <p className="mt-2 border-l-2 border-[var(--accent)] pl-2.5 text-[12.5px] leading-[1.58] text-[var(--text-secondary)]">
                  {loc.whySurprising}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(g.relatedNodeId);
                }}
                className="mt-3 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
              >
                {lang === "ka" ? "ატლასში ნახვა →" : "Open in Atlas →"}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

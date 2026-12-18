"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  GEORGIAN_THOUGHT_50,
  type GeorgianThoughtEra,
} from "@/data/knowledge/georgian-thought-50";
import { downloadVersePosterPng } from "@/domain/versePosterExport";
import { useAtlas } from "@/state/AtlasContext";

const ERA_TABS: Array<{ id: "all" | GeorgianThoughtEra; ka: string; en: string }> = [
  { id: "all", ka: "ყველა (50)", en: "All (50)" },
  { id: "early-athos", ka: "V–XI სს. (10)", en: "5th–11th c. (10)" },
  { id: "golden-age", ka: "ოქროს ხანა (10)", en: "Golden Age (10)" },
  { id: "renaissance", ka: "XVII–XVIII სს. (10)", en: "17th–18th c. (10)" },
  { id: "nineteenth", ka: "XIX ს. (10)", en: "19th c. (10)" },
  { id: "twentieth", ka: "XX ს. (10)", en: "20th c. (10)" },
];

function playSoftChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(528, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.8);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.8);
  } catch {
    // Audio unavailable
  }
}

export function GeorgianThoughtAnthologyView() {
  const { lang, setLens, selectNode } = useAtlas();
  const [era, setEra] = useState<"all" | GeorgianThoughtEra>("all");
  const [query, setQuery] = useState<string>("");
  const [activeId, setActiveId] = useState<string>(GEORGIAN_THOUGHT_50[0].id);
  const [copied, setCopied] = useState<boolean>(false);

  // Contemplative Reading Silence Timer (5 / 10 / 15 min)
  const [timerPresetMin, setTimerPresetMin] = useState<number>(5);
  const [secondsLeft, setSecondsLeft] = useState<number>(5 * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          playSoftChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  function selectTimerPreset(mins: number) {
    setTimerPresetMin(mins);
    setSecondsLeft(mins * 60);
    setTimerRunning(false);
  }

  const formattedClock = `${String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:${String(
    secondsLeft % 60
  ).padStart(2, "0")}`;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GEORGIAN_THOUGHT_50.filter((item) => {
      if (era !== "all" && item.era !== era) return false;
      if (!q) return true;
      return (
        item.authorKa.toLowerCase().includes(q) ||
        item.authorEn.toLowerCase().includes(q) ||
        item.workKa.toLowerCase().includes(q) ||
        item.quoteKa.toLowerCase().includes(q) ||
        item.commentaryKa.toLowerCase().includes(q)
      );
    });
  }, [era, query]);

  const active =
    visible.find((x) => x.id === activeId) ?? visible[0] ?? GEORGIAN_THOUGHT_50[0];

  function handleCopy() {
    const text = `${lang === "ka" ? active.quoteKa : active.quoteEn} — ${
      lang === "ka" ? active.authorKa : active.authorEn
    } (${lang === "ka" ? active.workKa : active.workEn})`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <section
      id="reading-georgian-thought-50"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      {/* Header + Contemplative Reading Silence Timer */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "ქართული აზროვნების ანთოლოგია · 50 პირველწყარო · V–XX სს."
              : "Georgian Thought Anthology · 50 Primary Sources · 5th–20th c."}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "ქართული ლიტერატურისა და ფილოსოფიის 50 პირველწყარო"
              : "50 Primary Texts of Georgian Literature & Philosophy"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "იაკობ ცურტაველიდან და პეტრიწიდან — სულხან-საბამდე, ილიამდე, ვაჟამდე და მერაბ მამარდაშვილამდე."
              : "From Iakob Tsurtaveli and Ioane Petritsi to Sulkhan-Saba, Ilia Chavchavadze, Vazha-Pshavela, and Merab Mamardashvili."}
          </p>
        </div>

        {/* Silence Reading Timer */}
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2">
          <span className="text-[11px] font-medium text-[var(--text-muted)]">
            {lang === "ka" ? "სიჩუმის ტაიმერი" : "Reading Timer"}
          </span>
          <span className="font-mono-num text-[14px] font-semibold text-[var(--accent)]">
            {formattedClock}
          </span>
          <div className="flex items-center gap-1">
            {[5, 10, 15].map((m) => (
              <button
                key={m}
                type="button"
                data-active={timerPresetMin === m ? "true" : "false"}
                onClick={() => selectTimerPreset(m)}
                className="btn-ed-chip !px-2 !py-0.5 !text-[11px]"
              >
                {m}{lang === "ka" ? "წთ" : "m"}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              if (secondsLeft === 0) setSecondsLeft(timerPresetMin * 60);
              setTimerRunning((r) => !r);
            }}
            className="btn-ed-secondary !px-3 !py-1 !text-[11.5px]"
          >
            {timerRunning
              ? lang === "ka"
                ? "პაუზა"
                : "Pause"
              : lang === "ka"
                ? "დაწყება"
                : "Start"}
          </button>
        </div>
      </div>

      {/* Era Filter Pills + Search */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {ERA_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              data-active={era === t.id ? "true" : "false"}
              onClick={() => setEra(t.id)}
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
          placeholder={lang === "ka" ? "ძიება 50 წყაროში..." : "Search 50 sources..."}
          className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)] sm:w-56"
        />
      </div>

      {/* 2-Column Editorial Reader */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="max-h-[460px] divide-y divide-[var(--border-hairline)] overflow-y-auto border-y border-[var(--border-hairline)] lg:col-span-5">
          {visible.map((item) => {
            const selected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`flex w-full cursor-pointer items-start justify-between gap-3 px-3 py-3 text-left transition ${
                  selected ? "bg-[var(--bg-surface)]" : "hover:bg-[var(--bg-surface)]/60"
                }`}
              >
                <div className="min-w-0">
                  <div className="font-mono-num text-[10.5px] text-[var(--accent)]">
                    {item.year}
                  </div>
                  <div
                    className={`mt-0.5 text-[14px] leading-snug ${
                      selected
                        ? "font-semibold text-[var(--text-primary)]"
                        : "font-medium text-[var(--text-secondary)]"
                    }`}
                  >
                    {lang === "ka" ? item.authorKa : item.authorEn}
                  </div>
                  <div className="mt-0.5 truncate text-[12px] text-[var(--text-muted)]">
                    {lang === "ka" ? item.workKa : item.workEn}
                  </div>
                </div>
                {selected && (
                  <span className="mt-1 shrink-0 text-[12px] text-[var(--accent)]">→</span>
                )}
              </button>
            );
          })}
        </div>

        <article className="flex flex-col justify-between gap-6 border-t border-[var(--border-hairline)] pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-[var(--text-muted)]">
              <span className="font-mono-num font-semibold text-[var(--accent)]">
                {active.year}
              </span>
              <span>·</span>
              <span>{lang === "ka" ? active.workKa : active.workEn}</span>
            </div>

            <h3 className="font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
              {lang === "ka" ? active.authorKa : active.authorEn}
            </h3>

            <blockquote className="border-l-2 border-[var(--accent)] pl-4 font-serif text-[20px] leading-[1.65] text-[var(--text-primary)]">
              {lang === "ka" ? active.quoteKa : active.quoteEn}
            </blockquote>

            <div className="border-t border-[var(--border-hairline)] pt-4">
              <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                {lang === "ka" ? "კულტურული და ფილოსოფიური კონტექსტი" : "Cultural & Philosophical Context"}
              </div>
              <p className="mt-1.5 text-[14.5px] leading-[1.75] text-[var(--text-secondary)]">
                {lang === "ka" ? active.commentaryKa : active.commentaryEn}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-4">
            <button type="button" onClick={handleCopy} className="btn-ed-secondary">
              {copied
                ? lang === "ka"
                  ? "დაკოპირდა ✓"
                  : "Copied ✓"
                : lang === "ka"
                  ? "ციტატის კოპირება"
                  : "Copy Quote"}
            </button>
            <button
              type="button"
              onClick={() =>
                downloadVersePosterPng({
                  bookTitle: `${lang === "ka" ? active.authorKa : active.authorEn} · ${active.year}`,
                  chapter: 1,
                  verse: 1,
                  text: lang === "ka" ? active.quoteKa : active.quoteEn,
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
                setLens("atlas");
                selectNode(active.nodeId);
              }}
              className="btn-ed-primary"
            >
              {lang === "ka" ? "გახსენი ატლასში →" : "Open in Atlas →"}
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}

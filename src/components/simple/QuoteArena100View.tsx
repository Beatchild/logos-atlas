"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  buildArenaChoices,
  DIFFICULTY_SECONDS,
  QUOTE_ARENA_100,
  type ArenaDifficulty,
} from "@/domain/quoteArena";
import { useAtlas } from "@/state/AtlasContext";

const BEST_STREAK_KEY = "logos_atlas_quote_arena_best_v1";

export function QuoteArena100View() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [sphere, setSphere] = useState<"all" | "patristics" | "georgia" | "women">("all");
  const [difficulty, setDifficulty] = useState<ArenaDifficulty>("scholar");
  const [timedMode, setTimedMode] = useState<boolean>(false);

  const [roundIdx, setRoundIdx] = useState<number>(0);
  const [pickedAuthor, setPickedAuthor] = useState<string | null>(null);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [answeredCount, setAnsweredCount] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(DIFFICULTY_SECONDS.scholar);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(BEST_STREAK_KEY) ?? "0");
      if (Number.isFinite(saved) && saved > 0) setBestStreak(saved);
    } catch {
      // Ignore
    }
  }, []);

  const pool = useMemo(() => {
    if (sphere === "all") return QUOTE_ARENA_100;
    return QUOTE_ARENA_100.filter((q) => q.sphere === sphere);
  }, [sphere]);

  const current = pool[roundIdx % pool.length] ?? QUOTE_ARENA_100[0];
  const choices = useMemo(
    () => buildArenaChoices(current, pool, roundIdx),
    [current, pool, roundIdx]
  );

  // Timed Mode Countdown
  useEffect(() => {
    if (!timedMode || pickedAuthor !== null) return;
    if (secondsLeft <= 0) {
      setPickedAuthor("__timeout__");
      setStreak(0);
      setAnsweredCount((c) => c + 1);
      return;
    }
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [timedMode, pickedAuthor, secondsLeft]);

  function handleSelect(authorKa: string, isCorrect: boolean) {
    if (pickedAuthor !== null) return;
    setPickedAuthor(authorKa);
    setAnsweredCount((c) => c + 1);
    if (isCorrect) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setScore((s) => s + 1);
      if (nextStreak > bestStreak) {
        setBestStreak(nextStreak);
        try {
          localStorage.setItem(BEST_STREAK_KEY, String(nextStreak));
        } catch {
          // Ignore
        }
      }
    } else {
      setStreak(0);
    }
  }

  function nextQuestion() {
    setRoundIdx((i) => (i + 1) % pool.length);
    setPickedAuthor(null);
    setSecondsLeft(DIFFICULTY_SECONDS[difficulty]);
  }

  function changeDifficulty(d: ArenaDifficulty) {
    setDifficulty(d);
    setSecondsLeft(DIFFICULTY_SECONDS[d]);
  }

  const isAnswered = pickedAuthor !== null;
  const isCorrect = pickedAuthor === current.authorKa;

  return (
    <section
      id="museum-quote-arena-100"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "ინტერაქტიული აზროვნების არენა · 100 ციტატა · v8.2"
              : "Interactive Quote Arena · 100 Primary Quotes · v8.2"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "„ვისი სიტყვაა?“ — 100-ციტატიანი ცოცხალი გამოწვევა"
              : "“Who Said It?” — 100-Quote Live Challenge"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "გამოიცანი ავტორი წმინდა მამებიდან, ქართველი კლასიკოსებიდან და მსოფლიო ისტორიის დიდი ქალებიდან — დაამყარე შენი სერიის რეკორდი."
              : "Identify the voice behind 100 primary quotes across Church Fathers, Georgian classics, and great women of history."}
          </p>
        </div>

        {/* Live Score & Streak Strip */}
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 font-mono-num text-xs">
          <div>
            <span className="text-[var(--text-muted)]">{lang === "ka" ? "ქულა: " : "Score: "}</span>
            <strong className="text-[var(--text-primary)]">
              {score}/{answeredCount}
            </strong>
          </div>
          <span className="text-[var(--border-strong)]">|</span>
          <div>
            <span className="text-[var(--text-muted)]">{lang === "ka" ? "სერია: " : "Streak: "}</span>
            <strong className="text-[var(--accent)]">{streak}</strong>
          </div>
          <span className="text-[var(--border-strong)]">|</span>
          <div>
            <span className="text-[var(--text-muted)]">{lang === "ka" ? "რეკორდი: " : "Best: "}</span>
            <strong className="text-[var(--text-primary)]">{bestStreak}</strong>
          </div>
        </div>
      </div>

      {/* Controls: Sphere + Difficulty + Timed Mode */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "all", ka: "ყველა (100)", en: "All (100)" },
              { id: "patristics", ka: "პატრისტიკა (40)", en: "Patristics (40)" },
              { id: "georgia", ka: "საქართველო (40)", en: "Georgia (40)" },
              { id: "women", ka: "დიდი ქალები (20)", en: "Women (20)" },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              data-active={sphere === s.id ? "true" : "false"}
              onClick={() => {
                setSphere(s.id);
                setRoundIdx(0);
                setPickedAuthor(null);
                setSecondsLeft(DIFFICULTY_SECONDS[difficulty]);
              }}
              className="btn-ed-chip !px-3 !py-1 !text-[12px]"
            >
              {lang === "ka" ? s.ka : s.en}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "beginner", ka: "საწყისი (30წმ)", en: "Beginner (30s)" },
              { id: "scholar", ka: "მკვლევარი (20წმ)", en: "Scholar (20s)" },
              { id: "master", ka: "მაგისტრი (12წმ)", en: "Master (12s)" },
            ] as const
          ).map((d) => (
            <button
              key={d.id}
              type="button"
              data-active={difficulty === d.id ? "true" : "false"}
              onClick={() => changeDifficulty(d.id)}
              className="btn-ed-chip !px-2.5 !py-1 !text-[11px]"
            >
              {lang === "ka" ? d.ka : d.en}
            </button>
          ))}

          <button
            type="button"
            data-active={timedMode ? "true" : "false"}
            onClick={() => {
              setTimedMode((t) => !t);
              setSecondsLeft(DIFFICULTY_SECONDS[difficulty]);
            }}
            className="btn-ed-chip !px-3 !py-1 !text-[11.5px]"
          >
            {timedMode
              ? lang === "ka"
                ? `ტაიმერი: ${secondsLeft}წმ`
                : `Timer: ${secondsLeft}s`
              : lang === "ka"
                ? "დროზე თამაში"
                : "Timed Mode"}
          </button>
        </div>
      </div>

      {/* Active Quote Challenge Card */}
      <div className="mt-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 md:p-8">
        <div className="flex items-center justify-between text-[11.5px] text-[var(--text-muted)]">
          <span className="font-mono-num text-[var(--accent)]">
            {lang === "ka" ? `ციტატა ${(roundIdx % pool.length) + 1} / ${pool.length}` : `Quote ${(roundIdx % pool.length) + 1} / ${pool.length}`}
          </span>
          {timedMode && !isAnswered && (
            <span className="font-mono-num font-semibold text-[var(--accent)]">
              {secondsLeft}s
            </span>
          )}
        </div>

        <blockquote className="mt-4 border-l-2 border-[var(--accent)] pl-5 font-serif text-[21px] leading-[1.6] text-[var(--text-primary)] md:text-[24px]">
          {lang === "ka" ? current.quoteKa : current.quoteEn}
        </blockquote>

        {/* 4 Author Options */}
        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {choices.map((opt) => {
            const wasPicked = pickedAuthor === opt.authorKa;
            let stateClasses =
              "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-border)]";
            if (isAnswered) {
              if (opt.isCorrect) {
                stateClasses =
                  "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]";
              } else if (wasPicked) {
                stateClasses =
                  "border-red-500/60 bg-red-500/10 text-[var(--text-primary)]";
              } else {
                stateClasses =
                  "border-[var(--border-hairline)] bg-[var(--bg-canvas)] opacity-55 text-[var(--text-muted)]";
              }
            }
            return (
              <button
                key={opt.authorKa}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelect(opt.authorKa, opt.isCorrect)}
                className={`cursor-pointer rounded-lg border px-4 py-3 text-left text-[14px] transition ${stateClasses}`}
              >
                {lang === "ka" ? opt.authorKa : opt.authorEn}
              </button>
            );
          })}
        </div>

        {/* Explanation & Next Button */}
        {isAnswered && (
          <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-5 md:flex-row md:items-end">
            <div className="space-y-1.5">
              <div className="text-[12.5px] font-semibold text-[var(--accent)]">
                {isCorrect
                  ? lang === "ka"
                    ? "სწორია ✓"
                    : "Correct ✓"
                  : pickedAuthor === "__timeout__"
                    ? lang === "ka"
                      ? `დრო ამოიწურა — ავტორი: ${current.authorKa}`
                      : `Time’s up — Author: ${current.authorEn}`
                    : lang === "ka"
                      ? `სწორი პასუხი: ${current.authorKa}`
                      : `Correct answer: ${current.authorEn}`}
              </div>
              <div className="font-mono-num text-[11px] text-[var(--text-muted)]">
                {lang === "ka" ? current.sourceKa : current.sourceEn}
              </div>
              <p className="max-w-2xl text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                {lang === "ka" ? current.explainKa : current.explainEn}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setSimpleMode(false);
                  setLens("atlas");
                  selectNode(current.nodeId);
                }}
                className="btn-ed-secondary"
              >
                {lang === "ka" ? "ავტორი ატლასში →" : "Open Author →"}
              </button>
              <button type="button" onClick={nextQuestion} className="btn-ed-primary">
                {lang === "ka" ? "შემდეგი ციტატა →" : "Next Quote →"}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

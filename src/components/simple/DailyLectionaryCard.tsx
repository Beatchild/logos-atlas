"use client";

import React, { useMemo, useState } from "react";
import { getDailyLectionary } from "@/domain/dailyLectionary";
import { useAtlas } from "@/state/AtlasContext";

export function DailyLectionaryCard() {
  const { lang, setLens } = useAtlas();
  const [dayOffset, setDayOffset] = useState<number>(0);

  const entry = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + dayOffset);
    return getDailyLectionary(d);
  }, [dayOffset]);

  const openReading = (bookCode: string, chapter: number) => {
    setLens("reading");
    if (typeof window !== "undefined") {
      window.setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("logos-bible-jump", {
            detail: { bookCode, chapter, verse: 1 },
          })
        );
        const el = document.getElementById("reading-full-bible");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 180);
    }
  };

  return (
    <section
      id="daily-lectionary"
      className="scroll-mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent)]">
            <span>{lang === "ka" ? "ცოცხალი დღის ლიტურგიკა" : "REAL-TIME DAILY LECTIONARY"}</span>
            <span>·</span>
            <span>{lang === "ka" ? entry.dateLabelKa : entry.dateLabelEn}</span>
            {entry.isMajorFeast && (
              <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-[9.5px] text-[var(--accent)]">
                {lang === "ka" ? "დღესასწაული" : "FEAST"}
              </span>
            )}
          </div>
          <h2 className="font-display mt-1 text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[23px]">
            {lang === "ka" ? entry.feastOrSaintKa : entry.feastOrSaintEn}
          </h2>
        </div>

        {/* Day Stepper */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDayOffset((v) => v - 1)}
            className="btn-ed-chip !px-2.5 !py-1 text-[11.5px]"
          >
            ← {lang === "ka" ? "წინა დღე" : "Prev"}
          </button>
          {dayOffset !== 0 && (
            <button
              type="button"
              onClick={() => setDayOffset(0)}
              className="btn-ed-chip border-[var(--accent-border)] bg-[var(--accent-soft)] !px-2.5 !py-1 text-[11.5px] text-[var(--accent)]"
            >
              {lang === "ka" ? "დღეს" : "Today"}
            </button>
          )}
          <button
            type="button"
            onClick={() => setDayOffset((v) => v + 1)}
            className="btn-ed-chip !px-2.5 !py-1 text-[11.5px]"
          >
            {lang === "ka" ? "შემდეგი" : "Next"} →
          </button>
        </div>
      </div>

      {/* 3 Daily Readings: Gospel · Epistle · Psalm */}
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        {(
          [
            {
              tagKa: "დღის სახარება",
              tagEn: "Gospel",
              item: entry.gospel,
            },
            {
              tagKa: "დღის სამოციქულო",
              tagEn: "Epistle",
              item: entry.epistle,
            },
            {
              tagKa: "დღის ფსალმუნი",
              tagEn: "Psalm",
              item: entry.psalm,
            },
          ] as const
        ).map((slot) => (
          <button
            key={slot.tagEn}
            type="button"
            onClick={() => openReading(slot.item.bookCode, slot.item.chapter)}
            className="group flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-left transition-colors hover:border-[var(--accent-border)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                <span className="text-[var(--accent)]">
                  {lang === "ka" ? slot.tagKa : slot.tagEn}
                </span>
                <span className="text-[var(--text-muted)]">
                  {lang === "ka" ? slot.item.labelKa : slot.item.labelEn}
                </span>
              </div>
              <div className="mt-1.5 text-[14px] font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                {lang === "ka" ? slot.item.titleKa : slot.item.titleEn}
              </div>
            </div>
            <div className="mt-3 font-mono text-[11px] text-[var(--text-muted)] group-hover:text-[var(--accent)]">
              {lang === "ka" ? "წაკითხვა ბიბლიაში →" : "Read in Bible →"}
            </div>
          </button>
        ))}
      </div>

      {/* Daily Takeaway */}
      <div className="mt-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-3 text-[13px] leading-relaxed text-[var(--text-secondary)]">
        <span className="mr-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
          {lang === "ka" ? "დღის სიტყვა:" : "Daily Thought:"}
        </span>
        {lang === "ka" ? entry.reflectionKa : entry.reflectionEn}
      </div>
    </section>
  );
}

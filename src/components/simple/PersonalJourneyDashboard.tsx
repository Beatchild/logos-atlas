"use client";

import React, { useEffect, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

interface JourneyStats {
  planDays: number;
  savedNotes: number;
  courseLessons: number;
  quizBest: number;
}

export function PersonalJourneyDashboard() {
  const { lang, setSimpleMode, setLens } = useAtlas();
  const [stats, setStats] = useState<JourneyStats>({
    planDays: 0,
    savedNotes: 0,
    courseLessons: 0,
    quizBest: 0,
  });

  useEffect(() => {
    try {
      const planRaw = localStorage.getItem("logos-atlas-bible-plan-v1");
      const planArr = planRaw ? (JSON.parse(planRaw) as unknown[]) : [];

      const notesRaw = localStorage.getItem("logos-atlas-bible-notes-v1");
      const notesObj = notesRaw ? (JSON.parse(notesRaw) as Record<string, unknown>) : {};

      const coursesRaw = localStorage.getItem("logos-atlas-courses-v1");
      const coursesObj = coursesRaw ? (JSON.parse(coursesRaw) as Record<string, boolean>) : {};
      const courseDone = Object.values(coursesObj).filter(Boolean).length;

      const quizBest = Number(localStorage.getItem("logos-atlas-quiz-best-v1") || "0") || 0;

      setStats({
        planDays: Array.isArray(planArr) ? planArr.length : 0,
        savedNotes: Object.keys(notesObj).length,
        courseLessons: courseDone,
        quizBest,
      });
    } catch {
      // ignore storage errors
    }
  }, []);

  function exportPersonalBackup() {
    try {
      const backup = {
        exportedAt: new Date().toISOString(),
        platform: "LOGOS ATLAS",
        bibleReadingPlanDays: JSON.parse(localStorage.getItem("logos-atlas-bible-plan-v1") || "[]"),
        bibleNotes: JSON.parse(localStorage.getItem("logos-atlas-bible-notes-v1") || "{}"),
        coursesProgress: JSON.parse(localStorage.getItem("logos-atlas-courses-v1") || "{}"),
        quizBestScore: Number(localStorage.getItem("logos-atlas-quiz-best-v1") || "0"),
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], {
        type: "application/json;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "logos-atlas-personal-journey.json";
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      // ignore
    }
  }

  return (
    <section className="rounded-xl border border-[#E5A95C]/25 bg-[#111113] p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#E5A95C]">
            {lang === "ka"
              ? "ჩემი სასწავლო პროგრესი · შენახულია ამ მოწყობილობაზე"
              : "MY PERSONAL JOURNEY · SAVED LOCALLY ON THIS DEVICE"}
          </p>
          <h2 className="mt-1 font-serif text-xl font-medium text-white md:text-2xl">
            {lang === "ka" ? "შენი პერსონალური სტატისტიკა" : "Your Personal Study Dashboard"}
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportPersonalBackup}
            className="cursor-pointer rounded-md border border-white/[0.12] bg-[#18181B] px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-[#E5A95C]/50 hover:text-[#E5A95C]"
          >
            {lang === "ka" ? "სარეზერვო ასლი (JSON ↓)" : "Backup Progress (JSON ↓)"}
          </button>
          <button
            type="button"
            onClick={() => {
              setSimpleMode(false);
              setLens("reading");
            }}
            className="cursor-pointer rounded-md border border-[#E5A95C]/50 bg-[#E5A95C]/10 px-3 py-1.5 font-mono text-xs text-[#E5A95C] hover:bg-[#E5A95C]/20"
          >
            {lang === "ka" ? "გააგრძელე კითხვა →" : "Continue Reading →"}
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-lg border border-white/[0.08] bg-[#09090B] p-3.5">
          <div className="font-mono text-2xl font-semibold tabular-nums text-[#E5A95C]">
            {stats.planDays}
            <span className="text-xs font-normal text-zinc-500"> / 365</span>
          </div>
          <div className="mt-1 font-mono text-[10px] text-zinc-400">
            {lang === "ka" ? "ბიბლიის 365-დღიანი გეგმა" : "365-Day Bible Plan"}
          </div>
        </div>

        <div className="rounded-lg border border-white/[0.08] bg-[#09090B] p-3.5">
          <div className="font-mono text-2xl font-semibold tabular-nums text-white">
            {stats.savedNotes}
          </div>
          <div className="mt-1 font-mono text-[10px] text-zinc-400">
            {lang === "ka" ? "შენახული სანიშნე და შენიშვნა" : "Saved Bookmarks & Notes"}
          </div>
        </div>

        <div className="rounded-lg border border-white/[0.08] bg-[#09090B] p-3.5">
          <div className="font-mono text-2xl font-semibold tabular-nums text-white">
            {stats.courseLessons}
            <span className="text-xs font-normal text-zinc-500"> / 21</span>
          </div>
          <div className="mt-1 font-mono text-[10px] text-zinc-400">
            {lang === "ka" ? "7-დღიანი კურსების გაკვეთილი" : "7-Day Course Lessons"}
          </div>
        </div>

        <div className="rounded-lg border border-white/[0.08] bg-[#09090B] p-3.5">
          <div className="font-mono text-2xl font-semibold tabular-nums text-white">
            {stats.quizBest}
            <span className="text-xs font-normal text-zinc-500"> / 15</span>
          </div>
          <div className="mt-1 font-mono text-[10px] text-zinc-400">
            {lang === "ka" ? "ვიქტორინის საუკეთესო შედეგი" : "Academy Quiz Best"}
          </div>
        </div>
      </div>
    </section>
  );
}

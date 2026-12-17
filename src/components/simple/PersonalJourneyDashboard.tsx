"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

interface JourneyStats {
  planDays: number;
  savedNotes: number;
  courseLessons: number;
  quizBest: number;
}

interface BackupPayload {
  platform?: string;
  bibleReadingPlanDays?: unknown;
  bibleNotes?: unknown;
  coursesProgress?: unknown;
  quizBestScore?: unknown;
}

export function PersonalJourneyDashboard() {
  const { lang, setSimpleMode, setLens } = useAtlas();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<{
    kind: "success" | "error";
    text: string;
  } | null>(null);
  const [stats, setStats] = useState<JourneyStats>({
    planDays: 0,
    savedNotes: 0,
    courseLessons: 0,
    quizBest: 0,
  });

  const readStats = useCallback(() => {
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

  useEffect(() => {
    readStats();
    window.addEventListener("storage", readStats);
    return () => window.removeEventListener("storage", readStats);
  }, [readStats]);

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
      setStatusMsg({
        kind: "success",
        text:
          lang === "ka"
            ? "სარეზერვო ასლი ჩამოიტვირთა (logos-atlas-personal-journey.json)."
            : "Backup downloaded (logos-atlas-personal-journey.json).",
      });
    } catch {
      setStatusMsg({
        kind: "error",
        text: lang === "ka" ? "ექსპორტი ვერ შესრულდა." : "Could not export backup.",
      });
    }
  }

  function handleImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "")) as BackupPayload;
        const hasKnownKey =
          parsed &&
          typeof parsed === "object" &&
          (parsed.platform === "LOGOS ATLAS" ||
            "bibleReadingPlanDays" in parsed ||
            "bibleNotes" in parsed ||
            "coursesProgress" in parsed ||
            "quizBestScore" in parsed);

        if (!hasKnownKey) {
          setStatusMsg({
            kind: "error",
            text:
              lang === "ka"
                ? "არასწორი ფაილი — აირჩიეთ LOGOS ATLAS-ის JSON სარეზერვო ასლი."
                : "Invalid file — please select a LOGOS ATLAS JSON backup.",
          });
          return;
        }

        if (Array.isArray(parsed.bibleReadingPlanDays)) {
          const cleanDays = parsed.bibleReadingPlanDays.filter(
            (d): d is number => typeof d === "number" && Number.isInteger(d) && d >= 1 && d <= 365
          );
          localStorage.setItem("logos-atlas-bible-plan-v1", JSON.stringify(cleanDays));
        }
        if (parsed.bibleNotes && typeof parsed.bibleNotes === "object" && !Array.isArray(parsed.bibleNotes)) {
          localStorage.setItem("logos-atlas-bible-notes-v1", JSON.stringify(parsed.bibleNotes));
        }
        if (
          parsed.coursesProgress &&
          typeof parsed.coursesProgress === "object" &&
          !Array.isArray(parsed.coursesProgress)
        ) {
          localStorage.setItem("logos-atlas-courses-v1", JSON.stringify(parsed.coursesProgress));
        }
        if (typeof parsed.quizBestScore === "number" && Number.isFinite(parsed.quizBestScore) && parsed.quizBestScore >= 0) {
          localStorage.setItem("logos-atlas-quiz-best-v1", String(Math.floor(parsed.quizBestScore)));
        }

        readStats();
        setStatusMsg({
          kind: "success",
          text:
            lang === "ka"
              ? "პროგრესი წარმატებით აღდგა სარეზერვო ფაილიდან."
              : "Personal progress successfully restored from backup.",
        });
      } catch {
        setStatusMsg({
          kind: "error",
          text:
            lang === "ka"
              ? "JSON ფაილი დაზიანებულია ან ვერ წაიკითხა."
              : "Could not parse JSON backup file.",
        });
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };
    reader.readAsText(file);
  }

  const planPct = Math.min(100, Math.round((stats.planDays / 365) * 100));
  const coursePct = Math.min(100, Math.round((stats.courseLessons / 21) * 100));
  const quizPct = Math.min(100, Math.round((stats.quizBest / 15) * 100));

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
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
            aria-label={lang === "ka" ? "JSON სარეზერვო ასლის აღდგენა" : "Import JSON backup"}
          />
          <button
            type="button"
            onClick={exportPersonalBackup}
            className="cursor-pointer rounded-md border border-white/[0.12] bg-[#18181B] px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-[#E5A95C]/50 hover:text-[#E5A95C]"
          >
            {lang === "ka" ? "სარეზერვო ასლი (JSON ↓)" : "Backup (JSON ↓)"}
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="cursor-pointer rounded-md border border-white/[0.12] bg-[#18181B] px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-[#E5A95C]/50 hover:text-[#E5A95C]"
          >
            {lang === "ka" ? "აღდგენა (JSON ↑)" : "Restore (JSON ↑)"}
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

      {statusMsg && (
        <div
          role="status"
          className={`mt-3 rounded-md border px-3 py-2 font-mono text-xs ${
            statusMsg.kind === "success"
              ? "border-[#E5A95C]/35 bg-[#E5A95C]/10 text-[#E5A95C]"
              : "border-red-400/35 bg-red-950/30 text-red-200"
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-lg border border-white/[0.08] bg-[#09090B] p-3.5">
          <div className="font-mono text-2xl font-semibold tabular-nums text-[#E5A95C]">
            {stats.planDays}
            <span className="text-xs font-normal text-zinc-500"> / 365</span>
          </div>
          <div className="mt-1 font-mono text-[10px] text-zinc-400">
            {lang === "ka" ? "ბიბლიის 365-დღიანი გეგმა" : "365-Day Bible Plan"}
          </div>
          <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div className="h-full bg-[#E5A95C] transition-all duration-300" style={{ width: `${planPct}%` }} />
          </div>
        </div>

        <div className="rounded-lg border border-white/[0.08] bg-[#09090B] p-3.5">
          <div className="font-mono text-2xl font-semibold tabular-nums text-white">
            {stats.savedNotes}
          </div>
          <div className="mt-1 font-mono text-[10px] text-zinc-400">
            {lang === "ka" ? "შენახული სანიშნე და შენიშვნა" : "Saved Bookmarks & Notes"}
          </div>
          <div className="mt-2.5 font-mono text-[10px] text-zinc-500">
            {lang === "ka" ? "ლოკალური ბიბლიის ჩანაწერები" : "Local Scripture notes"}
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
          <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div className="h-full bg-[#E5A95C] transition-all duration-300" style={{ width: `${coursePct}%` }} />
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
          <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div className="h-full bg-[#E5A95C] transition-all duration-300" style={{ width: `${quizPct}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}

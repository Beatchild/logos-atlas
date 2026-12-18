"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  applyLocalStudyState,
  collectLocalStudyState,
  decodeSyncCode,
  encodeSyncCode,
} from "@/domain/syncCode";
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
  const [syncOpen, setSyncOpen] = useState<boolean>(false);
  const [syncInput, setSyncInput] = useState<string>("");

  function handleCopySyncCode() {
    const code = encodeSyncCode(collectLocalStudyState());
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setStatusMsg({
      kind: "success",
      text:
        lang === "ka"
          ? "სინქრონიზაციის კოდი დაკოპირდა — ჩასვი მეორე მოწყობილობაზე."
          : "Sync code copied—paste it on your other device.",
    });
  }

  function handleApplySyncCode() {
    const decoded = decodeSyncCode(syncInput);
    if (!decoded) {
      setStatusMsg({
        kind: "error",
        text:
          lang === "ka"
            ? "არასწორი სინქრონიზაციის კოდი (უნდა იწყებოდეს LOGOS9-)."
            : "Invalid sync code (must start with LOGOS9-).",
      });
      return;
    }
    const count = applyLocalStudyState(decoded.data);
    readStats();
    setSyncInput("");
    setSyncOpen(false);
    setStatusMsg({
      kind: "success",
      text:
        lang === "ka"
          ? `სინქრონიზაცია დასრულდა (${count} მოდული აღდგა).`
          : `Synced successfully (${count} modules restored).`,
    });
  }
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
            ? "სარეზერვო ფაილი ჩამოიტვირთა."
            : "Backup file downloaded.",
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
                ? "აირჩიეთ LOGOS ATLAS-ის სარეზერვო ფაილი."
                : "Please select a valid LOGOS ATLAS backup file.",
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
              ? "პროგრესი წარმატებით აღდგა."
              : "Personal progress restored.",
        });
      } catch {
        setStatusMsg({
          kind: "error",
          text:
            lang === "ka"
              ? "ფაილი ვერ წაიკითხა."
              : "Could not read backup file.",
        });
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };
    reader.readAsText(file);
  }

  const planPct = Math.min(100, Math.round((stats.planDays / 365) * 100));
  const coursePct = Math.min(100, Math.round((stats.courseLessons / 70) * 100));
  const quizPct = Math.min(100, Math.round((stats.quizBest / 50) * 100));

  return (
    <section className="border-y border-[var(--border-hairline)] py-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[var(--accent)]">
            {lang === "ka" ? "პირადი სასწავლო პროგრესი" : "Personal Study Progress"}
          </p>
          <h2 className="mt-1 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
            {lang === "ka" ? "შენი მოგზაურობა ატლასში" : "Your Journey in the Atlas"}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
            aria-label={lang === "ka" ? "სარეზერვო ასლის აღდგენა" : "Restore backup"}
          />
          <button
            type="button"
            onClick={() => setSyncOpen((v) => !v)}
            className="btn-ed-ghost"
          >
            {lang === "ka" ? "მოწყობილობის კოდი" : "Sync Code"}
          </button>
          <button type="button" onClick={exportPersonalBackup} className="btn-ed-ghost">
            {lang === "ka" ? "ასლის შენახვა" : "Export backup"}
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn-ed-ghost"
          >
            {lang === "ka" ? "აღდგენა" : "Restore"}
          </button>
          <button
            type="button"
            onClick={() => {
              setSimpleMode(false);
              setLens("reading");
            }}
            className="btn-ed-primary"
          >
            {lang === "ka" ? "გააგრძელე კითხვა" : "Continue reading"}
          </button>
        </div>
      </div>

      {syncOpen && (
        <div className="mt-4 flex flex-col gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:flex-row sm:items-center">
          <button type="button" onClick={handleCopySyncCode} className="btn-ed-secondary shrink-0">
            {lang === "ka" ? "ჩემი კოდის კოპირება" : "Copy My Sync Code"}
          </button>
          <input
            type="text"
            value={syncInput}
            onChange={(e) => setSyncInput(e.target.value)}
            placeholder={lang === "ka" ? "ჩასვი LOGOS9-... კოდი სხვა მოწყობილობიდან" : "Paste LOGOS9-... code"}
            className="flex-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-1.5 font-mono-num text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)]"
          />
          <button type="button" onClick={handleApplySyncCode} className="btn-ed-primary shrink-0">
            {lang === "ka" ? "აღდგენა" : "Apply"}
          </button>
        </div>
      )}

      {statusMsg && (
        <div
          role="status"
          className={`mt-4 rounded-md border px-3.5 py-2 text-xs ${
            statusMsg.kind === "success"
              ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
              : "border-[var(--danger)]/40 bg-[var(--danger-soft)] text-[var(--danger)]"
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-[var(--border-hairline)]">
        <div className="sm:pr-6">
          <div className="font-mono-num text-3xl font-medium text-[var(--text-primary)]">
            {stats.planDays}
            <span className="text-sm font-normal text-[var(--text-muted)]"> / 365</span>
          </div>
          <div className="mt-1 text-xs text-[var(--text-secondary)]">
            {lang === "ka" ? "ბიბლიის 365-დღიანი გეგმა" : "365-Day Bible Plan"}
          </div>
          <div className="mt-3 h-[2px] w-full overflow-hidden bg-[var(--border-hairline)]">
            <div className="h-full bg-[var(--accent)] transition-all duration-300" style={{ width: `${planPct}%` }} />
          </div>
        </div>

        <div className="sm:px-6">
          <div className="font-mono-num text-3xl font-medium text-[var(--text-primary)]">
            {stats.savedNotes}
          </div>
          <div className="mt-1 text-xs text-[var(--text-secondary)]">
            {lang === "ka" ? "შენახული სანიშნე და შენიშვნა" : "Saved Bookmarks & Notes"}
          </div>
          <div className="mt-3 text-[11px] text-[var(--text-muted)]">
            {lang === "ka" ? "ინახება ამ მოწყობილობაზე" : "Stored on this device"}
          </div>
        </div>

        <div className="sm:px-6">
          <div className="font-mono-num text-3xl font-medium text-[var(--text-primary)]">
            {stats.courseLessons}
            <span className="text-sm font-normal text-[var(--text-muted)]"> / 70</span>
          </div>
          <div className="mt-1 text-xs text-[var(--text-secondary)]">
            {lang === "ka" ? "კურსების გაკვეთილი" : "Course Lessons"}
          </div>
          <div className="mt-3 h-[2px] w-full overflow-hidden bg-[var(--border-hairline)]">
            <div className="h-full bg-[var(--accent)] transition-all duration-300" style={{ width: `${coursePct}%` }} />
          </div>
        </div>

        <div className="sm:pl-6">
          <div className="font-mono-num text-3xl font-medium text-[var(--text-primary)]">
            {stats.quizBest}
            <span className="text-sm font-normal text-[var(--text-muted)]"> / 50</span>
          </div>
          <div className="mt-1 text-xs text-[var(--text-secondary)]">
            {lang === "ka" ? "ვიქტორინის საუკეთესო შედეგი" : "Best Quiz Score"}
          </div>
          <div className="mt-3 h-[2px] w-full overflow-hidden bg-[var(--border-hairline)]">
            <div className="h-full bg-[var(--accent)] transition-all duration-300" style={{ width: `${quizPct}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}

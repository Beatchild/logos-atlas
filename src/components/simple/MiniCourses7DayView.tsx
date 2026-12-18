"use client";

import React, { useEffect, useState } from "react";
import { MINI_COURSES_7DAY } from "@/data/knowledge/mini-courses-7day";
import { useAtlas } from "@/state/AtlasContext";

const COURSES_STORAGE_KEY = "logos-atlas-courses-v1";

export function MiniCourses7DayView() {
  const { lang, setLens, selectNode, setSimpleMode } = useAtlas();
  const [activeCourseId, setActiveCourseId] = useState<string>(MINI_COURSES_7DAY[0].id);
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(COURSES_STORAGE_KEY);
      if (raw) setDoneMap(JSON.parse(raw) as Record<string, boolean>);
    } catch {
      // ignore
    }
  }, []);

  function toggleLesson(courseId: string, day: number) {
    const key = `${courseId}:${day}`;
    const next = { ...doneMap, [key]: !doneMap[key] };
    setDoneMap(next);
    try {
      localStorage.setItem(COURSES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  const course =
    MINI_COURSES_7DAY.find((c) => c.id === activeCourseId) ?? MINI_COURSES_7DAY[0];

  const completedCount = course.days.filter((d) => doneMap[`${course.id}:${d.day}`]).length;
  const pct = Math.round((completedCount / course.days.length) * 100);

  return (
    <section id="mini-courses-7day" className="pt-2">
      <div className="pb-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
          {lang === "ka"
            ? "LOGOS აკადემია · 10 სრული 7-დღიანი კურსი (70 გაკვეთილი)"
            : "LOGOS Academy · 10 Guided 7-Day Tracks (70 Lessons)"}
        </p>
        <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
          {lang === "ka"
            ? "სასწავლო მარშრუტები პროგრესის შენახვით"
            : "Guided 7-Day Study Courses"}
        </h2>
        <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
          {lang === "ka"
            ? "დღეში მხოლოდ 5 წუთი — აირჩიე კურსი, მონიშნე გავლილი დღეები და გახსენი თითოეული თემა ბიბლიასა თუ ატლასში."
            : "Just 5 minutes a day—choose a track, check off completed days, and jump straight into Scripture or the Atlas."}
        </p>
      </div>

      {/* 3 Course Cards Selector */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {MINI_COURSES_7DAY.map((c) => {
          const isSelected = c.id === course.id;
          const cDone = c.days.filter((d) => doneMap[`${c.id}:${d.day}`]).length;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveCourseId(c.id)}
              className={`group overflow-hidden rounded-lg border text-left transition-colors ${
                isSelected
                  ? "border-[var(--accent)] bg-[var(--bg-surface)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-hover)]"
              }`}
            >
              <div className="relative h-32 w-full overflow-hidden border-b border-[var(--border-hairline)]">
                <img
                  src={c.image}
                  alt={lang === "ka" ? c.titleKa : c.titleEn}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute right-2.5 bottom-2 rounded-full bg-black/75 px-2.5 py-0.5 font-mono-num text-[10.5px] text-white backdrop-blur-sm">
                  {cDone} / 7 {lang === "ka" ? "დღე" : "days"}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-serif text-[15px] font-medium text-[var(--text-primary)]">
                  {lang === "ka" ? c.titleKa : c.titleEn}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {lang === "ka" ? c.subtitleKa : c.subtitleEn}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Course Progress + Hairline Syllabus List (No Box-in-Box) */}
      <div className="mt-8 border-t border-[var(--border-hairline)] pt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
            {lang === "ka" ? course.titleKa : course.titleEn}
          </h3>
          <span className="font-mono-num text-xs text-[var(--accent)]">
            {completedCount} / 7 ({pct}%)
          </span>
        </div>
        <div className="mt-3 h-[2px] w-full overflow-hidden bg-[var(--border-hairline)]">
          <div
            className="h-full bg-[var(--accent)] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="mt-4 divide-y divide-[var(--border-hairline)]">
          {course.days.map((d) => {
            const checked = Boolean(doneMap[`${course.id}:${d.day}`]);
            return (
              <div
                key={d.day}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => toggleLesson(course.id, d.day)}
                    aria-label={`Toggle day ${d.day}`}
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] transition-colors ${
                      checked
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[#09090B]"
                        : "border-[var(--border-hover)] bg-transparent text-transparent hover:border-[var(--accent)]"
                    }`}
                  >
                    ✓
                  </button>
                  <div>
                    <div
                      className={`text-[14.5px] font-medium ${
                        checked
                          ? "text-[var(--text-muted)] line-through"
                          : "text-[var(--text-primary)]"
                      }`}
                    >
                      {lang === "ka" ? d.titleKa : d.titleEn}
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                      {lang === "ka" ? d.summaryKa : d.summaryEn}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSimpleMode(false);
                    if (d.actionType === "bible") {
                      setLens("reading");
                    } else {
                      setLens("atlas");
                      selectNode(d.targetId);
                    }
                  }}
                  className="btn-ed-chip shrink-0 self-start sm:self-center"
                >
                  {lang === "ka" ? d.actionLabelKa : d.actionLabelEn}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

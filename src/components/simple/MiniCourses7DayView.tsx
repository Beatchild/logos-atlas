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
    <section
      id="mini-courses-7day"
      className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 md:p-7"
    >
      <div className="border-b border-white/[0.08] pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A95C]">
          {lang === "ka"
            ? "LOGOS აკადემია · 3 ინტერაქტიული 7-დღიანი მინი-კურსი"
            : "LOGOS ACADEMY · 3 INTERACTIVE 7-DAY MINI-COURSES"}
        </p>
        <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-white md:text-3xl">
          {lang === "ka"
            ? "7-დღიანი სასწავლო მარშრუტები პროგრესის შენახვით"
            : "7-Day Guided Study Courses With Saved Progress"}
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
          {lang === "ka"
            ? "დღეში მხოლოდ 5 წუთი — აირჩიე შენი კურსი, მონიშნე გავლილი დღეები და გახსენი თითოეული თემა ბიბლიასა თუ ატლასში."
            : "Just 5 minutes a day—choose a track, check off completed days, and jump straight into Scripture or the Atlas."}
        </p>
      </div>

      {/* 3 Course Cards Selector */}
      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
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
                  ? "border-[#E5A95C] bg-[#E5A95C]/[0.08]"
                  : "border-white/[0.08] bg-[#09090B] hover:border-white/25"
              }`}
            >
              <div className="relative h-28 w-full overflow-hidden border-b border-white/[0.06]">
                <img
                  src={c.image}
                  alt={lang === "ka" ? c.titleKa : c.titleEn}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-transparent to-transparent" />
                <span className="absolute right-2.5 bottom-2 rounded bg-[#09090B]/85 px-2 py-0.5 font-mono text-[10px] text-[#E5A95C]">
                  {cDone} / 7 {lang === "ka" ? "დღე" : "days"}
                </span>
              </div>
              <div className="p-3.5">
                <h3 className="font-serif text-sm font-medium text-white">
                  {lang === "ka" ? c.titleKa : c.titleEn}
                </h3>
                <p className="mt-1 line-clamp-2 text-[11px] text-zinc-400">
                  {lang === "ka" ? c.subtitleKa : c.subtitleEn}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Course Progress + 7-Day Syllabus */}
      <div className="mt-5 rounded-lg border border-white/[0.08] bg-[#09090B] p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-lg text-white">
            {lang === "ka" ? course.titleKa : course.titleEn}
          </h3>
          <span className="font-mono text-xs tabular-nums text-[#E5A95C]">
            {completedCount} / 7 ({pct}%)
          </span>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="h-full bg-[#E5A95C] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="mt-4 space-y-2">
          {course.days.map((d) => {
            const checked = Boolean(doneMap[`${course.id}:${d.day}`]);
            return (
              <div
                key={d.day}
                className={`flex flex-col justify-between gap-3 rounded-md border p-3.5 transition-colors sm:flex-row sm:items-center ${
                  checked
                    ? "border-[#E5A95C]/40 bg-[#E5A95C]/[0.05]"
                    : "border-white/[0.08] bg-[#111113]"
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => toggleLesson(course.id, d.day)}
                    aria-label={`Toggle day ${d.day}`}
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border font-mono text-[11px] transition-colors ${
                      checked
                        ? "border-[#E5A95C] bg-[#E5A95C] text-[#09090B]"
                        : "border-white/25 bg-[#09090B] text-transparent hover:border-[#E5A95C]"
                    }`}
                  >
                    ✓
                  </button>
                  <div>
                    <div className="text-sm font-medium text-white">
                      {lang === "ka" ? d.titleKa : d.titleEn}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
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
                  className="shrink-0 self-start rounded border border-[#E5A95C]/40 bg-[#E5A95C]/10 px-3 py-1.5 font-mono text-[11px] text-[#E5A95C] hover:bg-[#E5A95C]/20 sm:self-center"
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

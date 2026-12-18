"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  LESSON_PLANS_20,
  type LessonDiscipline,
} from "@/data/knowledge/lesson-plans-20";
import { useAtlas } from "@/state/AtlasContext";

type CardFormat = "story" | "landscape" | "square";
type CardTheme = "obsidian" | "cream";

const FORMAT_SPECS: Record<CardFormat, { w: number; h: number; labelKa: string; labelEn: string }> = {
  story: { w: 1080, h: 1920, labelKa: "Instagram Story (9:16)", labelEn: "Story (9:16)" },
  landscape: { w: 1600, h: 900, labelKa: "LinkedIn / FB (16:9)", labelEn: "Wide (16:9)" },
  square: { w: 1080, h: 1080, labelKa: "კვადრატი (1:1)", labelEn: "Square (1:1)" },
};

const SHARE_PRESETS = [
  {
    id: "rustaveli",
    labelKa: "რუსთაველი",
    quote: "ბოროტსა სძლია კეთილმან, არსება მისი გრძელია!",
    author: "შოთა რუსთაველი · ვეფხისტყაოსანი (XII ს.)",
  },
  {
    id: "john",
    labelKa: "იოანე 1:5",
    quote: "ნათელი იგი ბნელსა შინა ჩანს, და ბნელმან იგი ვერ ეწია.",
    author: "იოანეს სახარება 1:5",
  },
  {
    id: "vazha",
    labelKa: "ვაჟა-ფშაველა",
    quote: "ყოველი ნამდვილი პატრიოტი კოსმოპოლიტია, და ყოველი გონიერი კოსმოპოლიტი — პატრიოტი.",
    author: "ვაჟა-ფშაველა (1905)",
  },
  {
    id: "mamardashvili",
    labelKa: "მამარდაშვილი",
    quote: "ჭეშმარიტება სამშობლოზე მაღლა დგას — რადგან მხოლოდ ჭეშმარიტებით ცოცხლობს სამშობლო.",
    author: "მერაბ მამარდაშვილი",
  },
];

function downloadSocialCardPng(opts: {
  quote: string;
  author: string;
  format: CardFormat;
  theme: CardTheme;
}) {
  if (typeof document === "undefined") return;
  const spec = FORMAT_SPECS[opts.format];
  const canvas = document.createElement("canvas");
  canvas.width = spec.w;
  canvas.height = spec.h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dark = opts.theme === "obsidian";
  ctx.fillStyle = dark ? "#09090B" : "#FAF8F5";
  ctx.fillRect(0, 0, spec.w, spec.h);

  const pad = Math.round(Math.min(spec.w, spec.h) * 0.08);
  ctx.strokeStyle = dark ? "rgba(229, 169, 92, 0.35)" : "rgba(138, 90, 43, 0.32)";
  ctx.lineWidth = 2;
  ctx.strokeRect(pad, pad, spec.w - pad * 2, spec.h - pad * 2);

  const innerX = pad + 64;
  const maxWidth = spec.w - (pad + 64) * 2;

  // Eyebrow
  ctx.fillStyle = dark ? "#E5A95C" : "#8A5A2B";
  ctx.font = "600 22px sans-serif";
  ctx.fillText("LOGOS ATLAS · LIVING HERITAGE", innerX, pad + 88);

  // Quote
  const quoteSize = opts.format === "landscape" ? 44 : 50;
  const lineH = Math.round(quoteSize * 1.42);
  ctx.fillStyle = dark ? "#FAFAFA" : "#18181B";
  ctx.font = `500 ${quoteSize}px Georgia, serif`;

  const words = `„${opts.quote.trim()}“`.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);

  const totalTextH = lines.length * lineH;
  let y = Math.round((spec.h - totalTextH) / 2);
  for (const line of lines) {
    ctx.fillText(line, innerX, y);
    y += lineH;
  }

  // Author
  ctx.fillStyle = dark ? "#A1A1AA" : "#52525B";
  ctx.font = "500 26px sans-serif";
  ctx.fillText(`— ${opts.author.trim()}`, innerX, y + 48);

  // Footer
  ctx.fillStyle = dark ? "#71717A" : "#71717A";
  ctx.font = "400 20px sans-serif";
  ctx.fillText("logos-atlas.tbilisimap.workers.dev", innerX, spec.h - pad - 48);

  const link = document.createElement("a");
  link.download = `logos-atlas-${opts.format}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export function EducatorAndShareStudioView() {
  const { lang, setSimpleMode, setLens, selectNode } = useAtlas();
  const [discipline, setDiscipline] = useState<"all" | LessonDiscipline>("all");
  const [activeLessonId, setActiveLessonId] = useState<string>(LESSON_PLANS_20[0].id);

  // Full-Screen Presentation Mode
  const [presenting, setPresenting] = useState<boolean>(false);
  const [slideIdx, setSlideIdx] = useState<number>(0);

  // Social Card Studio
  const [cardQuote, setCardQuote] = useState<string>(SHARE_PRESETS[0].quote);
  const [cardAuthor, setCardAuthor] = useState<string>(SHARE_PRESETS[0].author);
  const [cardFormat, setCardFormat] = useState<CardFormat>("story");
  const [cardTheme, setCardTheme] = useState<CardTheme>("obsidian");

  const visibleLessons = useMemo(() => {
    if (discipline === "all") return LESSON_PLANS_20;
    return LESSON_PLANS_20.filter((l) => l.discipline === discipline);
  }, [discipline]);

  const activeLesson =
    visibleLessons.find((l) => l.id === activeLessonId) ??
    visibleLessons[0] ??
    LESSON_PLANS_20[0];

  useEffect(() => {
    if (!presenting) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setPresenting(false);
      if (e.key === "ArrowRight" || e.key === " ") setSlideIdx((s) => Math.min(3, s + 1));
      if (e.key === "ArrowLeft") setSlideIdx((s) => Math.max(0, s - 1));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [presenting]);

  return (
    <section
      id="academy-educator-studio"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      {/* Part 1: 20 Classroom Lesson Plans + Presentation Mode */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "მასწავლებლისა და ლექტორის სტუდია · 20 გაკვეთილის გეგმა"
              : "Educator & Lecture Suite · 20 Ready Lesson Plans"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "20 მზა გაკვეთილის გეგმა და პროექტორის რეჟიმი"
              : "20 Classroom Lesson Plans & Full-Screen Presentation Mode"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "სკოლის მასწავლებლებისა და უნივერსიტეტის ლექტორებისთვის: აირჩიე თემა და გახსენი სრულეკრანიან სლაიდ-რეჟიმში პროექტორისთვის."
              : "Built for teachers and lecturers: select any humanities lesson and launch distraction-free full-screen slides for classroom projection."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSlideIdx(0);
            setPresenting(true);
          }}
          className="btn-ed-primary"
        >
          {lang === "ka" ? "პროექტორის რეჟიმი (სრული ეკრანი) ↗" : "Launch Presentation Mode ↗"}
        </button>
      </div>

      {/* Discipline Filters */}
      <div className="mt-4 flex flex-wrap gap-2">
        {(
          [
            { id: "all", ka: "ყველა (20)", en: "All (20)" },
            { id: "literature", ka: "ქართული ლიტერატურა (5)", en: "Literature (5)" },
            { id: "history", ka: "ისტორია (5)", en: "History (5)" },
            { id: "scripture", ka: "ბიბლიოლოგია (5)", en: "Scripture (5)" },
            { id: "philosophy", ka: "ფილოსოფია და მეცნიერება (5)", en: "Philosophy & Science (5)" },
          ] as const
        ).map((d) => (
          <button
            key={d.id}
            type="button"
            data-active={discipline === d.id ? "true" : "false"}
            onClick={() => setDiscipline(d.id)}
            className="btn-ed-chip"
          >
            {lang === "ka" ? d.ka : d.en}
          </button>
        ))}
      </div>

      {/* Lesson List + Active Lesson Detail */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="max-h-[420px] divide-y divide-[var(--border-hairline)] overflow-y-auto border-y border-[var(--border-hairline)] lg:col-span-5">
          {visibleLessons.map((lp, idx) => {
            const selected = lp.id === activeLesson.id;
            return (
              <button
                key={lp.id}
                type="button"
                onClick={() => setActiveLessonId(lp.id)}
                className={`flex w-full cursor-pointer items-start justify-between gap-3 px-3 py-3 text-left transition ${
                  selected ? "bg-[var(--bg-surface)]" : "hover:bg-[var(--bg-surface)]/60"
                }`}
              >
                <div className="min-w-0">
                  <div className="font-mono-num text-[10.5px] text-[var(--accent)]">
                    {String(idx + 1).padStart(2, "0")} · {lp.duration} ·{" "}
                    {lang === "ka" ? lp.levelKa : lp.levelEn}
                  </div>
                  <div
                    className={`mt-0.5 text-[13.5px] leading-snug ${
                      selected
                        ? "font-semibold text-[var(--text-primary)]"
                        : "font-medium text-[var(--text-secondary)]"
                    }`}
                  >
                    {lang === "ka" ? lp.titleKa : lp.titleEn}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <article className="flex flex-col justify-between gap-5 border-t border-[var(--border-hairline)] pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="space-y-4">
            <div className="font-mono-num text-[11.5px] text-[var(--accent)]">
              {activeLesson.duration} · {lang === "ka" ? activeLesson.levelKa : activeLesson.levelEn}
            </div>
            <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
              {lang === "ka" ? activeLesson.titleKa : activeLesson.titleEn}
            </h3>
            <blockquote className="border-l-2 border-[var(--accent)] pl-4 font-serif text-[17px] text-[var(--text-primary)]">
              {lang === "ka" ? activeLesson.quoteKa : activeLesson.quoteEn}
            </blockquote>

            <div className="space-y-2 border-t border-[var(--border-hairline)] pt-4">
              <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                {lang === "ka" ? "გაკვეთილის 3-ეტაპიანი სტრუქტურა" : "3-Step Lesson Agenda"}
              </div>
              <ol className="space-y-1.5 text-[14px] text-[var(--text-secondary)]">
                {(lang === "ka" ? activeLesson.stepsKa : activeLesson.stepsEn).map((st, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-mono-num text-[11.5px] font-semibold text-[var(--accent)]">
                      0{i + 1}
                    </span>
                    <span>{st}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-3">
              <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)]">
                {lang === "ka" ? "სადისკუსიო კითხვა კლასისთვის" : "Classroom Discussion Question"}
              </div>
              <p className="mt-1 text-[14.5px] font-medium text-[var(--text-primary)]">
                {lang === "ka"
                  ? activeLesson.discussionQuestionKa
                  : activeLesson.discussionQuestionEn}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 border-t border-[var(--border-hairline)] pt-4">
            <button
              type="button"
              onClick={() => {
                setSlideIdx(0);
                setPresenting(true);
              }}
              className="btn-ed-primary"
            >
              {lang === "ka" ? "გახსენი პროექტორზე ↗" : "Present Slides ↗"}
            </button>
            <button
              type="button"
              onClick={() => {
                setSimpleMode(false);
                setLens("atlas");
                selectNode(activeLesson.nodeId);
              }}
              className="btn-ed-secondary"
            >
              {lang === "ka" ? "გახსენი ატლასში →" : "Open in Atlas →"}
            </button>
          </div>
        </article>
      </div>

      {/* Part 2: Social Knowledge Card Studio (9:16 Story / 16:9 Wide / 1:1 Square) */}
      <div className="mt-10 border-t border-[var(--border-hairline)] pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
              {lang === "ka"
                ? "სოციალური ბარათების სტუდია · PNG ექსპორტი"
                : "Social Knowledge Card Studio · PNG Export"}
            </p>
            <h3 className="mt-1 font-serif text-xl font-medium text-[var(--text-primary)] md:text-2xl">
              {lang === "ka"
                ? "შექმენი გასაზიარებელი ცოდნის ბარათი (Story / LinkedIn / 1:1)"
                : "Create Shareable Knowledge Cards (9:16 Story · 16:9 Wide · 1:1)"}
            </h3>
          </div>

          <button
            type="button"
            onClick={() =>
              downloadSocialCardPng({
                quote: cardQuote,
                author: cardAuthor,
                format: cardFormat,
                theme: cardTheme,
              })
            }
            className="btn-ed-primary"
          >
            {lang === "ka" ? "PNG ბარათის გადმოწერა ↓" : "Download PNG Card ↓"}
          </button>
        </div>

        <div className="mt-2 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="flex flex-wrap gap-1.5">
              {SHARE_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  data-active={cardQuote === p.quote ? "true" : "false"}
                  onClick={() => {
                    setCardQuote(p.quote);
                    setCardAuthor(p.author);
                  }}
                  className="btn-ed-chip !px-3 !py-1 !text-[11.5px]"
                >
                  {p.labelKa}
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              value={cardQuote}
              onChange={(e) => setCardQuote(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
            />

            <input
              type="text"
              value={cardAuthor}
              onChange={(e) => setCardAuthor(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-[13px] text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
            />

            <div className="flex flex-wrap gap-2">
              {(["story", "landscape", "square"] as CardFormat[]).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  data-active={cardFormat === fmt ? "true" : "false"}
                  onClick={() => setCardFormat(fmt)}
                  className="btn-ed-chip !text-[11.5px]"
                >
                  {lang === "ka" ? FORMAT_SPECS[fmt].labelKa : FORMAT_SPECS[fmt].labelEn}
                </button>
              ))}
              <button
                type="button"
                data-active={cardTheme === "obsidian" ? "true" : "false"}
                onClick={() => setCardTheme("obsidian")}
                className="btn-ed-chip !text-[11.5px]"
              >
                {lang === "ka" ? "ობსიდიანი" : "Obsidian"}
              </button>
              <button
                type="button"
                data-active={cardTheme === "cream" ? "true" : "false"}
                onClick={() => setCardTheme("cream")}
                className="btn-ed-chip !text-[11.5px]"
              >
                {lang === "ka" ? "პერგამენტი" : "Archival Cream"}
              </button>
            </div>
          </div>

          {/* Live Card Preview */}
          <div className="flex items-center justify-center lg:col-span-6">
            <div
              className={`flex w-full max-w-[440px] flex-col justify-between rounded-lg border p-7 transition-all ${
                cardFormat === "story"
                  ? "min-h-[300px]"
                  : cardFormat === "landscape"
                    ? "min-h-[210px]"
                    : "min-h-[260px]"
              } ${
                cardTheme === "obsidian"
                  ? "border-[#E5A95C]/35 bg-[#09090B] text-[#FAFAFA]"
                  : "border-[#8A5A2B]/30 bg-[#FAF8F5] text-[#18181B]"
              }`}
            >
              <div
                className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${
                  cardTheme === "obsidian" ? "text-[#E5A95C]" : "text-[#8A5A2B]"
                }`}
              >
                LOGOS ATLAS · {FORMAT_SPECS[cardFormat].w}×{FORMAT_SPECS[cardFormat].h}
              </div>

              <blockquote className="my-5 font-serif text-[19px] leading-[1.55]">
                „{cardQuote}“
              </blockquote>

              <div className="flex items-center justify-between gap-2 text-[11.5px] opacity-75">
                <span>— {cardAuthor}</span>
                <span>logos-atlas</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Presentation Mode Overlay */}
      {presenting && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg-canvas)] p-6 text-[var(--text-primary)] md:p-14"
        >
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
            <div className="font-mono-num text-xs text-[var(--accent)]">
              LOGOS ATLAS · {lang === "ka" ? "პროექტორის რეჟიმი" : "PRESENTATION MODE"} · {slideIdx + 1} / 4
            </div>
            <button
              type="button"
              onClick={() => setPresenting(false)}
              className="btn-ed-secondary"
            >
              {lang === "ka" ? "დახურვა (Esc)" : "Close (Esc)"}
            </button>
          </div>

          <div className="mx-auto flex max-w-4xl flex-1 flex-col justify-center py-8">
            {slideIdx === 0 && (
              <div className="space-y-5">
                <div className="font-mono-num text-sm text-[var(--accent)]">
                  {activeLesson.duration} · {lang === "ka" ? activeLesson.levelKa : activeLesson.levelEn}
                </div>
                <h2 className="font-serif text-4xl font-medium leading-tight md:text-6xl">
                  {lang === "ka" ? activeLesson.titleKa : activeLesson.titleEn}
                </h2>
              </div>
            )}

            {slideIdx === 1 && (
              <div className="space-y-5">
                <div className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
                  {lang === "ka" ? "საკვანძო პირველწყარო" : "Primary Source Quote"}
                </div>
                <blockquote className="border-l-4 border-[var(--accent)] pl-6 font-serif text-3xl leading-[1.45] md:text-5xl">
                  {lang === "ka" ? activeLesson.quoteKa : activeLesson.quoteEn}
                </blockquote>
              </div>
            )}

            {slideIdx === 2 && (
              <div className="space-y-6">
                <div className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
                  {lang === "ka" ? "გაკვეთილის 3 ეტაპი" : "Lesson Structure"}
                </div>
                <ol className="space-y-5 text-2xl leading-snug md:text-3xl">
                  {(lang === "ka" ? activeLesson.stepsKa : activeLesson.stepsEn).map((st, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="font-mono-num text-[var(--accent)]">0{i + 1}</span>
                      <span>{st}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {slideIdx === 3 && (
              <div className="space-y-5">
                <div className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
                  {lang === "ka" ? "სადისკუსიო კითხვა" : "Classroom Discussion"}
                </div>
                <p className="font-serif text-3xl leading-snug md:text-5xl">
                  {lang === "ka"
                    ? activeLesson.discussionQuestionKa
                    : activeLesson.discussionQuestionEn}
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
            <button
              type="button"
              disabled={slideIdx === 0}
              onClick={() => setSlideIdx((s) => Math.max(0, s - 1))}
              className="btn-ed-secondary disabled:opacity-40"
            >
              ← {lang === "ka" ? "წინა სლაიდი" : "Previous"}
            </button>
            <div className="flex gap-2">
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  type="button"
                  data-active={slideIdx === i ? "true" : "false"}
                  onClick={() => setSlideIdx(i)}
                  className="btn-ed-chip !px-3 !py-1 !text-xs"
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={slideIdx === 3}
              onClick={() => setSlideIdx((s) => Math.min(3, s + 1))}
              className="btn-ed-primary disabled:opacity-40"
            >
              {lang === "ka" ? "შემდეგი სლაიდი" : "Next"} →
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

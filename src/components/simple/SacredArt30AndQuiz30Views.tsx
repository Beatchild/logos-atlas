"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  SACRED_ART_30_MASTERPIECES,
  type MasterpieceDiscipline,
} from "@/data/knowledge/sacred-art-30-masterpieces";
import { LOGOS_MASTERY_QUIZ_20 } from "@/data/knowledge/logos-mastery-quiz-30";
import { useAtlas } from "@/state/AtlasContext";

const DISC_TABS: Array<{ id: "all" | MasterpieceDiscipline; ka: string; en: string }> = [
  { id: "all", ka: "ყველა (30)", en: "All (30)" },
  { id: "art", ka: "ხატწერა და ფრესკა (10)", en: "Icons & Frescoes (10)" },
  { id: "architecture", ka: "არქიტექტურა (10)", en: "Architecture (10)" },
  { id: "music", ka: "მუსიკა და კინო (10)", en: "Music & Cinema (10)" },
];

const MASTERPIECE_IMAGES: Record<string, string> = {
  "sinai-pantocrator": "/plates/sinai-monastery.jpg",
  "gelati-mosaic": "/plates/gelati-monastery.jpg",
  "kintsvisi-angel": "/plates/kintsvisi-archangel.jpg",
  "rublev-trinity": "/plates/rublev-trinity.jpg",
  "rembrandt-prodigal": "/plates/rembrandt-prodigal.jpg",
  "hagia-sophia": "/plates/hagia-sophia.jpg",
  "svetitskhoveli-arch": "/plates/svetitskhoveli.jpg",
  "gelati-arch": "/plates/gelati-monastery.jpg",
  "chartres-arch": "/plates/notre-dame.jpg",
  "hildegard-chants": "/plates/hildegard-miniature.jpg",
  "bach-matthew": "/plates/bach-portrait.jpg",
  "tarkovsky-rublev": "/plates/tarkovsky-portrait.jpg",
};

export function SacredArt30GalleryView() {
  const { lang, setLens, selectNode } = useAtlas();
  const [disc, setDisc] = useState<"all" | MasterpieceDiscipline>("all");

  const visible = useMemo(() => {
    if (disc === "all") return SACRED_ART_30_MASTERPIECES;
    return SACRED_ART_30_MASTERPIECES.filter((m) => m.discipline === disc);
  }, [disc]);

  const featuredPlates = useMemo(
    () => visible.filter((item) => Boolean(MASTERPIECE_IMAGES[item.id])),
    [visible]
  );
  const catalogItems = useMemo(
    () => visible.filter((item) => !MASTERPIECE_IMAGES[item.id]),
    [visible]
  );

  return (
    <section
      id="sacred-art-30"
      className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 md:p-7"
    >
      <div className="border-b border-white/[0.08] pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A95C]">
          {lang === "ka"
            ? "წმინდა ხელოვნების კანონი · 30 შედევრი · VI–XXI სს."
            : "CANON OF SACRED ART · 30 MASTERPIECES · 6TH–21ST C."}
        </p>
        <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-white md:text-3xl">
          {lang === "ka"
            ? "ხატწერის, არქიტექტურისა და სასულიერო მუსიკის 30 შედევრი"
            : "30 Masterpieces of Sacred Art, Architecture & Music"}
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
          {lang === "ka"
            ? "სინას პანტოკრატორიდან, ყინწვისის ანგელოზიდან და სვეტიცხოვლიდან — ბახის „მათეს ვნებანამდე“, ტარკოვსკიმდე და არვო პერტამდე."
            : "From the Sinai Pantocrator, Kintsvisi Angel, and Svetitskhoveli to Bach's St. Matthew Passion, Tarkovsky, and Arvo Pärt."}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {DISC_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setDisc(t.id)}
            className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
              disc === t.id
                ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                : "border-white/[0.08] bg-[#18181B] text-zinc-300 hover:border-white/20 hover:text-white"
            }`}
          >
            {lang === "ka" ? t.ka : t.en}
          </button>
        ))}
      </div>

      {/* Uniform-Height Featured Visual Plates */}
      {featuredPlates.length > 0 && (
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredPlates.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-lg border border-white/[0.08] bg-[#09090B] transition-colors hover:border-[#E5A95C]/40"
            >
              <div>
                <div className="relative h-40 w-full overflow-hidden border-b border-white/[0.06] bg-[#111113]">
                  <img
                    src={MASTERPIECE_IMAGES[item.id]}
                    alt={lang === "ka" ? item.titleKa : item.titleEn}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent" />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-base font-medium text-white">
                      {lang === "ka" ? item.titleKa : item.titleEn}
                    </h3>
                    <span className="shrink-0 rounded bg-[#E5A95C]/10 px-2 py-0.5 font-mono text-[10px] text-[#E5A95C]">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-zinc-400">
                    {lang === "ka" ? item.creatorKa : item.creatorEn} ·{" "}
                    {lang === "ka" ? item.placeKa : item.placeEn}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    {lang === "ka" ? item.meaningKa : item.meaningEn}
                  </p>
                </div>
              </div>
              <div className="flex justify-end border-t border-white/[0.06] px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(item.nodeId);
                  }}
                  className="font-mono text-[10px] text-[#E5A95C] hover:underline"
                >
                  {lang === "ka" ? "ატლასზე →" : "Atlas →"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Uniform-Height Editorial Index Catalog */}
      {catalogItems.length > 0 && (
        <div className="mt-6 border-t border-white/[0.08] pt-5">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
            {lang === "ka" ? "დამატებითი შედევრების კატალოგი" : "COMPLETE CATALOG INDEX"}
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {catalogItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#09090B] p-4 transition-colors hover:border-white/[0.18]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-base font-medium text-white">
                      {lang === "ka" ? item.titleKa : item.titleEn}
                    </h3>
                    <span className="shrink-0 rounded bg-[#E5A95C]/10 px-2 py-0.5 font-mono text-[10px] text-[#E5A95C]">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-zinc-400">
                    {lang === "ka" ? item.creatorKa : item.creatorEn} ·{" "}
                    {lang === "ka" ? item.placeKa : item.placeEn}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    {lang === "ka" ? item.meaningKa : item.meaningEn}
                  </p>
                </div>
                <div className="mt-3 flex justify-end border-t border-white/[0.06] pt-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setLens("atlas");
                      selectNode(item.nodeId);
                    }}
                    className="font-mono text-[10px] text-[#E5A95C] hover:underline"
                  >
                    {lang === "ka" ? "ატლასზე →" : "Atlas →"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

const QUIZ_BEST_KEY = "logos-atlas-quiz-best-v1";

export function LogosMasteryQuiz30View() {
  const { lang, setLens, selectNode } = useAtlas();
  const [index, setIndex] = useState<number>(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);
  const [bestScore, setBestScore] = useState<number>(0);

  const total = LOGOS_MASTERY_QUIZ_20.length;
  const current = LOGOS_MASTERY_QUIZ_20[index];

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(QUIZ_BEST_KEY) || "0");
      if (Number.isFinite(saved)) setBestScore(saved);
    } catch {
      // ignore
    }
  }, []);

  function handleAnswer(optIdx: number) {
    if (picked !== null) return;
    setPicked(optIdx);
    const isCorrect = optIdx === current.correctIndex;
    const nextScore = isCorrect ? score + 1 : score;
    if (isCorrect) setScore(nextScore);
    if (index === total - 1 && nextScore > bestScore) {
      setBestScore(nextScore);
      try {
        localStorage.setItem(QUIZ_BEST_KEY, String(nextScore));
      } catch {
        // ignore
      }
    }
  }

  function handleNext() {
    if (index < total - 1) {
      setIndex((i) => i + 1);
      setPicked(null);
    } else {
      setFinished(true);
    }
  }

  function handleReset() {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  }

  const pct = Math.round((score / total) * 100);
  const rankKa =
    pct >= 85
      ? "გელათის აკადემიკოსი"
      : pct >= 60
      ? "ათონის სქოლაროსი"
      : "ლოგოსის მკვლევარი";
  const rankEn =
    pct >= 85
      ? "Gelati Academician"
      : pct >= 60
      ? "Athonite Scholar"
      : "Logos Explorer";

  return (
    <section
      id="logos-mastery-quiz"
      className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 md:p-7"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A95C]">
            {lang === "ka"
              ? `ცოდნის შემოწმება · ${total} კითხვა · საუკეთესო შედეგი: ${bestScore}/${total}`
              : `KNOWLEDGE CHECK · ${total} QUESTIONS · BEST: ${bestScore}/${total}`}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-white md:text-3xl">
            {lang === "ka"
              ? "LOGOS აკადემიის ინტერაქტიული ვიქტორინა"
              : "LOGOS Academy Mastery Quiz"}
          </h2>
          <p className="mt-1.5 text-sm text-zinc-400">
            {lang === "ka"
              ? "შეამოწმე შენი ცოდნა ბიბლიაში, ქართულ მემკვიდრეობაში, წმინდა მამებსა და ფილოსოფიაში."
              : "Test your mastery across Scripture, Georgian heritage, Church Fathers, philosophy, and sacred art."}
          </p>
        </div>

        <span className="rounded border border-white/[0.1] bg-[#09090B] px-3 py-1.5 font-mono text-xs tabular-nums text-[#E5A95C]">
          {lang === "ka" ? "ქულა:" : "Score:"} {score} / {total}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className="h-full bg-[#E5A95C] transition-all duration-300"
          style={{ width: `${Math.round(((finished ? total : index + 1) / total) * 100)}%` }}
        />
      </div>

      {finished ? (
        <div className="mt-6 rounded-lg border border-[#E5A95C]/40 bg-[#09090B] p-6 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E5A95C]">
            {lang === "ka" ? "ვიქტორინა დასრულებულია" : "QUIZ COMPLETED"}
          </p>
          <h3 className="mt-2 font-serif text-3xl text-white">
            {lang === "ka" ? rankKa : rankEn}
          </h3>
          <p className="mt-2 font-mono text-lg tabular-nums text-[#E5A95C]">
            {score} / {total} ({pct}%)
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 rounded-md border border-[#E5A95C] bg-[#E5A95C]/15 px-4 py-2 font-mono text-xs text-[#E5A95C] hover:bg-[#E5A95C]/25"
          >
            {lang === "ka" ? "თავიდან დაწყება" : "Play Again"}
          </button>
        </div>
      ) : (
        <div className="mt-5 rounded-lg border border-white/[0.08] bg-[#09090B] p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded bg-[#E5A95C]/15 px-2 py-0.5 font-mono text-[10px] text-[#E5A95C]">
              {lang === "ka" ? current.domainKa : current.domainEn}
            </span>
            <span className="font-mono text-xs tabular-nums text-zinc-500">
              {index + 1} / {total}
            </span>
          </div>

          <h3 className="mt-3 font-serif text-lg text-white md:text-xl">
            {lang === "ka" ? current.questionKa : current.questionEn}
          </h3>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {(lang === "ka" ? current.optionsKa : current.optionsEn).map((opt, optIdx) => {
              const isSelected = picked === optIdx;
              const isCorrect = optIdx === current.correctIndex;
              let btnStyle =
                "border-white/[0.1] bg-[#111113] text-zinc-200 hover:border-[#E5A95C]/50 hover:bg-[#18181B]";
              if (picked !== null) {
                if (isCorrect) {
                  btnStyle = "border-emerald-500/70 bg-emerald-500/15 text-emerald-200";
                } else if (isSelected) {
                  btnStyle = "border-rose-500/70 bg-rose-500/15 text-rose-200";
                } else {
                  btnStyle = "border-white/[0.06] bg-[#111113] text-zinc-500";
                }
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handleAnswer(optIdx)}
                  className={`rounded-md border px-3.5 py-3 text-left text-sm transition-colors ${btnStyle}`}
                >
                  <span className="mr-2 font-mono text-xs opacity-60">
                    {String.fromCharCode(65 + optIdx)}.
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-white/[0.08] bg-[#111113] p-3.5">
              <div className="max-w-2xl">
                <p className="text-xs leading-relaxed text-zinc-200">
                  {lang === "ka" ? current.explainKa : current.explainEn}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(current.nodeId);
                  }}
                  className="mt-1.5 font-mono text-[10px] text-[#E5A95C] hover:underline"
                >
                  {lang === "ka" ? "წაიკითხე მეტი ატლასზე →" : "Explore in Atlas →"}
                </button>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-md border border-[#E5A95C] bg-[#E5A95C]/15 px-4 py-2 font-mono text-xs font-medium text-[#E5A95C] hover:bg-[#E5A95C]/25"
              >
                {index < total - 1
                  ? lang === "ka"
                    ? "შემდეგი კითხვა →"
                    : "Next Question →"
                  : lang === "ka"
                  ? "შედეგის ნახვა →"
                  : "See Results →"}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

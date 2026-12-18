"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  SACRED_ART_30_MASTERPIECES,
  type MasterpieceDiscipline,
} from "@/data/knowledge/sacred-art-30-masterpieces";
import { LOGOS_MASTERY_QUIZ_20 } from "@/data/knowledge/logos-mastery-quiz-30";
import { useAtlas } from "@/state/AtlasContext";

const DISC_TABS: Array<{ id: "all" | MasterpieceDiscipline; ka: string; en: string }> = [
  { id: "all", ka: "ყველა (50)", en: "All (50)" },
  { id: "art", ka: "ხატწერა და ფრესკა (17)", en: "Icons & Frescoes (17)" },
  { id: "architecture", ka: "არქიტექტურა (16)", en: "Architecture (16)" },
  { id: "music", ka: "მუსიკა, ლიტერატურა და კინო (17)", en: "Music, Lit & Cinema (17)" },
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
      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-7"
    >
      <div className="border-b border-[var(--border-hairline)] pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          {lang === "ka"
            ? "წმინდა ხელოვნების კანონი · 30 შედევრი · VI–XXI სს."
            : "CANON OF SACRED ART · 30 MASTERPIECES · 6TH–21ST C."}
        </p>
        <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-[var(--text-primary)] md:text-3xl">
          {lang === "ka"
            ? "ხატწერის, არქიტექტურისა და სასულიერო მუსიკის 30 შედევრი"
            : "30 Masterpieces of Sacred Art, Architecture & Music"}
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-muted)]">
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
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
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
              className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] transition-colors hover:border-[var(--accent-border)]"
            >
              <div>
                <div className="relative h-40 w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                  <img
                    src={MASTERPIECE_IMAGES[item.id]}
                    alt={lang === "ka" ? item.titleKa : item.titleEn}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent" />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-base font-medium text-[var(--text-primary)]">
                      {lang === "ka" ? item.titleKa : item.titleEn}
                    </h3>
                    <span className="shrink-0 rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent)]">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                    {lang === "ka" ? item.creatorKa : item.creatorEn} ·{" "}
                    {lang === "ka" ? item.placeKa : item.placeEn}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {lang === "ka" ? item.meaningKa : item.meaningEn}
                  </p>
                </div>
              </div>
              <div className="flex justify-end border-t border-[var(--border-hairline)] px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(item.nodeId);
                  }}
                  className="font-mono text-[10px] text-[var(--accent)] hover:underline"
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
        <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            {lang === "ka" ? "დამატებითი შედევრების კატალოგი" : "COMPLETE CATALOG INDEX"}
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {catalogItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 transition-colors hover:border-[var(--border-hairline)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-base font-medium text-[var(--text-primary)]">
                      {lang === "ka" ? item.titleKa : item.titleEn}
                    </h3>
                    <span className="shrink-0 rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent)]">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                    {lang === "ka" ? item.creatorKa : item.creatorEn} ·{" "}
                    {lang === "ka" ? item.placeKa : item.placeEn}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {lang === "ka" ? item.meaningKa : item.meaningEn}
                  </p>
                </div>
                <div className="mt-3 flex justify-end border-t border-[var(--border-hairline)] pt-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setLens("atlas");
                      selectNode(item.nodeId);
                    }}
                    className="font-mono text-[10px] text-[var(--accent)] hover:underline"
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
  const [domainFilter, setDomainFilter] = useState<string>("all");
  const [index, setIndex] = useState<number>(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);
  const [bestScore, setBestScore] = useState<number>(0);

  const domains = useMemo(() => {
    const seen = new Map<string, string>();
    for (const q of LOGOS_MASTERY_QUIZ_20) {
      if (!seen.has(q.domainKa)) seen.set(q.domainKa, q.domainEn);
    }
    return Array.from(seen.entries());
  }, []);

  const activeQuestions = useMemo(() => {
    if (domainFilter === "all") return LOGOS_MASTERY_QUIZ_20;
    return LOGOS_MASTERY_QUIZ_20.filter((q) => q.domainKa === domainFilter);
  }, [domainFilter]);

  const total = activeQuestions.length;
  const current = activeQuestions[index] ?? activeQuestions[0];

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(QUIZ_BEST_KEY) || "0");
      if (Number.isFinite(saved)) setBestScore(saved);
    } catch {
      // ignore
    }
  }, []);

  function switchDomain(nextDomain: string) {
    setDomainFilter(nextDomain);
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  }

  function handleAnswer(optIdx: number) {
    if (picked !== null || !current) return;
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

  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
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
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? `ცოდნის შემოწმება · ${LOGOS_MASTERY_QUIZ_20.length} კითხვა · საუკეთესო: ${bestScore}`
              : `Knowledge Check · ${LOGOS_MASTERY_QUIZ_20.length} Questions · Best: ${bestScore}`}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "LOGOS აკადემიის 50-კითხვიანი ვიქტორინა"
              : "LOGOS Academy 50-Question Mastery Quiz"}
          </h2>
          <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
            {lang === "ka"
              ? "აირჩიე კატეგორია ან გაიარე მთლიანი 50-კითხვიანი ატესტაცია ბიბლიაში, საქართველოსა და ფილოსოფიაში."
              : "Choose a subject category or take the full 50-question assessment."}
          </p>
        </div>

        <span className="font-mono-num text-sm font-medium text-[var(--accent)]">
          {lang === "ka" ? "ქულა:" : "Score:"} {score} / {total}
        </span>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          data-active={domainFilter === "all" ? "true" : "false"}
          onClick={() => switchDomain("all")}
          className="btn-ed-chip"
        >
          {lang === "ka" ? `ყველა (${LOGOS_MASTERY_QUIZ_20.length})` : `All (${LOGOS_MASTERY_QUIZ_20.length})`}
        </button>
        {domains.map(([dKa, dEn]) => (
          <button
            key={dKa}
            type="button"
            data-active={domainFilter === dKa ? "true" : "false"}
            onClick={() => switchDomain(dKa)}
            className="btn-ed-chip"
          >
            {lang === "ka" ? dKa : dEn}
          </button>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-5 h-[2px] w-full overflow-hidden bg-[var(--border-hairline)]">
        <div
          className="h-full bg-[var(--accent)] transition-all duration-300"
          style={{ width: `${Math.round(((finished ? total : index + 1) / Math.max(1, total)) * 100)}%` }}
        />
      </div>

      {finished || !current ? (
        <div className="mt-6 border-y border-[var(--border-hairline)] py-8 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--accent)]">
            {lang === "ka" ? "ვიქტორინა დასრულებულია" : "Quiz Completed"}
          </p>
          <h3 className="mt-2 font-serif text-3xl text-[var(--text-primary)]">
            {lang === "ka" ? rankKa : rankEn}
          </h3>
          <p className="mt-2 font-mono-num text-lg text-[var(--accent)]">
            {score} / {total} ({pct}%)
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="btn-ed-primary mt-5"
          >
            {lang === "ka" ? "თავიდან დაწყება" : "Play Again"}
          </button>
        </div>
      ) : (
        <div className="mt-6">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11.5px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
              {lang === "ka" ? current.domainKa : current.domainEn}
            </span>
            <span className="font-mono-num text-xs text-[var(--text-muted)]">
              {index + 1} / {total}
            </span>
          </div>

          <h3 className="mt-2.5 font-serif text-xl font-medium leading-snug text-[var(--text-primary)] md:text-2xl">
            {lang === "ka" ? current.questionKa : current.questionEn}
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {(lang === "ka" ? current.optionsKa : current.optionsEn).map((opt, optIdx) => {
              const isSelected = picked === optIdx;
              const isCorrect = optIdx === current.correctIndex;
              let btnStyle =
                "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-border)]";
              if (picked !== null) {
                if (isCorrect) {
                  btnStyle = "border-emerald-500/70 bg-emerald-500/12 text-emerald-400";
                } else if (isSelected) {
                  btnStyle = "border-rose-500/70 bg-rose-500/12 text-rose-400";
                } else {
                  btnStyle = "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] opacity-60";
                }
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handleAnswer(optIdx)}
                  className={`cursor-pointer rounded-lg border px-4 py-3.5 text-left text-[14px] transition-colors ${btnStyle}`}
                >
                  <span className="mr-2 font-mono-num text-xs opacity-60">
                    {String.fromCharCode(65 + optIdx)}.
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-4">
              <div className="max-w-2xl">
                <p className="text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {lang === "ka" ? current.explainKa : current.explainEn}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(current.nodeId);
                  }}
                  className="btn-ed-ghost -ml-2 mt-1.5 h-7 px-2 text-xs text-[var(--accent)]"
                >
                  {lang === "ka" ? "იხილე ატლასში" : "Explore in Atlas"}
                </button>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="btn-ed-primary"
              >
                {index < total - 1
                  ? lang === "ka"
                    ? "შემდეგი კითხვა"
                    : "Next Question"
                  : lang === "ka"
                  ? "შედეგის ნახვა"
                  : "See Results"}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

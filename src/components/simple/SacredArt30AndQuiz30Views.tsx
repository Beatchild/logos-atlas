"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  SACRED_ART_30_MASTERPIECES,
  type MasterpieceDiscipline,
} from "@/data/knowledge/sacred-art-30-masterpieces";
import { LOGOS_MASTERY_QUIZ_20 } from "@/data/knowledge/logos-mastery-quiz-30";
import { useAtlas } from "@/state/AtlasContext";

const DISC_TABS: Array<{ id: "all" | MasterpieceDiscipline; ka: string; en: string }> = [
  { id: "all", ka: "ყველა (100)", en: "All (100)" },
  { id: "art", ka: "ხატწერა და ფრესკა (34)", en: "Icons & Frescoes (34)" },
  { id: "architecture", ka: "არქიტექტურა (33)", en: "Architecture (33)" },
  { id: "music", ka: "მუსიკა, ლიტერატურა და კინო (33)", en: "Music, Lit & Cinema (33)" },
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
  "bolnisi-sioni-arch": "/plates/bolnisi-sioni.jpg",
  "alaverdi-arch": "/plates/alaverdi-monastery.jpg",
  "dostoevsky-karamazov": "/plates/dostoevsky-portrait.jpg",
};

function MagnifiableArtworkPlate({ src, alt }: { src: string; alt: string }) {
  const [lens, setLens] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setLens({ x, y, active: true });
  }

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setLens((prev) => ({ ...prev, active: false }))}
      className="relative h-44 w-full cursor-zoom-in overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out"
      />
      {lens.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--accent)] shadow-lg"
          style={{
            left: `${lens.x}%`,
            top: `${lens.y}%`,
            backgroundImage: `url(${src})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "260% 260%",
            backgroundPosition: `${lens.x}% ${lens.y}%`,
          }}
        />
      )}
      <span className="pointer-events-none absolute right-2 bottom-2 rounded bg-[var(--bg-canvas)]/85 px-1.5 py-0.5 font-mono-num text-[9.5px] text-[var(--accent)]">
        2.5×
      </span>
    </div>
  );
}

export function SacredArt30GalleryView() {
  const { lang, setLens, selectNode } = useAtlas();
  const [disc, setDisc] = useState<"all" | MasterpieceDiscipline>("all");
  const [query, setQuery] = useState<string>("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SACRED_ART_30_MASTERPIECES.filter((m) => {
      if (disc !== "all" && m.discipline !== disc) return false;
      if (!q) return true;
      return (
        m.titleKa.toLowerCase().includes(q) ||
        m.titleEn.toLowerCase().includes(q) ||
        m.creatorKa.toLowerCase().includes(q) ||
        m.placeKa.toLowerCase().includes(q) ||
        m.meaningKa.toLowerCase().includes(q)
      );
    });
  }, [disc, query]);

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
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "წმინდა ხელოვნების კანონი · 100 შედევრი · 2.5× გამადიდებელი ლუპა"
              : "Canon of Sacred Art · 100 Masterpieces · 2.5× Magnifier"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "ხატწერის, არქიტექტურისა და მუსიკის 100 შედევრი"
              : "100 Masterpieces of Sacred Art, Architecture & Music"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
            {lang === "ka"
              ? "მიიტანე მაუსი ნებისმიერ ფრესკაზე ან ტაძარზე 2.5× გასადიდებლად — სინას პანტოკრატორიდან და ყინწვისიდან ბახამდე, ტარკოვსკიმდე და ფიროსმანამდე."
              : "Hover any artwork plate for a 2.5× optical magnifier—from Sinai, Kintsvisi, and Svetitskhoveli to Bach, Tarkovsky, and Pirosmani."}
          </p>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === "ka" ? "ძიება 100 შედევრში..." : "Search 100 masterpieces..."}
          className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)] sm:w-56"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {DISC_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            data-active={disc === t.id ? "true" : "false"}
            onClick={() => setDisc(t.id)}
            className="btn-ed-chip"
          >
            {lang === "ka" ? t.ka : t.en}
          </button>
        ))}
      </div>

      {/* Uniform-Height Featured Visual Plates with 2.5x Magnifier */}
      {featuredPlates.length > 0 && (
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredPlates.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--accent-border)]"
            >
              <div>
                <MagnifiableArtworkPlate
                  src={MASTERPIECE_IMAGES[item.id]}
                  alt={lang === "ka" ? item.titleKa : item.titleEn}
                />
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

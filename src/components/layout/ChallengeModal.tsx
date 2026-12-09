"use client";

import React, { useMemo, useState } from "react";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { computeShortestPath } from "@/domain/graph";
import {
  getNeighborIds,
  QUOTE_CHALLENGES,
  SIX_DEGREES_PUZZLES,
} from "@/domain/puzzle";
import { buildAnkiTsv, MICRO_COURSES } from "@/domain/ankiExport";
import { useAtlas } from "@/state/AtlasContext";

type Mode = "puzzle" | "quotes" | "courses";

export function ChallengeModal() {
  const {
    lang,
    canon,
    visibleNodes,
    visibleEdges,
    eraColors,
    challengeOpen,
    setChallengeOpen,
    setLens,
    selectNode,
    runShortestPath,
  } = useAtlas();

  const [mode, setMode] = useState<Mode>("puzzle");
  const [puzzleIdx, setPuzzleIdx] = useState<number>(0);
  const [trail, setTrail] = useState<string[]>([SIX_DEGREES_PUZZLES[0].startId]);

  const [quoteIdx, setQuoteIdx] = useState<number>(0);
  const [pickedChoice, setPickedChoice] = useState<string | null>(null);
  const [ankiSaved, setAnkiSaved] = useState<boolean>(false);

  const handleExportAnki = () => {
    const tsv = buildAnkiTsv(lang);
    const blob = new Blob([tsv], { type: "text/tab-separated-values;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `logos-atlas-anki-${lang}.tsv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setAnkiSaved(true);
    setTimeout(() => setAnkiSaved(false), 1800);
  };

  const puzzle = SIX_DEGREES_PUZZLES[puzzleIdx] ?? SIX_DEGREES_PUZZLES[0];
  const currentId = trail[trail.length - 1] ?? puzzle.startId;
  const solved = currentId === puzzle.targetId;

  const optimalPath = useMemo(
    () =>
      computeShortestPath(visibleNodes, visibleEdges, puzzle.startId, puzzle.targetId, {
        canon,
      }),
    [visibleNodes, visibleEdges, puzzle.startId, puzzle.targetId, canon]
  );

  const neighbors = useMemo(() => {
    const ids = getNeighborIds(visibleEdges, currentId);
    return ids
      .map((id) => NODE_BY_ID[id])
      .filter((n): n is NonNullable<typeof n> => Boolean(n))
      .slice(0, 12);
  }, [visibleEdges, currentId]);

  if (!challengeOpen) return null;

  const switchPuzzle = (idx: number) => {
    setPuzzleIdx(idx);
    setTrail([SIX_DEGREES_PUZZLES[idx].startId]);
  };

  const stepTo = (nextId: string) => {
    if (solved) return;
    setTrail((prev) => [...prev, nextId]);
  };

  const quote = QUOTE_CHALLENGES[quoteIdx] ?? QUOTE_CHALLENGES[0];
  const quoteCorrect = pickedChoice === quote.answerNodeId;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === "ka" ? "ინტელექტუალური გამოწვევები" : "Intellectual Challenges"}
      onClick={(e) => {
        if (e.target === e.currentTarget) setChallengeOpen(false);
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div className="animate-modal flex max-h-[88vh] w-full max-w-[680px] flex-col overflow-hidden rounded-2xl border border-[var(--border-hover)] bg-[var(--bg-surface)]">
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode("puzzle")}
              className={[
                "rounded-full px-3 py-1 text-[12px] font-medium transition",
                mode === "puzzle"
                  ? "bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
              ].join(" ")}
            >
              {lang === "ka" ? "6-ნაბიჯიანი ბილიკი" : "6-Degrees Trail"}
            </button>
            <button
              type="button"
              onClick={() => setMode("quotes")}
              className={[
                "rounded-full px-3 py-1 text-[12px] font-medium transition",
                mode === "quotes"
                  ? "bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
              ].join(" ")}
            >
              {lang === "ka" ? "გამოიცანი მოაზროვნე" : "Who Said This?"}
            </button>
            <button
              type="button"
              onClick={() => setMode("courses")}
              className={[
                "rounded-full px-3 py-1 text-[12px] font-medium transition",
                mode === "courses"
                  ? "bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
              ].join(" ")}
            >
              {lang === "ka" ? "7-დღიანი კურსები & Anki" : "7-Day Courses & Anki"}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setChallengeOpen(false)}
            aria-label={lang === "ka" ? "დახურვა" : "Close"}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5">
          {mode === "puzzle" ? (
            <div className="space-y-4">
              {/* Puzzle selector */}
              <div className="flex flex-wrap gap-1.5">
                {SIX_DEGREES_PUZZLES.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => switchPuzzle(idx)}
                    className={[
                      "rounded-full border px-2.5 py-1 font-mono-num text-[11px] transition",
                      idx === puzzleIdx
                        ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                        : "border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]",
                    ].join(" ")}
                  >
                    #{idx + 1} · {p[lang].title}
                  </button>
                ))}
              </div>

              <div>
                <h2 className="font-display text-[24px] font-semibold text-[var(--text-primary)]">
                  {puzzle[lang].title}
                </h2>
                <p className="mt-1 text-[13px] text-[var(--text-secondary)]">{puzzle[lang].hint}</p>
              </div>

              {/* Current Trail Breadcrumb */}
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                <div className="mb-2 flex items-center justify-between font-mono-num text-[10.5px] text-[var(--text-muted)]">
                  <span>
                    {lang === "ka" ? "შენი ბილიკი" : "YOUR TRAIL"} ({trail.length - 1}{" "}
                    {lang === "ka" ? "ნაბიჯი" : "hops"})
                  </span>
                  {optimalPath && (
                    <span>
                      {lang === "ka" ? "ოპტიმალური:" : "Optimal:"} {optimalPath.length - 1}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {trail.map((id, i) => {
                    const n = NODE_BY_ID[id];
                    if (!n) return null;
                    return (
                      <React.Fragment key={`${id}-${i}`}>
                        {i > 0 && <span className="text-[var(--text-muted)]">→</span>}
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hover)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--text-primary)]">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ background: eraColors[n.era] }}
                          />
                          {n[lang].shortName}
                        </span>
                      </React.Fragment>
                    );
                  })}
                  {!solved && (
                    <>
                      <span className="text-[var(--text-muted)]">···→</span>
                      <span className="rounded-full border border-dashed border-[var(--accent-border)] px-2.5 py-0.5 text-[12px] text-[var(--accent-bright)]">
                        {NODE_BY_ID[puzzle.targetId]?.[lang].shortName}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {solved ? (
                <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4">
                  <div className="font-display text-[20px] font-semibold text-[var(--accent-bright)]">
                    {lang === "ka"
                      ? `ბილიკი ნაპოვნია ${trail.length - 1} ნაბიჯში!`
                      : `Trail Completed in ${trail.length - 1} Hops!`}
                  </div>
                  <p className="mt-1 text-[12.5px] text-[var(--text-primary)]">
                    {lang === "ka"
                      ? "გადადი ატლასზე და ნახე მთლიანი ხაზი ოქროს რკალებით."
                      : "Open this connection on the live Circos Atlas to inspect every golden chord."}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setLens("atlas");
                        runShortestPath(puzzle.startId, puzzle.targetId);
                        setChallengeOpen(false);
                      }}
                      className="rounded-lg bg-[var(--chrome-active-bg)] px-3.5 py-1.5 text-[12px] font-medium text-[var(--chrome-active-ink)]"
                    >
                      {lang === "ka" ? "გახსენი ატლასზე →" : "Show on Atlas →"}
                    </button>
                    <button
                      type="button"
                      onClick={() => switchPuzzle((puzzleIdx + 1) % SIX_DEGREES_PUZZLES.length)}
                      className="rounded-lg border border-[var(--border-hover)] px-3.5 py-1.5 text-[12px] text-[var(--text-primary)]"
                    >
                      {lang === "ka" ? "შემდეგი გამოწვევა" : "Next Puzzle"}
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono-num text-[10.5px] text-[var(--text-muted)] uppercase">
                      {lang === "ka"
                        ? "აირჩიე შემდეგი დაკავშირებული კვანძი:"
                        : "Pick the next connected node:"}
                    </span>
                    {trail.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setTrail((prev) => prev.slice(0, -1))}
                        className="text-[11.5px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        ← {lang === "ka" ? "უკან" : "Step back"}
                      </button>
                    )}
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {neighbors.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => stepTo(n.id)}
                        className={[
                          "flex items-center justify-between rounded-xl border px-3 py-2.5 text-left transition",
                          n.id === puzzle.targetId
                            ? "border-[var(--accent-border)] bg-[var(--accent-soft)]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-hover)]",
                        ].join(" ")}
                      >
                        <div className="min-w-0">
                          <div className="truncate text-[13px] font-medium text-[var(--text-primary)]">
                            {n[lang].name}
                          </div>
                          <div className="font-mono-num text-[10.5px] text-[var(--text-muted)]">
                            {n.year} · {n.geo[lang]}
                          </div>
                        </div>
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ background: eraColors[n.era] }}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : mode === "quotes" ? (
            /* Who Said This? Quote & Era Quiz */
            <div className="space-y-4">
              <div className="font-mono-num text-[11px] text-[var(--accent-bright)]">
                {lang === "ka"
                  ? `ციტატა ${quoteIdx + 1} / ${QUOTE_CHALLENGES.length}`
                  : `QUOTE ${quoteIdx + 1} / ${QUOTE_CHALLENGES.length}`}
              </div>

              <blockquote className="font-serif-ed rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 text-[18px] leading-[1.6] text-[var(--text-primary)]">
                {quote[lang].quote}
                <div className="font-mono-num mt-3 text-[11px] text-[var(--text-muted)]">
                  {quote[lang].clue}
                </div>
              </blockquote>

              <div className="grid gap-2 sm:grid-cols-3">
                {quote.choices.map((cid) => {
                  const node = NODE_BY_ID[cid];
                  if (!node) return null;
                  const isPicked = pickedChoice === cid;
                  const isAnswer = cid === quote.answerNodeId;
                  return (
                    <button
                      key={cid}
                      type="button"
                      onClick={() => setPickedChoice(cid)}
                      className={[
                        "rounded-xl border px-3.5 py-3 text-left transition",
                        pickedChoice
                          ? isAnswer
                            ? "border-[var(--era-antiquity)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                            : isPicked
                              ? "border-[var(--danger)] bg-[var(--danger-soft)]"
                              : "border-[var(--border-hairline)] opacity-50"
                          : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-hover)]",
                      ].join(" ")}
                    >
                      <div className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                        {node[lang].shortName}
                      </div>
                      <div className="font-mono-num text-[10.5px] text-[var(--text-muted)]">
                        {node.year}
                      </div>
                    </button>
                  );
                })}
              </div>

              {pickedChoice && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3">
                  <span
                    className={
                      quoteCorrect
                        ? "text-[13px] font-medium text-[var(--era-antiquity)]"
                        : "text-[13px] font-medium text-[var(--danger)]"
                    }
                  >
                    {quoteCorrect
                      ? lang === "ka"
                        ? "ზუსტია!"
                        : "Spot on!"
                      : lang === "ka"
                        ? `სწორი პასუხია: ${NODE_BY_ID[quote.answerNodeId]?.[lang].name}`
                        : `Correct answer: ${NODE_BY_ID[quote.answerNodeId]?.[lang].name}`}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setLens("atlas");
                        selectNode(quote.answerNodeId);
                        setChallengeOpen(false);
                      }}
                      className="rounded-lg border border-[var(--border-hover)] px-3 py-1 text-[12px] text-[var(--text-primary)]"
                    >
                      {lang === "ka" ? "გახსენი ატლასზე →" : "Inspect on Atlas →"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPickedChoice(null);
                        setQuoteIdx((quoteIdx + 1) % QUOTE_CHALLENGES.length);
                      }}
                      className="rounded-lg bg-[var(--chrome-active-bg)] px-3 py-1 text-[12px] font-medium text-[var(--chrome-active-ink)]"
                    >
                      {lang === "ka" ? "შემდეგი →" : "Next →"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* 7-Day Micro-Courses & Anki Spaced Repetition Export (#84 & #87) */
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4">
                <div>
                  <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
                    SPACED REPETITION · ANKI DECK
                  </div>
                  <div className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                    {lang === "ka"
                      ? "ბერძნული, ებრაული და ძველი ქართული ტერმინების Anki ბარათები"
                      : "Greek, Hebrew & Old Georgian Terms — Anki Flashcards"}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleExportAnki}
                  className="rounded-lg bg-[var(--chrome-active-bg)] px-3.5 py-2 font-mono-num text-[11.5px] font-medium text-[var(--chrome-active-ink)]"
                >
                  {ankiSaved
                    ? lang === "ka"
                      ? "ჩამოტვირთულია!"
                      : "Downloaded!"
                    : lang === "ka"
                      ? "ჩამოტვირთე Anki (.tsv)"
                      : "Export Anki (.tsv)"}
                </button>
              </div>

              {MICRO_COURSES.map((course) => (
                <div
                  key={course.id}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
                >
                  <h3 className="font-display text-[21px] font-semibold text-[var(--text-primary)]">
                    {course[lang].title}
                  </h3>
                  <p className="text-[12px] text-[var(--text-secondary)]">
                    {course[lang].subtitle}
                  </p>
                  <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                    {course.days.map((d) => (
                      <button
                        key={d.day}
                        type="button"
                        onClick={() => {
                          setLens("atlas");
                          selectNode(d.nodeId);
                          setChallengeOpen(false);
                        }}
                        className="flex items-center gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-left text-[12px] transition hover:border-[var(--border-hover)]"
                      >
                        <span className="font-mono-num shrink-0 font-semibold text-[var(--accent-bright)]">
                          0{d.day}
                        </span>
                        <span className="truncate text-[var(--text-primary)]">{d[lang]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

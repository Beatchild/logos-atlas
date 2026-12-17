"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ERA_ORDER, type EdgeRelationType } from "@/domain/types";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { UI_STRINGS } from "@/data/ui-strings";
import { useAtlas } from "@/state/AtlasContext";
import { CircosCanvas } from "./CircosCanvas";
import { PosterExportButton } from "./PosterExportButton";
import { MobileAtlasTrail } from "./MobileAtlasTrail";

const BibleBooksCircos = dynamic(
  () => import("./BibleBooksCircos").then((m) => m.BibleBooksCircos),
  { ssr: false }
);
const CosmographCanvas = dynamic(
  () => import("./CosmographCanvas").then((m) => m.CosmographCanvas),
  { ssr: false }
);
const Cosmos3DCanvas = dynamic(
  () => import("./Cosmos3DCanvas").then((m) => m.Cosmos3DCanvas),
  { ssr: false }
);

function formatYear(y: number, lang: "ka" | "en"): string {
  if (y < 0) return lang === "ka" ? `${Math.abs(y)} ძვ.წ.` : `${Math.abs(y)} BC`;
  return lang === "ka" ? `${y} ახ.წ.` : `${y} AD`;
}

const SHORT_ERA_LABELS: Record<"ka" | "en", Record<string, string>> = {
  ka: {
    ot: "ძვ. აღთქმა",
    antiquity: "ანტიკურობა",
    nt: "ახ. აღთქმა",
    patristic: "მამები",
    modern: "ახალი დრო",
  },
  en: {
    ot: "Old Test.",
    antiquity: "Antiquity",
    nt: "New Test.",
    patristic: "Fathers",
    modern: "Modern",
  },
};

function getEpochChapter(year: number, lang: "ka" | "en"): { chapter: string; caption: string } {
  if (year < -600) {
    return lang === "ka"
      ? { chapter: "I · ძველი აღთქმის ფესვები", caption: "დაბადება, გამოსვლა, ფსალმუნები, იობი და წინასწარმეტყველები" }
      : { chapter: "I · Old Testament Roots", caption: "Genesis, Exodus, Psalms, Job, and the Hebrew Prophets" };
  }
  if (year < 0) {
    return lang === "ka"
      ? { chapter: "II · ათენი და ალექსანდრია", caption: "ჰერაკლიტე, სოკრატე, პლატონი, არისტოტელე, სეპტუაგინტა, ფილონი" }
      : { chapter: "II · Athens & Alexandria", caption: "Heraclitus, Socrates, Plato, Aristotle, Septuagint, Philo" };
  }
  if (year < 300) {
    return lang === "ka"
      ? { chapter: "III · ახალი აღთქმა და მოციქულთა ხანა", caption: "სახარებები, პავლე ათენში, იოანეს ლოგოსი, კლიმენტი და ტერტულიანე" }
      : { chapter: "III · New Testament & Early Church", caption: "Gospels, Paul at Athens, John's Logos, Clement & Tertullian" };
  }
  if (year < 900) {
    return lang === "ka"
      ? { chapter: "IV · კრებები და წმინდა მამები", caption: "ნიკეა, წმ. ნინო, კაპადოკიელები, ავგუსტინე, დიონისე, მაქსიმე, ტაო-კლარჯეთი" }
      : { chapter: "IV · Councils & Church Fathers", caption: "Nicaea, St. Nino, Cappadocians, Augustine, Dionysius, Maximus, Tao-Klarjeti" };
  }
  if (year < 1500) {
    return lang === "ka"
      ? { chapter: "V · ქართული ოქროს ხანა და სქოლასტიკა", caption: "ათონი, შავი მთა, იყალთო, გელათი (პეტრიწი), რუსთაველი, აქვინელი, დანტე, პალამა" }
      : { chapter: "V · Georgian Golden Age & Scholasticism", caption: "Athos, Black Mountain, Ikalto, Gelati (Petritsi), Rustaveli, Aquinas, Dante, Palamas" };
  }
  return lang === "ka"
    ? { chapter: "VI · მეცნიერება, ეგზისტენციალიზმი და ხელოვნება", caption: "კეპლერი, პასკალი, ბახი, კირკეგორი, დოსტოევსკი, სიმონა ვეილი, ტარკოვსკი" }
    : { chapter: "VI · Science, Existentialism & Art", caption: "Kepler, Pascal, Bach, Kierkegaard, Dostoevsky, Simone Weil, Tarkovsky" };
}

export function AtlasWorkspace() {
  const {
    lang,
    engine,
    arcFilter,
    eraFilter,
    lifeTheme,
    timeCutoff,
    timePlaying,
    visibleNodes,
    eraColors,
    selectedNodeId,
    selectedLinkId,
    knockedOutId,
    knockoutImpact,
    shortestPath,
    pathFrom,
    pathTo,
    pathBarOpen,
    tourActive,
    tourStep,
    guideOpen,
    setEngine,
    setArcFilter,
    toggleEraFilter,
    setLifeTheme,
    setTimeCutoff,
    toggleTimePlay,
    toggleKnockout,
    setPathFrom,
    setPathTo,
    setPathBarOpen,
    runShortestPath,
    clearShortestPath,
    startTour,
    goTourStep,
    stopTour,
  } = useAtlas();

  const t = UI_STRINGS[lang];
  const svgRef = useRef<SVGSVGElement | null>(null);
  const filtersRef = useRef<HTMLDivElement | null>(null);
  const [filtersOpen, setFiltersOpen] = useState<boolean>(false);
  const [presentationMode, setPresentationMode] = useState<boolean>(false);
  const [tourCopied, setTourCopied] = useState<boolean>(false);
  const [cosmos3D, setCosmos3D] = useState<boolean>(false);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (filtersRef.current && !filtersRef.current.contains(e.target as Node)) {
        setFiltersOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const shareTourTrail = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard?.writeText(window.location.href).catch(() => undefined);
    setTourCopied(true);
    setTimeout(() => setTourCopied(false), 2000);
  };

  const activeTour = tourActive ? KNOWLEDGE_GRAPH.tourStops[tourStep] : null;
  const knockedNode = knockedOutId ? NODE_BY_ID[knockedOutId] : null;
  const activeFilterCount =
    (arcFilter !== "all" ? 1 : 0) +
    (lifeTheme !== "all" ? 1 : 0) +
    (pathBarOpen || shortestPath ? 1 : 0) +
    (knockedOutId ? 1 : 0);

  const resetAllFilters = () => {
    setArcFilter("all");
    setLifeTheme("all");
    clearShortestPath();
    setPathBarOpen(false);
    if (knockedOutId) toggleKnockout(null);
  };

  return (
    <div className="relative flex h-full min-w-0 flex-1 flex-col overflow-hidden bg-[var(--bg-canvas)]">
      {/* Mobile Vertical Trail (<768px) */}
      <MobileAtlasTrail />

      {/* Desktop Swiss Archival Plate Layout (>=768px) — Zero Floating Pill Overlap! */}
      <div className="relative hidden h-full w-full flex-1 flex-col overflow-hidden md:flex">
        {/* Presentation Mode Exit Control */}
        {presentationMode && (
          <button
            type="button"
            onClick={() => setPresentationMode(false)}
            className="absolute top-3 right-4 z-30 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono-num text-[11px] text-[var(--text-primary)]"
          >
            {lang === "ka" ? "გამოდი პრეზენტაციიდან ×" : "Exit Presentation ×"}
          </button>
        )}

        {/* Top Strip ONLY when Tour / Shortest Path / Knockout is explicitly active (Zero resting secondary toolbar!) */}
        {!presentationMode && !guideOpen && (
          tourActive && activeTour ? (
            <div className="z-20 flex shrink-0 items-center justify-between gap-4 border-b border-[var(--accent)] bg-[var(--bg-surface)] px-6 py-2.5">
              <div className="min-w-0">
                <div className="font-mono-num text-[10px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
                  {activeTour[lang].tag}
                </div>
                <div className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                  {activeTour[lang].title} —{" "}
                  <span className="font-normal text-[var(--text-secondary)]">
                    {activeTour[lang].text}
                  </span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  disabled={tourStep === 0}
                  onClick={() => goTourStep(tourStep - 1)}
                  className="btn-outline h-[28px] px-2.5 text-[12px] disabled:opacity-35"
                >
                  ←
                </button>
                {tourStep < KNOWLEDGE_GRAPH.tourStops.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => goTourStep(tourStep + 1)}
                    className="btn-primary h-[28px] px-3 text-[12px]"
                  >
                    {lang === "ka" ? "შემდეგი →" : "Next →"}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={shareTourTrail}
                      className="btn-outline h-[28px] border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 text-[12px] text-[var(--accent-bright)]"
                    >
                      {tourCopied
                        ? lang === "ka"
                          ? "დაკოპირდა ✓"
                          : "Copied ✓"
                        : lang === "ka"
                          ? "გააზიარე ბილიკი"
                          : "Share Trail"}
                    </button>
                    <button
                      type="button"
                      onClick={stopTour}
                      className="btn-primary h-[28px] px-3 text-[12px]"
                    >
                      {lang === "ka" ? "დასრულება" : "Finish"}
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={stopTour}
                  aria-label="Close tour"
                  className="btn-outline ml-1 h-7 w-7 p-0"
                >
                  ×
                </button>
              </div>
            </div>
          ) : ((pathBarOpen || shortestPath || knockedNode) && engine !== "bible66") ? (
            <div className="z-20 flex shrink-0 flex-col border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">

              {/* Conditional Sub-Strip: Shortest Path */}
              {(pathBarOpen || shortestPath) && (
                <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-1.5 text-[12px]">
                  <span className="font-mono-num text-[10px] text-[var(--text-muted)] uppercase">
                    {t.toolbar.from}
                  </span>
                  <select
                    value={pathFrom}
                    onChange={(e) => setPathFrom(e.target.value)}
                    className="h-[26px] max-w-[160px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 text-[11.5px] text-[var(--text-primary)]"
                  >
                    {visibleNodes.map((n) => (
                      <option key={n.id} value={n.id}>
                        {n[lang].shortName} ({n.year})
                      </option>
                    ))}
                  </select>
                  <span className="text-[var(--text-muted)]">→</span>
                  <select
                    value={pathTo}
                    onChange={(e) => setPathTo(e.target.value)}
                    className="h-[26px] max-w-[160px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 text-[11.5px] text-[var(--text-primary)]"
                  >
                    {visibleNodes.map((n) => (
                      <option key={n.id} value={n.id}>
                        {n[lang].shortName} ({n.year})
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => runShortestPath()}
                    className="h-[26px] border border-[var(--border-strong)] bg-[var(--chrome-active-bg)] px-3 text-[11.5px] font-medium text-[var(--chrome-active-ink)]"
                  >
                    {t.toolbar.findPath}
                  </button>
                  {shortestPath && (
                    <span className="font-mono-num text-[11px] font-medium text-[var(--accent-bright)]">
                      {shortestPath.length - 1} {t.toolbar.hops}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      clearShortestPath();
                      setPathBarOpen(false);
                    }}
                    className="ml-auto font-mono-num text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    {t.toolbar.clearPath} ×
                  </button>
                </div>
              )}

              {/* Conditional Sub-Strip: Knock-Out Telemetry */}
              {knockedNode && (
                <div className="flex items-center justify-between gap-3 border-t border-[var(--danger)] bg-[var(--danger-soft)] px-5 py-1.5 text-[12px]">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-[var(--danger)]">
                      {t.toolbar.knockoutLabel} {knockedNode[lang].shortName}
                    </span>
                    <span className="font-mono-num text-[11px] text-[var(--text-secondary)]">
                      {knockoutImpact.directLinks} {t.toolbar.affected} · {knockoutImpact.impactPercent}%{" "}
                      {t.toolbar.impactScore}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleKnockout(null)}
                    className="border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] text-[var(--text-primary)]"
                  >
                    {t.toolbar.restore}
                  </button>
                </div>
              )}
            </div>
          ) : null
        )}

        {/* Pure Unobstructed Cartographic Canvas Stage */}
        <div className="relative min-h-0 flex-1">
          {/* Pure Unobstructed Cartographic Canvas Stage */}
          {cosmos3D ? (
            <Cosmos3DCanvas />
          ) : (
            <>
              {engine === "circos" && <CircosCanvas svgRef={svgRef} />}
              {engine === "bible66" && <BibleBooksCircos svgRef={svgRef} />}
              {engine === "cosmos" && <CosmographCanvas />}
            </>
          )}

          {/* Slim Top-Left Epoch Unfolding Caption (never overlaps bottom labels, zero duplicate pause button) */}
          {!presentationMode && !guideOpen && engine !== "bible66" && (timePlaying || timeCutoff < 2000) && (() => {
            const ep = getEpochChapter(timeCutoff, lang);
            return (
              <div
                key={ep.chapter}
                className="anim-drawer-reveal absolute top-4 left-5 z-20 flex max-w-[360px] items-center justify-between gap-3 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-3.5 py-2 backdrop-blur-sm"
              >
                <div className="min-w-0">
                  <div className="font-mono-num text-[10px] tracking-[0.06em] text-[var(--accent-bright)]">
                    {formatYear(timeCutoff, lang)} · {ep.chapter}
                  </div>
                  <div className="mt-0.5 truncate text-[12px] text-[var(--text-secondary)]">
                    {ep.caption}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setTimeCutoff(2000)}
                  className="btn-outline h-[24px] shrink-0 px-2 font-mono-num text-[10px]"
                >
                  2026
                </button>
              </div>
            );
          })()}

        </div>

        {/* Spatial Floating Glass-Dock Bottom Islands (Full-Bleed Astrolabe Canvas) */}
        {!presentationMode && !guideOpen && (
          <div className="pointer-events-none absolute right-4 bottom-4 left-4 z-20 flex items-center justify-between gap-3">
            {/* Left Floating Island: Quiet 5-Era Key */}
            <div className="glass-dock pointer-events-auto no-scrollbar flex h-10 min-w-0 items-center gap-0.5 overflow-x-auto rounded-xl px-2">
              {ERA_ORDER.map((era) => {
                const active = eraFilter === era;
                const dimmed = Boolean(eraFilter && eraFilter !== era);
                return (
                  <button
                    key={era}
                    type="button"
                    onClick={() => toggleEraFilter(era)}
                    className={[
                      "inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1 text-[11.5px] transition active:scale-[0.975]",
                      active
                        ? "bg-[var(--bg-elevated)] font-semibold text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                      dimmed ? "opacity-35" : "opacity-100",
                    ].join(" ")}
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: eraColors[era] }} />
                    {SHORT_ERA_LABELS[lang][era] ?? t.eras[era]}
                  </button>
                );
              })}
            </div>

            {/* Right Floating Island: Compact Chronology Scrubber + Filter Popover */}
            <div className="glass-dock pointer-events-auto flex h-10 shrink-0 items-center gap-2 rounded-xl px-2.5">
              {engine !== "bible66" && (
                <div className={`flex items-center gap-2 ${selectedNodeId || selectedLinkId ? "w-[150px]" : "w-[180px] lg:w-[210px]"}`}>
                  <button
                    type="button"
                    onClick={() => {
                      if (!timePlaying && timeCutoff >= 1960) {
                        setTimeCutoff(-1400);
                      }
                      toggleTimePlay();
                    }}
                    aria-label={timePlaying ? "Pause timeline" : "Play timeline"}
                    className="btn-primary h-6 w-6 shrink-0 rounded-md p-0 text-[9px]"
                  >
                    {timePlaying ? "❚❚" : "▶"}
                  </button>
                  <span className="font-mono-num w-[64px] shrink-0 whitespace-nowrap text-[11px] font-semibold text-[var(--accent-bright)]">
                    {formatYear(timeCutoff, lang)}
                  </span>
                  <input
                    type="range"
                    aria-label="Chronological timeline"
                    min={-1400}
                    max={2000}
                    step={20}
                    value={timeCutoff}
                    onChange={(e) => setTimeCutoff(Number(e.target.value))}
                    className="h-1 min-w-[60px] flex-1 cursor-pointer accent-[var(--accent)]"
                  />
                </div>
              )}

              <span className="h-4 w-px bg-[var(--border-hairline)]" aria-hidden="true" />

              {!tourActive && !selectedNodeId && !selectedLinkId && (
                <>
                  <button
                    type="button"
                    onClick={startTour}
                    className="inline-flex h-7 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg px-2 text-[11.5px] font-medium text-[var(--accent-bright)] transition hover:bg-[var(--bg-elevated)] active:scale-[0.975]"
                  >
                    <span>{lang === "ka" ? "3-წუთიანი ტური" : "3-Min Tour"}</span>
                  </button>
                  <span className="h-4 w-px bg-[var(--border-hairline)]" aria-hidden="true" />
                </>
              )}

              {/* Consolidated Upward View & Filters Popover */}
              <div ref={filtersRef} className="relative">
                <button
                  type="button"
                  onClick={() => setCosmos3D((v) => !v)}
                  className={`inline-flex h-7 cursor-pointer items-center whitespace-nowrap rounded-lg px-2 font-mono-num text-[11px] font-semibold transition ${
                    cosmos3D
                      ? "bg-[var(--accent)] text-[#09090B]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  3D
                </button>
                <span className="h-3.5 w-px bg-[var(--border-hairline)]" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setFiltersOpen((v) => !v)}
                  aria-expanded={filtersOpen}
                  className={`inline-flex h-7 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-2 text-[11.5px] font-medium transition ${
                    filtersOpen || activeFilterCount > 0
                      ? "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{lang === "ka" ? "ფილტრი" : "Filter"}</span>
                  {activeFilterCount > 0 && (
                    <span className="font-mono-num inline-flex h-4 min-w-[16px] items-center justify-center rounded-[4px] bg-[var(--accent)] px-1 text-[10px] font-semibold text-[#09090B]">
                      {activeFilterCount}
                    </span>
                  )}
                  <span className="text-[9px] text-[var(--text-muted)]">▴</span>
                </button>

                {filtersOpen && (
                  <div className="animate-modal absolute right-0 bottom-[38px] z-50 w-[304px] rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono-num text-[10px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
                        {lang === "ka" ? "ხედი და ფილტრები" : "VIEW & FILTERS"}
                      </span>
                      {activeFilterCount > 0 && (
                        <button
                          type="button"
                          onClick={resetAllFilters}
                          className="cursor-pointer font-mono-num text-[10.5px] text-[var(--accent-bright)] hover:underline"
                        >
                          {lang === "ka" ? "გასუფთავება" : "Reset"}
                        </button>
                      )}
                    </div>

                    {/* 3-View Switcher inside Popover */}
                    <div className="mb-3.5 grid grid-cols-3 gap-1">
                      {(
                        [
                          ["circos", lang === "ka" ? "ატლასი · 90" : "Atlas · 90"],
                          ["bible66", lang === "ka" ? "ბიბლია · 66" : "Bible · 66"],
                          ["cosmos", lang === "ka" ? "გალაქტიკა" : "Galaxy"],
                        ] as const
                      ).map(([id, label]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setEngine(id)}
                          className={`cursor-pointer rounded-[3px] border py-1.5 text-[11px] font-medium transition ${
                            engine === id
                              ? "border-[var(--border-strong)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                              : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    {engine !== "bible66" && (
                      <div className="space-y-3">
                        <div>
                          <label className="mb-1 block text-[11px] font-medium text-[var(--text-secondary)]">
                            {lang === "ka" ? "კავშირის ტიპი" : "Connection Type"}
                          </label>
                          <select
                            aria-label={lang === "ka" ? "კავშირის ფილტრი" : "Connection filter"}
                            value={arcFilter}
                            onChange={(e) => setArcFilter(e.target.value as EdgeRelationType | "all")}
                            className="h-[32px] w-full cursor-pointer rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-[12px] text-[var(--text-primary)]"
                          >
                            {(Object.keys(t.arcFilters) as Array<EdgeRelationType | "all">).map((key) => (
                              <option key={key} value={key}>
                                {t.arcFilters[key]}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="mb-1 block text-[11px] font-medium text-[var(--text-secondary)]">
                            {lang === "ka" ? "ადამიანური თემა" : "Human Life Theme"}
                          </label>
                          <select
                            aria-label={lang === "ka" ? "ადამიანური თემა" : "Human Life Theme"}
                            value={lifeTheme}
                            onChange={(e) => setLifeTheme(e.target.value)}
                            className="h-[32px] w-full cursor-pointer rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-[12px] text-[var(--text-primary)]"
                          >
                            {KNOWLEDGE_GRAPH.lifeThemes.map((lt) => (
                              <option key={lt.id} value={lt.id}>
                                {lt[lang]}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setPathBarOpen(!pathBarOpen);
                              setFiltersOpen(false);
                            }}
                            className={`btn-outline h-[30px] text-[11.5px] ${
                              pathBarOpen || shortestPath
                                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                                : ""
                            }`}
                          >
                            {t.toolbar.shortestPath}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              toggleKnockout("plato");
                              setFiltersOpen(false);
                            }}
                            className={`btn-outline h-[30px] text-[11.5px] ${
                              knockedOutId === "plato"
                                ? "border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)]"
                                : ""
                            }`}
                          >
                            {knockedOutId === "plato" ? t.toolbar.restore : t.toolbar.removePlato}
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="my-3 h-px bg-[var(--border-hairline)]" />

                    <div className="flex items-center justify-between gap-2">
                      <PosterExportButton svgRef={svgRef} />
                      <button
                        type="button"
                        onClick={() => {
                          setPresentationMode(true);
                          setFiltersOpen(false);
                        }}
                        className="btn-outline h-[30px] flex-1 text-[11.5px]"
                      >
                        {lang === "ka" ? "პრეზენტაცია" : "Present"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

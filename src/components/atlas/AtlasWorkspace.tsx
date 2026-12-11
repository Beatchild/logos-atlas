"use client";

import React, { useRef, useState } from "react";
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

const TIME_MILESTONES = [
  { year: -1400, ka: "1400 ძვ.წ.", en: "1400 BC" },
  { year: -380, ka: "ათენი", en: "Athens" },
  { year: 33, ka: "33 ახ.წ.", en: "33 AD" },
  { year: 381, ka: "კრებები", en: "Councils" },
  { year: 1120, ka: "გელათი", en: "Gelati" },
  { year: 2000, ka: "ყველა", en: "All" },
];

function formatYear(y: number, lang: "ka" | "en"): string {
  if (y < 0) return lang === "ka" ? `${Math.abs(y)} ძვ.წ.` : `${Math.abs(y)} BC`;
  return lang === "ka" ? `${y} ახ.წ.` : `${y} AD`;
}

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
    visibleEdges,
    eraColors,
    selectedNodeId,
    selectedLinkId,
    knockedOutId,
    knockoutImpact,
    shortestPath,
    pathFrom,
    pathTo,
    pathBarOpen,
    dailyVisible,
    tourActive,
    tourStep,
    guideOpen,
    exploredIds,
    setEngine,
    setArcFilter,
    toggleEraFilter,
    setLifeTheme,
    setTimeCutoff,
    toggleTimePlay,
    selectNode,
    selectLink,
    toggleKnockout,
    setPathFrom,
    setPathTo,
    setPathBarOpen,
    runShortestPath,
    clearShortestPath,
    setDailyVisible,
    goTourStep,
    stopTour,
    exportObsidianNotes,
  } = useAtlas();

  const t = UI_STRINGS[lang];
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [presentationMode, setPresentationMode] = useState<boolean>(false);
  const [tourCopied, setTourCopied] = useState<boolean>(false);

  const shareTourTrail = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard?.writeText(window.location.href).catch(() => undefined);
    setTourCopied(true);
    setTimeout(() => setTourCopied(false), 2000);
  };

  const activeTour = tourActive ? KNOWLEDGE_GRAPH.tourStops[tourStep] : null;
  const knockedNode = knockedOutId ? NODE_BY_ID[knockedOutId] : null;

  const openDailyDiscovery = () => {
    const edge = visibleEdges.find(
      (e) =>
        (e.source === "john-1" && e.target === "petritsi") ||
        (e.source === "petritsi" && e.target === "john-1")
    );
    if (edge) selectLink(edge.id);
    else selectNode("petritsi");
    setDailyVisible(false);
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

        {/* Top Architectural Strip: Either Curator Tour OR Clean Full-Width Instrument Bar */}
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
                  className="border border-[var(--border-hairline)] px-2.5 py-1 text-[12px] text-[var(--text-secondary)] hover:border-[var(--border-strong)] disabled:opacity-35"
                >
                  ←
                </button>
                {tourStep < KNOWLEDGE_GRAPH.tourStops.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => goTourStep(tourStep + 1)}
                    className="border border-[var(--border-strong)] bg-[var(--chrome-active-bg)] px-3 py-1 text-[12px] font-medium text-[var(--chrome-active-ink)]"
                  >
                    {lang === "ka" ? "შემდეგი →" : "Next →"}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={shareTourTrail}
                      className="rounded-[6px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[12px] font-medium text-[var(--accent-bright)]"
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
                      className="rounded-[6px] border border-[var(--border-strong)] bg-[var(--chrome-active-bg)] px-3 py-1 text-[12px] font-medium text-[var(--chrome-active-ink)]"
                    >
                      {lang === "ka" ? "დასრულება" : "Finish"}
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={stopTour}
                  aria-label="Close tour"
                  className="ml-1 flex h-7 w-7 items-center justify-center border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  ×
                </button>
              </div>
            </div>
          ) : (
            <div className="z-20 flex shrink-0 flex-col border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              {/* Primary Full-Width Refined Instrument Bar (wraps cleanly when right drawer is open) */}
              <div className="flex min-h-[50px] flex-wrap items-center justify-between gap-x-3 gap-y-2 px-5 py-2">
                <div className="flex shrink-0 items-center gap-2.5">
                  {/* Refined 3-Way Segmented View Switcher */}
                  <div className="inline-flex shrink-0 rounded-[7px] bg-[var(--bg-elevated)] p-0.5">
                    {(
                      [
                        ["circos", lang === "ka" ? "წრიული · 90" : "Circos · 90"],
                        ["bible66", lang === "ka" ? "ბიბლია · 66" : "Bible · 66"],
                        ["cosmos", lang === "ka" ? "გალაქტიკა" : "Galaxy 60fps"],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setEngine(id)}
                        className={[
                          "h-[30px] whitespace-nowrap rounded-[5px] px-3 text-[12px] font-medium transition",
                          engine === id
                            ? "bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(20,19,17,0.10)]"
                            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                        ].join(" ")}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {engine !== "bible66" && (
                    <>
                      <select
                        aria-label={lang === "ka" ? "კავშირის ფილტრი" : "Connection filter"}
                        value={arcFilter}
                        onChange={(e) => setArcFilter(e.target.value as EdgeRelationType | "all")}
                        className="h-[32px] shrink-0 cursor-pointer rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-[12px] font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)]"
                      >
                        {(Object.keys(t.arcFilters) as Array<EdgeRelationType | "all">).map((key) => (
                          <option key={key} value={key}>
                            {t.arcFilters[key]}
                          </option>
                        ))}
                      </select>

                      <select
                        aria-label={lang === "ka" ? "ადამიანური თემა" : "Human Life Theme"}
                        value={lifeTheme}
                        onChange={(e) => setLifeTheme(e.target.value)}
                        className="h-[32px] max-w-[210px] shrink-0 cursor-pointer rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-[12px] font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)]"
                      >
                        {KNOWLEDGE_GRAPH.lifeThemes.map((lt) => (
                          <option key={lt.id} value={lt.id}>
                            {lt[lang]}
                          </option>
                        ))}
                      </select>
                    </>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {engine !== "bible66" && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          if (!timePlaying && timeCutoff >= 1960) {
                            setTimeCutoff(-1400);
                          }
                          toggleTimePlay();
                        }}
                        className={[
                          "h-[32px] shrink-0 cursor-pointer whitespace-nowrap rounded-[6px] border px-3 text-[12px] font-medium transition",
                          timePlaying
                            ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--chrome-active-ink)]"
                            : "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)] hover:bg-[var(--accent)] hover:text-[var(--chrome-active-ink)]",
                        ].join(" ")}
                      >
                        {timePlaying
                          ? lang === "ka"
                            ? "❚❚ პაუზა"
                            : "❚❚ Pause"
                          : lang === "ka"
                            ? "▶ ისტორიის გაშლა"
                            : "▶ Unfold 3,500 Yrs"}
                      </button>

                      <button
                        type="button"
                        onClick={() => setPathBarOpen(!pathBarOpen)}
                        className={[
                          "h-[32px] shrink-0 cursor-pointer whitespace-nowrap rounded-[6px] border px-3 text-[12px] font-medium transition",
                          pathBarOpen || shortestPath
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)]",
                        ].join(" ")}
                      >
                        {t.toolbar.shortestPath}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleKnockout("plato")}
                        className={[
                          "h-[32px] shrink-0 cursor-pointer whitespace-nowrap rounded-[6px] border px-3 text-[12px] font-medium transition",
                          knockedOutId === "plato"
                            ? "border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)]"
                            : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--danger)] hover:text-[var(--danger)]",
                        ].join(" ")}
                      >
                        {knockedOutId === "plato" ? t.toolbar.restore : t.toolbar.removePlato}
                      </button>
                    </>
                  )}

                  <PosterExportButton svgRef={svgRef} />

                  <button
                    type="button"
                    onClick={() => setPresentationMode(true)}
                    className="h-[32px] shrink-0 cursor-pointer whitespace-nowrap rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[12px] font-medium text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                  >
                    {lang === "ka" ? "პრეზენტაცია" : "Present"}
                  </button>
                </div>
              </div>

              {/* Conditional Sub-Strip: Shortest Path */}
              {(pathBarOpen || shortestPath) && engine !== "bible66" && (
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
              {knockedNode && engine !== "bible66" && (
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
          )
        )}

        {/* Pure Unobstructed Cartographic Canvas Stage */}
        <div className="relative min-h-0 flex-1">
          {/* Pure Unobstructed Cartographic Canvas Stage */}
          {engine === "circos" && <CircosCanvas svgRef={svgRef} />}
          {engine === "bible66" && <BibleBooksCircos svgRef={svgRef} />}
          {engine === "cosmos" && <CosmographCanvas />}

          {/* Cinematic Epoch Unfolding Narrative Strip (visible while unfolding time < 2000) */}
          {!presentationMode && !guideOpen && engine !== "bible66" && (timePlaying || timeCutoff < 2000) && (() => {
            const ep = getEpochChapter(timeCutoff, lang);
            const unfoldedCount = visibleNodes.filter((n) => n.yearNum <= timeCutoff).length;
            return (
              <div
                key={ep.chapter}
                className="anim-drawer-reveal absolute bottom-4 left-1/2 z-20 flex w-[min(620px,calc(100%-32px))] -translate-x-1/2 items-center justify-between gap-4 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 shadow-[0_8px_24px_rgba(20,19,17,0.08)]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono-num text-[10px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
                    <span>{formatYear(timeCutoff, lang)}</span>
                    <span>·</span>
                    <span>{ep.chapter}</span>
                    <span>·</span>
                    <span>
                      {unfoldedCount}/{visibleNodes.length}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-[12.5px] font-medium text-[var(--text-primary)]">
                    {ep.caption}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={toggleTimePlay}
                    className="cursor-pointer rounded-[5px] border border-[var(--border-strong)] bg-[var(--chrome-active-bg)] px-2.5 py-1 font-mono-num text-[11px] text-[var(--chrome-active-ink)]"
                  >
                    {timePlaying ? "❚❚" : "▶"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimeCutoff(2000)}
                    className="cursor-pointer rounded-[5px] border border-[var(--border-hairline)] px-2 py-1 font-mono-num text-[10.5px] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                  >
                    {lang === "ka" ? "2026" : "All"}
                  </button>
                </div>
              </div>
            );
          })()}

          {/* Subtle Corner Archival Footnote Card (Daily Discovery) */}
          {!presentationMode && !guideOpen && dailyVisible && !selectedNodeId && !selectedLinkId && !tourActive && engine === "circos" && (
            <div className="absolute bottom-4 left-5 z-20 w-[264px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3.5">
              <div className="mb-1 flex items-center justify-between">
                <span className="font-mono-num text-[9.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
                  {t.daily.label}
                </span>
                <button
                  type="button"
                  onClick={() => setDailyVisible(false)}
                  aria-label="Dismiss"
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  ×
                </button>
              </div>
              <div className="font-display text-[17px] font-semibold text-[var(--text-primary)]">
                {t.daily.title}
              </div>
              <p className="mt-1 text-[11.5px] leading-snug text-[var(--text-secondary)]">
                {t.daily.desc}
              </p>
              <button
                type="button"
                onClick={openDailyDiscovery}
                className="mt-2 font-mono-num text-[11px] font-medium text-[var(--accent-bright)] underline-offset-4 hover:underline"
              >
                {t.daily.cta} →
              </button>
            </div>
          )}
        </div>

        {/* Clean Architectural Bottom Chronology & 5-Era Key Bar */}
        {!presentationMode && !guideOpen && (
          <div className="z-20 flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2">
            {/* 5-Era Mineral Ink Key */}
            <div className="flex items-center gap-1 overflow-x-auto">
              {ERA_ORDER.map((era) => {
                const active = eraFilter === era;
                const dimmed = Boolean(eraFilter && eraFilter !== era);
                return (
                  <button
                    key={era}
                    type="button"
                    onClick={() => toggleEraFilter(era)}
                    className={[
                      "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap px-2 py-0.5 text-[11.5px] transition",
                      active
                        ? "border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-semibold text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                      dimmed ? "opacity-35" : "opacity-100",
                    ].join(" ")}
                  >
                    <span className="h-2 w-2 shrink-0" style={{ background: eraColors[era] }} />
                    {t.eras[era]}
                  </button>
                );
              })}
            </div>

            {/* Integrated Chronological Time-Scrubber */}
            {engine !== "bible66" && (
              <div className="flex min-w-[220px] max-w-[380px] flex-1 items-center gap-2.5">
                <button
                  type="button"
                  onClick={toggleTimePlay}
                  aria-label={timePlaying ? "Pause timeline" : "Play timeline"}
                  className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-[var(--border-strong)] bg-[var(--chrome-active-bg)] text-[9px] text-[var(--chrome-active-ink)]"
                >
                  {timePlaying ? "❚❚" : "▶"}
                </button>
                <span className="font-mono-num w-[76px] shrink-0 whitespace-nowrap text-[11px] font-semibold text-[var(--accent-bright)]">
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
                  className="h-1 min-w-[80px] flex-1 cursor-pointer accent-[var(--accent)]"
                />
                <div className="hidden shrink-0 items-center gap-1 2xl:flex">
                  {TIME_MILESTONES.slice(0, 4).map((m) => (
                    <button
                      key={m.year}
                      type="button"
                      onClick={() => setTimeCutoff(m.year)}
                      className="font-mono-num shrink-0 cursor-pointer whitespace-nowrap px-1 text-[10px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      {m[lang]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Mastery & Obsidian .md Export */}
            <div className="hidden shrink-0 items-center gap-2 whitespace-nowrap font-mono-num text-[11px] text-[var(--text-secondary)] lg:flex">
              <span>
                {exploredIds.length}/{visibleNodes.length}
              </span>
              <span className="text-[var(--border-hover)]">|</span>
              <button
                type="button"
                onClick={exportObsidianNotes}
                className="text-[var(--text-primary)] underline-offset-4 hover:underline"
              >
                Obsidian .md ↓
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

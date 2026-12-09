"use client";

import React, { useRef, useState } from "react";
import { ERA_ORDER, type EdgeRelationType } from "@/domain/types";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { UI_STRINGS } from "@/data/ui-strings";
import { useAtlas } from "@/state/AtlasContext";
import { CircosCanvas } from "./CircosCanvas";
import { BibleBooksCircos } from "./BibleBooksCircos";
import { CosmographCanvas } from "./CosmographCanvas";
import { PosterExportButton } from "./PosterExportButton";
import { MobileAtlasTrail } from "./MobileAtlasTrail";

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

  const activeTour = tourActive ? KNOWLEDGE_GRAPH.tourStops[tourStep] : null;
  const knockedNode = knockedOutId ? NODE_BY_ID[knockedOutId] : null;

  const openDailyDiscovery = () => {
    const edge = visibleEdges.find(
      (e) =>
        (e.source === "john-1" && e.target === "petritsi") ||
        (e.source === "petritsi" && e.target === "john-1")
    );
    if (edge) {
      selectLink(edge.id);
    } else {
      selectNode("petritsi");
    }
    setDailyVisible(false);
  };

  return (
    <div className="relative flex h-full min-w-0 flex-1 flex-col overflow-hidden">
      {/* Mobile Vertical Trail (<768px) */}
      <MobileAtlasTrail />

      {/* Desktop Interactive Stage (>=768px) */}
      <div className="relative hidden h-full w-full flex-1 flex-col overflow-hidden md:flex">
        {/* Presentation Mode Exit Pill (#85) */}
        {presentationMode && (
          <button
            type="button"
            onClick={() => setPresentationMode(false)}
            className="absolute top-4 right-4 z-30 rounded-full border border-[var(--border-hover)] bg-[var(--bg-glass)] px-3.5 py-1.5 font-mono-num text-[11px] text-[var(--text-primary)] backdrop-blur-md transition hover:border-[var(--accent-border)]"
          >
            {lang === "ka" ? "გამოდი პრეზენტაციიდან ×" : "Exit Presentation ×"}
          </button>
        )}

        {/* Top Overlay: Either Non-Overlapping Curator Tour Bar OR Floating Engine Toolbar */}
        {!presentationMode && !guideOpen && (tourActive && activeTour ? (
          <div className="z-20 mx-auto mt-3 flex w-[min(780px,calc(100%-28px))] shrink-0 items-center justify-between gap-4 rounded-xl border border-[var(--accent-border)] bg-[var(--bg-glass)] px-4 py-2.5 backdrop-blur-md">
            <div className="min-w-0">
              <div className="font-mono-num text-[10px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
                {activeTour[lang].tag}
              </div>
              <div className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                {activeTour[lang].title}
              </div>
              <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                {activeTour[lang].text}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                disabled={tourStep === 0}
                onClick={() => goTourStep(tourStep - 1)}
                className="rounded-lg border border-[var(--border-hairline)] px-2.5 py-1 text-[12px] text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] disabled:opacity-35"
              >
                ←
              </button>
              {tourStep < KNOWLEDGE_GRAPH.tourStops.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goTourStep(tourStep + 1)}
                  className="rounded-lg bg-[var(--chrome-active-bg)] px-3 py-1 text-[12px] font-medium text-[var(--chrome-active-ink)]"
                >
                  {lang === "ka" ? "შემდეგი →" : "Next →"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopTour}
                  className="rounded-lg bg-[var(--chrome-active-bg)] px-3 py-1 text-[12px] font-medium text-[var(--chrome-active-ink)]"
                >
                  {lang === "ka" ? "დასრულება" : "Finish"}
                </button>
              )}
              <button
                type="button"
                onClick={stopTour}
                aria-label={lang === "ka" ? "ტურის დახურვა" : "Close tour"}
                className="ml-1 flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                ×
              </button>
            </div>
          </div>
        ) : (
          <div className="pointer-events-none absolute top-3 right-3 left-3 z-20 flex flex-col items-center gap-2">
            {/* Single-Row Floating Control Dock */}
            <div className="pointer-events-auto flex max-w-full flex-nowrap items-center gap-1.5 overflow-x-auto rounded-full border border-[var(--border-hairline)] bg-[var(--bg-glass)] px-2 py-1.5 backdrop-blur-md">
              {/* Engine Switch: Circos vs Cosmograph */}
              <div className="flex shrink-0 items-center rounded-full bg-[var(--bg-subtle)] p-0.5">
                <button
                  type="button"
                  onClick={() => setEngine("circos")}
                  className={[
                    "h-[26px] whitespace-nowrap rounded-full px-2.5 text-[12px] font-medium transition",
                    engine === "circos"
                      ? "bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  ].join(" ")}
                >
                  {t.toolbar.circos}
                </button>
                <button
                  type="button"
                  onClick={() => setEngine("bible66")}
                  className={[
                    "h-[26px] whitespace-nowrap rounded-full px-2.5 text-[12px] font-medium transition",
                    engine === "bible66"
                      ? "bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  ].join(" ")}
                >
                  {lang === "ka" ? "ბიბლია · 66" : "Bible · 66"}
                </button>
                <button
                  type="button"
                  onClick={() => setEngine("cosmos")}
                  className={[
                    "h-[26px] whitespace-nowrap rounded-full px-2.5 text-[12px] font-medium transition",
                    engine === "cosmos"
                      ? "bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  ].join(" ")}
                >
                  {t.toolbar.cosmos}
                </button>
              </div>

              <div className="h-4 w-px shrink-0 bg-[var(--border-hairline)]" />

              {/* Relation Type Filter */}
              <select
                aria-label={lang === "ka" ? "კავშირის ფილტრი" : "Connection filter"}
                value={arcFilter}
                onChange={(e) => setArcFilter(e.target.value as EdgeRelationType | "all")}
                className="h-[30px] shrink-0 whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-[12px] text-[var(--text-primary)]"
              >
                {(Object.keys(t.arcFilters) as Array<EdgeRelationType | "all">).map((key) => (
                  <option key={key} value={key}>
                    {t.arcFilters[key]}
                  </option>
                ))}
              </select>

              {/* Human Life Theme Filter */}
              <select
                aria-label={lang === "ka" ? "ადამიანური თემა" : "Human Life Theme"}
                value={lifeTheme}
                onChange={(e) => setLifeTheme(e.target.value)}
                className="h-[30px] shrink-0 whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-[12px] text-[var(--text-primary)]"
              >
                {KNOWLEDGE_GRAPH.lifeThemes.map((lt) => (
                  <option key={lt.id} value={lt.id}>
                    {lt[lang]}
                  </option>
                ))}
              </select>

              <div className="h-4 w-px shrink-0 bg-[var(--border-hairline)]" />

              {/* Shortest Path Toggle */}
              <button
                type="button"
                onClick={() => setPathBarOpen(!pathBarOpen)}
                className={[
                  "h-[30px] shrink-0 whitespace-nowrap rounded-full border px-3 text-[12px] font-medium transition",
                  pathBarOpen || shortestPath
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                    : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]",
                ].join(" ")}
              >
                {t.toolbar.shortestPath}
              </button>

              {/* Quick Remove Plato Simulator */}
              <button
                type="button"
                onClick={() => toggleKnockout("plato")}
                className={[
                  "h-[30px] shrink-0 whitespace-nowrap rounded-full border px-3 text-[12px] font-medium transition",
                  knockedOutId === "plato"
                    ? "border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)]"
                    : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--danger)] hover:text-[var(--danger)]",
                ].join(" ")}
              >
                {knockedOutId === "plato" ? t.toolbar.restore : t.toolbar.removePlato}
              </button>

              {/* Export SVG & PNG Poster */}
              <PosterExportButton svgRef={svgRef} />

              {/* University Presentation Mode (#85) */}
              <button
                type="button"
                onClick={() => setPresentationMode(true)}
                title={lang === "ka" ? "საუნივერსიტეტო პრეზენტაციის რეჟიმი" : "Classroom Presentation Mode"}
                className="inline-flex h-[30px] shrink-0 items-center whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-transparent px-2.5 text-[11.5px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              >
                {lang === "ka" ? "პრეზენტაცია" : "Present"}
              </button>
            </div>

            {/* Sub-bar: Shortest Path Builder */}
            {(pathBarOpen || shortestPath) && (
              <div className="pointer-events-auto flex flex-wrap items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--bg-glass)] px-3 py-1.5 text-[12px] backdrop-blur-md">
                <span className="font-mono-num text-[10.5px] text-[var(--text-muted)] uppercase">
                  {t.toolbar.from}
                </span>
                <select
                  value={pathFrom}
                  onChange={(e) => setPathFrom(e.target.value)}
                  className="h-[26px] max-w-[155px] rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 text-[11.5px] text-[var(--text-primary)]"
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
                  className="h-[26px] max-w-[155px] rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 text-[11.5px] text-[var(--text-primary)]"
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
                  className="h-[26px] rounded-full bg-[var(--chrome-active-bg)] px-3 text-[11.5px] font-medium text-[var(--chrome-active-ink)]"
                >
                  {t.toolbar.findPath}
                </button>
                {shortestPath && (
                  <span className="font-mono-num text-[11px] text-[var(--accent-bright)]">
                    {shortestPath.length - 1} {t.toolbar.hops}
                  </span>
                )}
                {shortestPath === null && pathBarOpen && knockedOutId && (
                  <span className="font-mono-num text-[11px] text-[var(--danger)]">
                    {t.toolbar.pathDisconnected}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => {
                    clearShortestPath();
                    setPathBarOpen(false);
                  }}
                  className="text-[11.5px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  {t.toolbar.clearPath}
                </button>
              </div>
            )}

            {/* Sub-bar: Knock-Out Telemetry Banner */}
            {knockedNode && (
              <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-[var(--danger)] bg-[var(--bg-glass)] px-3.5 py-1 text-[12px] backdrop-blur-md">
                <span className="text-[var(--danger)]">
                  {t.toolbar.knockoutLabel}{" "}
                  <strong className="font-semibold">{knockedNode[lang].shortName}</strong>
                </span>
                <span className="font-mono-num text-[11px] text-[var(--text-secondary)]">
                  {knockoutImpact.directLinks} {t.toolbar.affected} · {knockoutImpact.impactPercent}%{" "}
                  {t.toolbar.impactScore}
                </span>
                <button
                  type="button"
                  onClick={() => toggleKnockout(null)}
                  className="rounded-full border border-[var(--border-hover)] px-2 py-0.5 text-[11px] text-[var(--text-primary)] hover:bg-[var(--chrome-pill-hover)]"
                >
                  {t.toolbar.restore}
                </button>
              </div>
            )}
          </div>
        ))}

        {/* Core Visualization Stage */}
        <div className="relative min-h-0 flex-1">
          {engine === "circos" && <CircosCanvas svgRef={svgRef} />}
          {engine === "bible66" && <BibleBooksCircos svgRef={svgRef} />}
          {engine === "cosmos" && <CosmographCanvas />}
        </div>

        {/* Bottom-Left Daily Discovery Card */}
        {!presentationMode && !guideOpen && dailyVisible && !selectedNodeId && !selectedLinkId && !tourActive && (
          <div className="absolute bottom-24 left-4 z-20 w-[268px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-glass)] p-3.5 backdrop-blur-md">
            <div className="mb-1 flex items-center justify-between">
              <span className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
                {t.daily.label}
              </span>
              <button
                type="button"
                onClick={() => setDailyVisible(false)}
                aria-label={lang === "ka" ? "დახურვა" : "Dismiss"}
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
              className="mt-2.5 text-[11.5px] font-medium text-[var(--accent-bright)] hover:underline"
            >
              {t.daily.cta} →
            </button>
          </div>
        )}

        {/* Bottom-Right Fog-of-War Mastery & Obsidian Markdown Export Pill */}
        {!presentationMode && !guideOpen && !tourActive && (
          <div className="absolute right-4 bottom-24 z-20 hidden items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-glass)] px-3 py-1.5 backdrop-blur-md xl:flex">
            <span className="font-mono-num text-[11px] text-[var(--text-secondary)]">
              {lang === "ka" ? "აღმოჩენილი:" : "Discovered:"}{" "}
              <strong className="text-[var(--accent-bright)]">
                {exploredIds.length}/{visibleNodes.length}
              </strong>
            </span>
            <span className="h-3 w-px bg-[var(--border-hairline)]" />
            <button
              type="button"
              onClick={exportObsidianNotes}
              title={lang === "ka" ? "ჩამოტვირთე Obsidian Markdown ჩანაწერები" : "Export Obsidian Markdown Study Notes"}
              className="font-mono-num text-[11px] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
            >
              .md ↗
            </button>
          </div>
        )}

        {/* Bottom Center: Single-Line 5-Era Legend + Chronological Time-Scrubber */}
        {!presentationMode && !guideOpen && (
        <div className="pointer-events-none absolute right-4 bottom-3 left-4 z-20 flex flex-col items-center gap-2">
          {/* Single-Line 5-Era Legend Pill */}
          <div className="pointer-events-auto flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-[var(--border-hairline)] bg-[var(--bg-glass)] px-2.5 py-1 backdrop-blur-md">
            {ERA_ORDER.map((era) => {
              const active = eraFilter === era;
              const dimmed = Boolean(eraFilter && eraFilter !== era);
              return (
                <button
                  key={era}
                  type="button"
                  onClick={() => toggleEraFilter(era)}
                  className={[
                    "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11.5px] font-medium transition",
                    active
                      ? "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                    dimmed ? "opacity-40" : "opacity-100",
                  ].join(" ")}
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ background: eraColors[era] }}
                  />
                  {t.eras[era]}
                </button>
              );
            })}
          </div>

          {/* Interactive Chronological Time-Scrubber */}
          <div className="pointer-events-auto flex w-[min(640px,100%)] items-center gap-3 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-glass)] px-3 py-1.5 backdrop-blur-md">
            <button
              type="button"
              onClick={toggleTimePlay}
              aria-label={timePlaying ? "Pause timeline" : "Play timeline"}
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--chrome-active-bg)] text-[10px] font-bold text-[var(--chrome-active-ink)] transition hover:opacity-90"
            >
              {timePlaying ? "❚❚" : "▶"}
            </button>

            <span className="font-mono-num w-[76px] shrink-0 text-[11px] font-medium text-[var(--accent-bright)]">
              {formatYear(timeCutoff, lang)}
            </span>

            <input
              type="range"
              aria-label={lang === "ka" ? "ქრონოლოგიური სლაიდერი" : "Chronological time scrubber"}
              min={-1400}
              max={2000}
              step={20}
              value={timeCutoff}
              onChange={(e) => setTimeCutoff(Number(e.target.value))}
              className="h-1 flex-1 cursor-pointer accent-[var(--accent)]"
            />

            <div className="hidden items-center gap-1 lg:flex">
              {TIME_MILESTONES.map((m) => (
                <button
                  key={m.year}
                  type="button"
                  onClick={() => setTimeCutoff(m.year)}
                  className={[
                    "whitespace-nowrap rounded px-1.5 py-0.5 font-mono-num text-[10px] transition",
                    Math.abs(timeCutoff - m.year) <= 25
                      ? "bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
                  ].join(" ")}
                >
                  {m[lang]}
                </button>
              ))}
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}

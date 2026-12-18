"use client";

import React, { useMemo, useState } from "react";
import { HISTORICAL_JOURNEYS_5 } from "@/data/knowledge/historical-journeys-5";
import { useAtlas } from "@/state/AtlasContext";

export function HistoricalJourneysMapView() {
  const { lang, setLens, selectNode } = useAtlas();
  const [routeIdx, setRouteIdx] = useState<number>(0);
  const [stopIdx, setStopIdx] = useState<number>(0);

  const route = HISTORICAL_JOURNEYS_5[routeIdx] ?? HISTORICAL_JOURNEYS_5[0];
  const stop = route.stops[stopIdx] ?? route.stops[0];

  const pathD = useMemo(() => {
    if (route.stops.length === 0) return "";
    return route.stops
      .map((s, i) => `${i === 0 ? "M" : "L"} ${s.x} ${s.y}`)
      .join(" ");
  }, [route]);

  const progressPathD = useMemo(() => {
    const slice = route.stops.slice(0, stopIdx + 1);
    if (slice.length < 2) return "";
    return slice.map((s, i) => `${i === 0 ? "M" : "L"} ${s.x} ${s.y}`).join(" ");
  }, [route, stopIdx]);

  function selectRoute(idx: number) {
    setRouteIdx(idx);
    setStopIdx(0);
  }

  return (
    <section
      id="artifacts-historical-journeys"
      className="border-t border-[var(--border-hairline)] pt-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
            {lang === "ka"
              ? "5 ისტორიული SVG მარშრუტი · 32 გაჩერება"
              : "5 Interactive Historical Routes · 32 Stops"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {lang === "ka"
              ? "სულიერი და კულტურული გზების ინტერაქტიული რუკა"
              : "Interactive Map of Sacred & Cultural Journeys"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "აირჩიე მარშრუტი და გაჰყევი გაჩერებებს ეგვიპტიდან რომამდე და კაბადოკიიდან ათონისა და გელათის აკადემიებამდე."
              : "Trace five transformative journeys step by step—from Sinai and Athens to Mtskheta, Mount Athos, and Gelati Academy."}
          </p>
        </div>

        <span className="font-mono-num text-[11.5px] text-[var(--text-muted)]">
          {route.era} · {lang === "ka" ? route.regionKa : route.regionEn}
        </span>
      </div>

      {/* Route Selector Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {HISTORICAL_JOURNEYS_5.map((r, idx) => (
          <button
            key={r.id}
            type="button"
            data-active={idx === routeIdx ? "true" : "false"}
            onClick={() => selectRoute(idx)}
            className="btn-ed-chip"
          >
            {idx + 1}. {lang === "ka" ? r.titleKa : r.titleEn}
          </button>
        ))}
      </div>

      {/* Main SVG Route Canvas + Stop Detail */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* SVG Map */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            <div className="mb-2 flex items-center justify-between text-[11.5px] text-[var(--text-muted)]">
              <span>{lang === "ka" ? route.subtitleKa : route.subtitleEn}</span>
              <span className="font-mono-num shrink-0 text-[var(--accent)]">
                {stopIdx + 1} / {route.stops.length}
              </span>
            </div>

            <svg
              viewBox="0 0 800 380"
              className="h-auto w-full select-none"
              role="img"
              aria-label={lang === "ka" ? route.titleKa : route.titleEn}
            >
              {/* Subtle Cartographic Grid */}
              {[80, 160, 240, 320].map((y) => (
                <line
                  key={`h-${y}`}
                  x1="20"
                  y1={y}
                  x2="780"
                  y2={y}
                  stroke="var(--border-hairline)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
              ))}
              {[160, 320, 480, 640].map((x) => (
                <line
                  key={`v-${x}`}
                  x1={x}
                  y1="20"
                  x2={x}
                  y2="360"
                  stroke="var(--border-hairline)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
              ))}

              {/* Full Route Dashed Line */}
              <path
                d={pathD}
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="2"
                strokeDasharray="6 6"
              />

              {/* Completed Progress Solid Accent Line */}
              {progressPathD && (
                <path
                  d={progressPathD}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* Clickable Stops */}
              {route.stops.map((st, idx) => {
                const isActive = idx === stopIdx;
                const isVisited = idx <= stopIdx;
                const labelY = st.y > 290 ? st.y - 18 : st.y + 24;
                return (
                  <g
                    key={st.id}
                    onClick={() => setStopIdx(idx)}
                    className="cursor-pointer"
                  >
                    {isActive && (
                      <circle
                        cx={st.x}
                        cy={st.y}
                        r="16"
                        fill="var(--accent-soft)"
                        stroke="var(--accent)"
                        strokeWidth="1.2"
                      />
                    )}
                    <circle
                      cx={st.x}
                      cy={st.y}
                      r={isActive ? "9.5" : "7.5"}
                      fill={isVisited ? "var(--accent)" : "var(--bg-canvas)"}
                      stroke={isVisited ? "var(--accent)" : "var(--border-strong)"}
                      strokeWidth="2"
                    />
                    <text
                      x={st.x}
                      y={st.y + 3.5}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="600"
                      fill={isVisited ? "var(--chrome-active-ink)" : "var(--text-primary)"}
                    >
                      {st.order}
                    </text>
                    <text
                      x={st.x}
                      y={labelY}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight={isActive ? "600" : "400"}
                      fill={isActive ? "var(--text-primary)" : "var(--text-secondary)"}
                    >
                      {lang === "ka" ? st.placeKa.split("(")[0].trim() : st.placeEn.split("(")[0].trim()}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Step Controls */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
              <div className="flex flex-wrap gap-1.5">
                {route.stops.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    data-active={idx === stopIdx ? "true" : "false"}
                    onClick={() => setStopIdx(idx)}
                    className="btn-ed-chip !px-2.5 !py-1 !text-[11px]"
                  >
                    {st.order}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={stopIdx === 0}
                  onClick={() => setStopIdx((i) => Math.max(0, i - 1))}
                  className="btn-ed-secondary !px-3 !py-1.5 disabled:opacity-40"
                >
                  ← {lang === "ka" ? "წინა" : "Prev"}
                </button>
                <button
                  type="button"
                  disabled={stopIdx === route.stops.length - 1}
                  onClick={() => setStopIdx((i) => Math.min(route.stops.length - 1, i + 1))}
                  className="btn-ed-secondary !px-3 !py-1.5 disabled:opacity-40"
                >
                  {lang === "ka" ? "შემდეგი" : "Next"} →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Stop Details */}
        <article className="flex flex-col justify-between gap-5 border-t border-[var(--border-hairline)] pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-[var(--text-muted)]">
              <span className="font-mono-num font-semibold text-[var(--accent)]">
                {lang === "ka" ? `გაჩერება ${stop.order}` : `Stop ${stop.order}`}
              </span>
              <span>·</span>
              <span className="font-mono-num">{stop.year}</span>
              <span>·</span>
              <span className="font-mono-num">{stop.ref}</span>
            </div>

            <div>
              <div className="text-[12.5px] font-medium text-[var(--accent)]">
                {lang === "ka" ? stop.placeKa : stop.placeEn}
              </div>
              <h3 className="mt-1 font-serif text-xl font-medium leading-snug text-[var(--text-primary)] md:text-2xl">
                {lang === "ka" ? stop.titleKa : stop.titleEn}
              </h3>
            </div>

            <p className="text-[14.5px] leading-[1.75] text-[var(--text-secondary)]">
              {lang === "ka" ? stop.storyKa : stop.storyEn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-4">
            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(stop.nodeId);
              }}
              className="btn-ed-primary"
            >
              {lang === "ka" ? "გახსენი ატლასში →" : "Open in Atlas →"}
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}

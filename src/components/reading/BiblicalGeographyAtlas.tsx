"use client";

import React, { useMemo, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import {
  BIBLICAL_JOURNEYS,
  BIBLICAL_PLACES,
  type BiblicalGeoRef,
} from "@/data/knowledge/biblical-geography-atlas";
import {
  getBiblicalGeographyStats,
  getBiblicalPlace,
  getPlacesForJourney,
} from "@/domain/biblicalGeography";

export function BiblicalGeographyAtlas() {
  const { lang } = useAtlas();
  const [journeyId, setJourneyId] = useState<string>("paul");
  const [stopIdx, setStopIdx] = useState<number>(0);
  const [customPlaceId, setCustomPlaceId] = useState<string | null>(null);

  const stats = useMemo(() => getBiblicalGeographyStats(), []);

  const activeJourney = useMemo(
    () => BIBLICAL_JOURNEYS.find((j) => j.id === journeyId) ?? BIBLICAL_JOURNEYS[0],
    [journeyId]
  );

  const journeyPlaces = useMemo(
    () => getPlacesForJourney(activeJourney.id),
    [activeJourney.id]
  );

  const safeStopIdx = Math.min(stopIdx, Math.max(0, activeJourney.stops.length - 1));
  const activeStop = activeJourney.stops[safeStopIdx];

  const activePlace = useMemo(() => {
    if (customPlaceId) {
      return getBiblicalPlace(customPlaceId) ?? getBiblicalPlace(activeStop.placeId);
    }
    return getBiblicalPlace(activeStop.placeId);
  }, [customPlaceId, activeStop.placeId]);

  const routePoints = useMemo(
    () => journeyPlaces.map((p) => `${p.x},${p.y}`).join(" "),
    [journeyPlaces]
  );

  const journeyPlaceIds = useMemo(
    () => new Set(activeJourney.stops.map((s) => s.placeId)),
    [activeJourney]
  );

  const handleSelectJourney = (id: string) => {
    setJourneyId(id);
    setStopIdx(0);
    setCustomPlaceId(null);
  };

  const handleSelectStop = (idx: number) => {
    setStopIdx(idx);
    setCustomPlaceId(null);
  };

  const handleJumpToBible = (ref: BiblicalGeoRef) => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("logos-bible-jump", {
        detail: {
          bookCode: ref.bookCode,
          chapter: ref.chapter,
          verse: ref.verse,
        },
      })
    );
    const readerEl = document.getElementById("reading-full-bible");
    if (readerEl) {
      readerEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="reading-biblical-geography"
      className="scroll-mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent)]">
            {lang === "ka"
              ? `ბიბლიური გეოგრაფიის ატლასი · ${stats.totalJourneys} მარშრუტი · ${stats.totalPlaces} წმინდა ქალაქი · ${stats.totalStops} ეტაპი`
              : `BIBLICAL GEOGRAPHY ATLAS · ${stats.totalJourneys} JOURNEYS · ${stats.totalPlaces} SACRED SITES · ${stats.totalStops} STOPS`}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[26px]">
            {lang === "ka"
              ? "ბიბლიური მოგზაურობებისა და ისტორიული გეოგრაფიის რუკა"
              : "Historical Map of Biblical Journeys & Sacred Geography"}
          </h2>
          <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "მიჰყევი აბრაამის, გამოსვლის, იესო ქრისტეს, პავლე მოციქულისა და დეუტეროკანონიკური ეპოქის გზებს ნაბიჯ-ნაბიჯ — თითოეული წერტილიდან 1 კლიკით გადადი შესაბამის ბიბლიურ თავზე."
              : "Trace Abraham, the Exodus, Jesus's Ministry, Paul's Missions, and the Second Temple / Deuterocanon world step by step—jumping directly into the linked Georgian Bible chapters."}
          </p>
        </div>
      </div>

      {/* 5 Journey Selector Tabs */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {BIBLICAL_JOURNEYS.map((j) => {
          const active = j.id === activeJourney.id;
          return (
            <button
              key={j.id}
              type="button"
              onClick={() => handleSelectJourney(j.id)}
              className={`btn-ed-chip text-[11.5px] ${
                active
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : ""
              }`}
            >
              <span>{lang === "ka" ? j.titleKa : j.titleEn}</span>
              <span className="ml-1.5 font-mono text-[10px] opacity-70">
                ({j.stops.length})
              </span>
            </button>
          );
        })}
      </div>

      {/* Map + Dossier Split */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Interactive SVG Map */}
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 lg:col-span-8">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {lang === "ka"
                ? `${activeJourney.eraKa} · ${activeJourney.summaryKa}`
                : `${activeJourney.eraEn} · ${activeJourney.summaryEn}`}
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <svg
              viewBox="0 0 1000 540"
              className="h-auto w-full select-none"
              role="img"
              aria-label={
                lang === "ka"
                  ? "ბიბლიური მოგზაურობების ინტერაქტიული რუკა"
                  : "Interactive Biblical Journeys Map"
              }
            >
              {/* Subtle Cartographic Graticule */}
              {[120, 240, 360, 480].map((y) => (
                <line
                  key={`h-${y}`}
                  x1="0"
                  y1={y}
                  x2="1000"
                  y2={y}
                  stroke="var(--border-hairline)"
                  strokeWidth="0.75"
                  strokeDasharray="3 6"
                />
              ))}
              {[150, 300, 450, 600, 750, 900].map((x) => (
                <line
                  key={`v-${x}`}
                  x1={x}
                  y1="0"
                  x2={x}
                  y2="540"
                  stroke="var(--border-hairline)"
                  strokeWidth="0.75"
                  strokeDasharray="3 6"
                />
              ))}

              {/* Minimalist Landmass Contours (Italy, Greece, Anatolia, Levant, Egypt/Sinai, Mesopotamia) */}
              <g
                fill="var(--bg-elevated)"
                stroke="var(--border-hairline)"
                strokeWidth="1.2"
              >
                {/* Italian Peninsula */}
                <path d="M 90,75 L 155,95 L 220,175 L 258,215 L 236,248 L 210,218 L 160,180 L 112,135 Z" />
                {/* Greece & Balkans */}
                <path d="M 295,65 L 430,80 L 420,165 L 385,195 L 378,242 L 348,266 L 326,238 L 315,170 L 285,120 Z" />
                {/* Anatolia */}
                <path d="M 435,142 L 665,128 L 690,198 L 635,232 L 548,244 L 448,240 L 430,195 Z" />
                {/* Levant, Mesopotamia & Persia */}
                <path d="M 635,232 L 690,198 L 815,170 L 965,195 L 975,410 L 855,415 L 770,385 L 652,415 L 622,495 L 574,485 L 552,412 L 585,375 L 598,325 L 624,270 Z" />
                {/* Egypt & Nile Delta */}
                <path d="M 420,365 L 552,382 L 560,485 L 515,525 L 415,525 Z" />
                {/* Cyprus */}
                <ellipse cx="564" cy="272" rx="22" ry="9" />
                {/* Crete */}
                <ellipse cx="404" cy="306" rx="34" ry="7" />
              </g>

              {/* Rivers: Nile, Euphrates, Tigris */}
              <g fill="none" stroke="var(--text-muted)" strokeWidth="1.2" opacity="0.45">
                {/* Nile */}
                <path d="M 518,382 Q 514,445 508,522" />
                {/* Euphrates */}
                <path d="M 685,192 Q 735,255 805,312 T 868,388" />
                {/* Tigris */}
                <path d="M 735,172 Q 775,205 795,245 T 872,385" />
              </g>

              {/* Sea & Region Labels */}
              <g
                fill="var(--text-muted)"
                fontSize="10"
                fontFamily="monospace"
                letterSpacing="1.6"
                opacity="0.7"
              >
                <text x="235" y="330">
                  {lang === "ka" ? "ხმელთაშუა ზღვა" : "MEDITERRANEAN SEA"}
                </text>
                <text x="386" y="275" fontSize="9">
                  {lang === "ka" ? "ეგეოსი" : "AEGEAN"}
                </text>
                <text x="580" y="518" fontSize="9">
                  {lang === "ka" ? "წითელი ზღვა" : "RED SEA"}
                </text>
                <text x="772" y="282" fontSize="9">
                  {lang === "ka" ? "მესოპოტამია" : "MESOPOTAMIA"}
                </text>
              </g>

              {/* Active Journey Polyline */}
              {routePoints && (
                <polyline
                  points={routePoints}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                  strokeDasharray="6 5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.9"
                />
              )}

              {/* Non-journey background sites */}
              {BIBLICAL_PLACES.filter((p) => !journeyPlaceIds.has(p.id)).map((place) => {
                const isSelected = activePlace?.id === place.id;
                return (
                  <g
                    key={place.id}
                    onClick={() => setCustomPlaceId(place.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={place.x}
                      cy={place.y}
                      r={isSelected ? 6 : 3.6}
                      fill={isSelected ? "var(--accent)" : "var(--text-muted)"}
                      opacity={isSelected ? 1 : 0.45}
                    />
                    {isSelected && (
                      <text
                        x={place.x}
                        y={place.y - 10}
                        textAnchor="middle"
                        fill="var(--text-primary)"
                        fontSize="11"
                        fontWeight="600"
                      >
                        {lang === "ka" ? place.nameKa : place.nameEn}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Active Journey Stops with Numbered Markers */}
              {activeJourney.stops.map((stop, idx) => {
                const place = getBiblicalPlace(stop.placeId);
                if (!place) return null;
                const isCurrent = !customPlaceId && idx === safeStopIdx;
                return (
                  <g
                    key={`${activeJourney.id}-${stop.placeId}-${idx}`}
                    onClick={() => handleSelectStop(idx)}
                    className="cursor-pointer"
                  >
                    {isCurrent && (
                      <circle
                        cx={place.x}
                        cy={place.y}
                        r="16"
                        fill="var(--accent-soft)"
                        stroke="var(--accent)"
                        strokeWidth="1.5"
                      />
                    )}
                    <circle
                      cx={place.x}
                      cy={place.y}
                      r={isCurrent ? 10 : 8}
                      fill={isCurrent ? "var(--accent)" : "var(--bg-canvas)"}
                      stroke="var(--accent)"
                      strokeWidth="1.8"
                    />
                    <text
                      x={place.x}
                      y={place.y + 3.5}
                      textAnchor="middle"
                      fill={isCurrent ? "#09090B" : "var(--text-primary)"}
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      {idx + 1}
                    </text>
                    <text
                      x={place.x}
                      y={place.y - (isCurrent ? 20 : 13)}
                      textAnchor="middle"
                      fill={isCurrent ? "var(--accent)" : "var(--text-primary)"}
                      fontSize={isCurrent ? "11.5" : "10"}
                      fontWeight={isCurrent ? "700" : "500"}
                    >
                      {lang === "ka" ? place.nameKa : place.nameEn}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Chronological Stepper Bar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safeStopIdx === 0}
                onClick={() => handleSelectStop(Math.max(0, safeStopIdx - 1))}
                className="btn-ed-secondary text-[11.5px] disabled:opacity-40"
              >
                {lang === "ka" ? "← წინა ეტაპი" : "← Prev Stop"}
              </button>
              <button
                type="button"
                disabled={safeStopIdx >= activeJourney.stops.length - 1}
                onClick={() =>
                  handleSelectStop(
                    Math.min(activeJourney.stops.length - 1, safeStopIdx + 1)
                  )
                }
                className="btn-ed-secondary text-[11.5px] disabled:opacity-40"
              >
                {lang === "ka" ? "შემდეგი ეტაპი →" : "Next Stop →"}
              </button>
            </div>
            <div className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
              {lang === "ka"
                ? `ეტაპი ${safeStopIdx + 1} / ${activeJourney.stops.length}`
                : `Stop ${safeStopIdx + 1} / ${activeJourney.stops.length}`}
            </div>
          </div>
        </div>

        {/* Right Dossier Panel: Active Stop + Ordered Itinerary */}
        <div className="flex flex-col gap-3 lg:col-span-4">
          {activePlace && (
            <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--bg-elevated)] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--accent)]">
                  {lang === "ka" ? activePlace.eraKa : activePlace.eraEn}
                </span>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {lang === "ka" ? activePlace.modernKa : activePlace.modernEn}
                </span>
              </div>

              <h3 className="font-display mt-1 text-[18px] font-semibold text-[var(--text-primary)]">
                {lang === "ka" ? activePlace.nameKa : activePlace.nameEn}
              </h3>

              {!customPlaceId && (
                <div className="mt-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2">
                  <div className="font-mono text-[10px] uppercase text-[var(--accent)]">
                    {lang === "ka" ? activeStop.stepTitleKa : activeStop.stepTitleEn}
                  </div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-primary)]">
                    {lang === "ka" ? activeStop.noteKa : activeStop.noteEn}
                  </p>
                </div>
              )}

              <p className="mt-2.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                {lang === "ka" ? activePlace.summaryKa : activePlace.summaryEn}
              </p>

              {/* Direct 1-Click Bible Links */}
              <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-3">
                {(!customPlaceId ? [activeStop.ref, ...activePlace.refs] : activePlace.refs)
                  .filter(
                    (r, i, arr) =>
                      arr.findIndex(
                        (x) =>
                          x.bookCode === r.bookCode &&
                          x.chapter === r.chapter &&
                          x.verse === r.verse
                      ) === i
                  )
                  .map((ref) => (
                    <button
                      key={`${ref.bookCode}-${ref.chapter}-${ref.verse}`}
                      type="button"
                      onClick={() => handleJumpToBible(ref)}
                      className="btn-ed-secondary text-[11px]"
                    >
                      {lang === "ka" ? ref.labelKa : ref.labelEn} →
                    </button>
                  ))}
              </div>
            </div>
          )}

          {/* Ordered Journey Itinerary */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {lang === "ka" ? "მარშრუტის ეტაპები" : "JOURNEY ITINERARY"}
            </div>
            <div className="space-y-1.5">
              {activeJourney.stops.map((stop, idx) => {
                const isCurrent = !customPlaceId && idx === safeStopIdx;
                return (
                  <button
                    key={`${stop.placeId}-${idx}`}
                    type="button"
                    onClick={() => handleSelectStop(idx)}
                    className={`flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors ${
                      isCurrent
                        ? "border-[var(--accent-border)] bg-[var(--accent-soft)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-border)]"
                    }`}
                  >
                    <span className="font-mono text-[10.5px] font-semibold tabular-nums text-[var(--accent)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12px] font-medium text-[var(--text-primary)]">
                        {lang === "ka" ? stop.stepTitleKa : stop.stepTitleEn}
                      </div>
                      <div className="font-mono text-[10px] text-[var(--text-muted)]">
                        {lang === "ka" ? stop.ref.labelKa : stop.ref.labelEn}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

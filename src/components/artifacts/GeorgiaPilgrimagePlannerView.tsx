"use client";

import React, { useMemo, useState } from "react";
import {
  GEORGIA_PILGRIMAGE_ROUTES_6,
  GEORGIA_SACRED_REGIONS_16,
} from "@/data/knowledge/georgia-pilgrimage-planner";
import { useAtlas } from "@/state/AtlasContext";

export function GeorgiaPilgrimagePlannerView() {
  const { lang, setLens, selectNode } = useAtlas();
  const [tab, setTab] = useState<"regions" | "routes">("regions");
  const [selectedRegionId, setSelectedRegionId] = useState<string>("kartli");
  const [selectedRouteId, setSelectedRouteId] = useState<string>(GEORGIA_PILGRIMAGE_ROUTES_6[0].id);
  const [copiedRoute, setCopiedRoute] = useState<boolean>(false);

  const activeRegion = useMemo(
    () =>
      GEORGIA_SACRED_REGIONS_16.find((r) => r.id === selectedRegionId) ??
      GEORGIA_SACRED_REGIONS_16[0],
    [selectedRegionId]
  );

  const activeRoute = useMemo(
    () =>
      GEORGIA_PILGRIMAGE_ROUTES_6.find((r) => r.id === selectedRouteId) ??
      GEORGIA_PILGRIMAGE_ROUTES_6[0],
    [selectedRouteId]
  );

  const handleOpenPsalm = (chapter: number) => {
    setLens("reading");
    if (typeof window !== "undefined") {
      window.setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("logos-bible-jump", {
            detail: { bookCode: "PSA", chapter, verse: 1 },
          })
        );
        document.getElementById("reading-full-bible")?.scrollIntoView({ behavior: "smooth" });
      }, 180);
    }
  };

  const handleCopyRouteMarkdown = () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    const lines = [
      `# ${lang === "ka" ? activeRoute.titleKa : activeRoute.titleEn}`,
      `${lang === "ka" ? activeRoute.regionKa : activeRoute.regionEn} · ${
        lang === "ka" ? `ფსალმუნი ${activeRoute.psalmChapter}` : `Psalm ${activeRoute.psalmChapter}`
      }`,
      "",
      lang === "ka" ? activeRoute.summaryKa : activeRoute.summaryEn,
      "",
      ...activeRoute.stops.map(
        (s) =>
          `- **${lang === "ka" ? `დღე ${s.day}` : `Day ${s.day}`} · ${
            lang === "ka" ? s.nameKa : s.nameEn
          }** (${s.century}) — ${lang === "ka" ? s.highlightKa : s.highlightEn}`
      ),
    ];
    navigator.clipboard
      .writeText(lines.join("\n"))
      .then(() => {
        setCopiedRoute(true);
        window.setTimeout(() => setCopiedRoute(false), 1800);
      })
      .catch(() => {});
  };

  return (
    <section
      id="artifacts-georgia-pilgrimage"
      className="scroll-mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent)]">
            {lang === "ka"
              ? "საქართველოს 12 ისტორიული მხარე · 4 უცხოეთის კერა · 6 კულტურული მარშრუტი"
              : "12 GEORGIAN REGIONS · 4 DIASPORA CENTERS · 6 CULTURAL PILGRIMAGE ROUTES"}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[26px]">
            {lang === "ka"
              ? "საქართველოს სულიერი რეგიონული ატლასი და მარშრუტების დამგეგმავი"
              : "Georgia Sacred Regions Atlas & Pilgrimage Route Planner"}
          </h2>
          <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {lang === "ka"
              ? "დააკლიკე საქართველოს ნებისმიერ მხარეს ან უცხოეთის ქართულ სავანეს, ან აირჩიე 1–3-დღიანი მარშრუტი საკითხავი ფსალმუნითა და Markdown გზამკვლევით."
              : "Click any historic Georgian province or diaspora center on the map, or pick a 1–3-day pilgrimage route with Psalm reading and Markdown guide."}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTab("regions")}
            className={`btn-ed-chip ${
              tab === "regions"
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : ""
            }`}
          >
            {lang === "ka" ? "16 რეგიონის რუკა" : "16-Region Map"}
          </button>
          <button
            type="button"
            onClick={() => setTab("routes")}
            className={`btn-ed-chip ${
              tab === "routes"
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : ""
            }`}
          >
            {lang === "ka" ? "6 მარშრუტი (1–3 დღე)" : "6 Routes (1–3 Days)"}
          </button>
        </div>
      </div>

      {/* TAB 1: 12 GEORGIAN REGIONS + 4 DIASPORA MAP */}
      {tab === "regions" && (
        <div className="mt-4 space-y-4">
          <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
            <svg
              viewBox="0 0 760 315"
              className="h-[270px] w-full min-w-[620px] select-none md:h-[300px]"
              role="img"
              aria-label={lang === "ka" ? "საქართველოს სულიერი რეგიონების რუკა" : "Sacred Regions of Georgia Map"}
            >
              {/* Stylized Georgia Silhouette Frame */}
              <path
                d="M 95,88 Q 160,55 255,62 Q 360,58 465,78 Q 555,108 605,165 Q 575,212 490,218 Q 395,235 315,248 Q 225,265 170,232 Q 130,185 110,132 Z"
                fill="var(--bg-elevated)"
                stroke="var(--border-hairline)"
                strokeWidth={1.5}
              />

              {/* Diaspora Vertical Divider */}
              <line
                x1="615"
                y1="26"
                x2="615"
                y2="294"
                stroke="var(--border-hairline)"
                strokeDasharray="4 4"
              />
              <text
                x="688"
                y="34"
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="monospace"
                fill="var(--text-muted)"
              >
                {lang === "ka" ? "უცხოეთის კერები" : "DIASPORA CENTERS"}
              </text>

              {/* Dashed cultural bridges from Georgia to Diaspora */}
              {GEORGIA_SACRED_REGIONS_16.filter((r) => r.group === "diaspora").map((r) => (
                <path
                  key={`link-${r.id}`}
                  d={`M 430 155 Q 545 ${Math.round((155 + r.my) / 2) - 18} ${r.mx} ${r.my}`}
                  fill="none"
                  stroke="var(--accent)"
                  strokeOpacity={activeRegion.id === r.id ? 0.75 : 0.22}
                  strokeWidth={activeRegion.id === r.id ? 2 : 1.1}
                  strokeDasharray="3 4"
                />
              ))}

              {/* Interactive Region Pins */}
              {GEORGIA_SACRED_REGIONS_16.map((r) => {
                const selected = r.id === activeRegion.id;
                return (
                  <g
                    key={r.id}
                    onClick={() => setSelectedRegionId(r.id)}
                    className="cursor-pointer"
                  >
                    {selected && (
                      <circle
                        cx={r.mx}
                        cy={r.my}
                        r={16}
                        fill="var(--accent-soft)"
                        stroke="var(--accent)"
                        strokeWidth={1.5}
                      />
                    )}
                    <circle
                      cx={r.mx}
                      cy={r.my}
                      r={selected ? 8 : 5.5}
                      fill={selected ? "var(--accent)" : "var(--bg-surface)"}
                      stroke={r.group === "diaspora" ? "var(--accent)" : "var(--text-primary)"}
                      strokeWidth={1.8}
                    />
                    <text
                      x={r.mx}
                      y={r.my - 12}
                      textAnchor="middle"
                      fontSize={selected ? "11" : "9.5"}
                      fontWeight={selected ? "700" : "500"}
                      fill={selected ? "var(--text-primary)" : "var(--text-secondary)"}
                    >
                      {(lang === "ka" ? r.nameKa : r.nameEn).split(" (")[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected Region Dossier */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  {activeRegion.group === "diaspora"
                    ? lang === "ka"
                      ? "უცხოეთის ქართული კერა"
                      : "GEORGIAN DIASPORA CENTER"
                    : lang === "ka"
                      ? "საქართველოს ისტორიული მხარე"
                      : "HISTORIC GEORGIAN REGION"}{" "}
                  · {activeRegion.eraLabel}
                </div>
                <h3 className="mt-0.5 text-[18px] font-semibold text-[var(--text-primary)]">
                  {lang === "ka" ? activeRegion.nameKa : activeRegion.nameEn}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {lang === "ka" ? activeRegion.heritageKa : activeRegion.heritageEn}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(lang === "ka" ? activeRegion.monumentsKa : activeRegion.monumentsEn).map((m) => (
                    <span
                      key={m}
                      className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11.5px] text-[var(--text-primary)]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(activeRegion.nodeId);
                }}
                className="btn-ed-primary shrink-0 self-start"
              >
                {lang === "ka" ? "გახსნა ატლასში →" : "Open in Atlas →"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 6 PILGRIMAGE & CULTURAL ROUTE PLANNER */}
      {tab === "routes" && (
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {GEORGIA_PILGRIMAGE_ROUTES_6.map((r) => {
              const active = r.id === activeRoute.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedRouteId(r.id)}
                  className={`btn-ed-chip text-[11.5px] ${
                    active
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : ""
                  }`}
                >
                  {lang === "ka" ? r.titleKa.split(" — ")[0] : r.titleEn.split(" — ")[0]} ({r.days}
                  {lang === "ka" ? "დ" : "d"})
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
            <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-3 sm:flex-row sm:items-end">
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  {lang === "ka" ? activeRoute.regionKa : activeRoute.regionEn}
                </div>
                <h3 className="mt-0.5 text-[18px] font-semibold text-[var(--text-primary)]">
                  {lang === "ka" ? activeRoute.titleKa : activeRoute.titleEn}
                </h3>
                <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                  {lang === "ka" ? activeRoute.summaryKa : activeRoute.summaryEn}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleOpenPsalm(activeRoute.psalmChapter)}
                  className="btn-ed-secondary text-[11.5px]"
                >
                  {lang === "ka"
                    ? `გზის ფსალმუნი (${activeRoute.psalmChapter}) →`
                    : `Route Psalm (${activeRoute.psalmChapter}) →`}
                </button>
                <button
                  type="button"
                  onClick={handleCopyRouteMarkdown}
                  className="btn-ed-secondary text-[11.5px]"
                >
                  {copiedRoute
                    ? lang === "ka"
                      ? "✓ დაკოპირდა"
                      : "✓ Copied"
                    : lang === "ka"
                      ? "Markdown გზამკვლევი"
                      : "Copy Guide"}
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {activeRoute.stops.map((stop, idx) => (
                <div
                  key={`${activeRoute.id}-${idx}`}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                    <span className="font-semibold text-[var(--accent)]">
                      {lang === "ka" ? `დღე ${stop.day} · გაჩერება ${idx + 1}` : `DAY ${stop.day} · STOP ${idx + 1}`}
                    </span>
                    <span className="text-[var(--text-muted)]">{stop.century}</span>
                  </div>
                  <div className="mt-1 text-[14.5px] font-semibold text-[var(--text-primary)]">
                    {lang === "ka" ? stop.nameKa : stop.nameEn}
                  </div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                    {lang === "ka" ? stop.highlightKa : stop.highlightEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

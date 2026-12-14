"use client";

import React, { useMemo, useState } from "react";
import { GEO_HUBS } from "@/data/artifacts";
import { NODE_BY_ID } from "@/data/knowledge";
import { useAtlas } from "@/state/AtlasContext";

function formatYear(y: number, lang: "ka" | "en"): string {
  if (y < 0) return lang === "ka" ? `${Math.abs(y)} ძვ.წ.` : `${Math.abs(y)} BC`;
  return lang === "ka" ? `${y} ახ.წ.` : `${y} AD`;
}

// #33 Parallel World & Georgian History Strip synchronized to yearLimit
const PARALLEL_ERAS = [
  { maxYear: -400, ka: { geo: "კოლხეთის სამეფო და ვანის ოქროს ეპოქა", world: "ბაბილონი · სპარსეთი · კლასიკური ათენი" }, en: { geo: "Kingdom of Colchis & Golden Vani", world: "Babylon · Persia · Classical Athens" } },
  { maxYear: 100, ka: { geo: "იბერიის სამეფო (ფარნავაზ I · ქართული დამწერლობის საწყისები)", world: "ელინიზმი · ალექსანდრია · რომის იმპერია" }, en: { geo: "Kingdom of Iberia (King Pharnavaz I)", world: "Hellenism · Alexandria · Roman Empire" } },
  { maxYear: 600, ka: { geo: "ქართლის გაქრისტიანება (326) · ბოლნისის სიონი (494) · ჯვარი", world: "კონსტანტინოპოლი · 7 მსოფლიო კრების დასაწყისი" }, en: { geo: "Christianization of Iberia (326) · Bolnisi Sioni (494)", world: "Constantinople · Age of Ecumenical Councils" } },
  { maxYear: 1050, ka: { geo: "ტაო-კლარჯეთი (გრიგოლ ხანძთელი) · ათონის ივერთა მონასტერი (980)", world: "ბიზანტიის მაკედონური რენესანსი · ბაღდადის „სიბრძნის სახლი“" }, en: { geo: "Tao-Klarjeti · Mount Athos Iviron (980)", world: "Byzantine Renaissance · Baghdad House of Wisdom" } },
  { maxYear: 1600, ka: { geo: "დავით აღმაშენებელი · გელათი (1106) · იყალთო · შოთა რუსთაველი", world: "პარიზის სორბონა · იტალიური რენესანსი · 1517 რეფორმაცია" }, en: { geo: "King David IV · Gelati (1106) · Ikalto · Rustaveli", world: "Paris Sorbonne · Italian Renaissance · 1517 Reformation" } },
];

export function GeoTimeMap() {
  const { lang, eraColors, setLens, selectNode } = useAtlas();
  const [yearLimit, setYearLimit] = useState<number>(1600);
  const [selectedHubId, setSelectedHubId] = useState<string>("gelati");

  const byId = useMemo(() => new Map(GEO_HUBS.map((h) => [h.id, h])), []);
  const activeHubs = useMemo(
    () => GEO_HUBS.filter((h) => h.yearNum <= yearLimit),
    [yearLimit]
  );

  const selectedHub =
    GEO_HUBS.find((h) => h.id === selectedHubId && h.yearNum <= yearLimit) ??
    activeHubs[activeHubs.length - 1] ??
    GEO_HUBS[0];

  const jumpToNode = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
            {lang === "ka"
              ? "დროისა და სივრცის რუკა · 1000 ძვ.წ. → 1600 ახ.წ."
              : "GEO-CHRONOLOGICAL MAP · 1000 BC → 1600 AD"}
          </div>
          <h2 className="font-display mt-1 text-[26px] font-semibold text-[var(--text-primary)]">
            {lang === "ka"
              ? "როგორ მოგზაურობდა წმინდა წერილი და ფილოსოფია"
              : "How Scripture & Philosophy Traveled Across Civilizations"}
          </h2>
          <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
            {lang === "ka"
              ? "ამოძრავე ქრონოლოგიური სლაიდერი და ნახე ინტელექტუალური კერების ჯაჭვი: იერუსალიმი → ათენი → ალექსანდრია → მცხეთა → კონსტანტინოპოლი → სინას მთა → ათონის ივერთა მონასტერი → გელათი."
              : "Scrub across millennia to watch intellectual centers ignite: Jerusalem → Athens → Alexandria → Mtskheta → Constantinople → Mount Sinai → Athos Iviron → Gelati Academy."}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <span className="font-mono-num whitespace-nowrap text-[12px] font-semibold text-[var(--accent-bright)]">
            ≤ {formatYear(yearLimit, lang)}
          </span>
          <span className="font-mono-num whitespace-nowrap rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-[11px] text-[var(--text-muted)]">
            {activeHubs.length} / {GEO_HUBS.length}
          </span>
        </div>
      </div>

      {/* Engraved Mediterranean–Caucasus–Europe Map */}
      <div className="mt-5 grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:items-start">
        <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-2">
          <svg
            viewBox="0 0 960 460"
            className="h-auto w-full select-none"
            role="img"
            aria-label={lang === "ka" ? "3500-წლიანი გეოგრაფიული რუკა" : "3,500-year geographic map"}
          >
            {/* Coordinate graticule */}
            <g stroke="var(--ring-guide)" strokeWidth="0.6">
              {[120, 240, 360, 480, 600, 720, 840].map((x) => (
                <line key={x} x1={x} y1={0} x2={x} y2={460} />
              ))}
              {[90, 180, 270, 360].map((y) => (
                <line key={y} x1={0} y1={y} x2={960} y2={y} />
              ))}
            </g>

            {/* Stylized Engraved Landmass Silhouettes (Europe, Anatolia, Caucasus, Levant, North Africa) */}
            <path
              d="M 40 170 L 120 120 L 220 92 L 340 82 L 450 110 L 530 148 L 620 135 L 700 155 L 775 182 L 860 175 L 920 210 L 920 40 L 40 40 Z"
              fill="var(--bg-subtle)"
              stroke="var(--border-hairline)"
              strokeWidth="1"
            />
            <path
              d="M 490 215 L 615 215 L 690 240 L 760 275 L 820 340 L 730 390 L 635 375 L 605 430 L 530 420 L 440 390 L 310 380 L 160 365 L 40 385 L 40 450 L 920 450 L 920 245 L 795 235 L 735 208 L 655 208 Z"
              fill="var(--bg-subtle)"
              stroke="var(--border-hairline)"
              strokeWidth="1"
            />

            {/* Subtle sea labels */}
            <text
              x="365"
              y="328"
              fill="var(--text-muted)"
              opacity="0.35"
              fontSize="11"
              fontFamily="var(--font-mono)"
              letterSpacing="3"
            >
              MEDITERRANEAN SEA
            </text>
            <text
              x="595"
              y="188"
              fill="var(--text-muted)"
              opacity="0.35"
              fontSize="10"
              fontFamily="var(--font-mono)"
              letterSpacing="2"
            >
              BLACK SEA
            </text>

            {/* Migration Arcs */}
            {activeHubs.map((hub) => {
              if (!hub.fromId) return null;
              const from = byId.get(hub.fromId);
              if (!from || from.yearNum > yearLimit) return null;
              const mx = (from.x + hub.x) * 0.5;
              const my = (from.y + hub.y) * 0.5 - 32;
              const isSelected = hub.id === selectedHub.id || from.id === selectedHub.id;
              return (
                <path
                  key={`${from.id}-${hub.id}`}
                  d={`M ${from.x} ${from.y} Q ${mx} ${my} ${hub.x} ${hub.y}`}
                  fill="none"
                  stroke={hub.isGeorgianHub ? eraColors.ot : eraColors[hub.era]}
                  strokeWidth={isSelected ? 2 : 1.1}
                  opacity={isSelected ? 0.9 : 0.42}
                  strokeDasharray={hub.isGeorgianHub ? undefined : "4 3"}
                />
              );
            })}

            {/* Civilization Hubs */}
            {GEO_HUBS.map((hub) => {
              const visible = hub.yearNum <= yearLimit;
              const isSelected = hub.id === selectedHub.id;
              const color = eraColors[hub.era];
              return (
                <g
                  key={hub.id}
                  opacity={visible ? 1 : 0.14}
                  className={visible ? "cursor-pointer" : "pointer-events-none"}
                  onClick={() => visible && setSelectedHubId(hub.id)}
                >
                  <circle cx={hub.x} cy={hub.y} r="15" fill="transparent" />
                  {(isSelected || hub.isGeorgianHub) && visible && (
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r={isSelected ? 11 : 8}
                      fill="none"
                      stroke={hub.isGeorgianHub ? eraColors.ot : color}
                      strokeWidth={isSelected ? 1.5 : 0.9}
                      opacity={isSelected ? 0.9 : 0.5}
                    />
                  )}
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={isSelected ? 5.5 : 4}
                    fill={color}
                    stroke="var(--bg-canvas)"
                    strokeWidth="1.2"
                  />
                  {visible && (
                    <text
                      x={hub.x}
                      y={
                        hub.id === "mtskheta" || hub.id === "athos" || hub.id === "antioch"
                          ? hub.y + 18
                          : hub.y - 11
                      }
                      textAnchor="middle"
                      fontSize={isSelected ? "11" : "9.5"}
                      fontWeight={isSelected || hub.isGeorgianHub ? "600" : "500"}
                      fontFamily="var(--font-sans)"
                      fill={
                        isSelected
                          ? "var(--text-primary)"
                          : hub.isGeorgianHub
                            ? "var(--accent-bright)"
                            : "var(--text-secondary)"
                      }
                    >
                      {hub[lang].name.split("/")[0].split("(")[0].trim()}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Time Scrubber Bar */}
          <div className="mt-2 flex items-center gap-3 border-t border-[var(--border-hairline)] px-3 pt-2.5 pb-1">
            <span className="font-mono-num text-[10.5px] text-[var(--text-muted)]">1000 BC</span>
            <input
              type="range"
              aria-label={lang === "ka" ? "გეო-რუკის ქრონოლოგია" : "Geo-map chronology"}
              min={-1000}
              max={1600}
              step={20}
              value={yearLimit}
              onChange={(e) => setYearLimit(Number(e.target.value))}
              className="h-1 flex-1 cursor-pointer accent-[var(--accent)]"
            />
            <span className="font-mono-num text-[10.5px] text-[var(--text-muted)]">1600 AD</span>
          </div>

          {/* Parallel World & Georgian History Strip (#33) */}
          {(() => {
            const pEra = PARALLEL_ERAS.find((e) => yearLimit <= e.maxYear) ?? PARALLEL_ERAS[PARALLEL_ERAS.length - 1];
            return (
              <div className="mt-2 grid gap-2 border-t border-[var(--border-hairline)] px-3 pt-2.5 pb-1 text-[11.5px] sm:grid-cols-2">
                <div>
                  <span className="font-mono-num text-[9.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
                    {lang === "ka" ? "პარალელურად საქართველოში:" : "MEANWHILE IN GEORGIA:"}
                  </span>
                  <div className="text-[var(--text-primary)]">{pEra[lang].geo}</div>
                </div>
                <div>
                  <span className="font-mono-num text-[9.5px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                    {lang === "ka" ? "პარალელურად მსოფლიოში:" : "MEANWHILE IN THE WORLD:"}
                  </span>
                  <div className="text-[var(--text-secondary)]">{pEra[lang].world}</div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Selected Hub Detail Card */}
        <div className="flex flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
          <div className="flex items-center justify-between gap-2">
            <span
              className="font-mono-num text-[11px] font-medium"
              style={{ color: eraColors[selectedHub.era] }}
            >
              {selectedHub.yearLabel}
            </span>
            {selectedHub.isGeorgianHub && (
              <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono-num text-[10px] text-[var(--accent-bright)]">
                {lang === "ka" ? "ქართული კერა" : "GEORGIAN HUB"}
              </span>
            )}
          </div>

          <h3 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {selectedHub[lang].name}
          </h3>
          <div className="text-[12.5px] font-medium text-[var(--text-secondary)]">
            {selectedHub[lang].role}
          </div>
          <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
            {selectedHub[lang].summary}
          </p>

          <div className="mt-4 border-t border-[var(--border-hairline)] pt-3">
            <div className="mb-2 font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
              {lang === "ka" ? "ატლასის კვანძები ამ კერიდან" : "ATLAS NODES FROM THIS HUB"}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedHub.linkedNodes.map((nid) => {
                const node = NODE_BY_ID[nid];
                if (!node) return null;
                return (
                  <button
                    key={nid}
                    type="button"
                    onClick={() => jumpToNode(nid)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11.5px] text-[var(--text-secondary)] transition hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: eraColors[node.era] }}
                    />
                    {node[lang].shortName} →
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Jump to Key Hubs */}
          <div className="mt-4 flex flex-wrap gap-1 border-t border-[var(--border-hairline)] pt-3">
            {["jerusalem", "athens", "mtskheta", "sinai", "athos", "gelati"].map((hid) => {
              const hub = byId.get(hid);
              if (!hub) return null;
              return (
                <button
                  key={hid}
                  type="button"
                  onClick={() => {
                    if (yearLimit < hub.yearNum) setYearLimit(hub.yearNum);
                    setSelectedHubId(hid);
                  }}
                  className={[
                    "rounded px-2 py-0.5 font-mono-num text-[10.5px] transition",
                    selectedHub.id === hid
                      ? "bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
                  ].join(" ")}
                >
                  {hub[lang].name.split("/")[0].split("(")[0].trim()}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

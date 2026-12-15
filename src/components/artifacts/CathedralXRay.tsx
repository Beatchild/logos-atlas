"use client";

import React, { useState } from "react";
import { CATHEDRAL_HOTSPOTS } from "@/data/artifacts";
import { NODE_BY_ID } from "@/data/knowledge";
import { useAtlas } from "@/state/AtlasContext";

export function CathedralXRay() {
  const { lang, eraColors, setLens, selectNode } = useAtlas();
  const [activeId, setActiveId] = useState<string>(CATHEDRAL_HOTSPOTS[0].id);

  const active =
    CATHEDRAL_HOTSPOTS.find((h) => h.id === activeId) ?? CATHEDRAL_HOTSPOTS[0];
  const loc = active[lang];

  const jumpToNode = (id: string) => {
    setLens("atlas");
    selectNode(id);
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
          {lang === "ka"
            ? "არქიტექტურული რენტგენი · ქართული ჯვარ-გუმბათოვანი ტაძარი"
            : "ARCHITECTURAL X-RAY · GEORGIAN CROSS-DOME CATHEDRAL"}
        </div>
        <h2 className="font-display mt-1 text-[26px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "ტაძრისა და სიმბოლოების ინტერაქტიული „რენტგენი“"
            : "Interactive Cathedral & Symbolism X-Ray"}
        </h2>
        <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "დააჭირე გუმბათზე, აფსიდაზე, საკურთხეველზე, ქვის კანკელზე, ნავზე ან ნართექსზე — და ნახე თითოეული სივრცის ძველი აღთქმის ფესვი და ლიტურგიული აზრი."
            : "Click any architectural zone—Dome, Apse, Altar, Carved Stone Kankeli, Nave, or Narthex—to trace its Old Testament prototype and liturgical meaning."}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-start">
        {/* Precision Architectural Elevation & Cross-Section SVG */}
        <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
          <svg
            viewBox="0 0 640 370"
            className="h-auto w-full select-none"
            role="img"
            aria-label={lang === "ka" ? "ტაძრის არქიტექტურული ჭრილი" : "Cathedral architectural section"}
          >
            {/* Subtle architectural blueprint grid */}
            <g stroke="var(--ring-guide)" strokeWidth="0.6">
              {[80, 160, 240, 320, 400, 480, 560].map((x) => (
                <line key={x} x1={x} y1={16} x2={x} y2={350} />
              ))}
              {[90, 180, 270, 330].map((y) => (
                <line key={y} x1={24} y1={y} x2={616} y2={y} />
              ))}
            </g>

            {/* Cardinal orientation labels (West -> East) */}
            <text
              x="54"
              y="346"
              fill="var(--text-muted)"
              fontSize="10"
              fontFamily="var(--font-mono)"
            >
              {lang === "ka" ? "დასავლეთი (შესასვლელი)" : "WEST (ENTRY)"}
            </text>
            <text
              x="588"
              y="346"
              textAnchor="end"
              fill="var(--accent-bright)"
              fontSize="10"
              fontFamily="var(--font-mono)"
            >
              {lang === "ka" ? "აღმოსავლეთი (საკურთხეველი) →" : "EAST (ALTAR) →"}
            </text>

            {/* Ground baseline */}
            <line
              x1="44"
              y1="326"
              x2="596"
              y2="326"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />

            {/* Narthex (West Entry Porch) */}
            <rect
              x="68"
              y="224"
              width="102"
              height="102"
              fill={activeId === "narthex" ? "var(--accent-soft)" : "var(--bg-subtle)"}
              stroke={activeId === "narthex" ? eraColors.antiquity : "var(--border-hover)"}
              strokeWidth={activeId === "narthex" ? "1.8" : "1.1"}
            />
            <path
              d="M 62 224 L 170 198 L 170 224 Z"
              fill="none"
              stroke="var(--border-hover)"
              strokeWidth="1.1"
            />

            {/* Main Central Nave */}
            <rect
              x="170"
              y="174"
              width="274"
              height="152"
              fill={activeId === "nave" ? "var(--accent-soft)" : "var(--bg-subtle)"}
              stroke={activeId === "nave" ? eraColors.patristic : "var(--border-hover)"}
              strokeWidth={activeId === "nave" ? "1.8" : "1.1"}
            />

            {/* Iconic Conical Georgian Drum & Dome (Svetitskhoveli / Gelati silhouette) */}
            <rect
              x="272"
              y="98"
              width="96"
              height="76"
              fill={activeId === "dome" ? "var(--accent-soft)" : "var(--bg-subtle)"}
              stroke={activeId === "dome" ? eraColors.nt : "var(--border-hover)"}
              strokeWidth={activeId === "dome" ? "1.8" : "1.2"}
            />
            {/* Conical Georgian Stone Roof + Cross */}
            <path
              d="M 264 98 L 320 34 L 376 98 Z"
              fill={activeId === "dome" ? "var(--accent-soft)" : "var(--bg-subtle)"}
              stroke={activeId === "dome" ? eraColors.nt : "var(--border-strong)"}
              strokeWidth="1.4"
            />
            <line x1="320" y1="16" x2="320" y2="34" stroke="var(--accent-bright)" strokeWidth="1.6" />
            <line x1="313" y1="23" x2="327" y2="23" stroke="var(--accent-bright)" strokeWidth="1.6" />
            {/* Narrow drum windows */}
            {[292, 316, 340].map((wx) => (
              <rect
                key={wx}
                x={wx}
                y={122}
                width="8"
                height="26"
                rx="4"
                fill="none"
                stroke="var(--border-hover)"
                strokeWidth="1"
              />
            ))}

            {/* Carved Georgian Stone Kankeli (Threshold) */}
            <rect
              x="440"
              y="220"
              width="12"
              height="106"
              fill={activeId === "kankeli" ? eraColors.patristic : "var(--bg-elevated)"}
              stroke={activeId === "kankeli" ? eraColors.patristic : "var(--border-strong)"}
              strokeWidth="1.4"
            />

            {/* Eastern Sanctuary & Apse Conch */}
            <path
              d="M 452 174 L 538 174 Q 584 174 584 226 L 584 326 L 452 326 Z"
              fill={
                activeId === "altar" || activeId === "apse"
                  ? "var(--accent-soft)"
                  : "var(--bg-subtle)"
              }
              stroke={
                activeId === "altar" || activeId === "apse"
                  ? eraColors.ot
                  : "var(--border-hover)"
              }
              strokeWidth={activeId === "altar" || activeId === "apse" ? "1.8" : "1.1"}
            />
            {/* Apse Conch Arch */}
            <path
              d="M 452 214 Q 518 148 574 214"
              fill="none"
              stroke={activeId === "apse" ? eraColors.ot : "var(--border-hover)"}
              strokeWidth={activeId === "apse" ? "2" : "1"}
              strokeDasharray="3 3"
            />
            {/* Altar Table */}
            <rect
              x="506"
              y="286"
              width="48"
              height="40"
              fill="none"
              stroke={activeId === "altar" ? eraColors.ot : "var(--border-strong)"}
              strokeWidth="1.4"
            />

            {/* Interactive Hotspots */}
            {CATHEDRAL_HOTSPOTS.map((spot, idx) => {
              const isSelected = spot.id === activeId;
              const color = eraColors[spot.era];
              return (
                <g
                  key={spot.id}
                  onClick={() => setActiveId(spot.id)}
                  className="cursor-pointer"
                >
                  <circle cx={spot.x} cy={spot.y} r="18" fill="transparent" />
                  {isSelected && (
                    <circle
                      cx={spot.x}
                      cy={spot.y}
                      r="14"
                      fill="none"
                      stroke={color}
                      strokeWidth="1.2"
                      opacity="0.7"
                    />
                  )}
                  <circle
                    cx={spot.x}
                    cy={spot.y}
                    r={isSelected ? 9.5 : 7.5}
                    fill={isSelected ? color : "var(--bg-surface)"}
                    stroke={color}
                    strokeWidth="1.6"
                  />
                  <text
                    x={spot.x}
                    y={spot.y + 3.5}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={isSelected ? "#08090C" : color}
                  >
                    {idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Active Hotspot Architectural & Biblical Breakdown */}
        <div className="flex flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {CATHEDRAL_HOTSPOTS.map((spot, idx) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveId(spot.id)}
                className={[
                  "rounded-full border px-2.5 py-1 font-mono-num text-[11px] transition",
                  spot.id === activeId
                    ? "border-[var(--chrome-active-bg)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                    : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                ].join(" ")}
              >
                0{idx + 1} · {spot[lang].name.split("—")[0].split("(")[0].trim()}
              </button>
            ))}
          </div>

          <h3 className="font-display text-[22px] leading-snug font-semibold text-[var(--text-primary)]">
            {loc.name}
          </h3>
          <p className="mt-1 text-[12.5px] text-[var(--text-secondary)]">{loc.architecturalRole}</p>

          <dl className="mt-4 space-y-3 border-t border-[var(--border-hairline)] pt-4 text-[13px]">
            <div>
              <dt className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--era-ot)] uppercase">
                {lang === "ka" ? "ძველი აღთქმის ფესვი" : "OLD TESTAMENT ROOT"}
              </dt>
              <dd className="mt-0.5 text-[var(--text-primary)]">{loc.otRoot}</dd>
            </div>
            <div>
              <dt className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--era-nt)] uppercase">
                {lang === "ka" ? "ახალი აღთქმის აღსრულება" : "NEW TESTAMENT FULFILLMENT"}
              </dt>
              <dd className="mt-0.5 text-[var(--text-primary)]">{loc.ntFulfillment}</dd>
            </div>
            <div>
              <dt className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--era-patristic)] uppercase">
                {lang === "ka" ? "სიმბოლური და ლიტურგიული აზრი" : "LITURGICAL MEANING"}
              </dt>
              <dd className="mt-0.5 text-[var(--text-secondary)]">{loc.liturgicalMeaning}</dd>
            </div>
          </dl>

          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-3">
            {active.linkedNodes.map((id) => {
              const node = NODE_BY_ID[id];
              if (!node) return null;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => jumpToNode(id)}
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
      </div>

      {/* #42 Sacred Architecture Across 4 Cultures (Real Photography) */}
      <div className="mt-8 border-t border-[var(--border-hairline)] pt-6">
        <div className="mb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
            {lang === "ka"
              ? "ერთი რწმენა ქვაში · 4 კულტურის არქიტექტურა"
              : "ONE FAITH IN STONE · 4 SACRED ARCHITECTURES"}
          </div>
          <h3 className="font-display mt-1 text-[21px] font-semibold text-[var(--text-primary)]">
            {lang === "ka"
              ? "მცხეთა · კონსტანტინოპოლი · პარიზი · ლალიბელა"
              : "Mtskheta · Constantinople · Paris · Lalibela"}
          </h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              src: "/plates/svetitskhoveli.jpg",
              ka: { name: "სვეტიცხოველი", meta: "XI ს. · საქართველო", note: "ქართული ჯვარ-გუმბათოვანი ქვა, ზეცისკენ აზიდული კონუსური გუმბათი." },
              en: { name: "Svetitskhoveli", meta: "11th c. · Georgia", note: "Georgian cross-dome stone harmony with a soaring conical drum." },
            },
            {
              src: "/plates/hagia-sophia.jpg",
              ka: { name: "აია-სოფია", meta: "537 წ. · ბიზანტია", note: "40 სარკმლით შემორტყმული „ზეციდან ჩამოკიდებული“ გუმბათი." },
              en: { name: "Hagia Sophia", meta: "537 AD · Byzantium", note: "A dome 'suspended from heaven' on a ring of forty glowing windows." },
            },
            {
              src: "/plates/notre-dame.jpg",
              ka: { name: "ნოტრ-დამი", meta: "XII–XIII სს. · პარიზი", note: "გოთიკური ვერტიკალი და ვიტრაჟები — დიონისე არეოპაგელის სინათლის თეოლოგია." },
              en: { name: "Notre-Dame", meta: "12th–13th c. · Paris", note: "Gothic verticality and stained glass inspired by Dionysius' theology of light." },
            },
            {
              src: "/plates/lalibela.jpg",
              ka: { name: "ლალიბელა", meta: "XII ს. · ეთიოპია", note: "მთლიან წითელ ვულკანურ კლდეში ზემოდან ქვემოთ გამოკვეთილი ჯვრის ტაძარი." },
              en: { name: "Lalibela", meta: "12th c. · Ethiopia", note: "Carved top-down from a single block of living red volcanic rock." },
            },
          ].map((c) => (
            <figure
              key={c.src}
              className="overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
            >
              <img
                src={c.src}
                alt={c[lang].name}
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="p-3">
                <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
                  {c[lang].meta}
                </div>
                <div className="font-display mt-0.5 text-[16px] font-semibold text-[var(--text-primary)]">
                  {c[lang].name}
                </div>
                <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                  {c[lang].note}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

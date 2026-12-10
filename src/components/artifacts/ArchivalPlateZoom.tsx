"use client";

import React, { useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

interface PlateHotspot {
  id: string;
  x: number;
  y: number;
  ka: { label: string; detail: string };
  en: { label: string; detail: string };
}

interface ArchivalPlate {
  id: string;
  date: string;
  archive: string;
  ka: { title: string; subtitle: string };
  en: { title: string; subtitle: string };
  hotspots: PlateHotspot[];
}

const PLATES: ArchivalPlate[] = [
  {
    id: "sinai-khanmeti",
    date: "V–VII / X ს.",
    archive: "Sinai Geo. NF 13 · IIIF Plate",
    ka: { title: "სინას ქართული ხანმეტი პალიმფსესტი", subtitle: "ქვედა ასომთავრული ფენა (ხ- პრეფიქსი) და ზედა X საუკუნის ნუსხური ტექსტი" },
    en: { title: "Sinai Georgian Khanmeti Palimpsest", subtitle: "Lower 5th–7th c. Asomtavruli layer beneath 10th c. Nuskhuri script" },
    hotspots: [
      {
        id: "h1",
        x: 24,
        y: 30,
        ka: { label: "ხანმეტი ზმნის ფორმა (ხ-)", detail: "V–VII საუკუნის უძველესი ქართული გრამატიკული ფენა, რომელიც პერგამენტის გაფხეკის შემდეგაც რკინა-გალის მელნით დარჩა ქვედა შრეში." },
        en: { label: "Khanmeti Verb Prefix (kh-)", detail: "5th–7th century archaic Georgian grammar preserved via iron-gall ink trace beneath the scraped parchment surface." },
      },
      {
        id: "h2",
        x: 132,
        y: 66,
        ka: { label: "იოანე ზოსიმეს მარგინალია", detail: "X საუკუნის გადამწერის მინაწერი სინას მთის წმ. ეკატერინეს მონასტრიდან — „შეუნდვეთ გლახაკსა იოანეს“." },
        en: { label: "Ioane Zosime's Marginal Note", detail: "10th-century colophon from St. Catherine's Monastery on Mount Sinai linking liturgical calendars and manuscript preservation." },
      },
    ],
  },
  {
    id: "gelati-gospels",
    date: "XII ს.",
    archive: "NCM Q-908 · გელათის ოთხთავი",
    ka: { title: "გელათის ოთხთავის მინიატურა და ოქროს ფონი", subtitle: "პიგმენტების ქიმია: სინგური, ლაპის ლაზული და ფურცლოვანი ოქრო" },
    en: { title: "Gelati Gospels Illumination Plate", subtitle: "Mineral pigment chemistry: Georgian cinnabar, lapis lazuli, and gold leaf" },
    hotspots: [
      {
        id: "g1",
        x: 80,
        y: 34,
        ka: { label: "შეუქმნელი ნათლის ოქრო", detail: "ფურცლოვანი ოქრო ფონზე არ აღნიშნავს სიმდიდრეს — ეს არის ბიზანტიურ-ქართული თეოლოგიის სიმბოლო მარადიული, უჩრდილო ნათლისა." },
        en: { label: "Gold Leaf of Uncreated Light", detail: "Burnished gold background signifies not material wealth, but shadowless, uncreated divine light." },
      },
      {
        id: "g2",
        x: 46,
        y: 72,
        ka: { label: "ბუნებრივი სინგური (HgS)", detail: "სწორედ ამ მინერალური წითელი პიგმენტით იწერებოდა საზედაო ასოები და სათაურები (სინგურის აქცენტი Logos Atlas-ში)." },
        en: { label: "Natural Cinnabar Pigment (HgS)", detail: "Mineral vermilion used for rubricated initials and titles — the direct inspiration for Logos Atlas's Cinnabar accent." },
      },
    ],
  },
];

export function ArchivalPlateZoom() {
  const { lang } = useAtlas();
  const [plateIdx, setPlateIdx] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [activeSpot, setActiveSpot] = useState<string>("h1");

  const plate = PLATES[plateIdx];
  const currentSpot = plate.hotspots.find((h) => h.id === activeSpot) ?? plate.hotspots[0];

  return (
    <section className="rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
            {lang === "ka"
              ? "THE MET / IIIF DEEP-ZOOM · ხელნაწერთა მაღალი გარჩევადობის ინსპექტორი"
              : "THE MET / IIIF DEEP-ZOOM · ARCHIVAL PLATE INSPECTOR"}
          </div>
          <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {plate[lang].title}
          </h2>
          <p className="text-[12.5px] text-[var(--text-secondary)]">{plate[lang].subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PLATES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPlateIdx(idx);
                setActiveSpot(p.hotspots[0].id);
                setZoom(1);
              }}
              className={`cursor-pointer rounded-[6px] border px-2.5 py-1 text-[11.5px] font-medium ${
                plateIdx === idx
                  ? "border-[var(--border-strong)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
              }`}
            >
              {idx === 0 ? (lang === "ka" ? "სინას პალიმფსესტი" : "Sinai Palimpsest") : (lang === "ka" ? "გელათის ოთხთავი" : "Gelati Gospels")}
            </button>
          ))}
          <div className="inline-flex items-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
              className="cursor-pointer px-2 py-1 font-mono-num text-[12px]"
            >
              −
            </button>
            <span className="font-mono-num px-2 text-[11px] text-[var(--text-muted)]">
              {zoom.toFixed(1)}x
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(3, Number((z + 0.5).toFixed(1))))}
              className="cursor-pointer px-2 py-1 font-mono-num text-[12px]"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
        <div className="relative h-[260px] overflow-hidden rounded-[8px] border border-[var(--border-hairline)] bg-[#EAE3D2]">
          <div
            style={{ transform: `scale(${zoom})`, transformOrigin: `${(currentSpot.x / 160) * 100}% ${currentSpot.y}%` }}
            className="relative h-full w-full transition-transform duration-300 ease-[var(--ease)]"
          >
            {/* Archival Illuminated Manuscript Engraved Plate Simulation (true-aspect 160x100) */}
            <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid meet" className="h-full w-full">
              <rect x="8" y="6" width="144" height="88" fill="none" stroke="#9B6B14" strokeWidth="0.6" strokeDasharray="1.8 1.2" />
              <rect x="13" y="10" width="134" height="80" fill="none" stroke="#141311" strokeOpacity="0.25" strokeWidth="0.4" />
              {plateIdx === 0 ? (
                <g fontFamily="var(--font-serif)" fill="#141311">
                  <text x="34" y="28" fontSize="4.6" fillOpacity="0.24" letterSpacing="0.8">ႱႨႲႷႳႠჂ · ႾႠႬႫႤႲႨ · ႱႨႬႠჂ</text>
                  <text x="24" y="42" fontSize="3.8" fill="#B83B28" fillOpacity="0.82">პირველითგან იყო სიტყუაჲ და სიტყუაჲ იყო ღმრთისა თანა</text>
                  <text x="24" y="54" fontSize="4.2" fillOpacity="0.22" letterSpacing="0.7">ႬႠႧႤႪႨ ႡႬႤႪႱႠ ႸႨႬႠ ႫႬႠႧႭႡႱ</text>
                  <text x="24" y="66" fontSize="3.5" fillOpacity="0.72">შეუნდვეთ გლახაკსა იოანე ზოსიმეს სინას მთასა...</text>
                  <text x="24" y="78" fontSize="3.9" fillOpacity="0.2">ႠႱႭႫႧႠႥႰႳႪႨ ႴႤႬႠ V–VII Ⴑ.</text>
                </g>
              ) : (
                <g>
                  <circle cx="80" cy="36" r="18" fill="#D4A44B" fillOpacity="0.32" stroke="#9B6B14" strokeWidth="0.7" />
                  <circle cx="80" cy="36" r="12" fill="none" stroke="#1E4E8C" strokeWidth="0.6" />
                  <path d="M 46 74 Q 80 56 114 74" fill="none" stroke="#B83B28" strokeWidth="1.2" />
                  <text x="80" y="38" textAnchor="middle" fontSize="4.5" fill="#141311" fontFamily="var(--font-display)">ΙϹ ΧϹ · ΓΕΛΑΤΙ</text>
                  <text x="80" y="84" textAnchor="middle" fontSize="3.2" fill="#5F5A50" fontFamily="var(--font-mono)">NCM Q-908 · XII CENTURY</text>
                </g>
              )}
              {plate.hotspots.map((hs, i) => {
                const isActive = hs.id === currentSpot.id;
                return (
                  <g
                    key={hs.id}
                    className="cursor-pointer"
                    onClick={() => {
                      setActiveSpot(hs.id);
                      setZoom(2);
                    }}
                  >
                    <circle cx={hs.x} cy={hs.y} r="5.5" fill="none" stroke="#B83B28" strokeWidth="0.7" className={isActive ? "anim-ripple" : ""} />
                    <circle cx={hs.x} cy={hs.y} r="3.4" fill={isActive ? "#B83B28" : "#141311"} />
                    <text x={hs.x} y={hs.y + 1.2} textAnchor="middle" fontSize="2.8" fill="#FAF8F3" fontFamily="var(--font-mono)">
                      {i + 1}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="pointer-events-none absolute bottom-2 left-2.5 rounded bg-[var(--bg-glass)] px-2 py-0.5 font-mono-num text-[10px] text-[var(--text-secondary)]">
            {plate.archive} · {plate.date}
          </div>
        </div>

        <div className="flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            {plate.hotspots.map((hs, idx) => {
              const active = hs.id === currentSpot.id;
              return (
                <button
                  key={hs.id}
                  type="button"
                  onClick={() => {
                    setActiveSpot(hs.id);
                    setZoom(2);
                  }}
                  className={`block w-full cursor-pointer rounded-[8px] border p-3.5 text-left transition ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-hover)]"
                  }`}
                >
                  <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
                    0{idx + 1} · HOTSPOT ({hs.x}%, {hs.y}%)
                  </div>
                  <div className="mt-0.5 text-[14px] font-semibold text-[var(--text-primary)]">
                    {hs[lang].label}
                  </div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                    {hs[lang].detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

interface PlateHotspot {
  id: string;
  /** Percentage 0..100 on the real archival photograph */
  x: number;
  y: number;
  ka: { label: string; detail: string };
  en: { label: string; detail: string };
}

interface ArchivalPlate {
  id: string;
  image: string;
  date: string;
  archive: string;
  ka: { title: string; subtitle: string; tab: string };
  en: { title: string; subtitle: string; tab: string };
  hotspots: PlateHotspot[];
}

const PLATES: ArchivalPlate[] = [
  {
    id: "georgian-palimpsest",
    image: "/plates/georgian-palimpsest.jpg",
    date: "V–VI / X ს.",
    archive: "Wikimedia Commons (Public Domain) · V–VI c. Georgian Palimpsest",
    ka: {
      tab: "ქართული პალიმფსესტი",
      title: "V–VI საუკუნის ქართული ხანმეტი პალიმფსესტი",
      subtitle: "ორფენიანი პერგამენტი: ქვედა უძველესი ასომთავრული შრე და ზედა გვიანდელი ტექსტი",
    },
    en: {
      tab: "Georgian Palimpsest",
      title: "5th–6th Century Georgian Palimpsest Folio",
      subtitle: "Two-layer parchment: archaic Asomtavruli undertext orthogonal to the later upper layer",
    },
    hotspots: [
      {
        id: "p1",
        x: 32,
        y: 36,
        ka: {
          label: "ქვედა ასომთავრული ფენა (V–VI ს.)",
          detail: "პერგამენტის გაფხეკის შემდეგაც რკინა-გალის მელნის კვალი ღრმად დარჩა კანში — ჰორიზონტალურად მოსჩანს უძველესი ქართული ხანმეტი ტექსტი.",
        },
        en: {
          label: "Archaic Asomtavruli Undertext (5th–6th c.)",
          detail: "Even after parchment scraping, iron-gall ink remained embedded in the vellum — revealing horizontal archaic Georgian lines beneath.",
        },
      },
      {
        id: "p2",
        x: 68,
        y: 62,
        ka: {
          label: "ზედა პერპენდიკულარული შრე",
          detail: "საუკუნეების შემდეგ პერგამენტი 90°-ით მოაბრუნეს და ხელახლა გამოიყენეს ახალი ლიტურგიული ტექსტისთვის — ასე გადაურჩა დაკარგვას უძველესი ძეგლები.",
        },
        en: {
          label: "Perpendicular Upper Script Layer",
          detail: "Centuries later, scribes rotated the folio 90 degrees and reused the precious parchment — accidentally preserving priceless older texts underneath.",
        },
      },
    ],
  },
  {
    id: "gelati-gospels",
    image: "/plates/gelati-gospels.jpg",
    date: "XII ს.",
    archive: "National Centre of Manuscripts Q-908 · Wikimedia Commons (Public Domain)",
    ka: {
      tab: "გელათის ოთხთავი",
      title: "გელათის ოთხთავის მინიატურა (XII ს.)",
      subtitle: "დავით აღმაშენებლის ეპოქის ოქროს ფონი, ავღანური ლაზურიტი და ბუნებრივი სინგური",
    },
    en: {
      tab: "Gelati Gospels",
      title: "Gelati Gospels Illuminated Miniature (12th c.)",
      subtitle: "Golden Age of Georgia: burnished gold leaf, Afghan lapis lazuli, and natural cinnabar",
    },
    hotspots: [
      {
        id: "g1",
        x: 42,
        y: 22,
        ka: {
          label: "შეუქმნელი ნათლის ოქროს ფონი",
          detail: "ფურცლოვანი ოქრო ფონზე მარადიულ, უჩრდილო ნათელს გამოხატავს — სწორედ ამ ესთეტიკას ეყრდნობოდა გელათის აკადემიისა და იოანე დამასკელის ხატის ფილოსოფია.",
        },
        en: {
          label: "Burnished Gold Leaf of Uncreated Light",
          detail: "The gold ground signifies shadowless, eternal light — embodying the theology of the icon taught by John of Damascus and the Gelati Academy.",
        },
      },
      {
        id: "g2",
        x: 78,
        y: 56,
        ka: {
          label: "სინგური (HgS) და ლაზურიტი",
          detail: "მკვეთრი მინერალური წითელი (სინგური) და ლურჯი (ლაპის ლაზული) XII საუკუნის ქართული სამეფო სკრიპტორიუმების უმაღლეს ოსტატობას აჩვენებს.",
        },
        en: {
          label: "Georgian Cinnabar (HgS) & Lapis Lazuli",
          detail: "Mineral vermilion cinnabar paired with deep lapis lazuli showcases the pigment mastery of 12th-century Georgian royal scriptoria.",
        },
      },
    ],
  },
  {
    id: "kintsvisi-archangel",
    image: "/plates/kintsvisi-archangel.jpg",
    date: "≈1207 წ.",
    archive: "Kintsvisi Monastery, Georgia · Wikimedia Commons (Public Domain)",
    ka: {
      tab: "ყინწვისის ანგელოზი",
      title: "ყინწვისის მთავარანგელოზი (XIII ს.)",
      subtitle: "ქართული ოქროს ხანის ფრესკული მხატვრობის მწვერვალი — შებრუნებული პერსპექტივა და ლაზურიტი",
    },
    en: {
      tab: "Kintsvisi Archangel",
      title: "Kintsvisi Archangel Gabriel Fresco (c. 1207)",
      subtitle: "Summit of Georgian Golden Age wall painting — luminous lapis lazuli and contemplative stillness",
    },
    hotspots: [
      {
        id: "k1",
        x: 45,
        y: 35,
        ka: {
          label: "მშვიდი ჭვრეტის სახე და ნიმბი",
          detail: "თამარ მეფის ეპოქის ყინწვისის მხატვარი ადამიანურ სითბოსა და მიღმიერ სიმშვიდეს აერთიანებს — დასავლეთ ევროპის პროტორენესანსამდე ერთი საუკუნით ადრე.",
        },
        en: {
          label: "Contemplative Gaze & Luminous Halo",
          detail: "Painted under Queen Tamar a century before Giotto, the Kintsvisi master unites tender human warmth with transcendent stillness.",
        },
      },
      {
        id: "k2",
        x: 78,
        y: 55,
        ka: {
          label: "ავღანური ლაზურიტის ლურჯი ფონი",
          detail: "ფრესკის უნიკალური ღრმა ლურჯი ფერი მიღებულია ძვირფასი მინერალი ლაპის ლაზულისგან, რომელიც საქართველოში აბრეშუმის გზით შემოდიოდა.",
        },
        en: {
          label: "Afghan Lapis Lazuli Azure",
          detail: "The fresco's celebrated deep blue was ground from precious lapis lazuli imported along Silk Road trade corridors.",
        },
      },
    ],
  },
];

export function ArchivalPlateZoom() {
  const { lang } = useAtlas();
  const [plateIdx, setPlateIdx] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [activeSpot, setActiveSpot] = useState<string>("p1");

  const plate = PLATES[plateIdx];
  const currentSpot = plate.hotspots.find((h) => h.id === activeSpot) ?? plate.hotspots[0];

  return (
    <section className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
            {lang === "ka" ? "პალეოგრაფიული და ფრესკული ფირფიტები" : "ARCHIVAL PLATES"}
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
              className={`cursor-pointer border-b-2 px-1 pb-1 text-[12px] transition ${
                plateIdx === idx
                  ? "border-[var(--border-strong)] font-semibold text-[var(--text-primary)]"
                  : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {p[lang].tab}
            </button>
          ))}
          <div className="ml-2 inline-flex items-center border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
              aria-label="Zoom out"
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
              aria-label="Zoom in"
              className="cursor-pointer px-2 py-1 font-mono-num text-[12px]"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
        <div className="relative h-[320px] overflow-hidden border border-[var(--border-hairline)] bg-[#141311]">
          <div
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: `${currentSpot.x}% ${currentSpot.y}%`,
            }}
            className="relative h-full w-full transition-transform duration-300 ease-[var(--ease)]"
          >
            {/* Real Public Domain Museum Photograph */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={plate.image}
              alt={plate[lang].title}
              className="h-full w-full object-contain"
            />

            {/* Crisp Static Numbered Archival Pins */}
            {plate.hotspots.map((hs, i) => {
              const isActive = hs.id === currentSpot.id;
              return (
                <button
                  key={hs.id}
                  type="button"
                  onClick={() => {
                    setActiveSpot(hs.id);
                    setZoom(2);
                  }}
                  aria-label={hs[lang].label}
                  style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                  className={`is-dot absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center border font-mono-num text-[10.5px] font-bold transition ${
                    isActive
                      ? "border-[#FAF8F3] bg-[#B83B28] text-[#FAF8F3]"
                      : "border-[#FAF8F3]/80 bg-[#141311]/85 text-[#FAF8F3] hover:bg-[#B83B28]"
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <div className="pointer-events-none absolute right-2 bottom-2 left-2 flex items-center justify-between gap-2 bg-[#141311]/80 px-2.5 py-1 font-mono-num text-[10px] text-[#ECE7DC]">
            <span className="truncate">{plate.archive}</span>
            <span className="shrink-0">{plate.date}</span>
          </div>
        </div>

        <div className="flex flex-col justify-between space-y-2.5">
          <div className="space-y-2.5">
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
                  className={`block w-full cursor-pointer border p-4 text-left transition ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-hover)]"
                  }`}
                >
                  <div className="font-mono-num text-[10px] text-[var(--text-muted)]">
                    0{idx + 1}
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

          {zoom > 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="self-start cursor-pointer font-mono-num text-[11px] text-[var(--accent-bright)] hover:underline"
            >
              {lang === "ka" ? "სრული კადრი (1.0x)" : "Reset Zoom (1.0x)"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

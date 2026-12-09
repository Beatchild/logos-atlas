"use client";

import React, { useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

const ARCHAEOLOGY_ITEMS = [
  {
    id: "tel-dan",
    year: "~840 BC",
    coords: "33.25°N 35.65°E",
    ka: {
      name: "დავითის სახლის სტელა (Tel Dan)",
      place: "ჩრდილოეთი ისრაელი",
      note: "არამეული ბაზალტის სტელა — არაბიბლიური ისტორიის პირველი არქეოლოგიური დადასტურება „დავითის სახლის“ (BYTDWD) შესახებ.",
    },
    en: {
      name: "Tel Dan Stele ('House of David')",
      place: "Northern Israel",
      note: "9th-century BC Aramaic basalt inscription—the earliest extra-biblical archaeological witness to the 'House of David' (BYTDWD).",
    },
  },
  {
    id: "pilate",
    year: "~30 AD",
    coords: "32.50°N 34.89°E",
    ka: {
      name: "პონტოელი პილატეს ქვა (კესარია)",
      place: "კესარია მარიტიმა",
      note: "ლათინური წარწერა კირქვაზე, რომელიც ისტორიულად ადასტურებს პონტოელი პილატეს, როგორც იუდეის პრეფექტის თანამდებობას.",
    },
    en: {
      name: "Pontius Pilate Stone",
      place: "Caesarea Maritima",
      note: "Carved limestone block confirming Pontius Pilate's historical title as Prefect of Judea under Tiberius.",
    },
  },
  {
    id: "dura",
    year: "~235 AD",
    coords: "34.75°N 40.73°E",
    ka: {
      name: "დურა-ევროპოსის სახლი-ეკლესია",
      place: "ევფრატის სანაპირო (სირია)",
      note: "მსოფლიოში უძველესი შემონახული ქრისტიანული ეკლესია — ფრესკებით (კეთილი მწყემსი, წყალზე სიარული) კონსტანტინემდე 80 წლით ადრე.",
    },
    en: {
      name: "Dura-Europos House Church",
      place: "Euphrates River (Syria)",
      note: "World's oldest surviving Christian church building—preserving Good Shepherd frescoes 80 years before Constantine.",
    },
  },
  {
    id: "bir-el-qutt",
    year: "430 AD",
    coords: "31.73°N 35.21°E",
    ka: {
      name: "ბირ ელ-ყუტის ქართული მოზაიკა",
      place: "იერუსალიმთან (პალესტინა)",
      note: "უძველესი დათარიღებული ქართული ასომთავრული წარწერა — წმ. პეტრე იბერის მონასტრის მოზაიკური იატაკი.",
    },
    en: {
      name: "Bir el-Qutt Georgian Inscription",
      place: "Near Jerusalem",
      note: "Oldest dated Georgian Asomtavruli mosaic inscription, uncovered at St. Peter the Iberian's monastery.",
    },
  },
  {
    id: "bolnisi",
    year: "494 AD",
    coords: "41.45°N 44.54°E",
    ka: {
      name: "ბოლნისის სიონის წარწერა და ჯვარი",
      place: "ბოლნისი, საქართველო",
      note: "საქართველოს ტერიტორიაზე უძველესი დათარიღებული ქართული წარწერა და „ბოლნური ჯვრის“ არქეტიპი.",
    },
    en: {
      name: "Bolnisi Sioni Inscription & Cross",
      place: "Bolnisi, Georgia",
      note: "Oldest dated Georgian inscription inside Georgia (494 AD) and birthplace of the iconic Bolnisi Cross.",
    },
  },
];

export function ArchaeologyAndFresco() {
  const { lang } = useAtlas();
  const [restorePct, setRestorePct] = useState<number>(58);

  return (
    <div className="space-y-6">
      {/* #49 Fresco Color Restoration Before/After Slider */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--era-patristic)] uppercase">
            {lang === "ka"
              ? "ფრესკის ფერის აღდგენა · ყინწვისის ანგელოზი (1207 წ.)"
              : "FRESCO PIGMENT RESTORATION · KINTSVISI ARCHANGEL (1207 AD)"}
          </div>
          <h2 className="font-display mt-1 text-[26px] font-semibold text-[var(--text-primary)]">
            {lang === "ka"
              ? "800 წლის შემდეგ vs ავღანური ლაზურიტისა და ოქროს პირველადი ფერები"
              : "800 Years Aged Plaster vs. Reconstructed Medieval Lapis & Gold"}
          </h2>
        </div>

        {/* Interactive Before / After Curtain */}
        <div className="relative h-[220px] overflow-hidden rounded-xl border border-[var(--border-hover)] select-none">
          {/* BEFORE: Aged 800-Year Faded Plaster */}
          <div className="absolute inset-0 flex items-center justify-center bg-[#2A2926]">
            <svg viewBox="0 0 600 220" className="h-full w-full">
              <rect width="600" height="220" fill="#2B2A27" />
              <circle cx="300" cy="108" r="72" fill="#46433C" opacity="0.7" />
              <circle cx="300" cy="108" r="56" fill="none" stroke="#7A7467" strokeWidth="2" strokeDasharray="6 4" />
              <path d="M 160 190 Q 300 50 440 190" fill="none" stroke="#6E695E" strokeWidth="14" opacity="0.5" />
              <text x="300" y="114" textAnchor="middle" fill="#9E9789" fontFamily="var(--font-display)" fontSize="22">
                {lang === "ka" ? "დროისგან გახუნებული ბათქაში" : "800-Year Aged Fresco"}
              </text>
            </svg>
          </div>

          {/* AFTER: Scientifically Reconstructed Lapis Lazuli + Gold Leaf + Singuri */}
          <div
            style={{ clipPath: `inset(0 ${100 - restorePct}% 0 0)` }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <svg viewBox="0 0 600 220" className="h-full w-full">
              <rect width="600" height="220" fill="#12315E" />
              <circle cx="300" cy="108" r="74" fill="#E8BE67" opacity="0.22" />
              <circle cx="300" cy="108" r="58" fill="none" stroke="#E8BE67" strokeWidth="2.4" />
              <path d="M 160 190 Q 300 50 440 190" fill="none" stroke="#C84B39" strokeWidth="14" opacity="0.82" />
              <text x="300" y="114" textAnchor="middle" fill="#F5F4F0" fontFamily="var(--font-display)" fontSize="22" fontWeight="600">
                {lang === "ka" ? "პირველადი ლაზურიტი · ოქრო · სინგური" : "Reconstructed Lapis · Gold · Singuri"}
              </text>
            </svg>
          </div>

          {/* Crisp 1px Vertical Divider Line */}
          <div
            style={{ left: `${restorePct}%` }}
            className="pointer-events-none absolute top-0 bottom-0 w-[1.5px] bg-[var(--accent-bright)]"
          />
        </div>

        <div className="mt-3 flex items-center gap-3">
          <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
            {lang === "ka" ? "აღდგენის სლაიდერი:" : "Restoration Curtain:"}
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={restorePct}
            onChange={(e) => setRestorePct(Number(e.target.value))}
            className="h-1 flex-1 cursor-pointer accent-[var(--era-patristic)]"
          />
          <span className="font-mono-num w-10 text-right text-[11px] text-[var(--era-patristic)]">
            {restorePct}%
          </span>
        </div>
      </section>

      {/* #37 Archaeological Evidence Map Cards */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
            {lang === "ka"
              ? "არქეოლოგიური მტკიცებულებები ქვაში და მოზაიკაში"
              : "ARCHAEOLOGICAL WITNESSES IN STONE & MOSAIC"}
          </div>
          <h2 className="font-display mt-1 text-[26px] font-semibold text-[var(--text-primary)]">
            {lang === "ka"
              ? "ისტორიული წარწერები — დავითის სტელიდან ბოლნისის სიონამდე"
              : "Physical Inscriptions — From Tel Dan to Bolnisi Sioni"}
          </h2>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {ARCHAEOLOGY_ITEMS.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
            >
              <div className="flex items-center justify-between font-mono-num text-[10.5px]">
                <span className="text-[var(--accent-bright)]">{item.year}</span>
                <span className="text-[var(--text-muted)]">{item.coords}</span>
              </div>
              <h3 className="font-display mt-1 text-[18px] font-semibold text-[var(--text-primary)]">
                {item[lang].name}
              </h3>
              <div className="font-mono-num text-[10.5px] text-[var(--text-muted)]">
                {item[lang].place}
              </div>
              <p className="mt-2 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                {item[lang].note}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

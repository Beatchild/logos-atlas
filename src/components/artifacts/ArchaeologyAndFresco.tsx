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
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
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

        {/* Interactive Before / After Curtain on Real Kintsvisi Archangel Photograph */}
        <div className="relative h-[300px] overflow-hidden border border-[var(--border-hover)] bg-[#141311] select-none">
          {/* BEFORE: Aged 800-Year Desaturated Patina */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/plates/kintsvisi-archangel.jpg"
              alt={lang === "ka" ? "ყინწვისის ფრესკა — გახუნებული" : "Kintsvisi Fresco — Aged"}
              style={{ filter: "sepia(0.55) saturate(0.35) brightness(0.76) contrast(0.92)" }}
              className="h-full w-full object-contain"
            />
            <span className="pointer-events-none absolute right-3 bottom-2.5 bg-[#141311]/80 px-2 py-0.5 font-mono-num text-[10px] text-[#ECE7DC]">
              {lang === "ka" ? "დროისგან გახუნებული" : "Aged Patina"}
            </span>
          </div>

          {/* AFTER: Vivid Lapis Lazuli + Gold + Cinnabar Pigment Restoration */}
          <div
            style={{ clipPath: `inset(0 ${100 - restorePct}% 0 0)` }}
            className="absolute inset-0 flex items-center justify-center bg-[#141311]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/plates/kintsvisi-archangel.jpg"
              alt={lang === "ka" ? "ყინწვისის ფრესკა — აღდგენილი პიგმენტები" : "Kintsvisi Fresco — Reconstructed"}
              style={{ filter: "saturate(1.45) contrast(1.12) brightness(1.04)" }}
              className="h-full w-full object-contain"
            />
            <span className="pointer-events-none absolute bottom-2.5 left-3 bg-[#141311]/80 px-2 py-0.5 font-mono-num text-[10px] text-[#E8BE67]">
              {lang === "ka" ? "ლაზურიტი · ოქრო · სინგური" : "Lapis · Gold · Cinnabar"}
            </span>
          </div>

          {/* Crisp 1.5px Vertical Divider Line */}
          <div
            style={{ left: `${restorePct}%` }}
            className="pointer-events-none absolute top-0 bottom-0 w-[1.5px] bg-[#FAF8F3]"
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
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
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

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ARCHAEOLOGY_ITEMS.map((item) => {
            const photoMap: Record<string, string> = {
              bolnisi: "/plates/bolnisi-sioni.jpg",
              "bir-el-qutt": "/plates/jerusalem-cross.jpg",
              dura: "/plates/sinai-monastery.jpg",
              "tel-dan": "/plates/georgian-palimpsest.jpg",
              pilate: "/plates/alaverdi-monastery.jpg",
            };
            const photo = photoMap[item.id];
            return (
              <article
                key={item.id}
                className="overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
              >
                {photo && (
                  <img
                    src={photo}
                    alt={item[lang].name}
                    className="aspect-[16/10] w-full object-cover"
                  />
                )}
                <div className="p-4">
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
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

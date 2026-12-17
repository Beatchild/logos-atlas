"use client";

import React, { useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

export interface PlateHotspot {
  id: string;
  xPct: number;
  yPct: number;
  ka: { label: string; detail: string };
  en: { label: string; detail: string };
}

export interface MuseumHotspotPlate {
  id: string;
  src: string;
  era: string;
  relatedNodeId: string;
  ka: { title: string; subtitle: string };
  en: { title: string; subtitle: string };
  hotspots: PlateHotspot[];
}

export const MUSEUM_HOTSPOT_PLATES: MuseumHotspotPlate[] = [
  {
    id: "kintsvisi",
    src: "/plates/kintsvisi-archangel.jpg",
    era: "XIII ს.",
    relatedNodeId: "rustaveli",
    ka: { title: "ყინწვისის მთავარანგელოზი", subtitle: "ქართული ოქროს ხანის კედლის მხატვრობა (ლაჟვარდის პიგმენტი)" },
    en: { title: "Kintsvisi Archangel", subtitle: "13th-century Georgian Golden Age fresco (lapis lazuli blue)" },
    hotspots: [
      {
        id: "lapis",
        xPct: 22,
        yPct: 26,
        ka: { label: "ლაჟვარდის ფონი (Lapis Lazuli)", detail: "ეს ღრმა ცისფერი ფერი ავღანეთიდან ჩამოტანილი ძვირფასი ლაჟვარდის ქვისგან მზადდებოდა — ოქროზე ძვირი ღირდა." },
        en: { label: "Lapis Lazuli Background", detail: "Ground from precious lapis stone imported from Badakhshan—more costly than gold leaf." },
      },
      {
        id: "gaze",
        xPct: 52,
        yPct: 30,
        ka: { label: "მშვიდი, სევდიანი მზერა", detail: "ანგელოზი მაცხოვრის ცარიელ საფლავთან ზის და მენელსაცხებლე დედებს აღდგომას ახარებს — სიმშვიდე და სინაზე ერთდროულად." },
        en: { label: "Serene Gaze", detail: "Seated at the empty tomb, the angel announces the Resurrection with quiet, transcendent tenderness." },
      },
      {
        id: "wings",
        xPct: 76,
        yPct: 48,
        ka: { label: "დახვეწილი ფრთების რიტმი", detail: "ბუმბულის ოქროსფერი და მუქი ხაზები მოძრაობისა და მსუბუქი სიმშვიდის განცდას ქმნის." },
        en: { label: "Rhythmic Wings", detail: "Delicate ochre and shadow feather lines convey weightless presence rather than physical heaviness." },
      },
      {
        id: "hand",
        xPct: 44,
        yPct: 68,
        ka: { label: "მიმანიშნებელი ჟესტი", detail: "მთავარანგელოზის ხელი ცარიელი საფლავისკენ მიანიშნებს: „აღდგა, არა არს აქა“." },
        en: { label: "Pointing Gesture", detail: "The hand directs the viewer's eye toward the empty tomb: 'He is risen, he is not here.'" },
      },
    ],
  },
  {
    id: "gelati",
    src: "/plates/gelati-monastery.jpg",
    era: "1106 წ.",
    relatedNodeId: "petritsi",
    ka: { title: "გელათის მონასტერი და აკადემია", subtitle: "დავით აღმაშენებლის „ახალი ათენი“ (UNESCO)" },
    en: { title: "Gelati Monastery & Academy", subtitle: "King David IV's 'New Athens' (UNESCO World Heritage)" },
    hotspots: [
      {
        id: "dome",
        xPct: 50,
        yPct: 24,
        ka: { label: "კონუსური გუმბათი", detail: "ქართული სატაძრო არქიტექტურის მწვერვალი — ცისკენ მიმართული ჰარმონიული სილუეტი." },
        en: { label: "Conical Georgian Dome", detail: "Signature vertical crown of classical Georgian cross-dome architecture." },
      },
      {
        id: "stone",
        xPct: 36,
        yPct: 58,
        ka: { label: "თბილი ეკლარის ქვა", detail: "ქუთაისის მიდამოებში მოპოვებული ოქროსფერი ქვა, რომელიც მზის ჩასვლისას ოქროსავით ანათებს." },
        en: { label: "Warm Eklari Limestone", detail: "Local golden limestone that glows warmly in evening light." },
      },
      {
        id: "academy",
        xPct: 72,
        yPct: 62,
        ka: { label: "აკადემიის სივრცე", detail: "აქ ასწავლიდნენ იოანე პეტრიწი და არსენ იყალთოელი — 7 თავისუფალი მეცნიერების კერა." },
        en: { label: "The Academy Hall", detail: "Where Ioane Petritsi and Arsen Ikaltoeli taught philosophy, astronomy, and music." },
      },
      {
        id: "landscape",
        xPct: 18,
        yPct: 44,
        ka: { label: "ბუნებასთან შერწყმა", detail: "ქართული მონასტრები ყოველთვის ბუნების ყველაზე მშვიდ, პანორამულ შემაღლებაზე იგებოდა." },
        en: { label: "Dialogue with Nature", detail: "Georgian monasteries were sited to crown the surrounding hills in quiet harmony." },
      },
    ],
  },
  {
    id: "gelati-gospels",
    src: "/plates/gelati-gospels.jpg",
    era: "XII ს.",
    relatedNodeId: "giorgi-mtatsmindeli",
    ka: { title: "გელათის ოთხთავი", subtitle: "250-ზე მეტი ოქროს მინიატურით შემკული ქართული ხელნაწერი" },
    en: { title: "The Gelati Gospels", subtitle: "12th-century Georgian illuminated codex with 250+ gold miniatures" },
    hotspots: [
      {
        id: "gold-leaf",
        xPct: 48,
        yPct: 24,
        ka: { label: "ფურცლოვანი ოქრო", detail: "მინიატურების ფონი ნამდვილი ფურცლოვანი ოქროთია დაფარული — სინათლის სიმბოლოდ." },
        en: { label: "Real Gold Leaf", detail: "Burnished gold leaf illuminates the page as an emblem of uncreated light." },
      },
      {
        id: "ornament",
        xPct: 25,
        yPct: 50,
        ka: { label: "ქართული ორნამენტი", detail: "ვაზისა და ფრინველების მოტივები, რომლებიც მხოლოდ ქართულ სკრიპტორიუმებში გვხვდება." },
        en: { label: "Georgian Vine Ornament", detail: "Interlaced grapevine and bird motifs unique to medieval Georgian scriptoria." },
      },
      {
        id: "script",
        xPct: 68,
        yPct: 72,
        ka: { label: "ნუსხური კალიგრაფია", detail: "გიორგი მთაწმინდელის რედაქციის ტექსტი უზადო ნუსხური ხელით ეტრატზე." },
        en: { label: "Nuskhuri Calligraphy", detail: "Giorgi Mtatsmindeli's recension penned in disciplined Nuskhuri on parchment." },
      },
      {
        id: "pigments",
        xPct: 56,
        yPct: 48,
        ka: { label: "ბუნებრივი მინერალური საღებავები", detail: "ცინაბარი, ლაჟვარდი და ოქრა — 900 წლის შემდეგაც არ გახუნებულა." },
        en: { label: "Mineral Pigments", detail: "Cinnabar, lapis, and ochre that remain luminous after 900 years." },
      },
    ],
  },
  {
    id: "bolnisi",
    src: "/plates/bolnisi-sioni.jpg",
    era: "478–493 წწ.",
    relatedNodeId: "st-nino",
    ka: { title: "ბოლნისის სიონი", subtitle: "საქართველოში უძველესი დათარიღებული ქვის ბაზილიკა და წარწერა" },
    en: { title: "Bolnisi Sioni Basilica", subtitle: "Oldest dated stone basilica & Asomtavruli inscription in Georgia (478–493 AD)" },
    hotspots: [
      {
        id: "tuff",
        xPct: 52,
        yPct: 38,
        ka: { label: "მომწვანო ბოლნისის ტუფი", detail: "უნიკალური ზურმუხტისფერი-მწვანე თლილი ქვა, რომელიც საუკუნეებს უძლებს." },
        en: { label: "Greenish Bolnisi Tuff", detail: "Distinctive turquoise-green volcanic stone cut with 5th-century precision." },
      },
      {
        id: "cross",
        xPct: 34,
        yPct: 54,
        ka: { label: "ბოლნური ჯვარი", detail: "საქართველოს სახელმწიფო სიმბოლო — თანაბარმკლავა ჯვარი წრეში (V ს.)." },
        en: { label: "The Bolnisi Cross", detail: "Iconic 5th-century Georgian cross pattée inscribed inside a circle." },
      },
      {
        id: "inscription",
        xPct: 68,
        yPct: 58,
        ka: { label: "494 წლის ასომთავრული წარწერა", detail: "საქართველოს ტერიტორიაზე შემორჩენილი უძველესი მონუმენტური ქართული ტექსტი." },
        en: { label: "494 AD Asomtavruli Inscription", detail: "The oldest monumental Georgian inscription surviving inside Georgia." },
      },
      {
        id: "basilica-roof",
        xPct: 50,
        yPct: 22,
        ka: { label: "სამნავიანი ბაზილიკა", detail: "გუმბათის გაჩენამდე — ადრექრისტიანული არქიტექტურის სუფთა, მონუმენტური ფორმა." },
        en: { label: "Three-Nave Basilica Form", detail: "Pure early-Christian basilica architecture predating the cross-dome era." },
      },
    ],
  },
];

/**
 * Interactive Museum Plate Hotspot Inspector — Clickable Pins Directly on Real Museum Plates.
 */
export function MuseumPlateHotspotInspector() {
  const { lang, selectNode, setLens } = useAtlas();
  const [plateIdx, setPlateIdx] = useState(0);
  const [spotIdx, setSpotIdx] = useState(0);

  const plate = MUSEUM_HOTSPOT_PLATES[plateIdx] ?? MUSEUM_HOTSPOT_PLATES[0];
  const spot = plate.hotspots[spotIdx] ?? plate.hotspots[0];

  return (
    <section className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-3.5">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "ინტერაქტიული მუზეუმის ლუპა · დააწექი წერტილებს ფოტოზე"
            : "Interactive Museum Plate Inspector · Click Pins on the Photo"}
        </div>
        <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka"
            ? "ქართული შედევრების მიკრო-გიდი (Hotspot X-Ray)"
            : "Georgian Masterpieces Micro-Guide (Hotspot X-Ray)"}
        </h2>
      </div>

      {/* 4 Plate Selector Pills */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {MUSEUM_HOTSPOT_PLATES.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPlateIdx(idx);
              setSpotIdx(0);
            }}
            className={`tactile-press cursor-pointer rounded-[5px] border px-3 py-1.5 text-[11.5px] ${
              idx === plateIdx
                ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <span className="font-mono-num mr-1.5 text-[10px] text-[var(--accent-bright)]">
              {p.era}
            </span>
            {p[lang].title}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: Real Museum Plate with Clickable Brass Pin Hotspots */}
        <div className="relative overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
          <img
            src={plate.src}
            alt={plate[lang].title}
            className="aspect-[16/10] w-full object-cover"
          />
          {plate.hotspots.map((h, idx) => {
            const active = idx === spotIdx;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => setSpotIdx(idx)}
                style={{ left: `${h.xPct}%`, top: `${h.yPct}%` }}
                aria-label={h[lang].label}
                className={`tactile-press absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border font-mono-num text-[10px] font-bold shadow-md ${
                  active
                    ? "h-7 w-7 border-[var(--bg-canvas)] bg-[var(--accent-bright)] text-[var(--bg-canvas)]"
                    : "h-6 w-6 border-[var(--accent-bright)] bg-[var(--bg-canvas)]/85 text-[var(--accent-bright)] hover:bg-[var(--accent)] hover:text-[var(--bg-canvas)]"
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Right: Active Hotspot Detail + Pin List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-[18px] font-semibold text-[var(--text-primary)]">
                {plate[lang].title}
              </h3>
              <p className="text-[12px] text-[var(--text-muted)]">{plate[lang].subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(plate.relatedNodeId);
              }}
              className="tactile-press shrink-0 cursor-pointer font-mono-num text-[10.5px] text-[var(--accent-bright)] hover:underline"
            >
              {lang === "ka" ? "ატლასში →" : "Atlas →"}
            </button>
          </div>

          <article
            key={`${plate.id}-${spot.id}`}
            className="editorial-enter rounded-[6px] border border-[var(--accent)]/40 bg-[var(--bg-canvas)] p-4"
          >
            <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
              {lang === "ka" ? `წერტილი ${spotIdx + 1} / 4` : `POINT ${spotIdx + 1} / 4`}
            </div>
            <h4 className="font-display mt-1 text-[17px] font-semibold text-[var(--text-primary)]">
              {spot[lang].label}
            </h4>
            <p className="mt-1.5 text-[13px] leading-[1.64] text-[var(--text-primary)]">
              {spot[lang].detail}
            </p>
          </article>

          <div className="grid grid-cols-2 gap-1.5">
            {plate.hotspots.map((h, idx) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setSpotIdx(idx)}
                className={`tactile-press cursor-pointer truncate rounded-[5px] border px-2.5 py-1.5 text-left text-[11.5px] ${
                  idx === spotIdx
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]"
                }`}
              >
                <span className="font-mono-num mr-1 text-[10px] text-[var(--accent-bright)]">
                  0{idx + 1}
                </span>
                {h[lang].label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

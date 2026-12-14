"use client";

import React, { useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

type SymbolCategory = "all" | "pigment" | "gesture" | "symbol";

interface SacredSymbol {
  id: string;
  category: Exclude<SymbolCategory, "all">;
  swatch: string;
  glyph: string;
  ka: { name: string; origin: string; meaning: string };
  en: { name: string; origin: string; meaning: string };
}

const SYMBOLS: SacredSymbol[] = [
  {
    id: "gold",
    category: "pigment",
    swatch: "#E8BE67",
    glyph: "ΦΩΣ",
    ka: {
      name: "ოქროს ფონი (შეუქმნელი ნათელი)",
      origin: "იოანე 1:5 · ფერისცვალება თაბორზე",
      meaning: "ხატზე ოქრო სიმდიდრეს არ ნიშნავს — ეს არის მარადიული სინათლე, სადაც ჩრდილი და დრო აღარ არსებობს.",
    },
    en: {
      name: "Gold Leaf (Uncreated Light)",
      origin: "John 1:5 · Transfiguration on Mount Tabor",
      meaning: "Gold in iconography never denotes wealth—it signifies eternal light where shadows and decay cease.",
    },
  },
  {
    id: "cinnabar",
    category: "pigment",
    swatch: "#EB6F5B",
    glyph: "ΖΩΗ",
    ka: {
      name: "სინგური / კინოვარის წითელი",
      origin: "ძველი ქართული ხელნაწერების საზედაო მელანი",
      meaning: "სიცოცხლის, მოწამეობისა და ადამიანური ბუნების ფერი; წმინდა მამების სამოსსა და ოთხთავების სათაურებში.",
    },
    en: {
      name: "Cinnabar / Georgian Singuri Red",
      origin: "Illuminated Georgian manuscript rubrication",
      meaning: "Color of life, martyrdom, and incarnate humanity—used for royal garments and sacred headings.",
    },
  },
  {
    id: "lapis",
    category: "pigment",
    swatch: "#6BAEF0",
    glyph: "ΟΥΡ",
    ka: {
      name: "ლაზურიტის ლურჯი (ყინწვისის ანგელოზი)",
      origin: "გამოსვლა 24:10 („საფირონის ქვის ფილაქანი“)",
      meaning: "ზეციური საიდუმლოსა და მარადიული სიღრმის ფერი — ქართული ფრესკის უმაღლესი პიგმენტი.",
    },
    en: {
      name: "Lapis Lazuli Blue (Kintsvisi Angel)",
      origin: "Exodus 24:10 ('pavement of sapphire stone')",
      meaning: "Color of heavenly mystery and transcendence—most famously preserved in Georgia's Kintsvisi fresco.",
    },
  },
  {
    id: "icxc",
    category: "gesture",
    swatch: "#E8BE67",
    glyph: "IC XC",
    ka: {
      name: "თითების კურთხევის წყობა (IC XC)",
      origin: "ქალკედონის კრება (451 წ.) · ორი ბუნება",
      meaning: "ხატზე ქრისტეს თითები ქმნის ბერძნულ ასოებს IC XC: სამი შეერთებული თითი = სამება, ორი აღმართული = ქრისტეს ორი ბუნება.",
    },
    en: {
      name: "Blessing Finger Gesture (IC XC)",
      origin: "Council of Chalcedon (451 AD)",
      meaning: "Christ's fingers spell the Greek monogram IC XC: three joined fingers signify the Trinity; two upright signify His two natures.",
    },
  },
  {
    id: "nimbus",
    category: "gesture",
    swatch: "#DF977A",
    glyph: "Ὁ ὬΝ",
    ka: {
      name: "ჯვაროვანი შარავანდედი (Ὁ ὬΝ)",
      origin: "გამოსვლა 3:14 („მე ვარ, რომელი ვარ“)",
      meaning: "მხოლოდ ქრისტეს შარავანდედში იწერება სამი ბერძნული ასო Ὁ ὬΝ — ძველი აღთქმის შეუწველი მაყვლის სახელი.",
    },
    en: {
      name: "Cruciform Halo (Ὁ ὬΝ)",
      origin: "Exodus 3:14 ('I AM WHO I AM')",
      meaning: "Exclusively inside Christ's halo appear the Greek letters Ὁ ὬΝ ('The One Who Is') from the Burning Bush.",
    },
  },
  {
    id: "ichthys",
    category: "symbol",
    swatch: "#52CFC2",
    glyph: "ΙΧΘΥΣ",
    ka: {
      name: "იქთუსი — თევზი (I–III სს.)",
      origin: "რომის კატაკომბების საიდუმლო აკროსტიქი",
      meaning: "ΙΧΘΥΣ (თევზი) იშიფრება: Ἰησοῦς Χριστὸς Θεοῦ Υἱὸς Σωτήρ — „იესო ქრისტე, ძე ღვთისა, მაცხოვარი“.",
    },
    en: {
      name: "Ichthys — The Fish (1st–3rd c.)",
      origin: "Secret recognition sign of the Roman catacombs",
      meaning: "Greek acrostic ΙΧΘΥΣ: Iesous Christos Theou Yios Soter ('Jesus Christ, Son of God, Savior').",
    },
  },
  {
    id: "chirho",
    category: "symbol",
    swatch: "#E8BE67",
    glyph: "☧",
    ka: {
      name: "ქი-რო (☧ · ქრისტოგრამა)",
      origin: "IV ს. · ბერძნული Χ და Ρ ასოების გადაკვეთა",
      meaning: "სიტყვა ΧΡΙΣΤΟΣ-ის პირველი ორი ასო — ხშირად გვხვდება ბოლნისის სიონსა და ადრეულ ქართულ სტელებზე.",
    },
    en: {
      name: "Chi-Rho Christogram (☧)",
      origin: "4th c. · Greek letters Chi (X) and Rho (P)",
      meaning: "First two letters of CHRISTOS—carved across early Mediterranean sarcophagi and 5th-c. Georgian stone crosses.",
    },
  },
  {
    id: "peacock",
    category: "symbol",
    swatch: "#52CFC2",
    glyph: "∞",
    ka: {
      name: "ფარშევანგი და ღუზა",
      origin: "ადრექრისტიანული მოზაიკები და ებრაელთა 6:19",
      meaning: "ფარშევანგი უხრწნელობისა და აღდგომის სიმბოლო იყო, ხოლო ღუზა — იმედის („სულის მტკიცე ღუზა“).",
    },
    en: {
      name: "Peacock & Anchor",
      origin: "Early Christian mosaics & Hebrews 6:19",
      meaning: "The peacock symbolized incorruptible resurrection; the anchor symbolized steady hope amid storms.",
    },
  },
];

interface XRayHotspot {
  id: string;
  x: number; // percent
  y: number; // percent
  ka: { label: string; root: string; text: string };
  en: { label: string; root: string; text: string };
}

const KINTSVISI_HOTSPOTS: XRayHotspot[] = [
  {
    id: "halo",
    x: 44,
    y: 34,
    ka: {
      label: "შარავანდედი — სინათლის გვირგვინი",
      root: "იოანე 1:5 · „ნათელი ბნელში ანათებს“",
      text: "ხატზე შარავანდედი ძალაუფლების გვირგვინი კი არ არის, არამედ შინაგანი სინათლის ნიშანია, რომელიც ჩრდილს არ ტოვებს.",
    },
    en: {
      label: "Halo — Crown of Uncreated Light",
      root: "John 1:5 · 'The light shines in the darkness'",
      text: "In iconography, the halo is not a royal crown of power, but inner radiance that casts no shadow.",
    },
  },
  {
    id: "lapis",
    x: 18,
    y: 26,
    ka: {
      label: "ლაზურიტის ლურჯი ფონი",
      root: "გამოსვლა 24:10 · „საფირონის ქვის ფილაქანი“",
      text: "ყინწვისის ფრესკის მთავარი საოცრება: ბუნებრივი ლაზურიტის ქვისგან დამზადებული ლურჯი, რომელიც 800 წელია არ გახუნებულა.",
    },
    en: {
      label: "Lapis Lazuli Deep Blue",
      root: "Exodus 24:10 · 'Pavement of sapphire stone'",
      text: "The miracle of Kintsvisi: crushed natural lapis lazuli pigment symbolizing heavenly depth, still vivid after 800 years.",
    },
  },
  {
    id: "wings",
    x: 68,
    y: 24,
    ka: {
      label: "აღმართული ფრთები",
      root: "ესაია 6 · „მაცნე“ (Angelos)",
      text: "სიტყვა „ანგელოზი“ ბერძნულად „მაცნეს“ ნიშნავს. ფრთები სისწრაფისა და მსუბუქი სიხარულის სიმბოლოა.",
    },
    en: {
      label: "Upraised Wings",
      root: "Isaiah 6 · 'Messenger' (Angelos)",
      text: "The Greek word 'angelos' means messenger; the sweeping wings express swiftness and weightless joy.",
    },
  },
  {
    id: "gesture",
    x: 78,
    y: 56,
    ka: {
      label: "მიმანიშნებელი ხელის ჟესტი",
      root: "მათე 28:6 · „აღდგა, აქ არ არის“",
      text: "მთავარანგელოზი ცარიელი საფლავისკენ მიუთითებს — მთელი კომპოზიცია მშვიდი სიხარულისა და იმედის ამბავს ყვება.",
    },
    en: {
      label: "Pointing Hand Gesture",
      root: "Matthew 28:6 · 'He is not here; he has risen'",
      text: "The archangel points calmly toward the empty tomb, turning the whole fresco into a quiet message of hope.",
    },
  },
];

export function SymbolsFieldGuide() {
  const { lang } = useAtlas();
  const [cat, setCat] = useState<SymbolCategory>("all");
  const [activePinId, setActivePinId] = useState<string>(KINTSVISI_HOTSPOTS[0].id);

  const visible = cat === "all" ? SYMBOLS : SYMBOLS.filter((s) => s.category === cat);
  const activePin =
    KINTSVISI_HOTSPOTS.find((h) => h.id === activePinId) ?? KINTSVISI_HOTSPOTS[0];

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      {/* Interactive Real Fresco X-Ray (Click directly on the 13th-century Kintsvisi Archangel) */}
      <div className="mb-8 border-b border-[var(--border-hairline)] pb-7">
        <div className="mb-4">
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
            {lang === "ka"
              ? "ფრესკის ინტერაქტიული „რენტგენი“ · XIII საუკუნე"
              : "INTERACTIVE FRESCO X-RAY · 13TH CENTURY"}
          </div>
          <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {lang === "ka"
              ? "ყინწვისის მთავარანგელოზი — დააკლიკე წერტილებს ფრესკაზე"
              : "Archangel of Kintsvisi — Click Any Point on the Fresco"}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-[260px_1fr] md:items-start">
          <div className="relative overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
            <img
              src="/plates/kintsvisi-archangel.jpg"
              alt={lang === "ka" ? "ყინწვისის მთავარანგელოზი" : "Archangel of Kintsvisi"}
              className="aspect-[3/4] w-full object-cover object-top"
            />
            {KINTSVISI_HOTSPOTS.map((pin, i) => {
              const selected = pin.id === activePin.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setActivePinId(pin.id)}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  aria-label={pin[lang].label}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border font-mono-num text-[11px] font-semibold shadow-md transition ${
                    selected
                      ? "scale-110 border-white bg-[var(--accent)] text-[#09090B]"
                      : "border-white/75 bg-[#09090B]/75 text-white hover:scale-105 hover:bg-[var(--accent)] hover:text-[#09090B]"
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {KINTSVISI_HOTSPOTS.map((pin, i) => {
                const selected = pin.id === activePin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => setActivePinId(pin.id)}
                    className={`cursor-pointer rounded-[6px] border px-2.5 py-1 text-[12px] transition ${
                      selected
                        ? "border-[var(--border-strong)] bg-[var(--chrome-active-bg)] font-medium text-[var(--chrome-active-ink)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span className="font-mono-num mr-1 text-[10.5px] opacity-75">0{i + 1}</span>
                    {pin[lang].label.split("—")[0].trim()}
                  </button>
                );
              })}
            </div>

            <div key={activePin.id} className="anim-drawer-reveal space-y-2.5 pt-1">
              <div className="font-mono-num text-[11px] font-medium text-[var(--accent-bright)]">
                {activePin[lang].root}
              </div>
              <h3 className="font-display text-[22px] font-semibold text-[var(--text-primary)]">
                {activePin[lang].label}
              </h3>
              <p className="max-w-[56ch] text-[14.5px] leading-[1.72] text-[var(--text-secondary)]">
                {activePin[lang].text}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
            {lang === "ka"
              ? "საველე ცნობარი ტაძრებისა და მუზეუმებისთვის"
              : "FIELD GUIDE FOR CATHEDRALS & MUSEUMS"}
          </div>
          <h2 className="font-display mt-1 text-[26px] font-semibold text-[var(--text-primary)]">
            {lang === "ka"
              ? "ხატის ფერების, ჟესტებისა და სიმბოლოების ლექსიკონი"
              : "Sacred Pigments, Gestures & Early Symbols"}
          </h2>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1">
          {(
            [
              ["all", lang === "ka" ? "ყველა" : "All"],
              ["pigment", lang === "ka" ? "ფერები" : "Pigments"],
              ["gesture", lang === "ka" ? "ჟესტები" : "Gestures"],
              ["symbol", lang === "ka" ? "სიმბოლოები" : "Symbols"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setCat(k)}
              className={[
                "rounded-full px-3 py-1 text-[11.5px] font-medium transition",
                cat === k
                  ? "bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
              ].join(" ")}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((s) => (
          <article
            key={s.id}
            className="flex flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
          >
            <div className="mb-2.5 flex items-center justify-between">
              <span
                className="inline-flex h-8 min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 font-mono-num text-[12px] font-semibold"
                style={{ color: s.swatch }}
              >
                {s.glyph}
              </span>
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: s.swatch }}
              />
            </div>
            <h3 className="text-[13.5px] font-semibold text-[var(--text-primary)]">
              {s[lang].name}
            </h3>
            <div className="mt-0.5 font-mono-num text-[10px] text-[var(--text-muted)]">
              {s[lang].origin}
            </div>
            <p className="mt-2 text-[12px] leading-relaxed text-[var(--text-secondary)]">
              {s[lang].meaning}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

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

export function SymbolsFieldGuide() {
  const { lang } = useAtlas();
  const [cat, setCat] = useState<SymbolCategory>("all");

  const visible = cat === "all" ? SYMBOLS : SYMBOLS.filter((s) => s.category === cat);

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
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

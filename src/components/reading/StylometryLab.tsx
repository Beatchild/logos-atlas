"use client";

import React, { useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

interface StylometryPair {
  id: string;
  ka: {
    label: string;
    aName: string;
    bName: string;
    insight: string;
    aWords: string[];
    bWords: string[];
  };
  en: {
    label: string;
    aName: string;
    bName: string;
    insight: string;
    aWords: string[];
    bWords: string[];
  };
  metrics: Array<{
    ka: string;
    en: string;
    a: number;
    b: number;
  }>;
}

const PAIRS: StylometryPair[] = [
  {
    id: "paul-john",
    ka: {
      label: "პავლე მოციქული vs იოანე მახარებელი",
      aName: "პავლე",
      bName: "იოანე",
      insight: "პავლე წერს სწრაფი, დინამიკური იურიდიული და ფილოსოფიური არგუმენტებით (დიალექტიკა); იოანე კი იყენებს მცირე, მარტივ სიტყვებს („ნათელი“, „სიცოცხლე“, „სიყვარული“), რომლებიც სპირალურად ღრმავდება.",
      aWords: ["მადლი (Charis)", "თავისუფლება", "რწმენა", "სხეული", "ლოგიკური ხიდები"],
      bWords: ["ნათელი (Phos)", "სიტყვა (Logos)", "სიცოცხლე", "დარჩენა", "სპირალური რიტმი"],
    },
    en: {
      label: "Apostle Paul vs. Gospel of John",
      aName: "Paul",
      bName: "John",
      insight: "Paul writes in rapid, dialectical cascades of legal and rhetorical argument; John uses a spare vocabulary ('light', 'life', 'abide') spiraling deeper with every repetition.",
      aWords: ["Grace (Charis)", "Freedom", "Faith", "Body", "Dialectical chains"],
      bWords: ["Light (Phos)", "Logos", "Life", "Abide", "Spiral cadence"],
    },
    metrics: [
      { ka: "ლექსიკური მრავალფეროვნება", en: "Lexical Variety", a: 88, b: 46 },
      { ka: "სიმბოლურ-მეტაფორული სიმკვრივე", en: "Symbolic Density", a: 54, b: 95 },
      { ka: "არგუმენტაციული წინადადების სიგრძე", en: "Argumentative Cadence", a: 92, b: 42 },
      { ka: "მედიტაციური გამეორება", en: "Contemplative Repetition", a: 38, b: 94 },
    ],
  },
  {
    id: "eccl-prov",
    ka: {
      label: "ეკლესიასტე vs იგავნი სოლომონისა",
      aName: "ეკლესიასტე",
      bName: "იგავნი",
      insight: "იგავნი ცხოვრების პრაქტიკულ წესრიგსა და მიზეზ-შედეგობრიობას ასწავლის; ეკლესიასტე კი თამამად უსვამს კითხვას დროს, ბედისწერასა და „ამაოებას“ (Hevel — ორთქლი).",
      aWords: ["ამაოება (Hevel)", "მზის ქვეშ", "დრო და ჟამი", "ქარი", "დაკვირვება"],
      bWords: ["სიბრძნე (Chokhmah)", "გზა", "მშრომელი", "გონიერება", "წესრიგი"],
    },
    en: {
      label: "Ecclesiastes vs. Proverbs",
      aName: "Ecclesiastes",
      bName: "Proverbs",
      insight: "Proverbs maps practical wisdom and cause-and-effect order; Ecclesiastes confronts impermanence, paradox, and 'vapor' (Hevel) with unflinching honesty.",
      aWords: ["Vapor (Hevel)", "Under the sun", "Time & season", "Wind", "Existential gaze"],
      bWords: ["Wisdom (Chokhmah)", "Path", "Diligence", "Discernment", "Order"],
    },
    metrics: [
      { ka: "ეგზისტენციალური კითხვის სიმძაფრე", en: "Existential Questioning", a: 96, b: 34 },
      { ka: "პრაქტიკული აფორიზმები", en: "Practical Aphorisms", a: 58, b: 95 },
      { ka: "დროის ციკლურობა", en: "Cyclical Time Motif", a: 92, b: 28 },
    ],
  },
  {
    id: "petritsi-rustaveli",
    ka: {
      label: "იოანე პეტრიწი vs შოთა რუსთაველი (გელათის ეპოქა)",
      aName: "პეტრიწი",
      bName: "რუსთაველი",
      insight: "ერთი და იგივე XII საუკუნის ქართული ფილოსოფიური სამყარო: პეტრიწმა შექმნა მკაცრი ნეოპლატონური ტერმინოლოგია, რუსთაველმა კი იგი 16-მარცვლიან შაირში აამღერა.",
      aWords: ["პირველი ერთი", "მიზეზი", "გონება", "ზესთამყოფი", "სილოგიზმი"],
      bWords: ["მიჯნურობა", "მზე", "დივანოსი (დიონისე)", "თავისუფლება", "შაირი"],
    },
    en: {
      label: "Ioane Petritsi vs. Shota Rustaveli (Gelati Era)",
      aName: "Petritsi",
      bName: "Rustaveli",
      insight: "Two halves of Georgia's 12th-century Golden Age: Petritsi forged technical Neoplatonic Georgian prose; Rustaveli sang that same cosmology in 16-syllable verse.",
      aWords: ["The First One", "First Cause", "Intellect", "Super-essential", "Commentary"],
      bWords: ["Love (Mijnuroba)", "Sun", "Wise Divnos", "Friendship", "16-Syllable Shairi"],
    },
    metrics: [
      { ka: "ტერმინოლოგიური სიმკაცრე", en: "Terminological Precision", a: 97, b: 64 },
      { ka: "პოეტური მეტაფორა და რიტმი", en: "Poetic Meter & Imagery", a: 45, b: 98 },
      { ka: "არეოპაგიტული და ბიბლიური ექო", en: "Dionysian & Biblical Echo", a: 92, b: 86 },
    ],
  },
];

export function StylometryLab() {
  const { lang } = useAtlas();
  const [pairId, setPairId] = useState<string>(PAIRS[0].id);

  const pair = PAIRS.find((p) => p.id === pairId) ?? PAIRS[0];
  const loc = pair[lang];

  return (
    <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
            {lang === "ka" ? "სტატისტიკური სტილომეტრია · ავტორთა ხელწერა" : "COMPARATIVE STYLOMETRY · LITERARY DNA"}
          </div>
          <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
            {lang === "ka"
              ? "როგორ განსხვავდება ავტორთა რიტმი და მეტაფორა"
              : "Comparing Authors' Rhythm, Vocabulary & Metaphor"}
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PAIRS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPairId(p.id)}
              className={[
                "cursor-pointer rounded-[6px] border px-3 py-1.5 text-[11.5px] font-medium transition",
                p.id === pair.id
                  ? "border-[var(--border-strong)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
              ].join(" ")}
            >
              {p[lang].aName} vs {p[lang].bName}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">{loc.insight}</p>

      <div className="space-y-3.5">
        {pair.metrics.map((m, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium text-[var(--text-primary)]">{m[lang]}</span>
              <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                {loc.aName} {m.a}% · {loc.bName} {m.b}%
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-2 overflow-hidden rounded bg-[var(--bg-elevated)]">
                <div className="h-full bg-[var(--era-patristic)]" style={{ width: `${m.a}%` }} />
              </div>
              <div className="h-2 overflow-hidden rounded bg-[var(--bg-elevated)]">
                <div className="h-full bg-[var(--accent)]" style={{ width: `${m.b}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-3 border-t border-[var(--border-hairline)] pt-4 sm:grid-cols-2">
        <div>
          <div className="font-mono-num mb-1.5 text-[10px] tracking-[0.08em] text-[var(--era-patristic)] uppercase">
            {loc.aName}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {loc.aWords.map((w) => (
              <span
                key={w}
                className="rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[11.5px] text-[var(--text-primary)]"
              >
                {w}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="font-mono-num mb-1.5 text-[10px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {loc.bName}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {loc.bWords.map((w) => (
              <span
                key={w}
                className="rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[11.5px] text-[var(--text-primary)]"
              >
                {w}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

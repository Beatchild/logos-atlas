"use client";

import React, { useState } from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import { useAtlas } from "@/state/AtlasContext";

interface LexicalToken {
  id: string;
  script: string;
  translit: string;
  language: string;
  refCode: string;
  morphology: { ka: string; en: string };
  meaning: { ka: string; en: string };
  shift: { ka: string; en: string };
  relatedNodes: string[];
}

const LEXICAL_TOKENS: LexicalToken[] = [
  {
    id: "bereshit",
    script: "בְּרֵאשִׁית",
    translit: "Bə-rēšîṯ",
    language: "Biblical Hebrew",
    refCode: "Strong's H7225 · Gen 1:1",
    morphology: { ka: "წინდებული ბე- + არსებითი სახელი (მდედრ. მხოლ.) — „დასაბამად“", en: "Preposition bə- + feminine singular noun — 'In the beginning'" },
    meaning: { ka: "არა მხოლოდ ქრონოლოგიური „პირველი წამი“, არამედ არსობრივი საფუძველი და პირველსაწყისი (LXX: Ἐν ἀρχῇ · ძვ. ქართ. დასაბამად).", en: "Not merely a chronological first tick, but foundational principle and origin (LXX: En arche)." },
    shift: { ka: "იოანე 1:1-ში ზუსტად ეს ფორმულა ბრუნდება, ოღონდ ზმნა „შექმნა“-ს ნაცვლად ჩნდება „იყო“ (ἦν).", en: "John 1:1 echoes this exact opening while replacing 'created' with the eternal imperfect 'was' (en)." },
    relatedNodes: ["gen-1", "john-1", "basil-great"],
  },
  {
    id: "logos",
    script: "Λόγος",
    translit: "Lógos",
    language: "Koine / Classical Greek",
    refCode: "LSJ / Strong's G3056 · John 1:1",
    morphology: { ka: "არსებითი სახელი (მამრ. სახელ.) · ზმნიდან λέγω (შეკრება, თქმა, აზრი)", en: "Masculine nominative noun from légō ('to gather, speak, reason')" },
    meaning: { ka: "ერთდროულად ნიშნავს სიტყვას, გონებას, კოსმიურ წესრიგსა და მათემატიკურ პროპორციას — ერთი ქართული ან ინგლისური სიტყვა მას სრულად ვერ იტევს.", en: "Simultaneously means Word, Reason, cosmic order, and proportion — no single English word captures its full range." },
    shift: { ka: "ჰერაკლიტეს კოსმიური კანონიდან იოანეს პიროვნულ განკაცებამდე, მაქსიმეს ლოგოებამდე და ჰაიდეგერის „შეკრებამდე“.", en: "Travels from Heraclitus's cosmic law to John's Incarnate Person, Maximus's logoi, and Heidegger's gathering of Being." },
    relatedNodes: ["heraclitus", "john-1", "maximus", "heidegger"],
  },
  {
    id: "hypostasis",
    script: "Ὑπόστασις",
    translit: "Hypóstasis",
    language: "Koine Greek",
    refCode: "LSJ / Strong's G5287 · Heb 1:3",
    morphology: { ka: "ὑπό (ქვეშ) + ἵστημι (დგომა) — „საფუძველი, რეალური არსებობა“", en: "hypó (under) + hístēmi (to stand) — 'foundation, concrete reality'" },
    meaning: { ka: "თავდაპირველად ნიშნავდა უბრალოდ „ნივთიერ საფუძველს“; კაპადოკიელმა მამებმა (IV ს.) იგი გაამიჯნეს „არსისგან“ (Ousia) და აქციეს განუმეორებელი „პიროვნების“ ცნებად.", en: "Originally meant 'sediment' or 'substance'; the 4th-c. Cappadocian Fathers separated it from Ousia to forge the modern concept of the unique Person." },
    shift: { ka: "დღევანდელი ადამიანის უფლებებისა და პიროვნების ხელშეუხებლობის ფილოსოფიური საფუძველი.", en: "Became the philosophical bedrock of human personhood, dignity, and unrepeatable freedom." },
    relatedNodes: ["hebrews", "basil-great", "gregory-nyssa", "turing"],
  },
  {
    id: "agape",
    script: "Ἀγάπη",
    translit: "Agápē",
    language: "Koine Greek",
    refCode: "Strong's G26 · 1 Cor 13",
    morphology: { ka: "არსებითი სახელი (მდედრ. მხოლ.) — უანგარო, თვითგამცემი სიყვარული", en: "Feminine singular noun — uncalculating, self-giving love" },
    meaning: { ka: "სეპტუაგინტამდე იშვიათი სიტყვა იყო; ახალმა აღთქმამ იგი აირჩია, რათა გაემიჯნა ფლობის სურვილისგან (Eros) და აღენიშნა თავისუფალი, მზრუნველი სიყვარული.", en: "Rare before the Septuagint; chosen by the New Testament to distinguish self-giving care from possessive desire." },
    shift: { ka: "1 კორ. 13-დან კირკეგორის „სიყვარულის საქმენამდე“ და ლევინასის ასიმეტრიულ პასუხისმგებლობამდე.", en: "Flows from 1 Cor 13 into Kierkegaard's Works of Love and Levinas's asymmetric ethics." },
    relatedNodes: ["corinthians-13", "maximus", "kierkegaard", "levinas"],
  },
  {
    id: "tsutisopeli",
    script: "წუთისოფელი · הֶבֶל",
    translit: "Tsutisopeli / Hevel",
    language: "Classical Georgian ↔ Hebrew",
    refCode: "TITUS / Strong's H1892 · Eccl 1:2",
    morphology: { ka: "კომპოზიტი: წუთი + სოფელი („ერთი წუთის სამყარო“) ↔ ებრ. ჰეველ („ორთქლი, სუნთქვა“)", en: "Georgian compound: tsuti (minute) + sopeli (world) ↔ Hebrew hevel ('vapor, breath')" },
    meaning: { ka: "ეკლესიასტეს „ამაოება“ სინამდვილეში ნიშნავს არა „უაზრობას“, არამედ წამიერებას — რასაც ძველი ქართული „წუთისოფელი“ გენიალური სიზუსტით გამოხატავს.", en: "Ecclesiastes's hevel means fleeting mist rather than cynicism — captured with poetic genius by Georgian tsutisopeli ('minute-world')." },
    shift: { ka: "ეკლესიასტედან შოთა რუსთაველის „ვეფხისტყაოსნამდე“ და ბლეზ პასკალის „აზრებამდე“.", en: "Resonates from Ecclesiastes straight into Rustaveli's Vepkhistqaosani and Pascal's Pensées." },
    relatedNodes: ["ecclesiastes", "rustaveli", "pascal"],
  },
];

export function LexicalWordInspector() {
  const { lang, setLens, selectNode } = useAtlas();
  const [selectedId, setSelectedId] = useState<string>(LEXICAL_TOKENS[1].id);

  const token = LEXICAL_TOKENS.find((t) => t.id === selectedId) ?? LEXICAL_TOKENS[0];

  return (
    <section className="rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
          {lang === "ka"
            ? "PERSEUS / SCAIFE ლექსიკური ლაბორატორია · ორიგინალი სიტყვების მორფოლოგია"
            : "PERSEUS / SCAIFE LEXICAL INSPECTOR · ORIGINAL WORD MORPHOLOGY"}
        </div>
        <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "დააჭირე ორიგინალ სიტყვას — გახსენი ფესვი და აზრობრივი ნახტომი"
            : "Click an Original Term — Inspect Root, Morphology & Semantic Shift"}
        </h2>
      </div>

      {/* Clickable Original Script Tokens */}
      <div className="mb-4 flex flex-wrap gap-2">
        {LEXICAL_TOKENS.map((t) => {
          const active = t.id === token.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedId(t.id)}
              className={[
                "cursor-pointer rounded-[6px] border px-3.5 py-2 text-left transition",
                active
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--border-hover)]",
              ].join(" ")}
            >
              <div className="font-serif-ed text-[16px] font-semibold">{t.script}</div>
              <div className="font-mono-num text-[10px] text-[var(--text-muted)]">{t.translit}</div>
            </button>
          );
        })}
      </div>

      {/* Lexical Analysis Card */}
      <div
        key={token.id}
        className="anim-drawer-reveal rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 md:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
          <div>
            <span className="font-serif-ed text-[22px] font-semibold text-[var(--accent-bright)]">
              {token.script}
            </span>{" "}
            <span className="font-mono-num text-[12px] text-[var(--text-muted)]">
              ({token.translit})
            </span>
          </div>
          <span className="font-mono-num rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10.5px] text-[var(--text-secondary)]">
            {token.language} · {token.refCode}
          </span>
        </div>

        <div className="mt-3 grid gap-4 md:grid-cols-3">
          <div>
            <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
              {lang === "ka" ? "მორფოლოგია" : "MORPHOLOGY"}
            </div>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-primary)]">
              {token.morphology[lang]}
            </p>
          </div>
          <div>
            <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
              {lang === "ka" ? "ორიგინალი აზრი" : "CORE MEANING"}
            </div>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-primary)]">
              {token.meaning[lang]}
            </p>
          </div>
          <div>
            <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
              {lang === "ka" ? "ისტორიული ტრანსფორმაცია" : "SEMANTIC SHIFT"}
            </div>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
              {token.shift[lang]}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[var(--border-hairline)] pt-3">
          <span className="font-mono-num text-[10px] text-[var(--text-muted)] uppercase">
            {lang === "ka" ? "ატლასის კვანძები:" : "ATLAS NODES:"}
          </span>
          {token.relatedNodes.map((nid) => {
            const n = NODE_BY_ID[nid];
            if (!n) return null;
            return (
              <button
                key={nid}
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(nid);
                }}
                className="cursor-pointer rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--text-primary)] hover:border-[var(--accent-border)] hover:text-[var(--accent-bright)]"
              >
                {n[lang].shortName} →
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

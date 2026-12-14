"use client";

import React, { useState } from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import { useAtlas } from "@/state/AtlasContext";

interface RiverMilestone {
  id: string;
  year: string;
  x: number;
  y: number;
  branch: "trunk" | "oriental" | "orthodox" | "catholic" | "protestant";
  linkedNodes: string[];
  ka: {
    title: string;
    short: string;
    dispute: string;
    outcome: string;
  };
  en: {
    title: string;
    short: string;
    dispute: string;
    outcome: string;
  };
}

const MILESTONES: RiverMilestone[] = [
  {
    id: "apostolic",
    year: "33–100 AD",
    x: 70,
    y: 160,
    branch: "trunk",
    linkedNodes: ["john-1", "paul-romans"],
    ka: {
      title: "მოციქულთა ეკლესია (იერუსალიმი · ანტიოქია · რომი)",
      short: "33 წ. · სათავე",
      dispute: "იერუსალიმის კრება (49 წ.): უნდა გაიარონ თუ არა წარმართებმა ძველი აღთქმის წინადაცვეთა?",
      outcome: "გადაწყდა, რომ სახარება უნივერსალურია ყველა ერისთვის — ქრისტიანობა გლობალურ ცივილიზაციად იქცა.",
    },
    en: {
      title: "Apostolic Church (Jerusalem · Antioch · Rome)",
      short: "33 AD · Origin",
      dispute: "Council of Jerusalem (49 AD): Must Gentile believers keep Mosaic circumcision?",
      outcome: "Affirmed universal access to the Gospel for all nations, launching a global civilization.",
    },
  },
  {
    id: "nicaea",
    year: "325 AD",
    x: 195,
    y: 160,
    branch: "trunk",
    linkedNodes: ["nicaea-325", "athanasius"],
    ka: {
      title: "I მსოფლიო კრება — ნიკეა",
      short: "325 · ნიკეა",
      dispute: "არიოზი ამტკიცებდა, რომ ძე ქმნილებაა („იყო დრო, როცა ის არ იყო“). ათანასე ამტკიცებდა მის სრულ ღვთაებრიობას.",
      outcome: "მიიღეს ტერმინი Homoousios („ერთარსი“) და ნიკეის მრწამსის ბირთვი.",
    },
    en: {
      title: "1st Ecumenical Council — Nicaea",
      short: "325 · Nicaea",
      dispute: "Arius argued the Son was a created being; Athanasius argued only true God can heal and unite humanity.",
      outcome: "Adopted Homoousios ('of one essence') and forged the core Nicene Creed.",
    },
  },
  {
    id: "constantinople",
    year: "381 AD",
    x: 310,
    y: 160,
    branch: "trunk",
    linkedNodes: ["basil-great", "gregory-nazianzus", "gregory-nyssa"],
    ka: {
      title: "II მსოფლიო კრება — კონსტანტინოპოლი",
      short: "381 · სამება",
      dispute: "როგორ არის ღმერთი ერთი არსებით და სამი პიროვნებით (ჰიპოსტასით)?",
      outcome: "კაპადოკიელმა მამებმა დაასრულეს ნიკეა-კონსტანტინოპოლის მრწამსი და „პიროვნების“ ცნება.",
    },
    en: {
      title: "2nd Ecumenical Council — Constantinople",
      short: "381 · Trinity",
      dispute: "How is God one divine Essence yet three distinct Persons (Hypostases), including the Holy Spirit?",
      outcome: "Cappadocian Fathers completed the Nicene-Constantinopolitan Creed and redefined 'personhood'.",
    },
  },
  {
    id: "chalcedon",
    year: "451 AD",
    x: 435,
    y: 160,
    branch: "trunk",
    linkedNodes: ["chalcedon-451", "maximus"],
    ka: {
      title: "IV მსოფლიო კრება — ქალკედონი",
      short: "451 · ქალკედონი",
      dispute: "როგორ ერთიანდება ქრისტეში ღვთაებრივი და ადამიანური? „ორ ბუნებაში“ თუ „ერთ შეერთებულ ბუნებაში“?",
      outcome: "ქალკედონმა დაადგინა „ორი ბუნება შეურევნელად და განუყოფელად“. არაქალკედონური ეკლესიები (კოპტური, სომხური, ეთიოპიური, სირიული) ცალკე შტოდ წავიდა.",
    },
    en: {
      title: "4th Ecumenical Council — Chalcedon",
      short: "451 · Chalcedon",
      dispute: "How do divinity and humanity unite in Christ — 'in two natures' or 'one united nature'?",
      outcome: "Defined two natures 'without confusion, without separation'. Oriental Orthodox churches (Coptic, Armenian, Ethiopian, Syriac) diverged here.",
    },
  },
  {
    id: "oriental",
    year: "451 → 2026",
    x: 610,
    y: 265,
    branch: "oriental",
    linkedNodes: ["chalcedon-451", "athanasius"],
    ka: {
      title: "აღმოსავლური (არაქალკედონური) ეკლესიები",
      short: "კოპტური · სომხური · ეთიოპიური",
      dispute: "მიაფიზიტური ტერმინოლოგია (წმ. კირილე ალექსანდრიელის ფორმულა) — დღეს თეოლოგთა უმრავლესობა მას მეტწილად ენობრივ გაუგებრობად მიიჩნევს.",
      outcome: "შეინარჩუნა უძველესი ეგვიპტური, სირიული, სომხური და ეთიოპიური (ლალიბელა) ლიტურგიული კულტურები.",
    },
    en: {
      title: "Oriental Orthodox Communion",
      short: "Coptic · Armenian · Ethiopian",
      dispute: "Preferred Cyril of Alexandria's 'one incarnate nature' wording—today widely recognized as largely terminological.",
      outcome: "Preserved ancient Coptic, Syriac, Armenian, and Ethiopian (Lalibela) liturgical traditions.",
    },
  },
  {
    id: "nicaea2",
    year: "787 AD",
    x: 540,
    y: 160,
    branch: "trunk",
    linkedNodes: ["john-damascus"],
    ka: {
      title: "VII მსოფლიო კრება — ხატების დაცვა",
      short: "787 · ხატები",
      dispute: "ხატმებრძოლები ამტკიცებდნენ, რომ ღვთის გამოსახვა კერპთაყვანისმცემლობაა. იოანე დამასკელმა დაიცვა მატერიის ღირსება.",
      outcome: "განკაცების გამო მატერია ღვთის გამტარია: პატივი მიეგება პირველსახეს და არა საღებავსა და ხეს.",
    },
    en: {
      title: "7th Ecumenical Council — Defense of Icons",
      short: "787 · Icons",
      dispute: "Iconoclasts banned religious images as idolatry; John of Damascus defended matter through the Incarnation.",
      outcome: "Distinguished veneration (proskynesis) from worship (latreia), liberating Christian sacred art.",
    },
  },
  {
    id: "schism1054",
    year: "1054 AD",
    x: 650,
    y: 160,
    branch: "trunk",
    linkedNodes: ["giorgi-mtatsmindeli", "petritsi", "aquinas"],
    ka: {
      title: "1054 წლის დიდი სქიზმა (აღმოსავლეთი ↔ დასავლეთი)",
      short: "1054 · სქიზმა",
      dispute: "ორი მთავარი კვანძი: 1) Filioque (სულიწმინდა მხოლოდ მამისგან გამოვალს თუ „და ძისგანაც“?); 2) პაპის უნივერსალური იურისდიქცია vs კრებითი სინოდალობა.",
      outcome: "გაიყო აღმოსავლეთის მართლმადიდებლობა (მათ შორის საქართველოს ავტოკეფალური ეკლესია) და რომის კათოლიკური ეკლესია.",
    },
    en: {
      title: "1054 Great Schism (East ↔ West)",
      short: "1054 · Schism",
      dispute: "Two core flashpoints: 1) Filioque clause added to the Creed; 2) Universal Papal jurisdiction vs. conciliar synodality.",
      outcome: "Separated Eastern Orthodoxy (including Georgia's autocephalous Church) and Roman Catholicism.",
    },
  },
  {
    id: "orthodox",
    year: "1054 → 2026",
    x: 840,
    y: 84,
    branch: "orthodox",
    linkedNodes: ["palamas", "petritsi", "arsen-ikaltoeli", "dostoevsky"],
    ka: {
      title: "მართლმადიდებლური ეკლესია (მათ შორის საქართველო)",
      short: "მართლმადიდებლობა",
      dispute: "აქცენტი თეოზისზე (განღმრთობა), აპოფატიკურ მისტიკაზე, ჰესიქაზმსა და ავტოკეფალურ კრებითობაზე.",
      outcome: "ათონის, გელათისა და იყალთოს სკოლები; ბიზანტიურ-ქართული პოლიფონია და ხატწერა.",
    },
    en: {
      title: "Eastern Orthodoxy (incl. Georgian Autocephaly)",
      short: "Eastern Orthodox",
      dispute: "Emphasizes Theosis (deification), apophatic theology, Hesychasm, and conciliar autocephaly.",
      outcome: "Athos, Gelati & Ikalto academies; Georgian polyphony, Byzantine chant, and iconography.",
    },
  },
  {
    id: "catholic",
    year: "1054 → 2026",
    x: 840,
    y: 162,
    branch: "catholic",
    linkedNodes: ["aquinas", "dante", "pascal", "lemaitre"],
    ka: {
      title: "რომის კათოლიკური ეკლესია",
      short: "კათოლიციზმი",
      dispute: "სქოლასტიკური სინთეზი (აქვინელი), შუა საუკუნეების უნივერსიტეტები, რენესანსის ხელოვნება და ვატიკანის II კრება.",
      outcome: "გლობალური საგანმანათლებლო და სამეცნიერო მემკვიდრეობა (მენდელი, ლემეტრი).",
    },
    en: {
      title: "Roman Catholic Church",
      short: "Roman Catholic",
      dispute: "Scholastic synthesis (Aquinas), medieval universities, Renaissance architecture, and Vatican II.",
      outcome: "Global educational, artistic, and scientific heritage (Mendel, Lemaître).",
    },
  },
  {
    id: "reformation",
    year: "1517 → 2026",
    x: 840,
    y: 235,
    branch: "protestant",
    linkedNodes: ["bach", "kierkegaard", "kepler"],
    ka: {
      title: "1517 რეფორმაცია და პროტესტანტიზმი",
      short: "1517 · რეფორმაცია",
      dispute: "მარტინ ლუთერის 95 თეზისი: Sola Scriptura (მხოლოდ წერილი), Sola Fide (მხოლოდ რწმენით გამართლება) და ბიბლიის თარგმნა ეროვნულ ენებზე.",
      outcome: "წარმოიშვა ლუთერანული, რეფორმირებული, ანგლიკანური და თანამედროვე პროტესტანტული მიმდინარეობები (66 კანონი).",
    },
    en: {
      title: "1517 Reformation & Protestantism",
      short: "1517 · Protestant",
      dispute: "Luther's 95 Theses: Sola Scriptura, justification by faith alone, and vernacular Bible translation.",
      outcome: "Birthed Lutheran, Reformed, Anglican, and modern Protestant traditions (66-book canon).",
    },
  },
];

export function ChurchRiverTree() {
  const { lang, eraColors, setLens, selectNode } = useAtlas();
  const [selectedId, setSelectedId] = useState<string>("schism1054");

  const active = MILESTONES.find((m) => m.id === selectedId) ?? MILESTONES[0];
  const loc = active[lang];

  const branchColor = (b: RiverMilestone["branch"]) => {
    if (b === "trunk") return eraColors.ot;
    if (b === "orthodox") return eraColors.patristic;
    if (b === "catholic") return eraColors.nt;
    if (b === "protestant") return eraColors.modern;
    return eraColors.antiquity;
  };

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
          {lang === "ka"
            ? "33 წელი → 2026 წელი · 7 მსოფლიო კრება და გაყოფები"
            : "33 AD → 2026 AD · 7 ECUMENICAL COUNCILS & BRANCHES"}
        </div>
        <h2 className="font-display mt-1 text-[26px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "„2000 წლის მდინარე“ — მიმდინარეობებისა და კრებების ხე"
            : "The 2,000-Year River — Councils & Christian Traditions"}
        </h2>
        <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "დააჭირე ნებისმიერ კრებას ან გაყოფას — 30 წამში, მარტივი ენით ნახავ, ზუსტად რაზე ვერ შეთანხმდნენ."
            : "Click any council or historical fork to understand in 30 seconds what was actually at stake."}
        </p>
      </div>

      {/* SVG Branching River Diagram */}
      <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
        <svg viewBox="0 0 920 315" className="h-auto min-w-[680px] w-full select-none">
          {/* Main Trunk 33 AD -> 1054 AD */}
          <path
            d="M 70 160 L 650 160"
            fill="none"
            stroke={eraColors.ot}
            strokeWidth="3.5"
            opacity="0.75"
          />
          {/* Chalcedon -> Oriental Orthodox */}
          <path
            d="M 435 160 C 495 160, 515 265, 610 265 L 860 265"
            fill="none"
            stroke={eraColors.antiquity}
            strokeWidth="2.5"
            opacity="0.7"
          />
          {/* 1054 -> Eastern Orthodox */}
          <path
            d="M 650 160 C 710 160, 730 84, 840 84"
            fill="none"
            stroke={eraColors.patristic}
            strokeWidth="3"
            opacity="0.85"
          />
          {/* 1054 -> Roman Catholic */}
          <path
            d="M 650 160 L 840 162"
            fill="none"
            stroke={eraColors.nt}
            strokeWidth="3"
            opacity="0.85"
          />
          {/* Roman Catholic (1517) -> Protestant Reformation */}
          <path
            d="M 745 161 C 775 161, 785 235, 840 235"
            fill="none"
            stroke={eraColors.modern}
            strokeWidth="2.5"
            opacity="0.8"
          />

          {/* Interactive Nodes */}
          {MILESTONES.map((m) => {
            const isSel = m.id === selectedId;
            const col = branchColor(m.branch);
            return (
              <g
                key={m.id}
                onClick={() => setSelectedId(m.id)}
                className="cursor-pointer"
              >
                <circle cx={m.x} cy={m.y} r="18" fill="transparent" />
                {isSel && (
                  <circle
                    cx={m.x}
                    cy={m.y}
                    r="13"
                    fill="none"
                    stroke={col}
                    strokeWidth="1.5"
                  />
                )}
                <circle
                  cx={m.x}
                  cy={m.y}
                  r={isSel ? 7.5 : 5.5}
                  fill={isSel ? col : "var(--bg-surface)"}
                  stroke={col}
                  strokeWidth="2"
                />
                <text
                  x={m.x}
                  y={m.y - 16}
                  textAnchor="middle"
                  fontSize={isSel ? "11.5" : "10.5"}
                  fontWeight={isSel ? "700" : "500"}
                  fontFamily="var(--font-sans)"
                  fill={isSel ? "var(--text-primary)" : "var(--text-secondary)"}
                >
                  {m[lang].short}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Council / Fork 30-Second Plain-Language Card */}
      <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span
              className="font-mono-num text-[11px] font-medium"
              style={{ color: branchColor(active.branch) }}
            >
              {active.year}
            </span>
            <h3 className="font-display text-[23px] font-semibold text-[var(--text-primary)]">
              {loc.title}
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {active.linkedNodes.map((nid) => {
              const node = NODE_BY_ID[nid];
              if (!node) return null;
              return (
                <button
                  key={nid}
                  type="button"
                  onClick={() => {
                    setLens("atlas");
                    selectNode(nid);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11.5px] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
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

        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
            <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--era-nt)] uppercase">
              {lang === "ka" ? "ზუსტად რაზე იყო დავა?" : "WHAT WAS THE CORE DISPUTE?"}
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-primary)]">
              {loc.dispute}
            </p>
          </div>
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
            <div className="font-mono-num text-[10px] tracking-[0.08em] text-[var(--era-antiquity)] uppercase">
              {lang === "ka" ? "შედეგი და მნიშვნელობა" : "OUTCOME & LEGACY"}
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-primary)]">
              {loc.outcome}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

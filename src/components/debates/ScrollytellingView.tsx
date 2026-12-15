"use client";

import React, { useState } from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import { NODE_ARTWORKS } from "@/data/knowledge/node-artworks";
import { polarToXY } from "@/domain/circosLayout";
import { useAtlas } from "@/state/AtlasContext";

interface StoryStep {
  nodeId: string;
  year: string;
  ka: { heading: string; body: string };
  en: { heading: string; body: string };
}

interface VisualStory {
  id: string;
  ka: { title: string; lead: string };
  en: { title: string; lead: string };
  steps: StoryStep[];
}

const STORIES: VisualStory[] = [
  {
    id: "birth-of-person",
    ka: {
      title: "როგორ დაიბადა სიტყვა „პიროვნება“",
      lead: "ანტიკური თეატრის ნიღბიდან (Prosopon) — ადამიანის უფლებებამდე და AI-ს ეპოქამდე.",
    },
    en: {
      title: "How the Concept of 'Person' Was Born",
      lead: "From an ancient theater mask (Prosopon) to human rights and the age of AI.",
    },
    steps: [
      {
        nodeId: "gen-1",
        year: "1400 BC",
        ka: { heading: "1. დაბადება 1:27 — ღვთის ხატება", body: "ძველი აღმოსავლეთის იმპერიებში „ღვთის ხატად“ მხოლოდ ფარაონი ან მეფე ითვლებოდა. დაბადება 1:27-მა დემოკრატიული რევოლუცია მოახდინა: ყოველი ადამიანი — მამაკაცი და ქალი — ღვთის ხატებაა." },
        en: { heading: "1. Genesis 1:27 — Image of God", body: "In ancient empires only kings bore the divine image. Genesis 1:27 democratized royal dignity: every human being — male and female — bears Imago Dei." },
      },
      {
        nodeId: "gregory-nyssa",
        year: "379 AD",
        ka: { heading: "2. კაპადოკიელების ნახტომი — Hypostasis", body: "IV საუკუნეში ბასილი დიდმა და გრიგოლ ნოსელმა გაამიჯნეს ზოგადი „ბუნება“ (Ousia) და უნიკალური „პიროვნება“ (Hypostasis). ამის საფუძველზე ნოსელმა კატეგორიულად დაგმო მონობა." },
        en: { heading: "2. The Cappadocian Leap — Hypostasis", body: "Basil and Gregory of Nyssa separated generic nature (Ousia) from unrepeatable Person (Hypostasis) — and on that basis issued antiquity's boldest condemnation of slavery." },
      },
      {
        nodeId: "levinas",
        year: "1961 AD",
        ka: { heading: "3. ლევინასი — „სხვისი სახე“", body: "XX საუკუნის ტოტალიტარიზმის შემდეგ ემანუელ ლევინასმა აჩვენა, რომ პიროვნება არასოდეს ეტევა სისტემაში: „სხვისი სახე“ უპირობო პასუხისმგებლობისკენ მიხმობს." },
        en: { heading: "3. Levinas — Face of the Other", body: "After 20th-century totalitarianism, Levinas declared that a person can never be reduced to a category: the vulnerable Face commands unconditional care." },
      },
      {
        nodeId: "turing",
        year: "1950–2026",
        ka: { heading: "4. AI-ს ეპოქა — გამოთვლა vs პიროვნება", body: "დღეს, როცა ალგორითმები ადამიანურ ტექსტსა და ხმას აგენერირებენ, კაპადოკიელების 1600-წლიანი კითხვა ისევ ცენტრშია: პიროვნება არ არის გამოთვლა — ის თავისუფლება, სინდისი და სიყვარულია." },
        en: { heading: "4. The Age of AI — Computation vs Person", body: "Today, as machines generate speech and art, the 1,600-year Cappadocian insight returns: personhood is not computation, but uncoerced freedom, conscience, and love." },
      },
    ],
  },
  {
    id: "gelati-second-athens",
    ka: {
      title: "გელათი: მეორე ათენი",
      lead: "როგორ შეხვდა პლატონი, პროკლე და იოანეს სახარება XII საუკუნის საქართველოში.",
    },
    en: {
      title: "Gelati: The Second Athens",
      lead: "How Plato, Proclus, and John's Gospel converged in 12th-century Georgia.",
    },
    steps: [
      {
        nodeId: "proclus",
        year: "460 AD",
        ka: { heading: "1. ათენის აკადემიის ბოლო მწვერვალი", body: "პროკლე დიადოხოსმა ათენში ნეოპლატონიზმი 211 გეომეტრიულ დებულებად ჩამოაყალიბა. 529 წელს აკადემია დაიხურა, მაგრამ მისი ტექსტები ხმელთაშუა ზღვის ბიბლიოთეკებში გადარჩა." },
        en: { heading: "1. Athens's Final Neoplatonic Summit", body: "Proclus formalized Neoplatonism into 211 axiomatic propositions. When Athens's Academy closed in 529 AD, his manuscripts survived across Byzantine libraries." },
      },
      {
        nodeId: "ephrem-mtsire",
        year: "1085 AD",
        ka: { heading: "2. შავი მთის ფილოლოგიური სკოლა", body: "ანტიოქიის მახლობლად ეფრემ მცირემ თარგმნა დიონისე არეოპაგელი და დაამკვიდრა ზუსტი ელინოფილური მეთოდი სქოლიოებითა და ტერმინოლოგიური სიზუსტით." },
        en: { heading: "2. The Black Mountain Philological School", body: "Near Antioch, Ephrem Mtsire translated Pseudo-Dionysius and established critical Georgian translation with marginal scholia." },
      },
      {
        nodeId: "petritsi",
        year: "1120 AD",
        ka: { heading: "3. იოანე პეტრიწი გელათში", body: "გელათის აკადემიაში პეტრიწმა დაწერა მსოფლიოში პირველი სრული შუა საუკუნეების კომენტარი პროკლეზე და შექმნა ქართული მეტაფიზიკური ენა." },
        en: { heading: "3. Ioane Petritsi at Gelati", body: "At Gelati Academy, Petritsi authored the medieval world's earliest complete commentary on Proclus, forging classical Georgian metaphysical terminology." },
      },
      {
        nodeId: "mamardashvili",
        year: "1984 AD",
        ka: { heading: "4. რუსთაველიდან მამარდაშვილამდე", body: "გელათის ფილოსოფიური გახსნილობა ჯერ რუსთაველის „ვეფხისტყაოსანში“ აყვავდა, XX საუკუნეში კი მერაბ მამარდაშვილის უნივერსალურ აზროვნებაში გაგრძელდა." },
        en: { heading: "4. From Rustaveli to Mamardashvili", body: "Gelati's philosophical openness blossomed in Rustaveli's epic and re-emerged eight centuries later in Merab Mamardashvili's universal philosophy." },
      },
    ],
  },
  {
    id: "icon-to-simulacrum",
    ka: {
      title: "ხატიდან სიმულაკრამდე",
      lead: "VIII საუკუნის ხატმებრძოლეობიდან — კინოსა და XXI საუკუნის ციფრულ ეკრანებამდე.",
    },
    en: {
      title: "From Icon to Simulacrum",
      lead: "From 8th-century Byzantine Iconoclasm to poetic cinema and 21st-century digital screens.",
    },
    steps: [
      {
        nodeId: "john-damascus",
        year: "730 AD",
        ka: { heading: "1. იოანე დამასკელი — ხატი როგორც ფანჯარა", body: "ხატმებრძოლეობის კრიზისში დამასკელმა დაადგინა ოქროს წესი: „ხატის პატივი გადადის პირველსახეზე“ — გამოსახულება რეალობის გამტარი ფანჯარაა და არა კერპი." },
        en: { heading: "1. John of Damascus — Icon as Window", body: "During Iconoclasm, Damascus framed a timeless distinction: honor paid to an image passes to its living Prototype — true art opens onto reality." },
      },
      {
        nodeId: "tarkovsky",
        year: "1966 AD",
        ka: { heading: "2. ანდრეი ტარკოვსკი — ხატი კინოში", body: "„ანდრეი რუბლიოვში“ და „სარკეში“ ტარკოვსკიმ XX საუკუნის კამერა ხატმწერის ფუნჯად აქცია — სიჩუმით, დროითა და ბახის მუსიკით." },
        en: { heading: "2. Andrei Tarkovsky — The Icon in Cinema", body: "In Andrei Rublev and Mirror, Tarkovsky turned the movie camera into an iconographer's brush, sculpting time, stillness, and Bach's polyphony." },
      },
      {
        nodeId: "baudrillard",
        year: "1981 AD",
        ka: { heading: "3. ჟან ბოდრიარი — სიმულაკრი და ჰიპერრეალობა", body: "ბოდრიარმა პირდაპირ გაიხსენა VIII საუკუნის ხატმებრძოლეობა და აჩვენა საფრთხე: როცა ეკრანის ასლი წყვეტს კავშირს რეალობასთან, იბადება სიმულაკრი." },
        en: { heading: "3. Jean Baudrillard — Simulacrum & Hyperreality", body: "Returning explicitly to 8th-century Iconoclasm, Baudrillard warned that when screen copies sever their link to reality, the Simulacrum takes over." },
      },
      {
        nodeId: "turing",
        year: "1950–2026",
        ka: { heading: "4. გენერაციული AI — რა არის ნამდვილი?", body: "დღეს, როცა სურათები და ვიდეოები წამებში გენერირდება, დამასკელისა და ბოდრიარის დიალოგი გვასწავლის, როგორ გავარჩიოთ ცოცხალი რეალობა ცარიელი სიმულაციისგან." },
        en: { heading: "4. Generative AI — What Remains Real?", body: "As synthetic images flood every feed, the dialogue between Damascus and Baudrillard teaches us how to distinguish living presence from hollow simulation." },
      },
    ],
  },
];

export function ScrollytellingView() {
  const { lang, eraColors, setLens, selectNode } = useAtlas();
  const [storyIdx, setStoryIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);

  const story = STORIES[storyIdx];
  const activeStep = story.steps[stepIdx] ?? story.steps[0];
  const CX = 150;
  const CY = 150;
  const R = 104;

  return (
    <div className="space-y-5">
      {/* Story Picker */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {STORIES.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => {
                setStoryIdx(idx);
                setStepIdx(0);
              }}
              className={`cursor-pointer rounded-[6px] border px-3.5 py-1.5 text-[12.5px] font-medium transition ${
                storyIdx === idx
                  ? "border-[var(--border-strong)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)]"
              }`}
            >
              0{idx + 1} · {st[lang].title}
            </button>
          ))}
        </div>
        <span className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
          {lang === "ka" ? "ვიზუალური თხრობა" : "VISUAL ESSAY"}
        </span>
      </div>

      {/* Split Narrative + Sticky Interactive Diagram */}
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: Interactive Chapter Cards */}
        <div className="space-y-3">
          <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <h2 className="font-display text-[26px] leading-tight font-semibold text-[var(--text-primary)]">
              {story[lang].title}
            </h2>
            <p className="mt-1.5 text-[13.5px] text-[var(--text-secondary)]">{story[lang].lead}</p>
          </div>

          {story.steps.map((st, idx) => {
            const active = idx === stepIdx;
            const node = NODE_BY_ID[st.nodeId];
            return (
              <div
                key={st.nodeId}
                onClick={() => setStepIdx(idx)}
                onMouseEnter={() => setStepIdx(idx)}
                className={`cursor-pointer rounded-[8px] border p-4 transition ${
                  active
                    ? "border-[var(--accent)] bg-[var(--bg-surface)] shadow-[0_6px_20px_rgba(20,19,17,0.06)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] opacity-75 hover:opacity-100"
                }`}
              >
                <div className="flex items-center justify-between font-mono-num text-[10.5px] text-[var(--accent-bright)]">
                  <span>{st.year}</span>
                  {node && <span>{node.geo[lang]}</span>}
                </div>
                <h3 className="font-display mt-1 text-[18px] font-semibold text-[var(--text-primary)]">
                  {st[lang].heading}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.68] text-[var(--text-secondary)]">
                  {st[lang].body}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right: Sticky Live Synced Astrolabe Plate */}
        <div className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5">
            <div className="mb-2 flex items-center justify-between font-mono-num text-[10.5px] text-[var(--text-muted)]">
              <span>
                {lang === "ka" ? "ნაბიჯი" : "STEP"} {stepIdx + 1} / {story.steps.length}
              </span>
              <span>{activeStep.year}</span>
            </div>

            <svg viewBox="0 0 300 300" className="mx-auto h-[290px] w-full max-w-[320px]">
              <circle cx={CX} cy={CY} r={R + 12} fill="none" stroke="var(--ring-guide)" strokeWidth="0.7" />
              <circle cx={CX} cy={CY} r={R} fill="none" stroke="var(--ring-guide)" strokeWidth="1" />
              <circle cx={CX} cy={CY} r={46} fill="none" stroke="var(--ring-guide)" strokeWidth="0.7" strokeDasharray="2 4" className="anim-astrolabe-drift" />

              {/* Progressive Cinnabar Chords up to current step */}
              {story.steps.slice(0, stepIdx).map((st, i) => {
                const degA = -60 + i * 90;
                const degB = -60 + (i + 1) * 90;
                const p1 = polarToXY(CX, CY, R, degA);
                const p2 = polarToXY(CX, CY, R, degB);
                const d = `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${CX} ${CY} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
                return (
                  <path
                    key={`${story.id}-arc-${i}`}
                    d={d}
                    pathLength={1}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth={i === stepIdx - 1 ? 2.6 : 1.5}
                    opacity={i === stepIdx - 1 ? 0.95 : 0.45}
                    className="anim-chord-ink"
                  />
                );
              })}

              {/* Step Nodes */}
              {story.steps.map((st, i) => {
                const deg = -60 + i * 90;
                const pt = polarToXY(CX, CY, R, deg);
                const node = NODE_BY_ID[st.nodeId];
                const isCurrent = i === stepIdx;
                const reached = i <= stepIdx;
                const col = node ? eraColors[node.era] : "var(--accent)";
                return (
                  <g
                    key={st.nodeId}
                    className="cursor-pointer"
                    onClick={() => setStepIdx(i)}
                  >
                    {isCurrent && (
                      <circle cx={pt.x} cy={pt.y} r="10" fill="none" stroke={col} strokeWidth="1.2" opacity="0.75" />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isCurrent ? 6.5 : 4.5}
                      fill={reached ? col : "var(--bg-elevated)"}
                      stroke="var(--bg-surface)"
                      strokeWidth="1.4"
                    />
                    <text
                      x={pt.x}
                      y={pt.y + (pt.y > CY ? 16 : -11)}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight={isCurrent ? "700" : "500"}
                      fill={isCurrent ? "var(--text-primary)" : "var(--text-muted)"}
                      fontFamily="var(--font-sans)"
                    >
                      {node ? node[lang].shortName : st.nodeId}
                    </text>
                  </g>
                );
              })}

              <text x={CX} y={CY + 4} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text-primary)" fontFamily="var(--font-display)">
                {activeStep.year}
              </text>
            </svg>

            {NODE_ARTWORKS[activeStep.nodeId] && (
              <figure className="mt-3 overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                <img
                  src={NODE_ARTWORKS[activeStep.nodeId].src}
                  alt={lang === "ka" ? NODE_ARTWORKS[activeStep.nodeId].titleKa : NODE_ARTWORKS[activeStep.nodeId].titleEn}
                  style={{ objectPosition: NODE_ARTWORKS[activeStep.nodeId].objectPosition ?? "center 24%" }}
                  className="aspect-[16/9] w-full object-cover"
                />
                <figcaption className="px-2.5 py-1.5 text-[10.5px] text-[var(--text-muted)]">
                  {lang === "ka" ? NODE_ARTWORKS[activeStep.nodeId].titleKa : NODE_ARTWORKS[activeStep.nodeId].titleEn}
                </figcaption>
              </figure>
            )}

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
              <div className="flex gap-1.5">
                <button
                  type="button"
                  disabled={stepIdx === 0}
                  onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
                  className="cursor-pointer rounded-[5px] border border-[var(--border-hairline)] px-2.5 py-1 text-[12px] disabled:opacity-35"
                >
                  ←
                </button>
                <button
                  type="button"
                  disabled={stepIdx === story.steps.length - 1}
                  onClick={() => setStepIdx((s) => Math.min(story.steps.length - 1, s + 1))}
                  className="cursor-pointer rounded-[5px] border border-[var(--border-strong)] bg-[var(--chrome-active-bg)] px-3 py-1 text-[12px] text-[var(--chrome-active-ink)] disabled:opacity-35"
                >
                  {lang === "ka" ? "შემდეგი →" : "Next →"}
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLens("atlas");
                  selectNode(activeStep.nodeId);
                }}
                className="cursor-pointer font-mono-num text-[11px] font-medium text-[var(--accent-bright)] hover:underline"
              >
                {lang === "ka" ? "გახსენი ატლასში →" : "Open in Atlas →"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import { useAtlas } from "@/state/AtlasContext";

interface PsychMirror {
  id: string;
  greek: string;
  linkedNodes: string[];
  ka: {
    desertTitle: string;
    desertDesc: string;
    modernTitle: string;
    modernDesc: string;
    practice: string;
  };
  en: {
    desertTitle: string;
    desertDesc: string;
    modernTitle: string;
    modernDesc: string;
    practice: string;
  };
}

const MIRRORS: PsychMirror[] = [
  {
    id: "logismoi",
    greek: "Λογισμοί",
    linkedNodes: ["evagrius", "maximus"],
    ka: {
      desertTitle: "ლოგისმოი (აზრების ანატომია — IV ს.)",
      desertDesc: "ევაგრე პონტოელმა აღწერა 8 საბაზისო აზრი-იმპულსი, რომლებიც ჯერ „შემოთავაზებად“ ჩნდება და მხოლოდ ჩვენი თანხმობის შემდეგ ხდება ვნება.",
      modernTitle: "კოგნიტური დამახინჯებები (CBT · აარონ ბეკი)",
      modernDesc: "თანამედროვე კოგნიტურ-ბიჰევიორული თერაპია ზუსტად იმავეს ასწავლის: ავტომატური აზრი ≠ რეალობა; დაკვირვება აჩერებს რეაქციას.",
      practice: "პრაქტიკა: დაასახელე აზრი გარედან („ეს უბრალოდ აზრია, არა მე“).",
    },
    en: {
      desertTitle: "Logismoi (Anatomy of Thoughts — 4th c.)",
      desertDesc: "Evagrius mapped 8 intrusive thought-patterns: a first suggestion is blameless—only mental assent turns it into compulsion.",
      modernTitle: "Automatic Thoughts & CBT (Aaron Beck)",
      modernDesc: "Cognitive Behavioral Therapy independently rediscovered that observing thoughts as mental events breaks emotional spirals.",
      practice: "Practice: Name the thought as an object rather than identifying with it.",
    },
  },
  {
    id: "acedia",
    greek: "Ἀκηδία",
    linkedNodes: ["evagrius", "pascal", "kierkegaard"],
    ka: {
      desertTitle: "აკედია — „შუადღის დემონი“",
      desertDesc: "შინაგანი სიცარიელე, როცა ვერც ერთ ადგილას ჩერდები, მუდმივად ახალ გასართობს ეძებ და ცხოვრება აზრს კარგავს.",
      modernTitle: "ეგზისტენციალური ვაკუუმი და გადაღლა (ვ. ფრანკლი)",
      modernDesc: "ვიქტორ ფრანკლის „აზრის ვაკუუმი“ და თანამედროვე ციფრული დოპამინური მოუსვენრობა (სქროლვა სიცარიელის დასაფარად).",
      practice: "პრაქტიკა: დარჩი ადგილზე 10 წუთით გაქცევის გარეშე — მოუსვენრობა ნელ-ნელა იშლება.",
    },
    en: {
      desertTitle: "Acedia — 'The Noonday Demon'",
      desertDesc: "Restless listlessness where the mind flees the present moment, craving novelty while losing meaning.",
      modernTitle: "Existential Vacuum & Burnout (Viktor Frankl)",
      modernDesc: "Directly anticipates Frankl's 'Sunday neurosis' and modern compulsive scrolling to escape silence.",
      practice: "Practice: Stay put for 10 quiet minutes without reaching for distraction.",
    },
  },
  {
    id: "nepsis",
    greek: "Νῆψις",
    linkedNodes: ["evagrius", "palamas", "simone-weil"],
    ka: {
      desertTitle: "ნეფსისი — ფხიზელი ყურადღება",
      desertDesc: "გულის კართან დგომა და თითოეული შემომავალი აზრის მშვიდი, განუსჯელი ამოცნობა.",
      modernTitle: "მეტაკოგნიცია და გააზრებული ყურადღება",
      modernDesc: "ნეირომეცნიერება ადასტურებს, რომ ყურადღების ტრენინგი ამცირებს ამიგდალას რეაქტიულობას და აძლიერებს პრეფრონტალურ კონტროლს.",
      practice: "პრაქტიკა: სიმონა ვეილი — „წმინდა ყურადღება ლოცვის უმაღლესი ფორმაა“.",
    },
    en: {
      desertTitle: "Nepsis — Inner Watchfulness",
      desertDesc: "Standing guard at the doorway of awareness, recognizing impulses calmly before they hijack action.",
      modernTitle: "Metacognitive Awareness & Attention Regulation",
      modernDesc: "Modern neuroscience confirms sustained non-reactive attention calms stress circuits and restores agency.",
      practice: "Practice: Simone Weil — 'Absolutely unmixed attention is prayer.'",
    },
  },
  {
    id: "apatheia",
    greek: "Ἀπάθεια",
    linkedNodes: ["maximus", "gregory-nyssa", "dostoevsky"],
    ka: {
      desertTitle: "აპათეა — არა გულგრილობა, არამედ თავისუფლება",
      desertDesc: "უდაბნოს მამებისთვის აპათეა ემოციების მოკვლა კი არა, შიშისა და ეგოიზმისგან გათავისუფლებაა, რომ ნამდვილი სიყვარული (აგაპე) შეძლო.",
      modernTitle: "ემოციური რეგულაცია და შინაგანი ავტონომია",
      modernDesc: "თანამედროვე ფსიქოლოგიის მიზანიც იგივეა: არა ემოციების დათრგუნვა, არამედ მათი ინტეგრაცია თავისუფალი არჩევანისთვის.",
      practice: "პრაქტიკა: გრიგოლ ნოსელი — „ემოციები ფრთებია, თუ გონება და სიყვარული მართავს მათ“.",
    },
    en: {
      desertTitle: "Apatheia — Freedom, Not Coldness",
      desertDesc: "Never emotional numbness: in Maximus and Evagrius, apatheia is freedom from compulsive fear so genuine love (agape) becomes possible.",
      modernTitle: "Emotional Regulation & Psychological Freedom",
      modernDesc: "Parallels contemporary trauma-informed integration: feeling deeply without being enslaved by reactivity.",
      practice: "Practice: Gregory of Nyssa — emotions become wings when guided by love and clarity.",
    },
  },
];

export function DesertPsychologyBridge() {
  const { lang, eraColors, setLens, selectNode } = useAtlas();

  return (
    <section className="space-y-4">
      <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--era-antiquity)] uppercase">
          {lang === "ka"
            ? "IV–VII სს. უდაბნოს მამები ↔ XXI ს. ფსიქოლოგია"
            : "4TH–7TH C. DESERT FATHERS ↔ 21ST C. PSYCHOLOGY"}
        </div>
        <h2 className="font-display mt-1 text-[26px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "ფსიქოთერაპიაზე 1,500 წლით ადრე აღწერილი ადამიანის გონება"
            : "The Human Mind Mapped 1,500 Years Before Modern Psychotherapy"}
        </h2>
        <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "ეგვიპტისა და სინას უდაბნოს მამებმა (ევაგრე პონტოელი, მაქსიმე აღმსარებელი) შექმნეს აზრების, ყურადღებისა და შინაგანი თავისუფლების ზუსტი ფსიქოლოგიური რუკა."
            : "In the deserts of Egypt and Sinai, early ascetics built a remarkably precise map of intrusive thoughts, burnout, attention, and emotional freedom."}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {MIRRORS.map((m) => {
          const loc = m[lang];
          return (
            <article
              key={m.id}
              className="flex flex-col rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
            >
              <div className="mb-3 flex items-center justify-between border-b border-[var(--border-hairline)] pb-2.5">
                <span className="font-serif-ed text-[18px] font-medium text-[var(--accent-bright)]">
                  {m.greek}
                </span>
                <div className="flex flex-wrap gap-1">
                  {m.linkedNodes.map((nid) => {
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
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[10.5px] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: eraColors[node.era] }}
                        />
                        {node[lang].shortName}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-3">
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                  <div className="font-mono-num text-[10px] tracking-[0.06em] text-[var(--era-ot)] uppercase">
                    {loc.desertTitle}
                  </div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-primary)]">
                    {loc.desertDesc}
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                  <div className="font-mono-num text-[10px] tracking-[0.06em] text-[var(--era-antiquity)] uppercase">
                    {loc.modernTitle}
                  </div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-primary)]">
                    {loc.modernDesc}
                  </p>
                </div>
              </div>

              <div className="mt-3 pt-2 font-mono-num text-[11px] text-[var(--text-secondary)]">
                {loc.practice}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

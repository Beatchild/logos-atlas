"use client";

import React, { useEffect, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import {
  LIVING_PSALTER,
  toAsomtavruli,
  toNuskhuri,
} from "@/data/knowledge/psalter-iconography-scripts";
import { FAITH_AND_SCIENCE_PIONEERS } from "@/data/knowledge/holyland-hours-science";

const DAILY_GEORGIAN_WORDS = [
  {
    word: "სიყუარული",
    ka: "უანგარო ზრუნვა და ერთგულება — სახარებისა და რუსთაველის მთავარი ღერძი.",
    en: "Self-giving love and loyalty—the axis of both the Gospel and Rustaveli.",
    nodeId: "corinthians-13",
  },
  {
    word: "ნათელი",
    ka: "სინათლე, რომელსაც წყვდიადი ვერ იპყრობს (იოანე 1:5).",
    en: "The light that darkness cannot overcome (John 1:5).",
    nodeId: "john-1",
  },
  {
    word: "სიბრძნე",
    ka: "ცოდნისა და თანაგრძნობის ერთიანობა — იგავთა და გელათის აკადემიის იდეალი.",
    en: "Knowledge united with compassion—the ideal of Proverbs and Gelati Academy.",
    nodeId: "proverbs",
  },
  {
    word: "მშჳდობა",
    ka: "შინაგანი სიმშვიდე და შერიგება — არა უბრალოდ ომის არარსებობა, არამედ სისავსე.",
    en: "Inner stillness and reconciliation—wholeness beyond the mere absence of conflict.",
    nodeId: "palamas",
  },
  {
    word: "იმედი",
    ka: "გაბედული ნდობა, რომ სიმართლეს და სიკეთეს საბოლოო სიტყვა ეკუთვნის.",
    en: "Courageous trust that truth and goodness hold the final word.",
    nodeId: "revelation",
  },
  {
    word: "თავისუფლება",
    ka: "ადამიანის უნარი აირჩიოს სიკეთე იძულების გარეშე.",
    en: "The human capacity to choose the good without coercion.",
    nodeId: "gregory-nyssa",
  },
];

interface IdeaJourneyStop {
  nodeId: string;
  year: string;
  ka: { label: string; caption: string };
  en: { label: string; caption: string };
}

interface IdeaJourney {
  id: string;
  ka: { title: string; subtitle: string };
  en: { title: string; subtitle: string };
  stops: IdeaJourneyStop[];
}

export const ANIMATED_IDEA_JOURNEYS: IdeaJourney[] = [
  {
    id: "logos-to-gelati",
    ka: {
      title: "ლოგოსი: დაბადებიდან გელათის აკადემიამდე",
      subtitle: "როგორ იქცა „სიტყვა“ სამყაროს, გონებისა და ქართული ფილოსოფიის ცენტრად",
    },
    en: {
      title: "Logos: From Genesis to Gelati Academy",
      subtitle: "How 'the Word' bridged Hebrew Scripture, Greek reason, and Georgian philosophy",
    },
    stops: [
      {
        nodeId: "gen-1",
        year: "~1400 ძვ.წ.",
        ka: { label: "დაბადება", caption: "„თქვა ღმერთმა: იყავნ ნათელი“ — სამყარო სიტყვითა და აზრით იქმნება." },
        en: { label: "Genesis", caption: "'God said: Let there be light'—creation begins with meaning, not chaos." },
      },
      {
        nodeId: "heraclitus",
        year: "~500 ძვ.წ.",
        ka: { label: "ჰერაკლიტე", caption: "ეფესოელი ფილოსოფოსი სამყაროს ფარულ წესრიგს „ლოგოსს“ უწოდებს." },
        en: { label: "Heraclitus", caption: "In Ephesus, Heraclitus names the hidden rational order of the cosmos 'Logos'." },
      },
      {
        nodeId: "john-1",
        year: "~95 ახ.წ.",
        ka: { label: "იოანე", caption: "„პირველითგან იყო სიტყუაჲ“ — აბსტრაქტული ლოგოსი ცოცხალ პიროვნებად იქცევა." },
        en: { label: "John 1:1", caption: "'In the beginning was the Logos'—cosmic reason becomes a living person." },
      },
      {
        nodeId: "maximus",
        year: "VII ს.",
        ka: { label: "მაქსიმე", caption: "ყოველ ქმნილებას თავისი შინაგანი ლოგოსი აქვს, რომელიც ერთ წყაროში ერთიანდება." },
        en: { label: "Maximus", caption: "Every creature carries its own inner logos, converging in harmony." },
      },
      {
        nodeId: "petritsi",
        year: "XII ს.",
        ka: { label: "პეტრიწი", caption: "გელათის აკადემიაში იოანე პეტრიწი ქართულ ენაზე აერთიანებს პლატონსა და ქრისტიანობას." },
        en: { label: "Petritsi", caption: "At Gelati Academy, Ioane Petritsi synthesizes Neoplatonism and Gospel in Georgian." },
      },
    ],
  },
  {
    id: "book-road",
    ka: {
      title: "წიგნის გზა: იერუსალიმიდან ათონამდე",
      subtitle: "როგორ შეინახა ქართულმა მონასტრებმა უძველესი ბიბლიური ტექსტები",
    },
    en: {
      title: "The Book Corridor: Jerusalem to Mount Athos",
      subtitle: "How Georgian monasteries preserved ancient biblical manuscripts across empires",
    },
    stops: [
      {
        nodeId: "septuagint",
        year: "~250 ძვ.წ.",
        ka: { label: "სეპტუაგინტა", caption: "ალექსანდრიაში ებრაული ბიბლია ბერძნულად ითარგმნება — საერთო ენა მსოფლიოსთვის." },
        en: { label: "Septuagint", caption: "In Alexandria, Hebrew Scripture is translated into Greek for the wider world." },
      },
      {
        nodeId: "st-nino",
        year: "337 წ.",
        ka: { label: "წმ. ნინო", caption: "ქართლის გაქრისტიანება იწყებს ბიბლიის ქართულად თარგმნის ეპოქას." },
        en: { label: "St. Nino", caption: "Kartli's baptism launches the earliest translations of Scripture into Georgian." },
      },
      {
        nodeId: "peter-iberian",
        year: "430 წ.",
        ka: { label: "ბირ ელ-ყუტი", caption: "იერუსალიმთან იწერება უძველესი დათარიღებული ქართული ასომთავრული წარწერა." },
        en: { label: "Bir el-Qutt", caption: "Near Jerusalem, the oldest dated Georgian Asomtavruli mosaic is laid." },
      },
      {
        nodeId: "ioane-zosime",
        year: "X ს.",
        ka: { label: "სინას მთა", caption: "იოანე-ზოსიმე უდაბნოში ქმნის „ქებაჲ და დიდებაჲ ქართულისა ენისაჲ“-ს." },
        en: { label: "Mount Sinai", caption: "Ioane-Zosime composes his Praise of the Georgian Language in the Sinai desert." },
      },
      {
        nodeId: "giorgi-mtatsmindeli",
        year: "XI ს.",
        ka: { label: "ათონი", caption: "გიორგი მთაწმინდელი ბერძნულ დედანთან აჯერებს და სრულყოფს ქართულ სახარებას." },
        en: { label: "Mt. Athos", caption: "Giorgi Mtatsmindeli perfects the Georgian Gospels against Greek manuscripts." },
      },
    ],
  },
  {
    id: "human-dignity",
    ka: {
      title: "ადამიანის ღირსება: ბიბლიიდან ილიამდე",
      subtitle: "როგორ დაიბადა თანასწორობისა და თავისუფლების იდეა",
    },
    en: {
      title: "Human Dignity: From Exodus to Ilia Chavchavadze",
      subtitle: "How the idea of equal dignity and civic conscience evolved across millennia",
    },
    stops: [
      {
        nodeId: "exodus",
        year: "~1250 ძვ.წ.",
        ka: { label: "გამოსვლა", caption: "მონობიდან გათავისუფლება ხდება სამართლისა და სინდისის საფუძველი." },
        en: { label: "Exodus", caption: "Liberation from slavery becomes the foundation of law and empathy." },
      },
      {
        nodeId: "amos",
        year: "~760 ძვ.წ.",
        ka: { label: "ამოსი", caption: "„სამართალი წყალივით იდინოს“ — რიტუალი უსამართლობის გარეშე ფუჭია." },
        en: { label: "Amos", caption: "'Let justice roll down like waters'—ritual without justice is hollow." },
      },
      {
        nodeId: "matthew-sermon",
        year: "~30 ახ.წ.",
        ka: { label: "მთაზე ქადაგება", caption: "ყოველი ადამიანი მოყვასია — ძალადობის წრე პატიებითა და თანაგრძნობით წყდება." },
        en: { label: "Sermon on Mount", caption: "Every person is a neighbor—forgiveness breaks the cycle of retaliation." },
      },
      {
        nodeId: "rustaveli",
        year: "XII ს.",
        ka: { label: "რუსთაველი", caption: "„ლეკვი ლომისა სწორია“ — მეგობრობა და ღირსება კულტურის საზღვრებს სცდება." },
        en: { label: "Rustaveli", caption: "'A lion's cub is equal, male or female'—dignity crosses every border." },
      },
      {
        nodeId: "ilia-chavchavadze",
        year: "XIX ს.",
        ka: { label: "ილია", caption: "ქრისტიანული ეთიკა იქცევა საყოველთაო განათლებად და სამოქალაქო სინდისად." },
        en: { label: "St. Ilia", caption: "Christian ethics becomes public literacy, dignity, and civic courage." },
      },
    ],
  },
  {
    id: "two-books-science",
    ka: {
      title: "ორი წიგნი: რწმენა და თანამედროვე მეცნიერება",
      subtitle: "მეცნიერები, რომლებმაც ბუნების კანონები ლოგოსის წაკითხვად მიიჩნიეს",
    },
    en: {
      title: "Two Books: Faith & Modern Science",
      subtitle: "Pioneers who read mathematics and nature as the Creator's second book",
    },
    stops: [
      {
        nodeId: "basil-great",
        year: "IV ს.",
        ka: { label: "ბასილი დიდი", caption: "„ჰექსაემერონი“ აერთიანებს ანტიკურ ბუნებისმეტყველებასა და შესაქმეს." },
        en: { label: "St. Basil", caption: "His Hexaemeron unites natural observation with the poetry of Genesis." },
      },
      {
        nodeId: "kepler",
        year: "1609 წ.",
        ka: { label: "კეპლერი", caption: "პლანეტათა ორბიტების კანონები — „ღვთის ფიქრების გაყოლა“." },
        en: { label: "Kepler", caption: "Laws of planetary motion—'thinking God's thoughts after Him'." },
      },
      {
        nodeId: "pascal",
        year: "1654 წ.",
        ka: { label: "პასკალი", caption: "ალბათობის თეორიისა და კალკულატორის შემქმნელი წერს „აზრებს“." },
        en: { label: "Pascal", caption: "Pioneer of probability and computing writes the Pensées." },
      },
      {
        nodeId: "mendel",
        year: "1866 წ.",
        ka: { label: "მენდელი", caption: "მონასტრის ბაღში აღმოჩენილი გენეტიკის კანონები." },
        en: { label: "Mendel", caption: "Modern genetics discovered patiently inside an abbey garden." },
      },
      {
        nodeId: "lemaitre",
        year: "1927 წ.",
        ka: { label: "ლემეტრი", caption: "მღვდელი-ასტროფიზიკოსი აყალიბებს „დიდი აფეთქების“ (Big Bang) თეორიას." },
        en: { label: "Lemaître", caption: "Priest-astrophysicist formulates the expanding Big Bang universe." },
      },
    ],
  },
];

/** 1. Daily 3-Minute Discovery Strip (rotates automatically by day of year) */
export function DailyDiscoveryStrip() {
  const { lang, selectNode, setLens } = useAtlas();
  const [dayIndex, setDayIndex] = useState(0);

  useEffect(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
    setDayIndex(dayOfYear);
  }, []);

  const psalm = LIVING_PSALTER[dayIndex % LIVING_PSALTER.length];
  const wordItem = DAILY_GEORGIAN_WORDS[dayIndex % DAILY_GEORGIAN_WORDS.length];
  const pioneer = FAITH_AND_SCIENCE_PIONEERS[dayIndex % FAITH_AND_SCIENCE_PIONEERS.length];

  return (
    <section className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 md:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "დღის 3-წუთიანი აღმოჩენა · ყოველდღიური განახლება"
            : "Daily 3-Minute Discovery · Rotates Every Day"}
        </div>
        <span className="font-mono-num text-[10px] text-[var(--text-muted)]">
          {lang === "ka" ? "ფსალმუნი · ასომთავრული · მეცნიერება" : "Psalm · Asomtavruli · Science"}
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {/* Card 1: Daily Psalm */}
        <article className="tactile-card flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
          <div>
            <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
              {psalm.lxxRef} · {psalm[lang].state}
            </div>
            <p className="font-serif-ed mt-1.5 text-[13px] leading-[1.6] text-[var(--text-primary)]">
              {psalm[lang].verse}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLens("reading")}
            className="tactile-press mt-2.5 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
          >
            {lang === "ka" ? "ფსალმუნთა სარკე →" : "Living Psalter →"}
          </button>
        </article>

        {/* Card 2: Daily Asomtavruli Word */}
        <article className="tactile-card flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
          <div>
            <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
              {lang === "ka" ? "დღის ქართული სიტყვა · V ს." : "Word of the Day · 5th c."}
            </div>
            <div className="mt-1.5 text-[19px] tracking-[0.05em] text-[var(--text-primary)]">
              {toAsomtavruli(wordItem.word)}
            </div>
            <div className="mt-0.5 text-[12px] text-[var(--text-muted)]">
              {toNuskhuri(wordItem.word)} · <strong className="font-medium text-[var(--text-secondary)]">{wordItem.word}</strong>
            </div>
            <p className="mt-1.5 text-[12px] leading-[1.55] text-[var(--text-secondary)]">
              {wordItem[lang]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setLens("atlas");
              selectNode(wordItem.nodeId);
            }}
            className="tactile-press mt-2.5 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
          >
            {lang === "ka" ? "ატლასში →" : "Open in Atlas →"}
          </button>
        </article>

        {/* Card 3: Daily Historical Discovery */}
        <article className="tactile-card flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
          <div>
            <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
              {pioneer.years} · {pioneer[lang].name}
            </div>
            <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-primary)]">
              {pioneer[lang].breakthrough}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setLens("atlas");
              selectNode(pioneer.relatedNodeId);
            }}
            className="tactile-press mt-2.5 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
          >
            {lang === "ka" ? "ატლასში ნახვა →" : "Open in Atlas →"}
          </button>
        </article>
      </div>
    </section>
  );
}

/** 2. Animated Guided Idea-Flow Path Player (SVG stroke-dashoffset + interruptible playback) */
export function AnimatedIdeaJourneyPlayer() {
  const { lang, selectNode, setLens } = useAtlas();
  const [journeyIdx, setJourneyIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const journey = ANIMATED_IDEA_JOURNEYS[journeyIdx] ?? ANIMATED_IDEA_JOURNEYS[0];
  const stop = journey.stops[stepIdx] ?? journey.stops[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= journey.stops.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPlaying, journey.stops.length]);

  const selectJourney = (idx: number) => {
    setIsPlaying(false);
    setJourneyIdx(idx);
    setStepIdx(0);
  };

  const totalStops = journey.stops.length;
  const progressRatio = totalStops > 1 ? stepIdx / (totalStops - 1) : 1;
  const pathLength = 800;

  return (
    <section className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
            {lang === "ka"
              ? "ანიმირებული 1-წუთიანი მარშრუტი · იდეის მოგზაურობა"
              : "Animated 1-Minute Tour · Journey of an Idea"}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {journey[lang].title}
          </h2>
          <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
            {journey[lang].subtitle}
          </p>
        </div>

        {/* Playback Controls */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((prev) => Math.max(0, prev - 1));
            }}
            disabled={stepIdx === 0}
            className="tactile-press cursor-pointer rounded-[5px] border border-[var(--border-hairline)] px-2.5 py-1.5 text-[11.5px] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] disabled:opacity-40"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => {
              if (!isPlaying && stepIdx >= totalStops - 1) {
                setStepIdx(0);
              }
              setIsPlaying((p) => !p);
            }}
            className="tactile-press cursor-pointer rounded-[5px] border border-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)]"
          >
            {isPlaying
              ? lang === "ka"
                ? "პაუზა"
                : "Pause"
              : lang === "ka"
                ? "▶ გაშვება"
                : "▶ Play"}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((prev) => Math.min(totalStops - 1, prev + 1));
            }}
            disabled={stepIdx >= totalStops - 1}
            className="tactile-press cursor-pointer rounded-[5px] border border-[var(--border-hairline)] px-2.5 py-1.5 text-[11.5px] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] disabled:opacity-40"
          >
            →
          </button>
        </div>
      </div>

      {/* 4 Journey Selector Pills */}
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {ANIMATED_IDEA_JOURNEYS.map((j, idx) => {
          const active = idx === journeyIdx;
          return (
            <button
              key={j.id}
              type="button"
              onClick={() => selectJourney(idx)}
              className={`tactile-press cursor-pointer rounded-[5px] border px-2.5 py-1 text-[11.5px] ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-hover)]"
              }`}
            >
              0{idx + 1} · {j[lang].title.split(":")[0]}
            </button>
          );
        })}
      </div>

      {/* Animated SVG Path Ribbon */}
      <div className="mt-5 overflow-x-auto pb-1">
        <svg
          viewBox="0 0 880 112"
          className="h-auto w-full min-w-[620px]"
          role="img"
          aria-label={journey[lang].title}
        >
          {/* Background guide rail */}
          <line
            x1="40"
            y1="44"
            x2="840"
            y2="44"
            stroke="var(--border-hairline)"
            strokeWidth="2"
          />
          {/* Animated brass beam drawn via stroke-dashoffset */}
          <line
            x1="40"
            y1="44"
            x2="840"
            y2="44"
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeDasharray={pathLength}
            strokeDashoffset={pathLength * (1 - progressRatio)}
            style={{ transition: "stroke-dashoffset 420ms var(--ease)" }}
          />

          {journey.stops.map((s, idx) => {
            const x = 40 + (idx * 800) / (totalStops - 1);
            const reached = idx <= stepIdx;
            const current = idx === stepIdx;
            return (
              <g
                key={s.nodeId}
                className="cursor-pointer"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx(idx);
                }}
              >
                {current && (
                  <circle
                    cx={x}
                    cy={44}
                    r={14}
                    fill="var(--accent-soft)"
                    stroke="var(--accent)"
                    strokeWidth="1"
                  />
                )}
                <circle
                  cx={x}
                  cy={44}
                  r={current ? 7 : 5.5}
                  fill={reached ? "var(--accent)" : "var(--bg-elevated)"}
                  stroke={reached ? "var(--accent-bright)" : "var(--border-hover)"}
                  strokeWidth="1.5"
                  style={{ transition: "fill 220ms var(--ease), r 200ms var(--ease)" }}
                />
                <text
                  x={x}
                  y={20}
                  textAnchor="middle"
                  fill={current ? "var(--accent-bright)" : "var(--text-muted)"}
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                >
                  {s.year}
                </text>
                <text
                  x={x}
                  y={76}
                  textAnchor="middle"
                  fill={current ? "var(--text-primary)" : "var(--text-secondary)"}
                  fontSize="12"
                  fontWeight={current ? "600" : "400"}
                >
                  {s[lang].label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Animated Subtitle Caption Box */}
      <div
        key={`${journey.id}-${stepIdx}`}
        className="editorial-enter mt-2 flex flex-col justify-between gap-3 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 md:flex-row md:items-center"
      >
        <div>
          <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
            {stepIdx + 1} / {totalStops} · {stop.year} · {stop[lang].label}
          </div>
          <p className="mt-1 text-[14px] leading-[1.62] text-[var(--text-primary)]">
            {stop[lang].caption}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setLens("atlas");
            selectNode(stop.nodeId);
          }}
          className="tactile-press shrink-0 self-start cursor-pointer rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-num text-[11px] text-[var(--accent-bright)] hover:border-[var(--border-hover)] md:self-center"
        >
          {lang === "ka" ? "ატლასში გახსნა →" : "Open in Atlas →"}
        </button>
      </div>
    </section>
  );
}

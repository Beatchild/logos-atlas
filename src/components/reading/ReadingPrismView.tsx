"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { KNOWLEDGE_GRAPH } from "@/data/knowledge";
import { QuickJumpBar, ScrollProgressHairline } from "@/components/ui/EditorialMotion";
import openBibleSample from "@/data/openbible-sample.json";
import { BIBLE_BOOKS, extractBookCode, normalizeBookCodeInRef } from "@/domain/bibleBooks";
import { normalizeOsisRef } from "@/domain/versification";
import { useAtlas } from "@/state/AtlasContext";
import { EusebianCanons } from "./EusebianCanons";
import { StylometryLab } from "./StylometryLab";
import { LexicalWordInspector } from "./LexicalWordInspector";
import { Bible77PassportsSection } from "@/components/simple/MonumentalExpansionViews";
import { GospelHarmonySection } from "@/components/simple/LivingReferenceViews";
import { ChapterReaderTensionNatureSection } from "@/components/simple/ScriptureEthicsViews";
import { BridgeAndBiblicalRibbonSection } from "@/components/simple/BridgePowerTreasuryViews";
import { JohannineSignsAndIAmSection } from "@/components/simple/JohannineSignsAndIAm";
import { SevenCovenantsSection } from "@/components/simple/CovenantsVirtuesPilgrimageViews";
import { TwelveParablesTwistsSection } from "@/components/simple/MythsColorsParablesViews";
import { LivingPsalterSection } from "@/components/simple/PsalterIconographyScriptsViews";
import { BiblicalGenresGuideSection } from "@/components/simple/GenresArchitectureStatecraftViews";
import { TenBiblicalDialoguesSection } from "@/components/simple/DialoguesAndCompassViews";
import { BiblicalNumbersAndMountainsSection } from "@/components/simple/GeorgiaRegionsNumbersPoetryViews";
import { BibleCrossRefArcVisualizer } from "./BibleCrossRefArcVisualizer";
import { FullBibleReader } from "./FullBibleReader";
import { SanctuaryAndOfflineBar } from "./SanctuaryAndOfflineBar";
const SideBySideBibleStudio = dynamic(
  () => import("./SideBySideBibleStudio").then((m) => m.SideBySideBibleStudio),
  { ssr: false }
);
const BibleConcordanceStudio = dynamic(
  () => import("./BibleConcordanceStudio").then((m) => m.BibleConcordanceStudio),
  { ssr: false }
);
const TrilingualInterlinearLab = dynamic(
  () => import("./TrilingualInterlinearLab").then((m) => m.TrilingualInterlinearLab),
  { ssr: false }
);
const IntertextualityMapView = dynamic(
  () => import("./IntertextualityMapView").then((m) => m.IntertextualityMapView),
  { ssr: false }
);
const PatristicCatenaStudio = dynamic(
  () => import("./PatristicCatenaStudio").then((m) => m.PatristicCatenaStudio),
  { ssr: false }
);
const BiblicalGeographyAtlas = dynamic(
  () => import("./BiblicalGeographyAtlas").then((m) => m.BiblicalGeographyAtlas),
  { ssr: false }
);
import { GeorgianClassicsReader } from "./GeorgianClassicsReader";
import { GeorgianManuscriptsGallery } from "./GeorgianManuscriptsGallery";
import { PrayerHymnTreasuryView } from "./PrayerHymnTreasuryView";
import { PatristicAnthologyView } from "./PatristicAnthologyView";
import { GeorgianThoughtAnthologyView } from "./GeorgianThoughtAnthologyView";

interface CrossRefApiEntry {
  to: string;
  votes: number;
}

interface CrossRefApiResponse {
  query: string;
  canonicalRef: string;
  lxxRef: string;
  mtRef: string;
  canon: number;
  count: number;
  crossReferences: CrossRefApiEntry[];
  dataset?: {
    source: string;
    books: number;
    verses: number;
    crossReferences: number;
  };
}

const QUICK_VERSES = [
  "GEN.1.1",
  "EXO.3.14",
  "PSA.109.1",
  "ISA.53.5",
  "JOB.38.4",
  "MAT.5.3",
  "JHN.1.1",
  "ROM.8.28",
  "1CO.13.1",
  "REV.21.1",
];

// #28 Centuries of Commentators Strip
const CENTURIES_COMMENTATORS: Record<
  string,
  Array<{ authorKa: string; authorEn: string; century: string; ka: string; en: string }>
> = {
  john: [
    { authorKa: "წმ. იოანე ოქროპირი", authorEn: "St. John Chrysostom", century: "IV ს.", ka: "„პირველითგან“ ანგრევს დროის საზღვარს — სიტყვა არასდროს ყოფილა ქმნილება.", en: "'In the beginning' shatters every temporal boundary—the Word was never a creature." },
    { authorKa: "წმ. ავგუსტინე", authorEn: "St. Augustine", century: "V ს.", ka: "„პლატონიკოსებთან ვნახე, რომ პირველად იყო სიტყვა, მაგრამ არსად ეწერა — სიტყვა ხორციელ იქმნა.“", en: "'In the Platonists I read that the Word was in the beginning, but never that the Word became flesh.'" },
    { authorKa: "მაქსიმე აღმსარებელი", authorEn: "Maximus the Confessor", century: "VII ს.", ka: "ყოველი ქმნილების შიდა აზრი (ლოგოსი) ამ ერთ მარადიულ ლოგოსში იყრის თავს.", en: "Every creature's inner meaning (logos) converges into this one eternal Logos." },
    { authorKa: "იოანე პეტრიწი", authorEn: "Ioane Petritsi", century: "XII ს.", ka: "გელათის სკოლაში იოანეს ლოგოსი პროკლეს „პირველი ერთის“ ქრისტიანული გასაღებია.", en: "At Gelati Academy, John's Logos becomes the Christian key interpreting Proclus's One." },
  ],
  default: [
    { authorKa: "წმ. გრიგოლ ნოსელი", authorEn: "St. Gregory of Nyssa", century: "IV ს.", ka: "წმინდა წერილი არ არის გაყინული წესი — იგი ადამიანის უსასრულო სულიერი ზრდის (ეპექტასისის) რუკაა.", en: "Scripture is no static rulebook—it maps humanity's endless growth (epektasis) into mystery." },
    { authorKa: "გიორგი მთაწმინდელი", authorEn: "Giorgi Mtatsmindeli", century: "XI ს.", ka: "ბერძნული დედნის სიზუსტე და ქართული ენის სიღრმე ერთმანეთს აცოცხლებს.", en: "Philological fidelity to the Greek original awakens the full depth of classical Georgian." },
    { authorKa: "ბლეზ პასკალი", authorEn: "Blaise Pascal", century: "XVII ს.", ka: "წმინდა წერილში საკმარისი სინათლეა მათთვის, ვისაც დანახვა სურს, და საკმარისი ჩრდილი — გულგრილთათვის.", en: "Scripture holds enough light for those who wish to see, and enough shadow for those who do not." },
  ],
};

function renderMarkedText(
  text: string,
  onSelectNote: (key: string) => void
): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /<mark\s+data-note=['"]([^'"]+)['"]>([^<]+)<\/mark>/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const noteKey = match[1];
    const label = match[2];
    parts.push(
      <button
        key={`${noteKey}-${idx++}`}
        type="button"
        onClick={() => onSelectNote(noteKey)}
        className="verse-mark mx-0.5 inline font-medium"
      >
        {label}
      </button>
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

export function ReadingPrismView() {
  const { lang, canon, activePassageId, openReadingPassage } = useAtlas();
  const [selectedNoteKey, setSelectedNoteKey] = useState<string | null>(null);
  const [silenceMode, setSilenceMode] = useState<boolean>(false);
  const [prismTab, setPrismTab] = useState<"literal" | "allegorical" | "moral" | "anagogical">(
    "literal"
  );

  const passage =
    KNOWLEDGE_GRAPH.passages.find((p) => p.id === activePassageId) ??
    KNOWLEDGE_GRAPH.passages[0];
  const loc = passage[lang];

  const [activeRef, setActiveRef] = useState<string>(passage.osisRef);
  const [bookInput, setBookInput] = useState<string>("JHN");
  const [chapterInput, setChapterInput] = useState<string>("1");
  const [verseInput, setVerseInput] = useState<string>("1");
  const [crossRefData, setCrossRefData] = useState<CrossRefApiResponse | null>(null);
  const [loadingRefs, setLoadingRefs] = useState<boolean>(false);

  useEffect(() => {
    setActiveRef(passage.osisRef);
    const parts = passage.osisRef.split(".");
    if (parts.length === 3) {
      setBookInput(parts[0]);
      setChapterInput(parts[1]);
      setVerseInput(parts[2]);
    }
  }, [passage.osisRef]);

  useEffect(() => {
    let cancelled = false;
    setLoadingRefs(true);
    const stdRef = normalizeBookCodeInRef(activeRef);
    const mapped = normalizeOsisRef(stdRef, canon);
    const bookCode = extractBookCode(mapped.canonicalRef).replace(/[^A-Z0-9]/g, "");
    const sample = openBibleSample as Record<string, Array<{ to: string; votes: number }>>;

    const mergeAndSet = (shardHits: CrossRefApiEntry[]) => {
      const sampleHits = sample[mapped.canonicalRef] ?? sample[activeRef] ?? sample[mapped.mtRef] ?? [];
      const seen = new Map<string, number>();
      for (const item of shardHits) {
        seen.set(item.to, Math.max(seen.get(item.to) ?? 0, item.votes));
      }
      if (canon === 77 || shardHits.length === 0) {
        for (const item of sampleHits) {
          if (canon === 77 && (item.to.startsWith("WIS.") || item.to.startsWith("SIR.") || item.to.startsWith("1MA."))) {
            seen.set(item.to, Math.max(seen.get(item.to) ?? 0, item.votes));
          } else if (shardHits.length === 0) {
            seen.set(item.to, Math.max(seen.get(item.to) ?? 0, item.votes));
          }
        }
      }
      let targets: CrossRefApiEntry[] = Array.from(seen.entries())
        .map(([to, votes]) => ({ to, votes }))
        .sort((a, b) => b.votes - a.votes);
      if (canon === 66) {
        targets = targets.filter(
          (t) => !t.to.startsWith("WIS.") && !t.to.startsWith("SIR.") && !t.to.startsWith("1MA.")
        );
      }
      if (!cancelled) {
        setCrossRefData({
          query: activeRef,
          canonicalRef: mapped.canonicalRef,
          lxxRef: mapped.lxxRef,
          mtRef: mapped.mtRef,
          canon,
          count: targets.length,
          crossReferences: targets.slice(0, 32),
          dataset: {
            source: "OpenBible.info Full Edge Shards (CC-BY 4.0)",
            books: 66,
            verses: 31102,
            crossReferences: 338733,
          },
        });
        setLoadingRefs(false);
      }
    };

    if (!bookCode) {
      mergeAndSet([]);
      return;
    }

    fetch(`/openbible/${bookCode}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((shard: Record<string, CrossRefApiEntry[]> | null) => {
        const hits = shard?.[mapped.canonicalRef] ?? shard?.[mapped.mtRef] ?? [];
        mergeAndSet(hits);
      })
      .catch(() => mergeAndSet([]));

    return () => {
      cancelled = true;
    };
  }, [activeRef, canon]);

  const noteKeys = Object.keys(loc.notes);
  const activeNoteKey = selectedNoteKey && loc.notes[selectedNoteKey] ? selectedNoteKey : noteKeys[0];
  const mappedRef = normalizeOsisRef(activeRef, canon);

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ch = Math.max(1, Number(chapterInput) || 1);
    const v = Math.max(1, Number(verseInput) || 1);
    setActiveRef(`${bookInput}.${ch}.${v}`);
  };

  const jumpToRef = (ref: string) => {
    const single = ref.split("-")[0];
    setActiveRef(single);
    const parts = single.split(".");
    if (parts.length === 3) {
      setBookInput(parts[0]);
      setChapterInput(parts[1]);
      setVerseInput(parts[2]);
    }
  };

  const scrollRef = useRef<HTMLDivElement | null>(null);

  return (
    <div
      ref={scrollRef}
      className="h-full w-full flex-1 overflow-x-hidden overflow-y-auto px-4 pb-24 md:px-10"
    >
      <ScrollProgressHairline containerRef={scrollRef} />
      <div className="mx-auto w-full max-w-[1060px] min-w-0 space-y-6 pt-6 md:pt-7">
        {/* Cinematic Scripture & Georgian Library Hero */}
        <section className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-[#09090B]">
          <img
            src="/plates/gelati-gospels.jpg"
            alt="12th Century Gelati Illuminated Gospels"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-25"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, #09090B 40%, rgba(9,9,11,0.82) 72%, rgba(9,9,11,0.5) 100%)",
            }}
          />
          <div className="relative z-10 p-6 md:p-7">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#E5A95C]">
              {lang === "ka"
                ? "წმინდა წერილისა და ქართული მწერლობის ბიბლიოთეკა"
                : "LIBRARY OF HOLY SCRIPTURE & GEORGIAN CLASSICS"}
            </div>
            <h1 className="font-display mt-1.5 max-w-2xl text-[26px] leading-[1.12] font-semibold tracking-[-0.02em] text-white md:text-[36px]">
              {lang === "ka"
                ? "სრული ბიბლია, 338,733 კავშირი და ქართული ხელნაწერები"
                : "Complete Bible, 338,733 Cross-Refs & Georgian Manuscripts"}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-zinc-300">
              {lang === "ka"
                ? "დააკლიკე ნებისმიერ მუხლს — ეგრევე ნახავ სხვა წიგნებთან კავშირებს, წმინდა მამების ახსნას, ორიგინალ ბერძნულ/ებრაულ სიტყვებს და შეინახავ PNG ბარათად."
                : "Click any verse to inspect live OpenBible parallels, Patristic commentary, Greek/Hebrew roots, or export a museum PNG card."}
            </p>

            {/* 4-Step Visual "How to Use" Strip */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/[0.1] pt-4 sm:grid-cols-4">
              {(
                [
                  { n: "01", ka: "აირჩიე წიგნი და თავი", en: "Pick any of 66 books" },
                  { n: "02", ka: "დააკლიკე მუხლს — ნახე 338K პარალელი", en: "Click verse for parallels" },
                  { n: "03", ka: "მოძებნე 30,478 მუხლში ან ჩართე აუდიო", en: "Search 30K verses or listen" },
                  { n: "04", ka: "შეინახე სანიშნე ან PNG პოსტერი", en: "Bookmark or export PNG" },
                ] as const
              ).map((step) => (
                <div
                  key={step.n}
                  className="rounded-md border border-white/[0.08] bg-[#111113]/80 px-3 py-2"
                >
                  <span className="font-mono text-[10px] font-semibold text-[#E5A95C]">
                    {step.n}
                  </span>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-zinc-200">
                    {lang === "ka" ? step.ka : step.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <QuickJumpBar
          label={lang === "ka" ? "სარჩევი" : "Jump to"}
          items={[
            { id: "reading-full-bible", label: lang === "ka" ? "ბიბლიის სრული ტექსტი" : "Full Bible Reader" },
            { id: "reading-side-by-side", label: lang === "ka" ? "გვერდიგვერდ შედარება" : "Side-by-Side" },
            { id: "reading-concordance", label: lang === "ka" ? "35.8K კონკორდანსი" : "35.8K Concordance" },
            { id: "reading-interlinear", label: lang === "ka" ? "3-ენოვანი ინტერლინეარი" : "Interlinear (25)" },
            { id: "reading-intertextuality", label: lang === "ka" ? "ძველი → ახალი" : "OT → NT Links" },
            { id: "reading-patristic-catena", label: lang === "ka" ? "პატრისტიკული კატენა" : "Patristic Catena" },
            { id: "reading-biblical-geography", label: lang === "ka" ? "ბიბლიური რუკა" : "Biblical Map" },
            { id: "reading-georgian-classics", label: lang === "ka" ? "ქართული ჰაგიოგრაფია" : "Georgian Classics" },
            { id: "reading-georgian-manuscripts", label: lang === "ka" ? "16 ხელნაწერი" : "16 Manuscripts" },
            { id: "reading-prayer-treasury", label: lang === "ka" ? "ლოცვანი და ჰიმნები" : "Prayer Treasury" },
            { id: "reading-patristic-anthology", label: lang === "ka" ? "პატრისტიკა (60)" : "Patristics (60)" },
            { id: "reading-georgian-thought-50", label: lang === "ka" ? "ქართული აზრი (50)" : "Georgian Thought (50)" },
            { id: "reading-prism-top", label: lang === "ka" ? "პრიზმა და 338K პარალელი" : "Prism & 338K Refs" },
            { id: "reading-arc", label: lang === "ka" ? "338K ცისარტყელის რკალი" : "338K Arc Map" },
            { id: "reading-parables", label: lang === "ka" ? "12 იგავი" : "12 Parables" },
            { id: "reading-dialogues", label: lang === "ka" ? "10 დიალოგი" : "10 Dialogues" },
            { id: "reading-psalter", label: lang === "ka" ? "ფსალმუნთა სარკე" : "Living Psalter" },
            { id: "reading-genres", label: lang === "ka" ? "8 ჟანრი" : "8 Genres" },
            { id: "reading-numbers", label: lang === "ka" ? "რიცხვები და მთები" : "Numbers & Mountains" },
            { id: "reading-books-77", label: lang === "ka" ? "77 წიგნი" : "77 Books" },
          ]}
        />
        {/* Sanctuary Distraction-Free Reader + Offline-First 66-Book PWA Cache Manager (v12.0) */}
        <SanctuaryAndOfflineBar />

        {/* Full Georgian Bible Reader (66 Books · 1,186 Chapters · 30,478 Verses + 338K Cross-Refs) */}
        <FullBibleReader />

        {/* Side-by-Side Parallel Bible Studio + Listen Mode TTS (v8.5) */}
        <SideBySideBibleStudio />

        {/* Full-Text 30,478-Verse Georgian Bible Concordance & Frequency Atlas (v11.0) */}
        <BibleConcordanceStudio />

        {/* 3-Language Biblical Interlinear Laboratory (Hebrew/Greek · Old Georgian · Modern, v14.0) */}
        <TrilingualInterlinearLab />

        {/* Old → New Testament Intertextuality Map (v16.0) */}
        <IntertextualityMapView />

        {/* Patristic Catena — Golden Chain of the Church Fathers (v18.0) */}
        <PatristicCatenaStudio />

        {/* Biblical Historical Geography & Journeys Atlas (v18.5) */}
        <BiblicalGeographyAtlas />

        {/* Georgian Hagiography & Sacred Classics Reader (V-XIII c.) */}
        <GeorgianClassicsReader />

        {/* 8 Historic Georgian Illuminated Gospels & Oshki Bible Gallery */}
        <GeorgianManuscriptsGallery />

        {/* 40 Foundational Christian Prayers & Georgian Hymns Treasury */}
        <PrayerHymnTreasuryView />

        {/* 60 Primary-Source Patristic & Georgian Anthology */}
        <PatristicAnthologyView />

        {/* 50 Primary-Source Georgian Literature & Philosophy Anthology + Silence Timer */}
        <GeorgianThoughtAnthologyView />

        {/* Top Passage Switcher */}
        <div id="reading-prism-top" className="scroll-mt-8 flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
              {lang === "ka"
                ? `თარგმანები · ხიაზმი · 4-შრიანი პრიზმა · ${canon} კანონი`
                : `TRANSLATIONS · CHIASM · 4-FOLD PRISM · ${canon} CANON`}
            </div>
            <h1 className="font-display mt-1 text-[28px] leading-[1.15] font-semibold text-[var(--text-primary)] md:text-[32px]">
              {loc.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSilenceMode((v) => !v)}
              className={`btn-outline h-[30px] px-2.5 font-mono-num text-[11px] ${
                silenceMode
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              {silenceMode
                ? lang === "ka"
                  ? "გამოდი სიჩუმიდან"
                  : "Exit Focus"
                : lang === "ka"
                  ? "სიჩუმის რეჟიმი"
                  : "Focus Mode"}
            </button>
            {KNOWLEDGE_GRAPH.passages.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  openReadingPassage(p.id);
                  setSelectedNoteKey(null);
                }}
                className={`h-[30px] cursor-pointer rounded-[6px] border px-2.5 font-mono-num text-[11px] font-medium transition ${
                  p.id === passage.id
                    ? "border-[var(--chrome-active-bg)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                }`}
              >
                {p.code}
              </button>
            ))}
          </div>
        </div>

        {/* Silence / Focus Mode: Pure High-Typography Reading Space (#80) */}
        {silenceMode ? (
          <article className="mx-auto max-w-[680px] space-y-6 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-8 py-10">
            <div className="font-mono-num text-center text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
              {passage.code} · {lang === "ka" ? "სიჩუმის საკითხავი სივრცე" : "FOCUS READING SPACE"}
            </div>
            <div className="font-serif-ed space-y-5 text-[19px] leading-[1.9] text-[var(--text-primary)]">
              {loc.oldGeorgian.map((line) => (
                <p key={line.v}>
                  <sup className="font-mono-num mr-2 text-[11px] text-[var(--text-muted)]">
                    {line.v}
                  </sup>
                  {renderMarkedText(line.text, (k) => setSelectedNoteKey(k))}
                </p>
              ))}
            </div>
            <div className="border-t border-[var(--border-hairline)] pt-5 font-serif-ed space-y-3 text-[16px] leading-[1.8] text-[var(--text-secondary)]">
              {loc.modern.map((line) => (
                <p key={line.v}>
                  <sup className="font-mono-num mr-2 text-[10.5px] text-[var(--text-muted)]">
                    {line.v}
                  </sup>
                  {renderMarkedText(line.text, (k) => setSelectedNoteKey(k))}
                </p>
              ))}
            </div>
          </article>
        ) : (
        <>
        {/* 3-Column Translation Diff */}
        <div className="grid gap-4 lg:grid-cols-3">
          {(
            [
              [
                lang === "ka" ? "ძველი ქართული (მთაწმინდელის რედაქცია)" : "Old Georgian (11th-c. Athonite)",
                loc.oldGeorgian,
              ],
              [
                lang === "ka" ? "თანამედროვე თარგმანი" : "Modern Translation",
                loc.modern,
              ],
              [
                lang === "ka" ? "ორიგინალი (ბერძნული / ებრაული)" : "Original (Greek / Hebrew)",
                loc.original,
              ],
            ] as const
          ).map(([colTitle, verses], colIdx) => (
            <section
              key={colIdx}
              className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
            >
              <div className="mb-3 border-b border-[var(--border-hairline)] pb-2 font-mono-num text-[10.5px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                {colTitle}
              </div>
              <div className="font-serif-ed space-y-2.5 text-[15px] leading-[1.7] text-[var(--text-primary)]">
                {verses.map((line) => (
                  <p key={line.v}>
                    <sup className="font-mono-num mr-1.5 text-[10.5px] text-[var(--text-muted)]">
                      {line.v}
                    </sup>
                    {renderMarkedText(line.text, (k) => setSelectedNoteKey(k))}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Interactive Lexical Diff Note Bar */}
        {activeNoteKey && loc.notes[activeNoteKey] && (
          <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
                {lang === "ka" ? "ლექსიკური შენიშვნა" : "LEXICAL NOTE"}
              </span>
              <div className="flex flex-wrap gap-1">
                {noteKeys.map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setSelectedNoteKey(k)}
                    className={[
                      "rounded px-2 py-0.5 font-mono-num text-[10.5px] transition",
                      k === activeNoteKey
                        ? "bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                        : "border border-[var(--border-hairline)] text-[var(--text-secondary)]",
                    ].join(" ")}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-[13.5px] leading-relaxed text-[var(--text-primary)]">
              {loc.notes[activeNoteKey]}
            </p>
          </div>
        )}

        {/* Chiasm Mirror & 4-Fold Quadriga Prism */}
        <div className="grid gap-5 lg:grid-cols-2">
          <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div className="mb-1 font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
              {lang === "ka" ? "ლიტერატურული სარკე" : "LITERARY SYMMETRY"}
            </div>
            <h2 className="font-display mb-4 text-[22px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "ხიაზმური სტრუქტურა (A–B–C–B'–A')" : "Chiastic Mirror (A–B–C–B'–A')"}
            </h2>
            <div className="space-y-2">
              {loc.chiasm.map((row, idx) => (
                <div
                  key={idx}
                  style={{ marginLeft: `${row.level * 22}px` }}
                  className={[
                    "flex items-center gap-3 rounded-lg border px-3 py-2 text-[13px]",
                    row.highlight
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]",
                  ].join(" ")}
                >
                  <span className="font-mono-num w-6 shrink-0 font-semibold text-[var(--accent-bright)]">
                    {row.code}
                  </span>
                  <span>{row.label}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div className="mb-1 font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
              {lang === "ka" ? "კითხვის 4-შრიანი პრიზმა (QUADRIGA)" : "4-FOLD READING PRISM (QUADRIGA)"}
            </div>
            <h2 className="font-display mb-4 text-[22px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "ერთი ტექსტი — ოთხი აზრობრივი სიღრმე" : "One Text — Four Layers of Meaning"}
            </h2>

            <div className="mb-4 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {(["literal", "allegorical", "moral", "anagogical"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setPrismTab(k)}
                  className={[
                    "rounded-lg border px-2.5 py-2 text-left text-[11.5px] font-medium transition",
                    prismTab === k
                      ? "border-[var(--chrome-active-bg)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  ].join(" ")}
                >
                  {loc.prism[k].label}
                </button>
              ))}
            </div>

            <p className="font-serif-ed rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-[15px] leading-[1.7] text-[var(--text-primary)]">
              {loc.prism[prismTab].text}
            </p>
          </section>
        </div>

        {/* Biblical Cross-References Explorer */}
        <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
            <div>
              <h2 className="font-display text-[24px] font-semibold text-[var(--text-primary)]">
                {lang === "ka"
                  ? "ბიბლიური მუხლების კავშირები"
                  : "Biblical Cross-References"}
              </h2>
            </div>
            <span className="font-mono-num rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]">
              LXX: {mappedRef.lxxRef} · MT: {mappedRef.mtRef}
            </span>
          </div>

          {/* 66-Book + Chapter + Verse Picker */}
          <form
            onSubmit={handleLookupSubmit}
            className="mt-4 flex flex-wrap items-center gap-2"
          >
            <select
              aria-label={lang === "ka" ? "ბიბლიის წიგნი" : "Bible book"}
              value={bookInput}
              onChange={(e) => setBookInput(e.target.value)}
              className="h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[12.5px] text-[var(--text-primary)]"
            >
              {BIBLE_BOOKS.map((b) => (
                <option key={b.code} value={b.code}>
                  {b[lang]} ({b.code})
                </option>
              ))}
            </select>

            <input
              type="number"
              min={1}
              max={150}
              value={chapterInput}
              onChange={(e) => setChapterInput(e.target.value)}
              aria-label={lang === "ka" ? "თავი" : "Chapter"}
              className="font-mono-num h-9 w-20 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-[12.5px] text-[var(--text-primary)]"
            />
            <span className="text-[var(--text-muted)]">:</span>
            <input
              type="number"
              min={1}
              max={176}
              value={verseInput}
              onChange={(e) => setVerseInput(e.target.value)}
              aria-label={lang === "ka" ? "მუხლი" : "Verse"}
              className="font-mono-num h-9 w-20 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-[12.5px] text-[var(--text-primary)]"
            />
            <button
              type="submit"
              className="h-9 rounded-lg bg-[var(--chrome-active-bg)] px-4 text-[12px] font-medium text-[var(--chrome-active-ink)] transition hover:opacity-90"
            >
              {lang === "ka" ? "მოძებნე პარალელები" : "Find Cross-Refs"}
            </button>
          </form>

          {/* Quick Landmark Verse Pills */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {QUICK_VERSES.map((rv) => (
              <button
                key={rv}
                type="button"
                onClick={() => jumpToRef(rv)}
                className={[
                  "rounded-full border px-2.5 py-0.5 font-mono-num text-[11px] transition",
                  activeRef === rv
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                    : "border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]",
                ].join(" ")}
              >
                {rv}
              </button>
            ))}
          </div>

          {/* Clickable Returned Cross-References */}
          <div className="mt-4 flex flex-wrap gap-2">
            {loadingRefs ? (
              <span className="text-[12.5px] text-[var(--text-muted)]">
                {lang === "ka" ? "პარალელები იტვირთება..." : "Loading real cross-references..."}
              </span>
            ) : crossRefData && crossRefData.crossReferences.length > 0 ? (
              crossRefData.crossReferences.map((cr, idx) => (
                <button
                  key={`${cr.to}-${idx}`}
                  type="button"
                  onClick={() => jumpToRef(cr.to)}
                  title={lang === "ka" ? "დააჭირე ამ მუხლის პარალელების სანახავად" : "Click to explore this verse's cross-references"}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono-num text-[12px] transition hover:border-[var(--accent-border)] hover:bg-[var(--bg-elevated)]"
                >
                  <span className="font-medium text-[var(--text-primary)]">{cr.to}</span>
                  <span className="text-[10.5px] text-[var(--accent-bright)]">+{cr.votes}</span>
                </button>
              ))
            ) : (
              <span className="text-[12.5px] text-[var(--text-muted)]">
                {lang === "ka"
                  ? "ამ მუხლზე პარალელი ვერ მოიძებნა — სცადე სხვა თავი ან მუხლი."
                  : "No cross-references found for this verse — try another chapter or verse."}
              </span>
            )}
          </div>
        </section>

        {/* Centuries of Commentators Strip (#28) */}
        <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <div className="mb-3 font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
            {lang === "ka"
              ? "საუკუნეების კომენტატორების ზოლი (IV–XVII სს.)"
              : "COMMENTATORS ACROSS THE CENTURIES (4TH–17TH C.)"}
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {(CENTURIES_COMMENTATORS[passage.id] ?? CENTURIES_COMMENTATORS.default).map((c, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
              >
                <div className="flex items-center justify-between gap-2 font-mono-num text-[10px]">
                  <span className="font-semibold text-[var(--text-primary)]">
                    {lang === "ka" ? c.authorKa : c.authorEn}
                  </span>
                  <span className="text-[var(--accent-bright)]">{c.century}</span>
                </div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                  {c[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Live Full-Bible Cross-Reference Arc Visualizer (338,733 OpenBible Links) */}
        <div id="reading-arc" className="scroll-mt-8">
          <BibleCrossRefArcVisualizer />
        </div>

        {/* Perseus / Scaife Original Word Morphology Inspector */}
        <LexicalWordInspector />

        {/* Eusebian 4th-Century Canon Tables & 4-Gospel Synoptic Matrix */}
        <EusebianCanons />

        {/* Comparative Stylometry Lab (#20) */}
        <StylometryLab />

        {/* Seven Signs & Seven 'I AM' Sayings of John */}
        <JohannineSignsAndIAmSection />

        {/* Verse-by-Verse Chapter Reader, Tension Layer & Biblical Nature */}
        <ChapterReaderTensionNatureSection />

        {/* Twelve Great Parables & Surprising Plot Twists */}
        <div id="reading-parables" className="scroll-mt-8">
          <TwelveParablesTwistsSection />
        </div>

        {/* Ten Great Dialogues of Scripture */}
        <div id="reading-dialogues" className="scroll-mt-8">
          <TenBiblicalDialoguesSection />
        </div>

        {/* The Living Psalter — 12 Psalms for 12 Human States */}
        <div id="reading-psalter" className="scroll-mt-8">
          <LivingPsalterSection />
        </div>

        {/* How to Read the 8 Literary Genres of the Bible */}
        <div id="reading-genres" className="scroll-mt-8">
          <BiblicalGenresGuideSection />
        </div>

        {/* Biblical Symbolic Numbers & 8 Sacred Mountains */}
        <div id="reading-numbers" className="scroll-mt-8">
          <BiblicalNumbersAndMountainsSection />
        </div>

        {/* The 7 Great Covenants of Scripture */}
        <SevenCovenantsSection />

        {/* Biblical Eras Ribbon (2000 BC - 100 AD) & 400-Year Intertestamental Bridge */}
        <BridgeAndBiblicalRibbonSection />

        {/* Four-Gospel Parallel Harmony Table (20 Events) */}
        <GospelHarmonySection />

        {/* Complete 77-Book Orthodox Septuagint / 66-Book Bible Passports */}
        <div id="reading-books-77" className="scroll-mt-8">
          <Bible77PassportsSection />
        </div>
        </>
        )}
      </div>
    </div>
  );
}

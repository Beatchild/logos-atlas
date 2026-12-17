"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { BIBLE_BOOKS, type BibleBookMeta } from "@/domain/bibleBooks";
import {
  formatDayRangeLabel,
  getBibleReadingPlan365,
} from "@/domain/bibleReadingPlan";
import { downloadVersePosterPng } from "@/domain/versePosterExport";
import { BIBLE_ORIGINAL_LEXICON } from "@/data/knowledge/bible-original-lexicon";
import { BIBLE_66_COMMENTARIES } from "@/data/knowledge/bible-66-commentaries";
import {
  ALL_CHAPTER_COMMENTARIES,
  ALL_VERSE_COMMENTARIES,
} from "@/data/knowledge/bible-verse-commentaries";
import { detectOldGeorgianWordsInChapter } from "@/data/knowledge/old-georgian-glossary";
import {
  BIBLE_LIFE_TOPICS_24,
  type LifeTopicGroup,
} from "@/data/knowledge/bible-life-topics-24";
import {
  GOSPEL_PARABLES_40,
  GOSPEL_MIRACLES_37,
  type MiracleCategory,
} from "@/data/knowledge/gospel-parables-miracles";
import {
  BIBLE_BOOK_PATRISTIC_LINKS,
  DEFAULT_NT_PATRISTIC_NOTES,
  DEFAULT_OT_PATRISTIC_NOTES,
} from "@/data/knowledge/bible-book-patristic-links";
import { useAtlas } from "@/state/AtlasContext";

type BookChaptersMap = Record<string, Record<string, string>>;
type OpenBibleBookMap = Record<string, Array<{ to: string; votes: number }>>;
type CorpusRow = [number, number, number, string]; // [bookIdx, chapter, verse, text]

interface SavedVerseNote {
  ref: string; // e.g. "JHN.1.1"
  bookCode: string;
  chapter: number;
  verse: number;
  bookmarked: boolean;
  note: string;
  excerpt: string;
  updatedAt: number;
}

const NOTES_STORAGE_KEY = "logos-atlas-bible-notes-v1";
const PLAN_STORAGE_KEY = "logos-atlas-bible-plan-v1";

interface QuickBookmark {
  code: string;
  chapter: number;
  ka: string;
  en: string;
}

const QUICK_BOOKMARKS: QuickBookmark[] = [
  { code: "GEN", chapter: 1, ka: "დაბადება 1", en: "Genesis 1" },
  { code: "PSA", chapter: 22, ka: "ფსალმ. 22 (23)", en: "Psalm 23" },
  { code: "ISA", chapter: 53, ka: "ესაია 53", en: "Isaiah 53" },
  { code: "MAT", chapter: 5, ka: "მათე 5", en: "Matthew 5" },
  { code: "JHN", chapter: 1, ka: "იოანე 1", en: "John 1" },
  { code: "1CO", chapter: 13, ka: "1 კორ. 13", en: "1 Cor 13" },
  { code: "REV", chapter: 21, ka: "გამოცხ. 21", en: "Rev 21" },
];

const SUGGESTED_SEARCH_ROOTS = [
  "სიყუარულ",
  "ნათელ",
  "სიტყუა",
  "ჭეშმარიტ",
  "მშჳდობ",
  "სამოთხე",
  "წყალობ",
  "ჯუარ",
];

const BOOKSHELF_GROUPS: Array<{
  id: string;
  ka: string;
  en: string;
  codes: string[];
}> = [
  { id: "pentateuch", ka: "ხუთწიგნეული (5)", en: "Pentateuch (5)", codes: ["GEN", "EXO", "LEV", "NUM", "DEU"] },
  { id: "history", ka: "ისტორიული წიგნები (12)", en: "Historical (12)", codes: ["JOS", "JDG", "RUT", "1SA", "2SA", "1KI", "2KI", "1CH", "2CH", "EZR", "NEH", "EST"] },
  { id: "wisdom", ka: "სიბრძნე და პოეზია (5)", en: "Wisdom & Poetry (5)", codes: ["JOB", "PSA", "PRO", "ECC", "SNG"] },
  { id: "major-prophets", ka: "დიდი წინასწარმეტყველნი (5)", en: "Major Prophets (5)", codes: ["ISA", "JER", "LAM", "EZK", "DAN"] },
  { id: "minor-prophets", ka: "მცირე წინასწარმეტყველნი (12)", en: "Minor Prophets (12)", codes: ["HOS", "JOL", "AMO", "OBA", "JON", "MIC", "NAH", "HAB", "ZEP", "HAG", "ZEC", "MAL"] },
  { id: "gospels", ka: "სახარებები და საქმე (5)", en: "Gospels & Acts (5)", codes: ["MAT", "MRK", "LUK", "JHN", "ACT"] },
  { id: "paul", ka: "პავლეს ეპისტოლეები (13)", en: "Paul's Letters (13)", codes: ["ROM", "1CO", "2CO", "GAL", "EPH", "PHP", "COL", "1TH", "2TH", "1TI", "2TI", "TIT", "PHM"] },
  { id: "general", ka: "კათოლიკე ეპისტოლეები და გამოცხადება (9)", en: "General & Revelation (9)", codes: ["HEB", "JAS", "1PE", "2PE", "1JN", "2JN", "3JN", "JUD", "REV"] },
];

const BOOK_BY_CODE = new Map<string, BibleBookMeta>(
  BIBLE_BOOKS.map((b) => [b.code, b])
);

function parseRefTarget(ref: string): { code: string; chapter: number; verse: number } | null {
  const first = ref.split("-")[0]?.trim();
  if (!first) return null;
  const parts = first.split(".");
  if (parts.length < 3) return null;
  const code = parts[0].toUpperCase();
  const chapter = Number(parts[1]);
  const verse = Number(parts[2]);
  if (!BOOK_BY_CODE.has(code) || !Number.isFinite(chapter) || !Number.isFinite(verse)) {
    return null;
  }
  return { code, chapter, verse };
}

function formatCrossRefLabel(ref: string, lang: "ka" | "en"): string {
  const parsed = parseRefTarget(ref);
  if (!parsed) return ref;
  const meta = BOOK_BY_CODE.get(parsed.code);
  const name = meta ? (lang === "ka" ? meta.ka : meta.en) : parsed.code;
  const rangeParts = ref.split("-");
  if (rangeParts.length === 2) {
    const endParts = rangeParts[1].split(".");
    const endVerse = endParts[2];
    if (endVerse) {
      return `${name} ${parsed.chapter}:${parsed.verse}–${endVerse}`;
    }
  }
  return `${name} ${parsed.chapter}:${parsed.verse}`;
}

function highlightMatch(text: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  const lowerText = text.toLowerCase();
  const lowerQ = q.toLowerCase();
  const idx = lowerText.indexOf(lowerQ);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="rounded-sm bg-[#E5A95C]/25 text-[#F6C885]">
        {text.slice(idx, idx + q.length)}
      </mark>
      {text.slice(idx + q.length)}
    </>
  );
}

export function FullBibleReader() {
  const { lang, setLens, selectNode } = useAtlas();
  const [testamentFilter, setTestamentFilter] = useState<"ALL" | "OT" | "NT">("ALL");
  const [bookCode, setBookCode] = useState<string>("JHN");
  const [chapterNum, setChapterNum] = useState<number>(1);
  const [selectedVerse, setSelectedVerse] = useState<number | null>(1);
  const [chapterQuery, setChapterQuery] = useState<string>("");
  const [fontScale, setFontScale] = useState<number>(1);
  const [showEnglishParallel, setShowEnglishParallel] = useState<boolean>(false);
  const [copiedVerse, setCopiedVerse] = useState<number | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [sidebarTab, setSidebarTab] = useState<"commentary" | "xrefs" | "fathers" | "notes">("commentary");

  // 365-Day Reading Plan & Drawers state
  const [showReadingPlan, setShowReadingPlan] = useState<boolean>(false);
  const [showOriginalLexicon, setShowOriginalLexicon] = useState<boolean>(false);
  const [showLifeTopics, setShowLifeTopics] = useState<boolean>(false);
  const [showGospelHarmony, setShowGospelHarmony] = useState<boolean>(false);
  const [harmonyTab, setHarmonyTab] = useState<"parables" | "miracles">("parables");
  const [harmonySearch, setHarmonySearch] = useState<string>("");
  const [miracleCategory, setMiracleCategory] = useState<"all" | MiracleCategory>("all");
  const [showBookshelf, setShowBookshelf] = useState<boolean>(false);
  const [lifeTopicGroup, setLifeTopicGroup] = useState<"all" | LifeTopicGroup>("all");
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [activePlanDay, setActivePlanDay] = useState<number>(1);

  // Personal Verse Bookmarks & Notes state (localStorage persisted)
  const [savedNotes, setSavedNotes] = useState<Record<string, SavedVerseNote>>({});

  // Full-Bible 30,478-Verse Search state
  const [showGlobalSearch, setShowGlobalSearch] = useState<boolean>(false);
  const [globalQuery, setGlobalQuery] = useState<string>("");
  const [searchScope, setSearchScope] = useState<"ALL" | "NT" | "OT">("ALL");
  const [loadingCorpus, setLoadingCorpus] = useState<boolean>(false);
  const [ntCorpus, setNtCorpus] = useState<CorpusRow[] | null>(null);
  const [otCorpus, setOtCorpus] = useState<CorpusRow[] | null>(null);

  const [bookData, setBookData] = useState<BookChaptersMap | null>(null);
  const [loadingBook, setLoadingBook] = useState<boolean>(true);
  const [bookError, setBookError] = useState<string | null>(null);

  const [crossRefMap, setCrossRefMap] = useState<OpenBibleBookMap | null>(null);
  const [loadingCrossRefs, setLoadingCrossRefs] = useState<boolean>(false);

  const [englishVerses, setEnglishVerses] = useState<Record<string, string> | null>(null);
  const [loadingEnglish, setLoadingEnglish] = useState<boolean>(false);

  const bookCacheRef = useRef<Map<string, BookChaptersMap>>(new Map());
  const xrefCacheRef = useRef<Map<string, OpenBibleBookMap>>(new Map());
  const enCacheRef = useRef<Map<string, Record<string, string>>>(new Map());
  const verseElRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const speechStopRef = useRef<boolean>(false);

  const currentBook = BOOK_BY_CODE.get(bookCode) ?? BIBLE_BOOKS[0];
  const readingPlan = useMemo(() => getBibleReadingPlan365(), []);

  // Deterministic Daily Scripture Reading rotating across all 42 deeply commented chapters
  const dailyChapterReading = useMemo(() => {
    const keys = Object.keys(ALL_CHAPTER_COMMENTARIES);
    const daySeed = Math.floor(Date.now() / 86_400_000);
    const key = keys[daySeed % keys.length] ?? "JHN.1";
    const [cCode, cChapStr] = key.split(".");
    const cChap = Number(cChapStr) || 1;
    const bMeta = BOOK_BY_CODE.get(cCode) ?? BIBLE_BOOKS[0];
    return {
      code: cCode,
      chapter: cChap,
      labelKa: `${bMeta.ka} ${cChap}`,
      labelEn: `${bMeta.en} ${cChap}`,
    };
  }, []);

  const visibleLifeTopics = useMemo(() => {
    if (lifeTopicGroup === "all") return BIBLE_LIFE_TOPICS_24;
    return BIBLE_LIFE_TOPICS_24.filter((t) => t.group === lifeTopicGroup);
  }, [lifeTopicGroup]);

  const visibleParables = useMemo(() => {
    const q = harmonySearch.trim().toLowerCase();
    if (!q) return GOSPEL_PARABLES_40;
    return GOSPEL_PARABLES_40.filter(
      (p) =>
        p.titleKa.toLowerCase().includes(q) ||
        p.titleEn.toLowerCase().includes(q) ||
        p.themeKa.toLowerCase().includes(q) ||
        p.meaningKa.toLowerCase().includes(q)
    );
  }, [harmonySearch]);

  const visibleMiracles = useMemo(() => {
    const q = harmonySearch.trim().toLowerCase();
    return GOSPEL_MIRACLES_37.filter((m) => {
      if (miracleCategory !== "all" && m.category !== miracleCategory) return false;
      if (!q) return true;
      return (
        m.titleKa.toLowerCase().includes(q) ||
        m.titleEn.toLowerCase().includes(q) ||
        m.meaningKa.toLowerCase().includes(q)
      );
    });
  }, [harmonySearch, miracleCategory]);

  // Hydrate personal notes & 365-day plan from localStorage
  useEffect(() => {
    try {
      const rawNotes = localStorage.getItem(NOTES_STORAGE_KEY);
      if (rawNotes) {
        setSavedNotes(JSON.parse(rawNotes) as Record<string, SavedVerseNote>);
      }
      const rawPlan = localStorage.getItem(PLAN_STORAGE_KEY);
      if (rawPlan) {
        const parsed = JSON.parse(rawPlan) as number[];
        if (Array.isArray(parsed)) {
          setCompletedDays(parsed);
          const nextUnfinished = readingPlan.find((d) => !parsed.includes(d.day))?.day ?? 1;
          setActivePlanDay(nextUnfinished);
        }
      }
    } catch {
      // ignore storage access errors
    }
  }, [readingPlan]);

  function persistNotes(next: Record<string, SavedVerseNote>) {
    setSavedNotes(next);
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore quota errors
    }
  }

  function toggleBookmark(vNum: number, excerpt: string) {
    const refKey = `${bookCode}.${chapterNum}.${vNum}`;
    const existing = savedNotes[refKey];
    const nextBookmarked = !(existing?.bookmarked ?? false);
    const nextNote = existing?.note ?? "";
    const copy = { ...savedNotes };
    if (!nextBookmarked && !nextNote.trim()) {
      delete copy[refKey];
    } else {
      copy[refKey] = {
        ref: refKey,
        bookCode,
        chapter: chapterNum,
        verse: vNum,
        bookmarked: nextBookmarked,
        note: nextNote,
        excerpt: excerpt.slice(0, 140),
        updatedAt: Date.now(),
      };
    }
    persistNotes(copy);
  }

  function updateVerseNote(vNum: number, excerpt: string, text: string) {
    const refKey = `${bookCode}.${chapterNum}.${vNum}`;
    const existing = savedNotes[refKey];
    const copy = { ...savedNotes };
    if (!text.trim() && !(existing?.bookmarked ?? false)) {
      delete copy[refKey];
    } else {
      copy[refKey] = {
        ref: refKey,
        bookCode,
        chapter: chapterNum,
        verse: vNum,
        bookmarked: existing?.bookmarked ?? true,
        note: text,
        excerpt: excerpt.slice(0, 140),
        updatedAt: Date.now(),
      };
    }
    persistNotes(copy);
  }

  function togglePlanDayDone(day: number) {
    const next = completedDays.includes(day)
      ? completedDays.filter((d) => d !== day)
      : [...completedDays, day].sort((a, b) => a - b);
    setCompletedDays(next);
    try {
      localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  function exportNotesMarkdown() {
    const list = Object.values(savedNotes).sort((a, b) => b.updatedAt - a.updatedAt);
    if (list.length === 0) return;
    const lines: string[] = [
      `# LOGOS ATLAS — ${lang === "ka" ? "ჩემი ბიბლიური სანიშნეები და შენიშვნები" : "My Bible Bookmarks & Study Notes"}`,
      "",
    ];
    for (const item of list) {
      const meta = BOOK_BY_CODE.get(item.bookCode);
      const title = meta ? (lang === "ka" ? meta.ka : meta.en) : item.bookCode;
      lines.push(`## ${title} ${item.chapter}:${item.verse}`);
      lines.push(`> ${item.excerpt}`);
      if (item.note.trim()) {
        lines.push("");
        lines.push(item.note.trim());
      }
      lines.push("");
    }
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "logos-atlas-bible-notes.md";
    a.click();
    URL.revokeObjectURL(url);
  }

  const savedNotesList = useMemo(
    () => Object.values(savedNotes).sort((a, b) => b.updatedAt - a.updatedAt),
    [savedNotes]
  );

  const selectedVerseText = useMemo(() => {
    if (!selectedVerse || !bookData) return "";
    return bookData[String(chapterNum)]?.[String(selectedVerse)] ?? "";
  }, [selectedVerse, bookData, chapterNum]);

  const currentPlanEntry = readingPlan[Math.max(0, Math.min(364, activePlanDay - 1))];
  const planPercent = Math.round((completedDays.length / 365) * 100);

  const filteredBooks = useMemo(() => {
    if (testamentFilter === "ALL") return BIBLE_BOOKS;
    return BIBLE_BOOKS.filter((b) => b.testament === testamentFilter);
  }, [testamentFilter]);

  // Lazy-load Full-Bible search corpus shards only when global search is opened
  useEffect(() => {
    if (!showGlobalSearch) return;
    let cancelled = false;

    async function ensureCorpus() {
      const needNT = (searchScope === "ALL" || searchScope === "NT") && !ntCorpus;
      const needOT = (searchScope === "ALL" || searchScope === "OT") && !otCorpus;
      if (!needNT && !needOT) return;

      setLoadingCorpus(true);
      try {
        if (needNT) {
          const res = await fetch("/bible/ka/_search-nt.json");
          if (res.ok) {
            const rows = (await res.json()) as CorpusRow[];
            if (!cancelled) setNtCorpus(rows);
          }
        }
        if (needOT) {
          const res = await fetch("/bible/ka/_search-ot.json");
          if (res.ok) {
            const rows = (await res.json()) as CorpusRow[];
            if (!cancelled) setOtCorpus(rows);
          }
        }
      } finally {
        if (!cancelled) setLoadingCorpus(false);
      }
    }

    ensureCorpus();
    return () => {
      cancelled = true;
    };
  }, [showGlobalSearch, searchScope, ntCorpus, otCorpus]);

  const globalSearchResult = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (q.length < 2) return { total: 0, items: [] as CorpusRow[] };

    const sources: CorpusRow[][] = [];
    if ((searchScope === "ALL" || searchScope === "NT") && ntCorpus) sources.push(ntCorpus);
    if ((searchScope === "ALL" || searchScope === "OT") && otCorpus) sources.push(otCorpus);

    const items: CorpusRow[] = [];
    let total = 0;
    for (const rows of sources) {
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        if (row[3].toLowerCase().includes(q)) {
          total++;
          if (items.length < 60) {
            items.push(row);
          }
        }
      }
    }
    return { total, items };
  }, [globalQuery, searchScope, ntCorpus, otCorpus]);

  // Load Georgian book shard from /bible/ka/<CODE>.json
  useEffect(() => {
    let cancelled = false;
    async function loadBook() {
      const cached = bookCacheRef.current.get(bookCode);
      if (cached) {
        setBookData(cached);
        setLoadingBook(false);
        setBookError(null);
        return;
      }
      setLoadingBook(true);
      setBookError(null);
      try {
        const res = await fetch(`/bible/ka/${bookCode}.json`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as BookChaptersMap;
        if (!cancelled) {
          bookCacheRef.current.set(bookCode, json);
          setBookData(json);
          setLoadingBook(false);
        }
      } catch {
        if (!cancelled) {
          setBookError(
            lang === "ka"
              ? "წიგნის ჩატვირთვა ვერ მოხერხდა."
              : "Could not load book text."
          );
          setLoadingBook(false);
        }
      }
    }
    loadBook();
    return () => {
      cancelled = true;
    };
  }, [bookCode, lang]);

  // Load OpenBible cross-references shard from /openbible/<CODE>.json
  useEffect(() => {
    let cancelled = false;
    async function loadXrefs() {
      const cached = xrefCacheRef.current.get(bookCode);
      if (cached) {
        setCrossRefMap(cached);
        setLoadingCrossRefs(false);
        return;
      }
      setLoadingCrossRefs(true);
      try {
        const res = await fetch(`/openbible/${bookCode}.json`);
        if (!res.ok) {
          if (!cancelled) {
            setCrossRefMap({});
            setLoadingCrossRefs(false);
          }
          return;
        }
        const json = (await res.json()) as OpenBibleBookMap;
        if (!cancelled) {
          xrefCacheRef.current.set(bookCode, json);
          setCrossRefMap(json);
          setLoadingCrossRefs(false);
        }
      } catch {
        if (!cancelled) {
          setCrossRefMap({});
          setLoadingCrossRefs(false);
        }
      }
    }
    loadXrefs();
    return () => {
      cancelled = true;
    };
  }, [bookCode]);

  // Optional English WEB parallel via bible-api.com
  useEffect(() => {
    if (!showEnglishParallel) {
      setEnglishVerses(null);
      return;
    }
    let cancelled = false;
    const cacheKey = `${bookCode}.${chapterNum}`;
    const cached = enCacheRef.current.get(cacheKey);
    if (cached) {
      setEnglishVerses(cached);
      setLoadingEnglish(false);
      return;
    }
    async function fetchEnglish() {
      setLoadingEnglish(true);
      try {
        const query = encodeURIComponent(`${currentBook.en} ${chapterNum}`);
        const res = await fetch(`https://bible-api.com/${query}?translation=web`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as {
          verses?: Array<{ verse: number; text: string }>;
        };
        const map: Record<string, string> = {};
        for (const v of data.verses ?? []) {
          map[String(v.verse)] = v.text.replace(/\s+/g, " ").trim();
        }
        if (!cancelled) {
          enCacheRef.current.set(cacheKey, map);
          setEnglishVerses(map);
          setLoadingEnglish(false);
        }
      } catch {
        if (!cancelled) {
          setEnglishVerses(null);
          setLoadingEnglish(false);
        }
      }
    }
    fetchEnglish();
    return () => {
      cancelled = true;
    };
  }, [showEnglishParallel, bookCode, chapterNum, currentBook.en]);

  const chapterNumbers = useMemo(() => {
    if (!bookData) return [1];
    return Object.keys(bookData)
      .map(Number)
      .filter((n) => Number.isFinite(n))
      .sort((a, b) => a - b);
  }, [bookData]);

  // Keep chapterNum within valid bounds when switching books
  useEffect(() => {
    if (chapterNumbers.length > 0 && !chapterNumbers.includes(chapterNum)) {
      setChapterNum(chapterNumbers[0]);
      setSelectedVerse(1);
    }
  }, [chapterNumbers, chapterNum]);

  const versesList = useMemo(() => {
    const chapterObj = bookData?.[String(chapterNum)];
    if (!chapterObj) return [];
    const entries = Object.entries(chapterObj)
      .map(([num, text]) => ({ num: Number(num), text }))
      .sort((a, b) => a.num - b.num);
    const q = chapterQuery.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (v) =>
        v.text.toLowerCase().includes(q) ||
        String(v.num) === q ||
        (englishVerses?.[String(v.num)]?.toLowerCase().includes(q) ?? false)
    );
  }, [bookData, chapterNum, chapterQuery, englishVerses]);

  // Smoothly scroll selected verse into view when jumping from search or cross-ref
  useEffect(() => {
    if (!selectedVerse || loadingBook) return;
    const el = verseElRefs.current[selectedVerse];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [selectedVerse, bookCode, chapterNum, loadingBook]);

  const activeVerseKey = selectedVerse ? `${bookCode}.${chapterNum}.${selectedVerse}` : null;
  const activeBookCommentary = BIBLE_66_COMMENTARIES[bookCode] ?? null;
  const activeChapterCommentary = ALL_CHAPTER_COMMENTARIES[`${bookCode}.${chapterNum}`] ?? null;
  const activeVerseCommentary = activeVerseKey ? ALL_VERSE_COMMENTARIES[activeVerseKey] ?? null : null;
  const chapterOldGeorgianWords = useMemo(
    () => detectOldGeorgianWordsInChapter(versesList, 10),
    [versesList]
  );
  const activeCrossRefs = useMemo(() => {
    if (!activeVerseKey || !crossRefMap) return [];
    return (crossRefMap[activeVerseKey] ?? []).slice(0, 18);
  }, [activeVerseKey, crossRefMap]);

  const bookPatristicNotes = useMemo(() => {
    return (
      BIBLE_BOOK_PATRISTIC_LINKS[bookCode] ??
      (currentBook.testament === "OT"
        ? DEFAULT_OT_PATRISTIC_NOTES
        : DEFAULT_NT_PATRISTIC_NOTES)
    );
  }, [bookCode, currentBook.testament]);

  const currentChapterIdx = chapterNumbers.indexOf(chapterNum);
  const canGoPrev = currentChapterIdx > 0;
  const canGoNext = currentChapterIdx >= 0 && currentChapterIdx < chapterNumbers.length - 1;

  function stopAudioReading() {
    speechStopRef.current = true;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }

  function startAudioReading() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (versesList.length === 0) return;

    window.speechSynthesis.cancel();
    speechStopRef.current = false;
    setIsSpeaking(true);

    const startIdx = Math.max(
      0,
      versesList.findIndex((v) => v.num === (selectedVerse ?? versesList[0].num))
    );
    const queue = versesList.slice(startIdx);
    const useEnglish = showEnglishParallel && Boolean(englishVerses);

    const speakAt = (idx: number) => {
      if (speechStopRef.current || idx >= queue.length) {
        setIsSpeaking(false);
        return;
      }
      const item = queue[idx];
      setSelectedVerse(item.num);
      const spokenText =
        useEnglish && englishVerses?.[String(item.num)]
          ? englishVerses[String(item.num)]
          : item.text;
      const utter = new SpeechSynthesisUtterance(spokenText);
      utter.lang = useEnglish ? "en-US" : "ka-GE";
      utter.rate = 0.95;
      utter.onend = () => speakAt(idx + 1);
      utter.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utter);
    };

    speakAt(0);
  }

  // Stop speech when switching book/chapter or unmounting
  useEffect(() => {
    return () => {
      speechStopRef.current = true;
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [bookCode, chapterNum]);

  function jumpTo(code: string, chapter: number, verse: number | null = 1) {
    stopAudioReading();
    setBookCode(code);
    setChapterNum(chapter);
    setSelectedVerse(verse);
    setChapterQuery("");
  }

  function handleCopyVerse(num: number, text: string) {
    const citation = `${lang === "ka" ? currentBook.ka : currentBook.en} ${chapterNum}:${num}`;
    const payload = `„${text}“ — ${citation}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(payload).catch(() => {});
    }
    setCopiedVerse(num);
    setTimeout(() => setCopiedVerse((prev) => (prev === num ? null : prev)), 1600);
  }

  return (
    <section
      id="reading-full-bible"
      className="rounded-xl border border-white/[0.08] bg-[#111113] p-5 md:p-7"
    >
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A95C]">
            {lang === "ka"
              ? "სრული წმინდა წერილი · 66 წიგნი · 1,185 თავი · 30,478 მუხლი"
              : "COMPLETE HOLY SCRIPTURE · 66 BOOKS · 1,185 CHAPTERS · 30,478 VERSES"}
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-white md:text-3xl">
            {lang === "ka" ? "ბიბლიის სრული მკითხველი" : "Full Georgian Bible Reader"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
            {lang === "ka"
              ? "წაიკითხე ან მოძებნე 30,478 მუხლში მყისიერად. დააკლიკე ნებისმიერ მუხლს — გვერდით გაიხსნება 338,733 ბიბლიური პარალელი და წმინდა მამების ბმები."
              : "Read or search across all 30,478 verses offline-ready. Click any verse for live OpenBible cross-references and Patristic links."}
          </p>
        </div>

        {/* Action controls: Global Search, 365-Day Plan, EN Parallel, Font Scale */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowBookshelf((v) => !v)}
            className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
              showBookshelf
                ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                : "border-white/[0.12] bg-[#18181B] text-zinc-200 hover:border-[#E5A95C]/50 hover:text-white"
            }`}
          >
            {lang === "ka" ? "66 წიგნის თარო" : "66-Book Shelf"}
          </button>
          <button
            type="button"
            onClick={() => setShowLifeTopics((v) => !v)}
            className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
              showLifeTopics
                ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                : "border-white/[0.12] bg-[#18181B] text-zinc-200 hover:border-[#E5A95C]/50 hover:text-white"
            }`}
          >
            {lang === "ka" ? "რა წავიკითხო, როცა..." : "What to Read When..."}
          </button>
          <button
            type="button"
            onClick={() => setShowGospelHarmony((v) => !v)}
            className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
              showGospelHarmony
                ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                : "border-white/[0.12] bg-[#18181B] text-zinc-200 hover:border-[#E5A95C]/50 hover:text-white"
            }`}
          >
            {lang === "ka" ? "იგავები & სასწაულები (77)" : "Parables & Miracles (77)"}
          </button>
          <button
            type="button"
            onClick={() => setShowGlobalSearch((v) => !v)}
            className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
              showGlobalSearch
                ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                : "border-white/[0.12] bg-[#18181B] text-zinc-200 hover:border-[#E5A95C]/50 hover:text-white"
            }`}
          >
            {lang === "ka" ? "ძიება 30,478 მუხლში" : "Search 30,478 Verses"}
          </button>
          <button
            type="button"
            onClick={() => setShowReadingPlan((v) => !v)}
            className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
              showReadingPlan
                ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                : "border-white/[0.12] bg-[#18181B] text-zinc-200 hover:border-[#E5A95C]/50 hover:text-white"
            }`}
          >
            {lang === "ka"
              ? `365-დღიანი გეგმა (${completedDays.length}/365)`
              : `365-Day Plan (${completedDays.length}/365)`}
          </button>
          <button
            type="button"
            onClick={() => setShowOriginalLexicon((v) => !v)}
            className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
              showOriginalLexicon
                ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                : "border-white/[0.12] bg-[#18181B] text-zinc-200 hover:border-[#E5A95C]/50 hover:text-white"
            }`}
          >
            {lang === "ka" ? "ორიგინალი (60 GR/HE)" : "Original (60 GR/HE)"}
          </button>
          <button
            type="button"
            onClick={() => setShowEnglishParallel((v) => !v)}
            className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
              showEnglishParallel
                ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                : "border-white/[0.1] bg-[#18181B] text-zinc-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {lang === "ka" ? "EN პარალელი" : "EN Parallel"}
          </button>
          <div className="flex items-center overflow-hidden rounded-md border border-white/[0.1] bg-[#18181B]">
            <button
              type="button"
              onClick={() => setFontScale((s) => Math.max(0.85, Number((s - 0.1).toFixed(2))))}
              className="px-2.5 py-1.5 font-mono text-xs text-zinc-300 hover:bg-white/[0.06] hover:text-white"
              aria-label="Decrease font size"
            >
              A-
            </button>
            <span className="border-x border-white/[0.08] px-2 py-1.5 font-mono text-[11px] tabular-nums text-zinc-400">
              {Math.round(fontScale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setFontScale((s) => Math.min(1.4, Number((s + 0.1).toFixed(2))))}
              className="px-2.5 py-1.5 font-mono text-xs text-zinc-300 hover:bg-white/[0.06] hover:text-white"
              aria-label="Increase font size"
            >
              A+
            </button>
          </div>
        </div>
      </div>

      {/* Collapsible 66-Book Visual Bookshelf Matrix */}
      {showBookshelf && (
        <div className="mt-4 rounded-lg border border-[#E5A95C]/30 bg-[#09090B] p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E5A95C]">
              {lang === "ka"
                ? "ბიბლიის 66 წიგნის ვიზუალური რუკა · 8 თარო"
                : "66-BOOK VISUAL BIBLE BOOKSHELF · 8 SHELVES"}
            </span>
            <span className="font-mono text-[10px] text-zinc-500">
              {lang === "ka" ? "დააკლიკე ნებისმიერ წიგნს" : "Click any book to open"}
            </span>
          </div>
          <div className="max-h-[420px] space-y-3 overflow-y-auto pr-1">
            {BOOKSHELF_GROUPS.map((shelf) => (
              <div key={shelf.id}>
                <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  {lang === "ka" ? shelf.ka : shelf.en}
                </div>
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                  {shelf.codes.map((code) => {
                    const meta = BOOK_BY_CODE.get(code);
                    if (!meta) return null;
                    const isCurrent = code === bookCode;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          jumpTo(code, 1, 1);
                          setSidebarTab("commentary");
                          setShowBookshelf(false);
                        }}
                        className={`rounded-md border px-2.5 py-2 text-left transition-colors ${
                          isCurrent
                            ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                            : "border-white/[0.08] bg-[#111113] text-zinc-200 hover:border-[#E5A95C]/50 hover:bg-[#18181B]"
                        }`}
                      >
                        <div className="font-mono text-[9.5px] opacity-65">{code}</div>
                        <div className="mt-0.5 truncate text-[11.5px] font-medium">
                          {lang === "ka" ? meta.ka : meta.en}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Collapsible 4-Gospel Harmony Matrix: 40 Parables & 37 Miracles */}
      {showGospelHarmony && (
        <div className="mt-4 rounded-lg border border-[#E5A95C]/30 bg-[#09090B] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E5A95C]">
                {lang === "ka"
                  ? "ოთხთავის ჰარმონია · 40 იგავი და 37 სასწაული"
                  : "FOUR-GOSPEL HARMONY · 40 PARABLES & 37 MIRACLES"}
              </span>
              <p className="mt-0.5 text-xs text-zinc-400">
                {lang === "ka"
                  ? "დააკლიკე ნებისმიერ სახარების პარალელს (მათე | მარკოზი | ლუკა | იოანე) ტექსტზე მყისიერი გადასვლისთვის."
                  : "Click any Gospel parallel badge (Matthew | Mark | Luke | John) to jump directly to the passage."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setHarmonyTab("parables")}
                className={`rounded-md border px-3 py-1 font-mono text-xs transition-colors ${
                  harmonyTab === "parables"
                    ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                    : "border-white/[0.1] bg-[#18181B] text-zinc-300 hover:text-white"
                }`}
              >
                {lang === "ka" ? `იგავები (${GOSPEL_PARABLES_40.length})` : `Parables (${GOSPEL_PARABLES_40.length})`}
              </button>
              <button
                type="button"
                onClick={() => setHarmonyTab("miracles")}
                className={`rounded-md border px-3 py-1 font-mono text-xs transition-colors ${
                  harmonyTab === "miracles"
                    ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                    : "border-white/[0.1] bg-[#18181B] text-zinc-300 hover:text-white"
                }`}
              >
                {lang === "ka" ? `სასწაულები (${GOSPEL_MIRACLES_37.length})` : `Miracles (${GOSPEL_MIRACLES_37.length})`}
              </button>
              <input
                type="search"
                value={harmonySearch}
                onChange={(e) => setHarmonySearch(e.target.value)}
                placeholder={lang === "ka" ? "გაფილტრე..." : "Filter..."}
                className="w-40 rounded-md border border-white/[0.12] bg-[#111113] px-2.5 py-1 text-xs text-white placeholder:text-zinc-500 focus:border-[#E5A95C] focus:outline-none"
              />
            </div>
          </div>

          {harmonyTab === "miracles" && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {(
                [
                  ["all", "ყველა (37)", "All (37)"],
                  ["healing", "განკურნება", "Healing"],
                  ["nature", "ბუნება", "Nature"],
                  ["deliverance", "გათავისუფლება", "Deliverance"],
                  ["resurrection", "აღდგინება", "Resurrection"],
                ] as const
              ).map(([cat, ka, en]) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setMiracleCategory(cat)}
                  className={`rounded border px-2 py-0.5 font-mono text-[10.5px] transition-colors ${
                    miracleCategory === cat
                      ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                      : "border-white/[0.08] bg-[#111113] text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {lang === "ka" ? ka : en}
                </button>
              ))}
            </div>
          )}

          <div className="mt-3 grid max-h-[420px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 md:grid-cols-2">
            {(harmonyTab === "parables" ? visibleParables : visibleMiracles).map((item) => {
              const rawParallels: Array<["MAT" | "MRK" | "LUK" | "JHN", string, string | undefined]> = [
                ["MAT", lang === "ka" ? "მათე" : "Mat", item.parallels.MAT],
                ["MRK", lang === "ka" ? "მარკ." : "Mrk", item.parallels.MRK],
                ["LUK", lang === "ka" ? "ლუკა" : "Luk", item.parallels.LUK],
                ["JHN", lang === "ka" ? "იოან." : "Jhn", item.parallels.JHN],
              ];
              const parallelEntries = rawParallels.filter(
                (entry): entry is ["MAT" | "MRK" | "LUK" | "JHN", string, string] =>
                  typeof entry[2] === "string"
              );

              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#111113] p-3"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          jumpTo(item.jump.code, item.jump.chapter, item.jump.verse);
                          setSidebarTab("commentary");
                          setShowGospelHarmony(false);
                        }}
                        className="text-left font-serif text-sm font-medium text-white hover:text-[#E5A95C]"
                      >
                        {lang === "ka" ? item.titleKa : item.titleEn}
                      </button>
                      {"themeKa" in item && (
                        <span className="shrink-0 rounded bg-[#E5A95C]/10 px-1.5 py-0.5 font-mono text-[9.5px] text-[#E5A95C]">
                          {lang === "ka" ? item.themeKa : item.themeEn}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {lang === "ka" ? item.meaningKa : item.meaningEn}
                    </p>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-2">
                    {parallelEntries.map(([gCode, gLabel, refRange]) => {
                      const [chapStr, versePart] = refRange.split(":");
                      const cNum = Number(chapStr) || item.jump.chapter;
                      const vNum = Number((versePart || "1").split("-")[0]) || 1;
                      return (
                        <button
                          key={gCode}
                          type="button"
                          onClick={() => {
                            jumpTo(gCode, cNum, vNum);
                            setSidebarTab("commentary");
                            setShowGospelHarmony(false);
                          }}
                          className="rounded border border-white/[0.1] bg-[#18181B] px-2 py-0.5 font-mono text-[10px] text-zinc-200 transition-colors hover:border-[#E5A95C] hover:text-[#E5A95C]"
                        >
                          {gLabel} {refRange} →
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Collapsible 24 Life Situations Navigator ("What to Read When...") */}
      {showLifeTopics && (
        <div className="mt-4 rounded-lg border border-[#E5A95C]/30 bg-[#09090B] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E5A95C]">
                {lang === "ka"
                  ? "ბიბლიური თემატური ნავიგატორი · 24 ცხოვრებისეული მდგომარეობა"
                  : "LIVING BIBLE NAVIGATOR · 24 LIFE SITUATIONS"}
              </span>
              <p className="mt-0.5 text-xs text-zinc-400">
                {lang === "ka"
                  ? "აირჩიე შენი დღევანდელი განწყობა ან კითხვა — ნებისმიერ მუხლზე დაკლიკებით პირდაპირ გაიხსნება ტექსტი და განმარტება."
                  : "Pick what you are facing today—click any verse chip to open that exact passage and its commentary."}
              </p>
            </div>
            <div className="flex flex-wrap gap-1">
              {(
                [
                  { id: "all", ka: "ყველა (24)", en: "All (24)" },
                  { id: "peace", ka: "სიმშვიდე", en: "Peace" },
                  { id: "relationships", ka: "ურთიერთობები", en: "Relationships" },
                  { id: "wisdom", ka: "სიბრძნე", en: "Wisdom" },
                  { id: "hope", ka: "კრიზისი და იმედი", en: "Hope" },
                ] as const
              ).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setLifeTopicGroup(g.id)}
                  className={`rounded border px-2 py-1 font-mono text-[10px] transition-colors ${
                    lifeTopicGroup === g.id
                      ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                      : "border-white/[0.08] bg-[#111113] text-zinc-400 hover:text-white"
                  }`}
                >
                  {lang === "ka" ? g.ka : g.en}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 grid max-h-[420px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 md:grid-cols-2 lg:grid-cols-3">
            {visibleLifeTopics.map((topic) => (
              <div
                key={topic.id}
                className="flex flex-col justify-between rounded-md border border-white/[0.08] bg-[#111113] p-3"
              >
                <div>
                  <h4 className="text-xs font-semibold text-white">
                    {lang === "ka" ? topic.titleKa : topic.titleEn}
                  </h4>
                  <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                    {lang === "ka" ? topic.noteKa : topic.noteEn}
                  </p>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-2">
                  {topic.refs.map((r) => (
                    <button
                      key={`${topic.id}-${r.bookCode}-${r.chapter}-${r.verse}`}
                      type="button"
                      onClick={() => {
                        jumpTo(r.bookCode, r.chapter, r.verse);
                        setSidebarTab("commentary");
                        setShowLifeTopics(false);
                      }}
                      className="rounded border border-[#E5A95C]/35 bg-[#E5A95C]/10 px-2 py-0.5 font-mono text-[10px] text-[#E5A95C] transition-colors hover:bg-[#E5A95C]/20"
                    >
                      {lang === "ka" ? r.labelKa : r.labelEn} →
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Collapsible Original Language Word Bridge (Hebrew / Greek / Old Georgian) */}
      {showOriginalLexicon && (
        <div className="mt-4 rounded-lg border border-[#E5A95C]/30 bg-[#09090B] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E5A95C]">
                {lang === "ka"
                  ? "ებრაული · ბერძნული · ძველი ქართული · 12 ფუძე-ცნება"
                  : "HEBREW · GREEK · CLASSICAL GEORGIAN · 12 KEY TERMS"}
              </span>
              <p className="mt-0.5 text-xs text-zinc-400">
                {lang === "ka"
                  ? "დააკლიკე „ძიება ბიბლიაში →“ და ნახე ამ ფუძის ყველა მუხლი 30,478-მუხლიან ბაზაში."
                  : "Click 'Search in Bible →' to find every occurrence across all 30,478 verses."}
              </p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
            {BIBLE_ORIGINAL_LEXICON.map((term) => {
              const matchedInActive = selectedVerseText
                .toLowerCase()
                .includes(term.georgianRoot.toLowerCase());
              return (
                <div
                  key={term.id}
                  className={`rounded-md border p-3 ${
                    matchedInActive
                      ? "border-[#E5A95C]/70 bg-[#E5A95C]/[0.08]"
                      : "border-white/[0.08] bg-[#111113]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">
                      {lang === "ka" ? term.kaTitle : term.enTitle}
                    </span>
                    {matchedInActive && (
                      <span className="rounded bg-[#E5A95C]/20 px-1.5 py-0.5 font-mono text-[9px] text-[#E5A95C]">
                        {lang === "ka" ? "ამ მუხლშია" : "In verse"}
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5 font-mono text-[10px]">
                    <span className="rounded bg-white/[0.04] px-1.5 py-0.5 text-zinc-300">
                      HE: {term.hebrew}
                    </span>
                    <span className="rounded bg-white/[0.04] px-1.5 py-0.5 text-zinc-300">
                      GR: {term.greek}
                    </span>
                    <span className="rounded bg-[#E5A95C]/10 px-1.5 py-0.5 text-[#E5A95C]">
                      KA: {term.oldGeorgian}
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-zinc-400">
                    {lang === "ka" ? term.meaningKa : term.meaningEn}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setGlobalQuery(term.georgianRoot);
                        setShowGlobalSearch(true);
                        setShowOriginalLexicon(false);
                      }}
                      className="font-mono text-[10px] text-[#E5A95C] hover:underline"
                    >
                      {lang === "ka" ? "ძიება ბიბლიაში →" : "Search Bible →"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLens("atlas");
                        selectNode(term.nodeId);
                      }}
                      className="font-mono text-[10px] text-zinc-400 hover:text-white"
                    >
                      {lang === "ka" ? "ატლასზე →" : "Atlas →"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Collapsible 365-Day Bible Reading Plan Drawer */}
      {showReadingPlan && currentPlanEntry && (
        <div className="mt-4 rounded-lg border border-[#E5A95C]/30 bg-[#09090B] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E5A95C]">
                {lang === "ka"
                  ? "ბიბლია 1 წელიწადში · 365 დღე · 66 წიგნი"
                  : "BIBLE IN ONE YEAR · 365 DAYS · 66 BOOKS"}
              </span>
              <p className="mt-0.5 text-xs text-zinc-400">
                {lang === "ka"
                  ? `შესრულებულია ${completedDays.length} / 365 დღე (${planPercent}%) — პროგრესი ავტომატურად ინახება ამ ბრაუზერში.`
                  : `Completed ${completedDays.length} / 365 days (${planPercent}%) — saved automatically in this browser.`}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={activePlanDay <= 1}
                onClick={() => setActivePlanDay((d) => Math.max(1, d - 1))}
                className="rounded border border-white/[0.1] bg-[#18181B] px-2.5 py-1 font-mono text-xs text-zinc-300 hover:text-white disabled:opacity-30"
              >
                ←
              </button>
              <select
                aria-label={lang === "ka" ? "აირჩიე დღე" : "Select plan day"}
                value={activePlanDay}
                onChange={(e) => setActivePlanDay(Number(e.target.value))}
                className="rounded border border-white/[0.12] bg-[#18181B] px-2.5 py-1 font-mono text-xs tabular-nums text-white outline-none focus:border-[#E5A95C]"
              >
                {readingPlan.map((d) => (
                  <option key={d.day} value={d.day} className="bg-[#111113] text-white">
                    {completedDays.includes(d.day) ? "✓ " : ""}
                    {lang === "ka" ? `დღე ${d.day}` : `Day ${d.day}`} · {formatDayRangeLabel(d, lang)}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={activePlanDay >= 365}
                onClick={() => setActivePlanDay((d) => Math.min(365, d + 1))}
                className="rounded border border-white/[0.1] bg-[#18181B] px-2.5 py-1 font-mono text-xs text-zinc-300 hover:text-white disabled:opacity-30"
              >
                →
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full bg-[#E5A95C] transition-all duration-300"
              style={{ width: `${planPercent}%` }}
            />
          </div>

          {/* Active Day Card */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-white/[0.08] bg-[#111113] p-3.5">
            <div>
              <div className="font-mono text-xs text-[#E5A95C]">
                {lang === "ka" ? `დღე ${currentPlanEntry.day} / 365` : `Day ${currentPlanEntry.day} / 365`}
              </div>
              <div className="mt-0.5 font-serif text-base text-white">
                {formatDayRangeLabel(currentPlanEntry, lang)}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {currentPlanEntry.chapters.map((ch) => (
                  <button
                    key={`${ch.bookCode}-${ch.chapter}`}
                    type="button"
                    onClick={() => {
                      jumpTo(ch.bookCode, ch.chapter, 1);
                      setShowReadingPlan(false);
                    }}
                    className="rounded border border-white/[0.1] bg-[#18181B] px-2.5 py-1 font-mono text-[11px] text-zinc-200 transition-colors hover:border-[#E5A95C]/60 hover:text-[#E5A95C]"
                  >
                    {lang === "ka" ? ch.bookKa : ch.bookEn} {ch.chapter} →
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => togglePlanDayDone(currentPlanEntry.day)}
              className={`rounded-md border px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                completedDays.includes(currentPlanEntry.day)
                  ? "border-[#E5A95C] bg-[#E5A95C]/20 text-[#E5A95C]"
                  : "border-white/[0.14] bg-[#18181B] text-zinc-200 hover:border-[#E5A95C]/60 hover:text-white"
              }`}
            >
              {completedDays.includes(currentPlanEntry.day)
                ? lang === "ka"
                  ? "წაკითხულია ✓"
                  : "Completed ✓"
                : lang === "ka"
                ? "მონიშნე წაკითხულად"
                : "Mark Day Done"}
            </button>
          </div>
        </div>
      )}

      {/* Collapsible Full-Bible 30,478-Verse Search Drawer */}
      {showGlobalSearch && (
        <div className="mt-4 rounded-lg border border-[#E5A95C]/30 bg-[#09090B] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E5A95C]">
              {lang === "ka"
                ? "მთლიანი ბიბლიის სიმფონია · 66 წიგნი · 30,478 მუხლი"
                : "FULL-BIBLE CONCORDANCE · 66 BOOKS · 30,478 VERSES"}
            </span>
            <div className="flex items-center gap-1">
              {(
                [
                  { id: "ALL", ka: "მთელი ბიბლია", en: "All 66" },
                  { id: "NT", ka: "ახალი აღთქმა", en: "NT" },
                  { id: "OT", ka: "ძველი აღთქმა", en: "OT" },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSearchScope(s.id)}
                  className={`rounded border px-2 py-1 font-mono text-[10px] transition-colors ${
                    searchScope === s.id
                      ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                      : "border-white/[0.08] bg-[#111113] text-zinc-400 hover:text-white"
                  }`}
                >
                  {lang === "ka" ? s.ka : s.en}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input
              type="search"
              value={globalQuery}
              onChange={(e) => setGlobalQuery(e.target.value)}
              placeholder={
                lang === "ka"
                  ? "ჩაწერე ქართული სიტყვა ან ფუძე (მაგ. სიყუარულ, ნათელ, სიტყუა, სამოთხე)..."
                  : "Type a Georgian word or root (e.g. სიყუარულ, ნათელ, სიტყუა)..."
              }
              className="flex-1 rounded-md border border-white/[0.14] bg-[#18181B] px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-[#E5A95C]"
            />
            {globalQuery && (
              <button
                type="button"
                onClick={() => setGlobalQuery("")}
                className="rounded-md border border-white/[0.1] bg-[#18181B] px-3 py-2 font-mono text-xs text-zinc-300 hover:text-white"
              >
                {lang === "ka" ? "გასუფთავება" : "Clear"}
              </button>
            )}
          </div>

          {/* Suggested classical Georgian roots */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] text-zinc-500">
              {lang === "ka" ? "საცდელი ფუძეები:" : "Try:"}
            </span>
            {SUGGESTED_SEARCH_ROOTS.map((root) => (
              <button
                key={root}
                type="button"
                onClick={() => setGlobalQuery(root)}
                className="rounded-full border border-white/[0.08] bg-[#111113] px-2.5 py-0.5 text-[11px] text-zinc-300 transition-colors hover:border-[#E5A95C]/50 hover:text-[#E5A95C]"
              >
                {root}
              </button>
            ))}
          </div>

          {/* Search status & results */}
          <div className="mt-3">
            {loadingCorpus ? (
              <p className="py-2 font-mono text-xs text-zinc-400">
                {lang === "ka"
                  ? "30,478 მუხლის კორპუსი იტვირთება (მხოლოდ ერთხელ)..."
                  : "Loading 30,478-verse corpus (cached once)..."}
              </p>
            ) : globalQuery.trim().length >= 2 ? (
              <>
                <p className="mb-2 font-mono text-[11px] text-zinc-400">
                  {lang === "ka"
                    ? `ნაპოვნია ${globalSearchResult.total.toLocaleString()} მუხლი${
                        globalSearchResult.total > 60 ? " (ნაჩვენებია პირველი 60)" : ""
                      }`
                    : `Found ${globalSearchResult.total.toLocaleString()} verses${
                        globalSearchResult.total > 60 ? " (showing first 60)" : ""
                      }`}
                </p>
                {globalSearchResult.items.length > 0 && (
                  <div className="max-h-[280px] space-y-1.5 overflow-y-auto pr-1">
                    {globalSearchResult.items.map(([bIdx, chap, vNum, text]) => {
                      const bMeta = BIBLE_BOOKS[bIdx];
                      if (!bMeta) return null;
                      return (
                        <button
                          key={`${bIdx}-${chap}-${vNum}`}
                          type="button"
                          onClick={() => {
                            jumpTo(bMeta.code, chap, vNum);
                            setShowGlobalSearch(false);
                          }}
                          className="block w-full rounded-md border border-white/[0.06] bg-[#111113] px-3 py-2 text-left transition-colors hover:border-[#E5A95C]/50 hover:bg-[#18181B]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-medium text-[#E5A95C]">
                              {lang === "ka" ? bMeta.ka : bMeta.en} {chap}:{vNum}
                            </span>
                            <span className="font-mono text-[10px] text-zinc-500">
                              {lang === "ka" ? "გახსნა →" : "Open →"}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-300">
                            {highlightMatch(text, globalQuery)}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            ) : null}
          </div>
        </div>
      )}

      {/* Quick iconic bookmarks + Daily Reading Pill */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            jumpTo(dailyChapterReading.code, dailyChapterReading.chapter, 1);
            setSidebarTab("commentary");
          }}
          className="rounded-full border border-[#E5A95C] bg-[#E5A95C]/15 px-3 py-1 font-mono text-[11px] font-medium text-[#E5A95C] transition-colors hover:bg-[#E5A95C]/25"
        >
          {lang === "ka"
            ? `დღის საკითხავი: ${dailyChapterReading.labelKa}`
            : `Daily Reading: ${dailyChapterReading.labelEn}`}
        </button>
        <span className="ml-1 mr-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
          {lang === "ka" ? "სწრაფი:" : "Quick:"}
        </span>
        {QUICK_BOOKMARKS.map((bm) => {
          const isActive = bookCode === bm.code && chapterNum === bm.chapter;
          return (
            <button
              key={`${bm.code}-${bm.chapter}`}
              type="button"
              onClick={() => jumpTo(bm.code, bm.chapter, 1)}
              className={`rounded-full border px-2.5 py-1 text-xs transition-colors ${
                isActive
                  ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                  : "border-white/[0.08] bg-[#18181B] text-zinc-300 hover:border-white/20 hover:text-white"
              }`}
            >
              {lang === "ka" ? bm.ka : bm.en}
            </button>
          );
        })}
      </div>

      {/* Controls row: Testament, Book, Chapter, Prev/Next, In-chapter search */}
      <div className="mt-4 grid grid-cols-1 gap-3 rounded-lg border border-white/[0.08] bg-[#09090B] p-3.5 lg:grid-cols-12">
        {/* Testament toggle */}
        <div className="flex items-center gap-1 lg:col-span-3">
          {(
            [
              { id: "ALL", ka: "66", en: "All 66" },
              { id: "OT", ka: "ძვ. აღთქმა", en: "OT (39)" },
              { id: "NT", ka: "ახ. აღთქმა", en: "NT (27)" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTestamentFilter(t.id);
                if (t.id === "OT" && currentBook.testament !== "OT") {
                  jumpTo("GEN", 1, 1);
                } else if (t.id === "NT" && currentBook.testament !== "NT") {
                  jumpTo("MAT", 1, 1);
                }
              }}
              className={`flex-1 rounded-md border px-2 py-2 text-xs font-medium transition-colors ${
                testamentFilter === t.id
                  ? "border-[#E5A95C]/70 bg-[#E5A95C]/15 text-[#E5A95C]"
                  : "border-white/[0.08] bg-[#111113] text-zinc-400 hover:text-white"
              }`}
            >
              {lang === "ka" ? t.ka : t.en}
            </button>
          ))}
        </div>

        {/* Book selector */}
        <div className="lg:col-span-4">
          <select
            aria-label={lang === "ka" ? "აირჩიე წიგნი" : "Select Bible Book"}
            value={bookCode}
            onChange={(e) => jumpTo(e.target.value, 1, 1)}
            className="w-full rounded-md border border-white/[0.12] bg-[#18181B] px-3 py-2 text-sm text-white outline-none focus:border-[#E5A95C]"
          >
            {filteredBooks.map((b, idx) => (
              <option key={b.code} value={b.code} className="bg-[#111113] text-white">
                {idx + 1}. {lang === "ka" ? `${b.ka} (${b.en})` : `${b.en} · ${b.ka}`}
              </option>
            ))}
          </select>
        </div>

        {/* Chapter selector + prev/next */}
        <div className="flex items-center gap-1.5 lg:col-span-3">
          <button
            type="button"
            disabled={!canGoPrev}
            onClick={() => canGoPrev && jumpTo(bookCode, chapterNumbers[currentChapterIdx - 1], 1)}
            className="rounded-md border border-white/[0.1] bg-[#18181B] px-2.5 py-2 text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white disabled:opacity-30"
            title={lang === "ka" ? "წინა თავი" : "Previous chapter"}
          >
            ←
          </button>
          <select
            aria-label={lang === "ka" ? "აირჩიე თავი" : "Select Chapter"}
            value={chapterNum}
            onChange={(e) => {
              setChapterNum(Number(e.target.value));
              setSelectedVerse(1);
            }}
            className="flex-1 rounded-md border border-white/[0.12] bg-[#18181B] px-2.5 py-2 font-mono text-sm tabular-nums text-white outline-none focus:border-[#E5A95C]"
          >
            {chapterNumbers.map((c) => (
              <option key={c} value={c} className="bg-[#111113] text-white">
                {lang === "ka" ? `თავი ${c}` : `Chapter ${c}`}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={!canGoNext}
            onClick={() => canGoNext && jumpTo(bookCode, chapterNumbers[currentChapterIdx + 1], 1)}
            className="rounded-md border border-white/[0.1] bg-[#18181B] px-2.5 py-2 text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white disabled:opacity-30"
            title={lang === "ka" ? "შემდეგი თავი" : "Next chapter"}
          >
            →
          </button>
        </div>

        {/* Filter verses in chapter */}
        <div className="lg:col-span-2">
          <input
            type="search"
            value={chapterQuery}
            onChange={(e) => setChapterQuery(e.target.value)}
            placeholder={lang === "ka" ? "ფილტრი თავში..." : "Filter chapter..."}
            className="w-full rounded-md border border-white/[0.12] bg-[#18181B] px-3 py-2 text-xs text-white placeholder:text-zinc-500 outline-none focus:border-[#E5A95C]"
          />
        </div>
      </div>

      {/* Main Split: Verses Reader (left 8 cols) + Live Cross-References & Patristic Sidebar (right 4 cols) */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Verses Column */}
        <div className="rounded-lg border border-white/[0.08] bg-[#09090B] p-4 md:p-6 lg:col-span-8">
          <div className="mb-4 flex items-center justify-between border-b border-white/[0.06] pb-3">
            <div>
              <h3 className="font-serif text-xl font-medium text-white">
                {lang === "ka" ? currentBook.ka : currentBook.en}{" "}
                <span className="font-mono text-[#E5A95C]">{chapterNum}</span>
              </h3>
              <p className="mt-0.5 font-mono text-[11px] text-zinc-500">
                {currentBook.testament === "OT"
                  ? lang === "ka"
                    ? "ძველი აღთქმა"
                    : "Old Testament"
                  : lang === "ka"
                  ? "ახალი აღთქმა"
                  : "New Testament"}{" "}
                · {versesList.length} {lang === "ka" ? "მუხლი" : "verses"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {showEnglishParallel && loadingEnglish && (
                <span className="font-mono text-[11px] text-zinc-500">
                  {lang === "ka" ? "EN იტვირთება..." : "Loading EN..."}
                </span>
              )}
              <button
                type="button"
                onClick={isSpeaking ? stopAudioReading : startAudioReading}
                className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  isSpeaking
                    ? "border-[#E5A95C] bg-[#E5A95C]/15 text-[#E5A95C]"
                    : "border-white/[0.1] bg-[#18181B] text-zinc-300 hover:border-[#E5A95C]/50 hover:text-white"
                }`}
              >
                {isSpeaking
                  ? lang === "ka"
                    ? "■ გაჩერება"
                    : "■ Stop Audio"
                  : lang === "ka"
                  ? "▶ ხმამაღლა"
                  : "▶ Listen"}
              </button>
            </div>
          </div>

          {/* Concise Plain-Georgian Book & Chapter Context Strip */}
          {(activeChapterCommentary || activeBookCommentary) && (
            <div className="mb-4 rounded-md border border-[#E5A95C]/25 bg-[#111113] px-3.5 py-2.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E5A95C]">
                {activeChapterCommentary
                  ? lang === "ka"
                    ? `თავის მოკლე განმარტება · ${activeChapterCommentary.titleKa}`
                    : `CHAPTER GUIDE · ${activeChapterCommentary.titleEn}`
                  : lang === "ka"
                  ? `წიგნის გასაღები · ${activeBookCommentary?.authorEraKa ?? ""}`
                  : `BOOK GUIDE · ${activeBookCommentary?.authorEraEn ?? ""}`}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                {activeChapterCommentary
                  ? lang === "ka"
                    ? activeChapterCommentary.summaryKa
                    : activeChapterCommentary.summaryEn
                  : lang === "ka"
                  ? activeBookCommentary?.themeKa
                  : activeBookCommentary?.themeEn}
              </p>
            </div>
          )}

          {loadingBook ? (
            <div className="space-y-3 py-8">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-5 animate-pulse rounded bg-white/[0.05]" />
              ))}
            </div>
          ) : bookError ? (
            <p className="py-8 text-sm text-zinc-400">{bookError}</p>
          ) : versesList.length === 0 ? (
            <p className="py-8 text-sm text-zinc-400">
              {lang === "ka"
                ? "ამ ფილტრით მუხლი ვერ მოიძებნა."
                : "No verses match your filter in this chapter."}
            </p>
          ) : (
            <div className="max-h-[620px] space-y-2 overflow-y-auto pr-1.5">
              {versesList.map((v) => {
                const isSelected = selectedVerse === v.num;
                const refCount = crossRefMap?.[`${bookCode}.${chapterNum}.${v.num}`]?.length ?? 0;
                const enText = englishVerses?.[String(v.num)];
                return (
                  <div
                    key={v.num}
                    ref={(el) => {
                      verseElRefs.current[v.num] = el;
                    }}
                    onClick={() => setSelectedVerse(v.num)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedVerse(v.num);
                      }
                    }}
                    className={`group rounded-md border px-3.5 py-2.5 transition-colors cursor-pointer ${
                      isSelected
                        ? "border-[#E5A95C]/50 bg-[#E5A95C]/[0.07]"
                        : "border-transparent hover:border-white/[0.08] hover:bg-white/[0.02]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 min-w-[1.75rem] font-mono text-xs font-semibold tabular-nums text-[#E5A95C]">
                        {v.num}
                      </span>
                      <div className="flex-1">
                        <p
                          style={{ fontSize: `${fontScale}rem`, lineHeight: 1.75 }}
                          className="text-zinc-100"
                        >
                          {chapterQuery ? highlightMatch(v.text, chapterQuery) : v.text}
                        </p>
                        {showEnglishParallel && enText && (
                          <p
                            style={{ fontSize: `${Math.max(0.82, fontScale * 0.88)}rem`, lineHeight: 1.6 }}
                            className="mt-1.5 border-l border-white/[0.12] pl-3 text-zinc-400"
                          >
                            {enText}
                          </p>
                        )}
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        {ALL_VERSE_COMMENTARIES[`${bookCode}.${chapterNum}.${v.num}`] && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedVerse(v.num);
                              setSidebarTab("commentary");
                            }}
                            className="rounded border border-[#E5A95C]/45 bg-[#E5A95C]/15 px-1.5 py-0.5 font-mono text-[9.5px] text-[#E5A95C] hover:bg-[#E5A95C]/25"
                          >
                            {lang === "ka" ? "განმარტება" : "Note"}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleBookmark(v.num, v.text);
                          }}
                          title={lang === "ka" ? "სანიშნეში დამატება" : "Bookmark verse"}
                          className={`rounded border px-1.5 py-0.5 font-mono text-[11px] transition-colors ${
                            savedNotes[`${bookCode}.${chapterNum}.${v.num}`]?.bookmarked
                              ? "border-[#E5A95C]/60 bg-[#E5A95C]/15 text-[#E5A95C]"
                              : "border-white/[0.08] bg-[#18181B] text-zinc-500 opacity-60 hover:text-[#E5A95C] group-hover:opacity-100"
                          }`}
                        >
                          ★
                        </button>
                        {refCount > 0 && (
                          <span
                            title={
                              lang === "ka"
                                ? `${refCount} ბიბლიური პარალელი`
                                : `${refCount} cross-references`
                            }
                            className="rounded border border-white/[0.08] bg-[#18181B] px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-zinc-400 group-hover:border-[#E5A95C]/40 group-hover:text-[#E5A95C]"
                          >
                            ↗ {refCount}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            downloadVersePosterPng({
                              bookTitle: lang === "ka" ? currentBook.ka : currentBook.en,
                              chapter: chapterNum,
                              verse: v.num,
                              text: v.text,
                              englishText: showEnglishParallel ? enText : undefined,
                              lang,
                            });
                          }}
                          title={lang === "ka" ? "მუხლის PNG პოსტერის შენახვა" : "Save verse as PNG poster"}
                          className="rounded border border-white/[0.08] bg-[#18181B] px-2 py-0.5 font-mono text-[10px] text-zinc-400 opacity-0 transition-opacity hover:border-[#E5A95C]/50 hover:text-[#E5A95C] group-hover:opacity-100 focus:opacity-100"
                        >
                          PNG ↓
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopyVerse(v.num, v.text);
                          }}
                          className="rounded border border-white/[0.08] bg-[#18181B] px-2 py-0.5 font-mono text-[10px] text-zinc-400 opacity-0 transition-opacity hover:border-white/25 hover:text-white group-hover:opacity-100 focus:opacity-100"
                        >
                          {copiedVerse === v.num
                            ? lang === "ka"
                              ? "დაკოპირდა"
                              : "Copied"
                            : lang === "ka"
                            ? "კოპირება"
                            : "Copy"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Bottom chapter navigation */}
          <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
            <button
              type="button"
              disabled={!canGoPrev}
              onClick={() => canGoPrev && jumpTo(bookCode, chapterNumbers[currentChapterIdx - 1], 1)}
              className="rounded-md border border-white/[0.1] bg-[#18181B] px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white disabled:opacity-30"
            >
              ← {lang === "ka" ? "წინა თავი" : "Previous Chapter"}
            </button>
            <span className="font-mono text-[11px] tabular-nums text-zinc-500">
              {chapterNum} / {chapterNumbers[chapterNumbers.length - 1] ?? 1}
            </span>
            <button
              type="button"
              disabled={!canGoNext}
              onClick={() => canGoNext && jumpTo(bookCode, chapterNumbers[currentChapterIdx + 1], 1)}
              className="rounded-md border border-white/[0.1] bg-[#18181B] px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white disabled:opacity-30"
            >
              {lang === "ka" ? "შემდეგი თავი" : "Next Chapter"} →
            </button>
          </div>
        </div>

        {/* Right Sidebar: Tabbed Commentary + Live Cross-References + Patristic & Notes */}
        <aside className="rounded-lg border border-white/[0.08] bg-[#09090B] p-4 md:p-5 lg:col-span-4">
          <div className="mb-3 grid grid-cols-2 gap-1 rounded-md border border-white/[0.08] bg-[#111113] p-1 sm:grid-cols-4 lg:grid-cols-2">
            <button
              type="button"
              onClick={() => setSidebarTab("commentary")}
              className={`rounded px-2 py-1.5 font-mono text-[11px] transition-colors ${
                sidebarTab === "commentary"
                  ? "bg-[#E5A95C]/15 text-[#E5A95C]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {lang === "ka" ? "განმარტება" : "Commentary"}
            </button>
            <button
              type="button"
              onClick={() => setSidebarTab("xrefs")}
              className={`rounded px-2 py-1.5 font-mono text-[11px] transition-colors ${
                sidebarTab === "xrefs"
                  ? "bg-[#E5A95C]/15 text-[#E5A95C]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {lang === "ka" ? "პარალელები" : "Cross-Refs"}
            </button>
            <button
              type="button"
              onClick={() => setSidebarTab("fathers")}
              className={`rounded px-2 py-1.5 font-mono text-[11px] transition-colors ${
                sidebarTab === "fathers"
                  ? "bg-[#E5A95C]/15 text-[#E5A95C]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {lang === "ka" ? "მამები" : "Fathers"}
            </button>
            <button
              type="button"
              onClick={() => setSidebarTab("notes")}
              className={`rounded px-2 py-1.5 font-mono text-[11px] transition-colors ${
                sidebarTab === "notes"
                  ? "bg-[#E5A95C]/15 text-[#E5A95C]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {lang === "ka"
                ? `სანიშნე (${savedNotesList.length})`
                : `Notes (${savedNotesList.length})`}
            </button>
          </div>

          {sidebarTab === "commentary" ? (
            <div className="max-h-[560px] space-y-3 overflow-y-auto pr-1">
              {/* 1. Selected Verse Deep Commentary (when available) */}
              {activeVerseCommentary && (
                <div className="rounded-md border border-[#E5A95C]/50 bg-[#E5A95C]/[0.07] p-3.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E5A95C]">
                    {lang === "ka"
                      ? `მუხლის განმარტება · ${currentBook.ka} ${chapterNum}:${selectedVerse}`
                      : `VERSE COMMENTARY · ${currentBook.en} ${chapterNum}:${selectedVerse}`}
                  </div>
                  <p className="mt-1.5 text-xs font-medium leading-relaxed text-white">
                    {lang === "ka" ? activeVerseCommentary.plainKa : activeVerseCommentary.plainEn}
                  </p>
                  <p className="mt-2 border-t border-white/[0.08] pt-2 text-xs leading-relaxed text-zinc-300">
                    {lang === "ka" ? activeVerseCommentary.depthKa : activeVerseCommentary.depthEn}
                  </p>
                </div>
              )}

              {/* 2. Chapter Deep Commentary (when available) */}
              {activeChapterCommentary && (
                <div className="rounded-md border border-white/[0.1] bg-[#111113] p-3.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E5A95C]">
                    {lang === "ka" ? `თავი ${chapterNum} · დეტალური ახსნა` : `CHAPTER ${chapterNum} GUIDE`}
                  </div>
                  <h4 className="mt-1 font-serif text-sm font-medium text-white">
                    {lang === "ka" ? activeChapterCommentary.titleKa : activeChapterCommentary.titleEn}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                    {lang === "ka" ? activeChapterCommentary.summaryKa : activeChapterCommentary.summaryEn}
                  </p>
                  <div className="mt-2.5 rounded border border-white/[0.06] bg-[#09090B] p-2.5">
                    <div className="font-mono text-[9.5px] uppercase tracking-wider text-zinc-500">
                      {lang === "ka" ? "ძველი ქართული სიტყვები" : "TEXT & TRANSLATION NOTE"}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-zinc-300">
                      {lang === "ka"
                        ? activeChapterCommentary.oldGeorgianNoteKa
                        : activeChapterCommentary.oldGeorgianNoteEn}
                    </p>
                  </div>
                  <p className="mt-2.5 border-l-2 border-[#E5A95C]/60 pl-2.5 text-xs leading-relaxed text-zinc-200">
                    {lang === "ka" ? activeChapterCommentary.takeawayKa : activeChapterCommentary.takeawayEn}
                  </p>
                </div>
              )}

              {/* 3. Book-Level Commentary (Available for ALL 66 Books) */}
              {activeBookCommentary && (
                <div className="rounded-md border border-white/[0.08] bg-[#111113] p-3.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                    {lang === "ka"
                      ? `წიგნის განმარტება · ${activeBookCommentary.authorEraKa}`
                      : `BOOK OVERVIEW · ${activeBookCommentary.authorEraEn}`}
                  </div>
                  <h4 className="mt-1 font-serif text-base text-white">
                    {lang === "ka" ? currentBook.ka : currentBook.en}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-200">
                    {lang === "ka" ? activeBookCommentary.themeKa : activeBookCommentary.themeEn}
                  </p>
                  <div className="mt-2.5 rounded border border-white/[0.06] bg-[#09090B] p-2.5">
                    <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#E5A95C]">
                      {lang === "ka" ? "როგორ წავიკითხოთ (გასაღები)" : "HOW TO READ THIS BOOK"}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                      {lang === "ka"
                        ? activeBookCommentary.readingKeyKa
                        : activeBookCommentary.readingKeyEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const t = parseRefTarget(activeBookCommentary.anchorRef);
                      if (t) jumpTo(t.code, t.chapter, t.verse);
                    }}
                    className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] text-[#E5A95C] hover:underline"
                  >
                    {lang === "ka"
                      ? `საყრდენი მუხლი (${activeBookCommentary.anchorRef}) →`
                      : `Anchor Verse (${activeBookCommentary.anchorRef}) →`}
                  </button>
                </div>
              )}
              {/* 4. Auto-Detected Old Georgian -> Modern Georgian Glossary for This Chapter */}
              {chapterOldGeorgianWords.length > 0 && (
                <div className="rounded-md border border-white/[0.08] bg-[#111113] p-3.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E5A95C]">
                    {lang === "ka"
                      ? `ძველი ქართული სიტყვები ამ თავში (${chapterOldGeorgianWords.length})`
                      : `OLD GEORGIAN GLOSSARY IN THIS CHAPTER (${chapterOldGeorgianWords.length})`}
                  </div>
                  <div className="mt-2 space-y-1.5">
                    {chapterOldGeorgianWords.map((w) => (
                      <div
                        key={w.stem}
                        className="flex items-baseline justify-between gap-2 border-b border-white/[0.05] pb-1 text-[11px] last:border-b-0 last:pb-0"
                      >
                        <span className="font-serif font-medium text-[#E5A95C]">{w.oldKa}</span>
                        <span className="text-right text-zinc-300">
                          {lang === "ka" ? w.modernKa : w.en}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : sidebarTab === "xrefs" ? (
            <>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E5A95C]">
                {lang === "ka" ? "ცოცხალი პარალელები · OpenBible" : "LIVE CROSS-REFERENCES · OPENBIBLE"}
              </p>
              <h4 className="mt-1 font-serif text-lg text-white">
                {selectedVerse
                  ? `${lang === "ka" ? currentBook.ka : currentBook.en} ${chapterNum}:${selectedVerse}`
                  : lang === "ka"
                  ? "აირჩიე მუხლი"
                  : "Select a verse"}
              </h4>
              <p className="mt-1 text-xs text-zinc-400">
                {lang === "ka"
                  ? "დააკლიკე ნებისმიერ პარალელს — მკითხველი პირდაპირ იმ წიგნსა და მუხლზე გადავა."
                  : "Click any parallel to jump directly to that book, chapter, and verse."}
              </p>

              <div className="mt-4 max-h-[500px] space-y-2 overflow-y-auto pr-1">
                {loadingCrossRefs ? (
                  <p className="py-4 font-mono text-xs text-zinc-500">
                    {lang === "ka" ? "პარალელები იტვირთება..." : "Loading cross-references..."}
                  </p>
                ) : activeCrossRefs.length === 0 ? (
                  <div className="rounded-md border border-white/[0.06] bg-[#111113] p-4 text-xs text-zinc-400">
                    {lang === "ka"
                      ? "ამ მუხლზე OpenBible ბაზაში პირდაპირი პარალელი არ არის — სცადე სხვა მუხლი (მაგ. იოანე 1:1 ან დაბადება 1:1)."
                      : "No direct cross-references recorded for this verse. Try John 1:1 or Genesis 1:1."}
                  </div>
                ) : (
                  activeCrossRefs.map((entry) => {
                    const target = parseRefTarget(entry.to);
                    const label = formatCrossRefLabel(entry.to, lang);
                    return (
                      <button
                        key={entry.to}
                        type="button"
                        onClick={() => {
                          if (target) {
                            jumpTo(target.code, target.chapter, target.verse);
                          }
                        }}
                        className="flex w-full items-center justify-between rounded-md border border-white/[0.08] bg-[#111113] px-3 py-2.5 text-left transition-colors hover:border-[#E5A95C]/50 hover:bg-[#18181B]"
                      >
                        <div>
                          <div className="text-xs font-medium text-zinc-100">{label}</div>
                          <div className="mt-0.5 font-mono text-[10px] text-zinc-500">
                            {entry.to}
                          </div>
                        </div>
                        <span className="rounded bg-[#E5A95C]/10 px-2 py-0.5 font-mono text-[10px] tabular-nums text-[#E5A95C]">
                          ★ {entry.votes}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </>
          ) : sidebarTab === "fathers" ? (
            <>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E5A95C]">
                {lang === "ka" ? "პატრისტიკა და აზროვნების ატლასი" : "PATRISTICS & ATLAS LINKS"}
              </p>
              <h4 className="mt-1 font-serif text-lg text-white">
                {lang === "ka" ? currentBook.ka : currentBook.en}
              </h4>
              <p className="mt-1 text-xs text-zinc-400">
                {lang === "ka"
                  ? "როგორ კითხულობდნენ ამ წიგნს წმინდა მამები, ქართველი მოაზროვნეები და ფილოსოფოსები."
                  : "How Church Fathers, Georgian scholars, and philosophers interpreted this book."}
              </p>

              <div className="mt-4 max-h-[500px] space-y-3 overflow-y-auto pr-1">
                {bookPatristicNotes.map((note) => (
                  <div
                    key={`${note.nodeId}-${note.authorEn}`}
                    className="rounded-md border border-white/[0.08] bg-[#111113] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-white">
                        {lang === "ka" ? note.authorKa : note.authorEn}
                      </span>
                      <span className="font-mono text-[10px] text-[#E5A95C]">
                        {note.century}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                      {lang === "ka" ? note.ka : note.en}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setLens("atlas");
                        selectNode(note.nodeId);
                      }}
                      className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] text-[#E5A95C] hover:underline"
                    >
                      {lang === "ka" ? "ატლასზე გახსნა →" : "Open in Atlas →"}
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E5A95C]">
                  {lang === "ka" ? "ჩემი სანიშნეები და შენიშვნები" : "MY BOOKMARKS & NOTES"}
                </p>
                {savedNotesList.length > 0 && (
                  <button
                    type="button"
                    onClick={exportNotesMarkdown}
                    className="rounded border border-white/[0.1] bg-[#18181B] px-2 py-0.5 font-mono text-[10px] text-zinc-300 hover:border-[#E5A95C]/50 hover:text-[#E5A95C]"
                  >
                    .MD ↓
                  </button>
                )}
              </div>

              {/* Active verse personal note editor */}
              {selectedVerse && (
                <div className="mt-3 rounded-md border border-white/[0.08] bg-[#111113] p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#E5A95C]">
                      {lang === "ka" ? currentBook.ka : currentBook.en} {chapterNum}:{selectedVerse}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(selectedVerse, selectedVerseText)}
                      className="font-mono text-[10px] text-zinc-400 hover:text-[#E5A95C]"
                    >
                      {savedNotes[`${bookCode}.${chapterNum}.${selectedVerse}`]?.bookmarked
                        ? lang === "ka"
                          ? "★ შენახულია"
                          : "★ Saved"
                        : lang === "ka"
                        ? "☆ დაამატე სანიშნე"
                        : "☆ Bookmark"}
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={savedNotes[`${bookCode}.${chapterNum}.${selectedVerse}`]?.note ?? ""}
                    onChange={(e) =>
                      updateVerseNote(selectedVerse, selectedVerseText, e.target.value)
                    }
                    placeholder={
                      lang === "ka"
                        ? "ჩაწერე შენი ფიქრი ან კომენტარი ამ მუხლზე..."
                        : "Write your personal reflection or study note on this verse..."
                    }
                    className="mt-2 w-full resize-none rounded border border-white/[0.1] bg-[#09090B] p-2 text-xs text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-[#E5A95C]"
                  />
                </div>
              )}

              {/* Saved Bookmarks & Notes list */}
              <div className="mt-3 max-h-[340px] space-y-2 overflow-y-auto pr-1">
                {savedNotesList.length === 0 ? (
                  <div className="rounded-md border border-white/[0.06] bg-[#111113] p-4 text-xs text-zinc-400">
                    {lang === "ka"
                      ? "ჯერ სანიშნე არ გაქვს. დააკლიკე ★ ნებისმიერ მუხლზე ან ჩაწერე შენიშვნა ზემოთ."
                      : "No bookmarks yet. Click ★ on any verse or add a note above."}
                  </div>
                ) : (
                  savedNotesList.map((item) => {
                    const meta = BOOK_BY_CODE.get(item.bookCode);
                    const title = meta ? (lang === "ka" ? meta.ka : meta.en) : item.bookCode;
                    return (
                      <button
                        key={item.ref}
                        type="button"
                        onClick={() => jumpTo(item.bookCode, item.chapter, item.verse)}
                        className="block w-full rounded-md border border-white/[0.08] bg-[#111113] p-3 text-left transition-colors hover:border-[#E5A95C]/50 hover:bg-[#18181B]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-medium text-[#E5A95C]">
                            ★ {title} {item.chapter}:{item.verse}
                          </span>
                          <span className="font-mono text-[10px] text-zinc-500">→</span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-[11px] text-zinc-400">
                          „{item.excerpt}“
                        </p>
                        {item.note.trim() && (
                          <p className="mt-1.5 border-l-2 border-[#E5A95C]/50 pl-2 text-xs text-zinc-200">
                            {item.note}
                          </p>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}

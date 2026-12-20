import { ALL_BIBLE_BOOKS_77 } from "./bibleBooks";
import { SYNC_STORAGE_KEYS } from "./syncCode";

export const PORTFOLIO_EXTRA_KEYS = [
  "logos-atlas-explored-v1",
  "logos-atlas-read-chapters-v20",
] as const;

export const PORTFOLIO_ALL_KEYS = [
  ...SYNC_STORAGE_KEYS,
  ...PORTFOLIO_EXTRA_KEYS,
] as const;

export const TOTAL_REAL_BIBLE_CHAPTERS_77 = 1344;

export const BIBLE_BOOK_CHAPTER_COUNTS_77: Record<string, number> = {
  // OT (39)
  GEN: 50, EXO: 40, LEV: 27, NUM: 36, DEU: 34, JOS: 24, JDG: 21, RUT: 4,
  "1SA": 31, "2SA": 24, "1KI": 22, "2KI": 25, "1CH": 29, "2CH": 36, EZR: 10, NEH: 13, EST: 10,
  JOB: 42, PSA: 150, PRO: 31, ECC: 12, SNG: 8,
  ISA: 66, JER: 52, LAM: 5, EZK: 48, DAN: 12,
  HOS: 14, JOL: 3, AMO: 9, OBA: 1, JON: 4, MIC: 7, NAM: 3, HAB: 3, ZEP: 3, HAG: 2, ZEC: 14, MAL: 4,
  // NT (27)
  MAT: 28, MRK: 16, LUK: 24, JHN: 21, ACT: 28,
  ROM: 16, "1CO": 16, "2CO": 13, GAL: 6, EPH: 6, PHP: 4, COL: 4,
  "1TH": 5, "2TH": 3, "1TI": 6, "2TI": 4, TIT: 3, PHM: 1,
  HEB: 13, JAS: 5, "1PE": 5, "2PE": 3, "1JN": 5, "2JN": 1, "3JN": 1, JUD: 1, REV: 22,
  // DC (11)
  TOB: 14, JDT: 16, WIS: 19, SIR: 51, BAR: 5, LJE: 1,
  "1MA": 16, "2MA": 15, "3MA": 7, "1ES": 9, "2ES": 16,
};

export function getBookChapterCount(bookCode: string): number {
  return BIBLE_BOOK_CHAPTER_COUNTS_77[bookCode] ?? 1;
}

export interface PortfolioSnapshot {
  totalChaptersRead: number;
  totalBibleChapters: number;
  completionPct: number;
  booksStarted: number;
  booksCompleted: number;
  planDaysDone: number;
  savedNotesCount: number;
  quizBestScore: number;
  exploredNodesCount: number;
  readChaptersByBook: Record<string, number[]>;
}

export interface PortfolioBackupFile {
  app: "logos-atlas";
  version: 20;
  exportedAt: string;
  data: Record<string, string>;
}

export interface QuotePreset {
  id: string;
  category: "scripture" | "patristic" | "georgian";
  textKa: string;
  textEn: string;
  sourceKa: string;
  sourceEn: string;
  era: string;
}

export const QUOTE_STUDIO_PRESETS: QuotePreset[] = [
  {
    id: "jhn-1-5",
    category: "scripture",
    textKa: "და ნათელი იგი ბნელსა შინა ჩანს, და ბნელი იგი მას ვერ ეწია.",
    textEn: "The light shines in the darkness, and the darkness has not overcome it.",
    sourceKa: "იოანეს სახარება 1:5",
    sourceEn: "Gospel of John 1:5",
    era: "I ს.",
  },
  {
    id: "sir-1-1",
    category: "scripture",
    textKa: "ყოველი სიბრძნე უფლისაგან არის და მასთანაა საუკუნოდ.",
    textEn: "All wisdom is from the Lord, and with Him it remains forever.",
    sourceKa: "სიბრძნე ზირაქისა 1:1",
    sourceEn: "Sirach 1:1",
    era: "ძვ. წ. II ს.",
  },
  {
    id: "wis-7-26",
    category: "scripture",
    textKa: "რამეთუ იგი არს ბრწყინვალებაჲ მარადიულისა ნათლისაჲ და სარკე შეუბილწველი ღმრთისა მოქმედებისაჲ.",
    textEn: "For she is a reflection of eternal light, a spotless mirror of the working of God.",
    sourceKa: "სიბრძნე სოლომონისა 7:26",
    sourceEn: "Wisdom of Solomon 7:26",
    era: "ძვ. წ. I ს.",
  },
  {
    id: "1es-4-41",
    category: "scripture",
    textKa: "დიდი არს ჭეშმარიტებაჲ და უძლიერეს ყოველთა.",
    textEn: "Great is truth, and strongest of all.",
    sourceKa: "1 ეზრა 4:41",
    sourceEn: "1 Esdras 4:41",
    era: "ძვ. წ. II ს.",
  },
  {
    id: "1co-13-8",
    category: "scripture",
    textKa: "სიყუარული არასადა დავარდების.",
    textEn: "Love never fails.",
    sourceKa: "1 კორინთელთა 13:8",
    sourceEn: "1 Corinthians 13:8",
    era: "ახ. წ. 55",
  },
  {
    id: "nyssa-image",
    category: "patristic",
    textKa: "თავისუფლება არის ღვთის ხატების მთავარი გვირგვინი ადამიანში.",
    textEn: "Self-determining freedom is the royal crown of God's image in humanity.",
    sourceKa: "წმ. გრიგოლ ნოსელი · ადამიანის აგებულებისათვის",
    sourceEn: "St. Gregory of Nyssa · On the Making of Man",
    era: "IV ს.",
  },
  {
    id: "maximus-logos",
    category: "patristic",
    textKa: "ყოველი ქმნილების შიდა აზრი ერთ მარადიულ ლოგოსში იყრის თავს.",
    textEn: "The inner logos of every creature converges in the one eternal Logos.",
    sourceKa: "წმ. მაქსიმე აღმსარებელი · ამბიგუა",
    sourceEn: "St. Maximus the Confessor · Ambigua",
    era: "VII ს.",
  },
  {
    id: "chrysostom-mercy",
    category: "patristic",
    textKa: "უმაღლესი თეოლოგია ყოველთვის ყოველდღიურ სიმდაბლესა და მოწყალებას ემსახურება.",
    textEn: "The highest theology always serves everyday humility and mercy.",
    sourceKa: "წმ. იოანე ოქროპირი · ჰომილიები ფილიპელთა მიმართ",
    sourceEn: "St. John Chrysostom · Homilies on Philippians",
    era: "IV–V ს.",
  },
  {
    id: "rustaveli-evil",
    category: "georgian",
    textKa: "ბოროტსა სძლია კეთილმან, არსება მისი გრძელია.",
    textEn: "Good has conquered evil; its essence is enduring.",
    sourceKa: "შოთა რუსთაველი · ვეფხისტყაოსანი",
    sourceEn: "Shota Rustaveli · The Knight in the Panther's Skin",
    era: "XII ს.",
  },
  {
    id: "ilia-truth",
    category: "georgian",
    textKa: "მოძრაობა და მარტო მოძრაობა არის, ჩემო თერგო, ქვეყნის ღონისა და სიცოცხლის მიმცემი.",
    textEn: "Movement, and movement alone, gives strength and life to a nation.",
    sourceKa: "წმ. ილია ჭავჭავაძე · მგზავრის წერილები",
    sourceEn: "St. Ilia Chavchavadze · Letters of a Traveler",
    era: "XIX ს.",
  },
  {
    id: "mamardashvili-thought",
    category: "georgian",
    textKa: "აზროვნება არის ძალისხმევა, რომელიც ყოველ წამს თავიდან უნდა გაიმეორო, რომ ცოცხალი დარჩეს.",
    textEn: "Thought is an effort that must be renewed each moment to remain alive.",
    sourceKa: "მერაბ მამარდაშვილი · საუბრები ფილოსოფიაზე",
    sourceEn: "Merab Mamardashvili · Lectures on Philosophy",
    era: "XX ს.",
  },
];

function safeJsonParse<T>(raw: string | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function parsePortfolioSnapshot(
  rawStorage: Record<string, string>
): PortfolioSnapshot {
  const readSetByBook = new Map<string, Set<number>>();

  // Merge legacy heatmap ("GEN.1": true or ["GEN.1"]) + v20 map ({ GEN: [1, 2] })
  const legacyHeatmap = safeJsonParse<unknown>(
    rawStorage["logos_atlas_bible_heatmap_v1"],
    null
  );
  if (Array.isArray(legacyHeatmap)) {
    for (const item of legacyHeatmap) {
      if (typeof item === "string" && item.includes(".")) {
        const [code, chStr] = item.split(".");
        const ch = Number(chStr);
        if (code && Number.isFinite(ch) && ch > 0) {
          const set = readSetByBook.get(code) ?? new Set<number>();
          set.add(ch);
          readSetByBook.set(code, set);
        }
      }
    }
  } else if (legacyHeatmap && typeof legacyHeatmap === "object") {
    for (const [key, val] of Object.entries(legacyHeatmap as Record<string, unknown>)) {
      if (key.includes(".") && val) {
        const [code, chStr] = key.split(".");
        const ch = Number(chStr);
        if (code && Number.isFinite(ch) && ch > 0) {
          const set = readSetByBook.get(code) ?? new Set<number>();
          set.add(ch);
          readSetByBook.set(code, set);
        }
      }
    }
  }

  const v20Map = safeJsonParse<Record<string, number[]>>(
    rawStorage["logos-atlas-read-chapters-v20"],
    {}
  );
  if (v20Map && typeof v20Map === "object" && !Array.isArray(v20Map)) {
    for (const [code, list] of Object.entries(v20Map)) {
      if (!Array.isArray(list)) continue;
      const set = readSetByBook.get(code) ?? new Set<number>();
      for (const n of list) {
        if (typeof n === "number" && Number.isFinite(n) && n > 0) set.add(n);
      }
      readSetByBook.set(code, set);
    }
  }

  const readChaptersByBook: Record<string, number[]> = {};
  let totalChaptersRead = 0;
  let booksStarted = 0;
  let booksCompleted = 0;

  for (const book of ALL_BIBLE_BOOKS_77) {
    const set = readSetByBook.get(book.code);
    if (set && set.size > 0) {
      const sorted = Array.from(set).sort((a, b) => a - b);
      readChaptersByBook[book.code] = sorted;
      totalChaptersRead += sorted.length;
      booksStarted++;
      if (sorted.length >= getBookChapterCount(book.code)) booksCompleted++;
    }
  }

  const plan = safeJsonParse<unknown[]>(rawStorage["logos-atlas-bible-plan-v1"], []);
  const notes = safeJsonParse<Record<string, unknown>>(
    rawStorage["logos-atlas-bible-notes-v1"],
    {}
  );
  const explored = safeJsonParse<unknown[]>(
    rawStorage["logos-atlas-explored-v1"],
    []
  );
  const quizBestRaw = Number(rawStorage["logos-atlas-quiz-best-v1"] ?? "0");
  const quizBestScore = Number.isFinite(quizBestRaw) ? Math.max(0, quizBestRaw) : 0;

  const completionPct = Math.min(
    100,
    Math.round((totalChaptersRead / TOTAL_REAL_BIBLE_CHAPTERS_77) * 1000) / 10
  );

  return {
    totalChaptersRead,
    totalBibleChapters: TOTAL_REAL_BIBLE_CHAPTERS_77,
    completionPct,
    booksStarted,
    booksCompleted,
    planDaysDone: Array.isArray(plan) ? plan.length : 0,
    savedNotesCount:
      notes && typeof notes === "object" && !Array.isArray(notes)
        ? Object.keys(notes).length
        : 0,
    quizBestScore,
    exploredNodesCount: Array.isArray(explored) ? explored.length : 0,
    readChaptersByBook,
  };
}

export function collectPortfolioStorage(): Record<string, string> {
  const out: Record<string, string> = {};
  if (typeof window === "undefined") return out;
  for (const key of PORTFOLIO_ALL_KEYS) {
    try {
      const val = window.localStorage.getItem(key);
      if (val !== null) out[key] = val;
    } catch {
      // ignore storage errors
    }
  }
  return out;
}

export function exportPortfolioJson(rawStorage: Record<string, string>): string {
  const allowed = new Set<string>(PORTFOLIO_ALL_KEYS);
  const cleanData: Record<string, string> = {};
  for (const [k, v] of Object.entries(rawStorage)) {
    if (allowed.has(k) && typeof v === "string") {
      cleanData[k] = v;
    }
  }
  const payload: PortfolioBackupFile = {
    app: "logos-atlas",
    version: 20,
    exportedAt: new Date().toISOString(),
    data: cleanData,
  };
  return JSON.stringify(payload, null, 2);
}

export function parsePortfolioBackupJson(
  jsonText: string
): Record<string, string> | null {
  try {
    const parsed = JSON.parse(jsonText) as Partial<PortfolioBackupFile>;
    if (
      !parsed ||
      parsed.app !== "logos-atlas" ||
      typeof parsed.data !== "object" ||
      parsed.data === null ||
      Array.isArray(parsed.data)
    ) {
      return null;
    }
    const allowed = new Set<string>(PORTFOLIO_ALL_KEYS);
    const clean: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed.data)) {
      if (allowed.has(k) && typeof v === "string") {
        clean[k] = v;
      }
    }
    return clean;
  } catch {
    return null;
  }
}

export function applyPortfolioBackup(data: Record<string, string>): number {
  if (typeof window === "undefined") return 0;
  const allowed = new Set<string>(PORTFOLIO_ALL_KEYS);
  let count = 0;
  for (const [k, v] of Object.entries(data)) {
    if (!allowed.has(k) || typeof v !== "string") continue;
    try {
      window.localStorage.setItem(k, v);
      count++;
    } catch {
      // ignore
    }
  }
  return count;
}

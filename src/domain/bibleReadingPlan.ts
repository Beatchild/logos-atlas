import { BIBLE_BOOKS } from "./bibleBooks";

export interface ReadingPlanChapterRef {
  bookCode: string;
  bookKa: string;
  bookEn: string;
  chapter: number;
}

export interface ReadingPlanDay {
  day: number; // 1..365
  chapters: ReadingPlanChapterRef[];
}

// Canonical chapter counts matching our 66 Georgian Bible JSON shards (1,185 chapters total)
const BOOK_CHAPTER_COUNTS: Record<string, number> = {
  GEN: 50, EXO: 40, LEV: 27, NUM: 36, DEU: 34, JOS: 24, JDG: 21, RUT: 4,
  "1SA": 31, "2SA": 24, "1KI": 22, "2KI": 25, "1CH": 29, "2CH": 36, EZR: 10, NEH: 13, EST: 10,
  JOB: 42, PSA: 150, PRO: 31, ECC: 12, SNG: 8,
  ISA: 66, JER: 52, LAM: 5, EZK: 48, DAN: 12,
  HOS: 14, JOL: 3, AMO: 9, OBA: 1, JON: 4, MIC: 7, NAH: 3, HAB: 3, ZEP: 3, HAG: 2, ZEC: 14, MAL: 4,
  MAT: 28, MRK: 16, LUK: 24, JHN: 21, ACT: 28,
  ROM: 16, "1CO": 16, "2CO": 13, GAL: 6, EPH: 6, PHP: 4, COL: 4,
  "1TH": 5, "2TH": 3, "1TI": 6, "2TI": 4, TIT: 3, PHM: 1,
  HEB: 13, JAS: 5, "1PE": 5, "2PE": 3, "1JN": 5, "2JN": 1, "3JN": 1, JUD: 1, REV: 22,
};

let cachedPlan: ReadingPlanDay[] | null = null;

/**
 * Generates a deterministic 365-day reading plan covering all 66 books & 1,189 canonical chapters
 * (3-4 chapters per day, evenly distributed across all 365 days).
 */
export function getBibleReadingPlan365(): ReadingPlanDay[] {
  if (cachedPlan) return cachedPlan;

  const allChapters: ReadingPlanChapterRef[] = [];
  for (const book of BIBLE_BOOKS) {
    const count = BOOK_CHAPTER_COUNTS[book.code] ?? 1;
    for (let ch = 1; ch <= count; ch++) {
      allChapters.push({
        bookCode: book.code,
        bookKa: book.ka,
        bookEn: book.en,
        chapter: ch,
      });
    }
  }

  const total = allChapters.length;
  const plan: ReadingPlanDay[] = [];
  for (let d = 0; d < 365; d++) {
    const start = Math.floor((d * total) / 365);
    const end = Math.floor(((d + 1) * total) / 365);
    plan.push({
      day: d + 1,
      chapters: allChapters.slice(start, end),
    });
  }

  cachedPlan = plan;
  return plan;
}

export function formatDayRangeLabel(day: ReadingPlanDay, lang: "ka" | "en"): string {
  if (day.chapters.length === 0) return "";
  const first = day.chapters[0];
  const last = day.chapters[day.chapters.length - 1];
  const firstName = lang === "ka" ? first.bookKa : first.bookEn;
  const lastName = lang === "ka" ? last.bookKa : last.bookEn;

  if (first.bookCode === last.bookCode) {
    if (first.chapter === last.chapter) {
      return `${firstName} ${first.chapter}`;
    }
    return `${firstName} ${first.chapter}–${last.chapter}`;
  }
  return `${firstName} ${first.chapter} – ${lastName} ${last.chapter}`;
}

import {
  PATRISTIC_CATENA_FATHERS,
  PATRISTIC_CATENA_PASSAGES,
  type CatenaFather,
  type CatenaPassage,
  type CatenaSense,
} from "@/data/knowledge/patristic-catena";
import { ALL_BIBLE_BOOKS_77 } from "./bibleBooks";

const FATHER_BY_ID = new Map<string, CatenaFather>(
  PATRISTIC_CATENA_FATHERS.map((f) => [f.id, f])
);

const BOOK_BY_CODE = new Map(ALL_BIBLE_BOOKS_77.map((b) => [b.code, b]));

export interface CatenaFilterOptions {
  fatherId?: string | null;
  testament?: "ALL" | "OT" | "DC" | "NT";
  sense?: CatenaSense | "ALL";
  query?: string;
}

export function getCatenaFather(fatherId: string): CatenaFather | undefined {
  return FATHER_BY_ID.get(fatherId);
}

export function getCatenaBookLabel(bookCode: string, lang: "ka" | "en"): string {
  const meta = BOOK_BY_CODE.get(bookCode);
  if (!meta) return bookCode;
  return lang === "ka" ? meta.ka : meta.en;
}

export function formatCatenaRef(passage: CatenaPassage, lang: "ka" | "en"): string {
  const book = getCatenaBookLabel(passage.bookCode, lang);
  const range =
    passage.verseStart === passage.verseEnd
      ? `${passage.verseStart}`
      : `${passage.verseStart}–${passage.verseEnd}`;
  return `${book} ${passage.chapter}:${range}`;
}

export function filterCatenaPassages(options: CatenaFilterOptions = {}): CatenaPassage[] {
  const { fatherId = null, testament = "ALL", sense = "ALL", query = "" } = options;
  const q = query.trim().toLowerCase();

  return PATRISTIC_CATENA_PASSAGES.map((passage) => {
    if (testament !== "ALL" && passage.testament !== testament) return null;

    const matchingEntries = passage.entries.filter((entry) => {
      if (fatherId && entry.fatherId !== fatherId) return false;
      if (sense !== "ALL" && entry.sense !== sense) return false;
      if (!q) return true;
      const father = FATHER_BY_ID.get(entry.fatherId);
      const haystack = [
        passage.titleKa,
        passage.titleEn,
        passage.themeKa,
        passage.themeEn,
        passage.bookCode,
        entry.workKa,
        entry.workEn,
        entry.commentaryKa,
        entry.commentaryEn,
        entry.keyInsightKa,
        entry.keyInsightEn,
        father?.nameKa ?? "",
        father?.nameEn ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (matchingEntries.length === 0) return null;
    return {
      ...passage,
      entries: matchingEntries,
    };
  }).filter((p): p is CatenaPassage => p !== null);
}

export function getCatenaForChapter(bookCode: string, chapter: number): CatenaPassage[] {
  return PATRISTIC_CATENA_PASSAGES.filter(
    (p) => p.bookCode === bookCode && p.chapter === chapter
  );
}

export function getCatenaStats() {
  const fatherCounts = new Map<string, number>();
  let totalEntries = 0;
  for (const p of PATRISTIC_CATENA_PASSAGES) {
    for (const e of p.entries) {
      totalEntries++;
      fatherCounts.set(e.fatherId, (fatherCounts.get(e.fatherId) ?? 0) + 1);
    }
  }
  return {
    totalPassages: PATRISTIC_CATENA_PASSAGES.length,
    totalEntries,
    totalFathers: PATRISTIC_CATENA_FATHERS.length,
    fatherCounts,
  };
}

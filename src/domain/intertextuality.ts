import {
  INTERTEXT_LINKS,
  type IntertextLink,
  type IntertextRef,
  type IntertextType,
} from "@/data/knowledge/intertextuality-ot-nt";

/**
 * The reader uses the Georgian (Septuagint-based) Psalter numbering, while the
 * dataset cites Psalms in standard English/Hebrew numbering.
 * Returns the approximate chapter in the Georgian Psalter.
 */
export function toGeorgianPsalmChapter(englishChapter: number): number {
  const n = englishChapter;
  if (n <= 8) return n;
  if (n === 9 || n === 10) return 9;
  if (n >= 11 && n <= 113) return n - 1;
  if (n === 114 || n === 115) return 113;
  if (n === 116) return 115;
  if (n >= 117 && n <= 146) return n - 1;
  if (n === 147) return 146;
  return n;
}

export function readerChapterFor(ref: IntertextRef): number {
  return ref.bookCode === "PSA" ? toGeorgianPsalmChapter(ref.chapter) : ref.chapter;
}

/**
 * Chapters that are absent from the bundled Georgian Bible text files
 * (public/bible/ka). Verified against the files; the reader cannot open them.
 */
export const MISSING_SOURCE_CHAPTERS: ReadonlySet<string> = new Set([
  // Empty on the original source site as well (orthodox.ge), so they cannot be recovered from it.
  "PSA.94",
  "PRO.26",
  "PRO.27",
]);

export function isReaderChapterAvailable(ref: IntertextRef): boolean {
  return !MISSING_SOURCE_CHAPTERS.has(`${ref.bookCode}.${readerChapterFor(ref)}`);
}

export function formatRef(ref: IntertextRef, bookName: string): string {
  return `${bookName} ${ref.chapter}:${ref.verses}`;
}

export interface IntertextFilter {
  type?: IntertextType | "all";
  ntBook?: string | "all";
  query?: string;
}

export function filterIntertextLinks(
  filter: IntertextFilter,
  links: IntertextLink[] = INTERTEXT_LINKS
): IntertextLink[] {
  const q = (filter.query ?? "").trim().toLowerCase();
  return links.filter((l) => {
    if (filter.type && filter.type !== "all" && l.type !== filter.type) return false;
    if (filter.ntBook && filter.ntBook !== "all" && l.nt.bookCode !== filter.ntBook) return false;
    if (!q) return true;
    return `${l.titleKa} ${l.titleEn} ${l.noteKa} ${l.noteEn} ${l.ot.bookCode} ${l.nt.bookCode}`
      .toLowerCase()
      .includes(q);
  });
}

export interface IntertextStats {
  total: number;
  byType: Record<IntertextType, number>;
  byNtBook: Array<{ bookCode: string; count: number }>;
  byOtBook: Array<{ bookCode: string; count: number }>;
}

export function computeIntertextStats(links: IntertextLink[] = INTERTEXT_LINKS): IntertextStats {
  const byType: Record<IntertextType, number> = { quote: 0, allusion: 0, typology: 0 };
  const nt = new Map<string, number>();
  const ot = new Map<string, number>();
  for (const l of links) {
    byType[l.type]++;
    nt.set(l.nt.bookCode, (nt.get(l.nt.bookCode) ?? 0) + 1);
    ot.set(l.ot.bookCode, (ot.get(l.ot.bookCode) ?? 0) + 1);
  }
  const toSorted = (m: Map<string, number>) =>
    Array.from(m, ([bookCode, count]) => ({ bookCode, count })).sort(
      (a, b) => b.count - a.count || a.bookCode.localeCompare(b.bookCode)
    );
  return { total: links.length, byType, byNtBook: toSorted(nt), byOtBook: toSorted(ot) };
}

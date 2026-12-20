import { ALL_BIBLE_BOOKS_77 } from "./bibleBooks";

export type ConcordanceCorpusRow = [number, number, number, string]; // [bookIdx, chapter, verse, text]

export type ConcordanceScope = "ALL" | "OT" | "DC" | "NT";

export interface ConcordanceHit {
  bookIdx: number;
  bookCode: string;
  bookKa: string;
  bookEn: string;
  testament: "OT" | "DC" | "NT";
  chapter: number;
  verse: number;
  text: string;
}

export interface BookFrequencyBin {
  bookIdx: number;
  bookCode: string;
  bookKa: string;
  bookEn: string;
  testament: "OT" | "DC" | "NT";
  count: number;
}

export interface ConcordanceResult {
  query: string;
  totalMatches: number;
  otMatches: number;
  dcMatches: number;
  ntMatches: number;
  booksMatched: number;
  topBooks: BookFrequencyBin[];
  hits: ConcordanceHit[];
}

export const CONCORDANCE_CURATED_TERMS: Array<{ ka: string; labelEn: string }> = [
  { ka: "სიყვარულ", labelEn: "Love" },
  { ka: "სიბრძნ", labelEn: "Wisdom" },
  { ka: "ნათელ", labelEn: "Light" },
  { ka: "ჭეშმარიტ", labelEn: "Truth" },
  { ka: "მშვიდობ", labelEn: "Peace" },
  { ka: "სამართალ", labelEn: "Justice" },
  { ka: "წყალობ", labelEn: "Mercy" },
  { ka: "გული", labelEn: "Heart" },
  { ka: "სული", labelEn: "Spirit" },
  { ka: "სიცოცხლ", labelEn: "Life" },
  { ka: "იმედ", labelEn: "Hope" },
  { ka: "ჯუარ", labelEn: "Cross" },
];

export function runConcordanceSearch(
  otRows: ConcordanceCorpusRow[],
  ntRows: ConcordanceCorpusRow[],
  rawQuery: string,
  options?: {
    scope?: ConcordanceScope;
    bookCodeFilter?: string | null;
    maxHits?: number;
    dcRows?: ConcordanceCorpusRow[];
  }
): ConcordanceResult {
  const query = rawQuery.trim();
  const scope = options?.scope ?? "ALL";
  const bookCodeFilter = options?.bookCodeFilter ?? null;
  const maxHits = options?.maxHits ?? 120;
  const dcRows = options?.dcRows ?? [];

  if (query.length < 2) {
    return {
      query,
      totalMatches: 0,
      otMatches: 0,
      dcMatches: 0,
      ntMatches: 0,
      booksMatched: 0,
      topBooks: [],
      hits: [],
    };
  }

  const needle = query.toLowerCase();
  const freqMap = new Map<number, BookFrequencyBin>();
  const hits: ConcordanceHit[] = [];
  let totalMatches = 0;
  let otMatches = 0;
  let dcMatches = 0;
  let ntMatches = 0;

  const scan = (rows: ConcordanceCorpusRow[], testament: "OT" | "DC" | "NT") => {
    for (let i = 0; i < rows.length; i++) {
      const [bookIdx, chapter, verse, text] = rows[i];
      if (!text.toLowerCase().includes(needle)) continue;

      const meta = ALL_BIBLE_BOOKS_77[bookIdx];
      if (!meta) continue;

      totalMatches++;
      if (testament === "OT") otMatches++;
      else if (testament === "DC") dcMatches++;
      else ntMatches++;

      const existing = freqMap.get(bookIdx);
      if (existing) {
        existing.count++;
      } else {
        freqMap.set(bookIdx, {
          bookIdx,
          bookCode: meta.code,
          bookKa: meta.ka,
          bookEn: meta.en,
          testament,
          count: 1,
        });
      }

      if (bookCodeFilter && meta.code !== bookCodeFilter) continue;

      if (hits.length < maxHits) {
        hits.push({
          bookIdx,
          bookCode: meta.code,
          bookKa: meta.ka,
          bookEn: meta.en,
          testament,
          chapter,
          verse,
          text,
        });
      }
    }
  };

  if (scope === "ALL" || scope === "OT") scan(otRows, "OT");
  if ((scope === "ALL" || scope === "DC") && dcRows.length > 0) scan(dcRows, "DC");
  if (scope === "ALL" || scope === "NT") scan(ntRows, "NT");

  const topBooks = Array.from(freqMap.values()).sort((a, b) => b.count - a.count);

  return {
    query,
    totalMatches,
    otMatches,
    dcMatches,
    ntMatches,
    booksMatched: freqMap.size,
    topBooks,
    hits,
  };
}

export function splitHighlightSegments(
  text: string,
  query: string
): Array<{ text: string; match: boolean }> {
  const q = query.trim();
  if (!q) return [{ text, match: false }];
  const lowerText = text.toLowerCase();
  const lowerQ = q.toLowerCase();
  const segments: Array<{ text: string; match: boolean }> = [];
  let pos = 0;
  let idx = lowerText.indexOf(lowerQ, pos);

  while (idx !== -1) {
    if (idx > pos) {
      segments.push({ text: text.slice(pos, idx), match: false });
    }
    segments.push({ text: text.slice(idx, idx + q.length), match: true });
    pos = idx + q.length;
    idx = lowerText.indexOf(lowerQ, pos);
  }
  if (pos < text.length) {
    segments.push({ text: text.slice(pos), match: false });
  }
  return segments;
}

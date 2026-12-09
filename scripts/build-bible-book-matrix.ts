import fs from "fs";
import path from "path";
import { BIBLE_BOOKS, extractBookCode } from "../src/domain/bibleBooks";
import type { CrossRefIndex } from "./ingest-openbible";

export type BookDivision = "torah" | "wisdom" | "prophets" | "gospels" | "epistles";

export interface BookMatrixNode {
  code: string;
  testament: "OT" | "NT";
  division: BookDivision;
  ka: string;
  en: string;
  outgoing: number;
  incoming: number;
  totalLinks: number;
  versesWithRefs: number;
}

export interface BookMatrixLink {
  id: string;
  source: string;
  target: string;
  count: number;
  totalVotes: number;
  isCrossTestament: boolean;
  topVerse: { from: string; to: string; votes: number };
}

export interface BibleBookMatrix {
  source: string;
  totalCrossReferences: number;
  totalVerses: number;
  books: BookMatrixNode[];
  links: BookMatrixLink[];
}

const TORAH_HISTORY = new Set([
  "GEN", "EXO", "LEV", "NUM", "DEU", "JOS", "JDG", "RUT",
  "1SA", "2SA", "1KI", "2KI", "1CH", "2CH", "EZR", "NEH", "EST",
]);
const WISDOM = new Set(["JOB", "PSA", "PRO", "ECC", "SNG"]);
const GOSPELS = new Set(["MAT", "MRK", "LUK", "JHN", "ACT"]);

function getDivision(code: string, testament: "OT" | "NT"): BookDivision {
  if (testament === "OT") {
    if (TORAH_HISTORY.has(code)) return "torah";
    if (WISDOM.has(code)) return "wisdom";
    return "prophets";
  }
  return GOSPELS.has(code) ? "gospels" : "epistles";
}

function buildMatrix() {
  const shardDir = path.resolve(process.cwd(), "data/openbible");
  const bookIndex = new Map(BIBLE_BOOKS.map((b, i) => [b.code, i]));
  const testamentMap = new Map(BIBLE_BOOKS.map((b) => [b.code, b.testament]));

  const outgoing: Record<string, number> = {};
  const incoming: Record<string, number> = {};
  const versesWithRefs: Record<string, number> = {};

  interface PairAgg {
    source: string;
    target: string;
    count: number;
    totalVotes: number;
    topVerse: { from: string; to: string; votes: number };
  }
  const pairs = new Map<string, PairAgg>();

  let totalCrossReferences = 0;
  let totalVerses = 0;

  for (const book of BIBLE_BOOKS) {
    const filePath = path.join(shardDir, `${book.code}.json`);
    if (!fs.existsSync(filePath)) continue;
    const shard = JSON.parse(fs.readFileSync(filePath, "utf8")) as CrossRefIndex;
    const entries = Object.entries(shard);
    versesWithRefs[book.code] = entries.length;
    totalVerses += entries.length;

    for (const [fromVerse, targets] of entries) {
      for (const target of targets) {
        totalCrossReferences++;
        const toBook = extractBookCode(target.to);
        if (!bookIndex.has(toBook)) continue;

        outgoing[book.code] = (outgoing[book.code] ?? 0) + 1;
        incoming[toBook] = (incoming[toBook] ?? 0) + 1;

        if (book.code === toBook) continue; // inter-book chords only

        const iA = bookIndex.get(book.code)!;
        const iB = bookIndex.get(toBook)!;
        const [a, b] = iA < iB ? [book.code, toBook] : [toBook, book.code];
        const key = `${a}__${b}`;

        const existing = pairs.get(key);
        if (!existing) {
          pairs.set(key, {
            source: a,
            target: b,
            count: 1,
            totalVotes: target.votes,
            topVerse: { from: fromVerse, to: target.to, votes: target.votes },
          });
        } else {
          existing.count += 1;
          existing.totalVotes += target.votes;
          if (target.votes > existing.topVerse.votes) {
            existing.topVerse = { from: fromVerse, to: target.to, votes: target.votes };
          }
        }
      }
    }
  }

  const allPairs: BookMatrixLink[] = Array.from(pairs.values())
    .map((p) => ({
      id: `${p.source}-${p.target}`,
      source: p.source,
      target: p.target,
      count: p.count,
      totalVotes: p.totalVotes,
      isCrossTestament: testamentMap.get(p.source) !== testamentMap.get(p.target),
      topVerse: p.topVerse,
    }))
    .sort((a, b) => b.count - a.count);

  // Keep top 220 global inter-book chords + guarantee every book keeps at least its top 5 links
  const kept = new Map<string, BookMatrixLink>();
  for (const l of allPairs.slice(0, 220)) {
    kept.set(l.id, l);
  }
  for (const book of BIBLE_BOOKS) {
    const bookLinks = allPairs
      .filter((l) => l.source === book.code || l.target === book.code)
      .slice(0, 5);
    for (const l of bookLinks) {
      kept.set(l.id, l);
    }
  }

  const links = Array.from(kept.values()).sort((a, b) => b.count - a.count);

  const books: BookMatrixNode[] = BIBLE_BOOKS.map((b) => ({
    code: b.code,
    testament: b.testament,
    division: getDivision(b.code, b.testament),
    ka: b.ka,
    en: b.en,
    outgoing: outgoing[b.code] ?? 0,
    incoming: incoming[b.code] ?? 0,
    totalLinks: (outgoing[b.code] ?? 0) + (incoming[b.code] ?? 0),
    versesWithRefs: versesWithRefs[b.code] ?? 0,
  }));

  const matrix: BibleBookMatrix = {
    source: "OpenBible.info Cross-References (CC-BY 4.0)",
    totalCrossReferences,
    totalVerses,
    books,
    links,
  };

  const outPath = path.resolve(process.cwd(), "src/data/openbible-book-matrix.json");
  fs.writeFileSync(outPath, JSON.stringify(matrix), "utf8");
  console.log(
    `Built 66-book matrix: ${totalCrossReferences.toLocaleString()} cross-references, ${links.length} inter-book chords -> ${outPath}`
  );
}

buildMatrix();

import fs from "fs";
import path from "path";
import { extractBookCode, normalizeBookCodeInRef } from "../src/domain/bibleBooks";

export interface CrossRefTarget {
  to: string;
  votes: number;
}

export type CrossRefIndex = Record<string, CrossRefTarget[]>;

/**
 * Parses OpenBible.info cross_references.txt TSV format:
 *   From Verse \t To Verse \t Votes
 * Skips comments/headers, normalizes OSIS IDs to standard 3-letter uppercase codes,
 * drops non-positive votes, and sorts targets descending by community votes.
 */
export function parseOpenBibleTsv(tsv: string, maxPerVerse = 25): CrossRefIndex {
  const index: CrossRefIndex = {};
  const lines = tsv.split(/\r?\n/);

  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#") || line.toLowerCase().startsWith("from verse")) {
      continue;
    }
    const parts = line.split("\t");
    if (parts.length < 3) continue;
    const fromRef = normalizeBookCodeInRef(parts[0]);
    const toRef = normalizeBookCodeInRef(parts[1]);
    const votes = Number(parts[2].trim());
    if (!fromRef || !toRef || Number.isNaN(votes) || votes <= 0) continue;

    (index[fromRef] ??= []).push({ to: toRef, votes });
  }

  for (const key of Object.keys(index)) {
    index[key].sort((a, b) => b.votes - a.votes);
    if (index[key].length > maxPerVerse) {
      index[key] = index[key].slice(0, maxPerVerse);
    }
  }

  return index;
}

/**
 * Shards a full CrossRefIndex into 66 compact per-book JSON files + _meta.json
 * so runtime lookups read a single ~50-300 KB book file in <2ms.
 */
export function writeBookShards(index: CrossRefIndex, outDir: string): {
  books: number;
  verses: number;
  crossReferences: number;
} {
  fs.mkdirSync(outDir, { recursive: true });
  const byBook: Record<string, CrossRefIndex> = {};
  let totalRefs = 0;

  for (const [fromRef, targets] of Object.entries(index)) {
    const book = extractBookCode(fromRef);
    (byBook[book] ??= {})[fromRef] = targets;
    totalRefs += targets.length;
  }

  const bookCodes = Object.keys(byBook).sort();
  for (const book of bookCodes) {
    fs.writeFileSync(
      path.join(outDir, `${book}.json`),
      JSON.stringify(byBook[book]),
      "utf8"
    );
  }

  const meta = {
    source: "OpenBible.info Cross-References (CC-BY 4.0)",
    ingestedAt: new Date().toISOString(),
    books: bookCodes.length,
    verses: Object.keys(index).length,
    crossReferences: totalRefs,
    bookCodes,
  };
  fs.writeFileSync(path.join(outDir, "_meta.json"), JSON.stringify(meta, null, 2), "utf8");

  return {
    books: bookCodes.length,
    verses: Object.keys(index).length,
    crossReferences: totalRefs,
  };
}

// CLI execution: `npx tsx scripts/ingest-openbible.ts data/raw/cross_references.txt`
const isDirectCli = process.argv[1]?.endsWith("ingest-openbible.ts");
if (isDirectCli) {
  const inputPath = process.argv[2];
  if (!inputPath) {
    console.error("Usage: npx tsx scripts/ingest-openbible.ts <path/to/cross_references.txt>");
    process.exit(1);
  }
  const tsv = fs.readFileSync(path.resolve(inputPath), "utf8");
  const parsed = parseOpenBibleTsv(tsv, 40);
  const outDir = path.resolve(process.cwd(), "data/openbible");
  const stats = writeBookShards(parsed, outDir);
  console.log(
    `Ingested ${stats.crossReferences.toLocaleString()} real cross-references across ${stats.verses.toLocaleString()} verses in ${stats.books} books -> ${outDir}`
  );
}

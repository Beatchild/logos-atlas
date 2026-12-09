import fs from "fs";
import path from "path";

export interface CrossRefTarget {
  to: string;
  votes: number;
}

export type CrossRefIndex = Record<string, CrossRefTarget[]>;

/**
 * Parses OpenBible.info cross_references.txt TSV format:
 *   From Verse \t To Verse \t Votes
 * Skips comments/headers, normalizes OSIS IDs to uppercase, drops negative votes,
 * and sorts targets descending by community votes.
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
    const fromRef = parts[0].trim().toUpperCase();
    const toRef = parts[1].trim().toUpperCase();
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

// CLI execution when invoked via `npm run ingest:openbible -- path/to/cross_references.txt`
const isDirectCli = process.argv[1]?.endsWith("ingest-openbible.ts");
if (isDirectCli) {
  const inputPath = process.argv[2];
  if (!inputPath) {
    console.error("Usage: npm run ingest:openbible -- <path/to/cross_references.txt>");
    process.exit(1);
  }
  const tsv = fs.readFileSync(path.resolve(inputPath), "utf8");
  const parsed = parseOpenBibleTsv(tsv);
  const outPath = path.resolve(process.cwd(), "src/data/openbible-sample.json");
  fs.writeFileSync(outPath, JSON.stringify(parsed, null, 2), "utf8");
  console.log(`Ingested ${Object.keys(parsed).length} source verses into ${outPath}`);
}

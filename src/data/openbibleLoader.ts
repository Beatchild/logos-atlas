import fs from "fs";
import path from "path";
import openBibleSample from "@/data/openbible-sample.json";
import { extractBookCode, normalizeBookCodeInRef } from "@/domain/bibleBooks";
import { normalizeOsisRef } from "@/domain/versification";
import type { CanonMode } from "@/domain/types";

export interface CrossRefTarget {
  to: string;
  votes: number;
}

export interface OpenBibleMeta {
  source: string;
  ingestedAt: string;
  books: number;
  verses: number;
  crossReferences: number;
}

const SAMPLE = openBibleSample as Record<string, CrossRefTarget[]>;
const SHARD_DIR = path.resolve(process.cwd(), "data/openbible");
const bookCache = new Map<string, Record<string, CrossRefTarget[]>>();
let cachedMeta: OpenBibleMeta | null = null;

function loadBookShard(bookCode: string): Record<string, CrossRefTarget[]> | null {
  if (bookCache.has(bookCode)) {
    return bookCache.get(bookCode)!;
  }
  const safeCode = bookCode.replace(/[^A-Z0-9]/g, "");
  if (!safeCode) return null;
  const filePath = path.join(SHARD_DIR, `${safeCode}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw) as Record<string, CrossRefTarget[]>;
    bookCache.set(bookCode, parsed);
    return parsed;
  } catch {
    return null;
  }
}

export function getOpenBibleMeta(): OpenBibleMeta {
  if (cachedMeta) return cachedMeta;
  const metaPath = path.join(SHARD_DIR, "_meta.json");
  if (fs.existsSync(metaPath)) {
    try {
      cachedMeta = JSON.parse(fs.readFileSync(metaPath, "utf8")) as OpenBibleMeta;
      return cachedMeta;
    } catch {
      // fall through
    }
  }
  return {
    source: "OpenBible.info Curated Sample",
    ingestedAt: "2026-12-09",
    books: 14,
    verses: Object.keys(SAMPLE).length,
    crossReferences: Object.values(SAMPLE).reduce((sum, list) => sum + list.length, 0),
  };
}

export function lookupCrossReferences(rawRef: string, canon: CanonMode) {
  const stdRef = normalizeBookCodeInRef(rawRef);
  const normalized = normalizeOsisRef(stdRef, canon);
  const bookCode = extractBookCode(normalized.canonicalRef);

  const shard = loadBookShard(bookCode);
  const shardHits = shard?.[normalized.canonicalRef] ?? [];
  const sampleHits = SAMPLE[normalized.canonicalRef] ?? [];

  // Merge real OpenBible shard hits with curated LXX deuterocanonical links (e.g. WIS.7.26)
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

  let targets: CrossRefTarget[] = Array.from(seen.entries())
    .map(([to, votes]) => ({ to, votes }))
    .sort((a, b) => b.votes - a.votes);

  if (canon === 66) {
    targets = targets.filter(
      (t) => !t.to.startsWith("WIS.") && !t.to.startsWith("SIR.") && !t.to.startsWith("1MA.")
    );
  }

  return {
    query: rawRef,
    canon,
    ...normalized,
    count: targets.length,
    crossReferences: targets.slice(0, 32),
    dataset: getOpenBibleMeta(),
  };
}

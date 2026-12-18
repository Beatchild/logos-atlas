import { PATRISTIC_ANTHOLOGY_60 } from "@/data/knowledge/patristic-anthology-60";
import { GEORGIAN_THOUGHT_50 } from "@/data/knowledge/georgian-thought-50";
import { WOMEN_OF_FAITH_30 } from "@/data/knowledge/women-of-faith-30";

export type ArenaDifficulty = "beginner" | "scholar" | "master";

export interface QuoteArenaItem {
  id: string;
  quoteKa: string;
  quoteEn: string;
  authorKa: string;
  authorEn: string;
  sourceKa: string;
  sourceEn: string;
  explainKa: string;
  explainEn: string;
  sphere: "patristics" | "georgia" | "women";
  nodeId: string;
}

/**
 * Curated 100-quote live challenge pool drawn directly from verified primary sources:
 * 40 Patristic Fathers + 40 Georgian Masters + 20 Women of Scripture/Church/Georgia = 100.
 */
export function buildQuoteArena100(): QuoteArenaItem[] {
  const patristic: QuoteArenaItem[] = PATRISTIC_ANTHOLOGY_60.slice(0, 40).map((p) => ({
    id: `qa-pat-${p.id}`,
    quoteKa: p.quoteKa,
    quoteEn: p.quoteEn,
    authorKa: p.authorKa,
    authorEn: p.authorEn,
    sourceKa: `${p.workKa} (${p.century})`,
    sourceEn: `${p.workEn} (${p.century})`,
    explainKa: p.meaningKa,
    explainEn: p.meaningEn,
    sphere: "patristics",
    nodeId: p.nodeId,
  }));

  const georgian: QuoteArenaItem[] = GEORGIAN_THOUGHT_50.slice(0, 40).map((g) => ({
    id: `qa-geo-${g.id}`,
    quoteKa: g.quoteKa,
    quoteEn: g.quoteEn,
    authorKa: g.authorKa,
    authorEn: g.authorEn,
    sourceKa: `${g.workKa} (${g.year})`,
    sourceEn: `${g.workEn} (${g.year})`,
    explainKa: g.commentaryKa,
    explainEn: g.commentaryEn,
    sphere: "georgia",
    nodeId: g.nodeId,
  }));

  const women: QuoteArenaItem[] = WOMEN_OF_FAITH_30.slice(0, 20).map((w) => ({
    id: `qa-wom-${w.id}`,
    quoteKa: w.quoteKa,
    quoteEn: w.quoteEn,
    authorKa: w.nameKa,
    authorEn: w.nameEn,
    sourceKa: `${w.roleKa} (${w.era})`,
    sourceEn: `${w.roleEn} (${w.era})`,
    explainKa: w.legacyKa,
    explainEn: w.legacyEn,
    sphere: "women",
    nodeId: w.nodeId,
  }));

  return [...patristic, ...georgian, ...women];
}

export const QUOTE_ARENA_100: QuoteArenaItem[] = buildQuoteArena100();

/** Builds 4 distinct author choices for a given arena item. */
export function buildArenaChoices(
  item: QuoteArenaItem,
  pool: QuoteArenaItem[],
  seed: number = 0
): Array<{ authorKa: string; authorEn: string; isCorrect: boolean }> {
  const sameSphere = pool.filter(
    (x) => x.sphere === item.sphere && x.authorKa !== item.authorKa
  );
  const fallback = pool.filter((x) => x.authorKa !== item.authorKa);
  const source = sameSphere.length >= 3 ? sameSphere : fallback;

  const picked: QuoteArenaItem[] = [];
  const usedNames = new Set<string>([item.authorKa]);
  for (let i = 0; i < source.length && picked.length < 3; i++) {
    const candidate = source[(i * 7 + seed * 3) % source.length];
    if (!usedNames.has(candidate.authorKa)) {
      usedNames.add(candidate.authorKa);
      picked.push(candidate);
    }
  }

  const options = [
    { authorKa: item.authorKa, authorEn: item.authorEn, isCorrect: true },
    ...picked.map((p) => ({
      authorKa: p.authorKa,
      authorEn: p.authorEn,
      isCorrect: false,
    })),
  ];

  // Deterministic rotation so correct option moves around cleanly
  const shift = (seed + item.id.length) % options.length;
  return [...options.slice(shift), ...options.slice(0, shift)];
}

export const DIFFICULTY_SECONDS: Record<ArenaDifficulty, number> = {
  beginner: 30,
  scholar: 20,
  master: 12,
};

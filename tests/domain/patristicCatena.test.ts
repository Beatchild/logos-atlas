import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  PATRISTIC_CATENA_FATHERS,
  PATRISTIC_CATENA_PASSAGES,
} from "@/data/knowledge/patristic-catena";
import { KNOWLEDGE_GRAPH } from "@/data/knowledge";
import {
  filterCatenaPassages,
  formatCatenaRef,
  getCatenaFather,
  getCatenaForChapter,
  getCatenaStats,
} from "@/domain/patristicCatena";

describe("patristicCatena domain & data integrity", () => {
  it("provides 18 landmark passages, 12 Fathers, and 72 unique entries", () => {
    const stats = getCatenaStats();
    expect(stats.totalPassages).toBe(18);
    expect(stats.totalFathers).toBe(12);
    expect(stats.totalEntries).toBe(72);

    const entryIds = new Set<string>();
    for (const p of PATRISTIC_CATENA_PASSAGES) {
      expect(p.entries.length).toBeGreaterThanOrEqual(4);
      for (const e of p.entries) {
        expect(entryIds.has(e.id)).toBe(false);
        entryIds.add(e.id);
        expect(getCatenaFather(e.fatherId)).toBeDefined();
      }
    }
  });

  it("links only to existing Atlas knowledge graph nodes", () => {
    const nodeIds = new Set(KNOWLEDGE_GRAPH.nodes.map((n) => n.id));
    for (const father of PATRISTIC_CATENA_FATHERS) {
      if (father.atlasNodeId) {
        expect(nodeIds.has(father.atlasNodeId)).toBe(true);
      }
    }
  });

  it("verifies every passage book, chapter, and verse range against real Georgian Bible JSON", () => {
    const bibleDir = path.resolve(process.cwd(), "public", "bible", "ka");
    for (const p of PATRISTIC_CATENA_PASSAGES) {
      const filePath = path.join(bibleDir, `${p.bookCode}.json`);
      expect(fs.existsSync(filePath), `Missing ${p.bookCode}.json`).toBe(true);
      const parsed = JSON.parse(fs.readFileSync(filePath, "utf8")) as Record<
        string,
        Record<string, string>
      >;
      const chMap = parsed[String(p.chapter)];
      expect(chMap, `Missing chapter ${p.bookCode} ${p.chapter}`).toBeDefined();
      expect(
        chMap[String(p.verseStart)],
        `Missing verse ${p.bookCode} ${p.chapter}:${p.verseStart}`
      ).toBeTruthy();
      expect(
        chMap[String(p.verseEnd)],
        `Missing verse ${p.bookCode} ${p.chapter}:${p.verseEnd}`
      ).toBeTruthy();
    }
  });

  it("filters by testament, fatherId, sense, and query", () => {
    const dcPassages = filterCatenaPassages({ testament: "DC" });
    expect(dcPassages.length).toBe(2);
    expect(dcPassages.map((p) => p.bookCode)).toEqual(["SIR", "WIS"]);

    const chrysostomPassages = filterCatenaPassages({ fatherId: "chrysostom" });
    expect(chrysostomPassages.length).toBeGreaterThanOrEqual(8);
    expect(
      chrysostomPassages.every((p) => p.entries.every((e) => e.fatherId === "chrysostom"))
    ).toBe(true);

    const taborHits = filterCatenaPassages({ query: "თაბორ" });
    expect(taborHits.some((p) => p.bookCode === "MAT" && p.chapter === 17)).toBe(true);

    const jhn1 = getCatenaForChapter("JHN", 1);
    expect(jhn1.length).toBe(1);
    expect(formatCatenaRef(jhn1[0], "en")).toContain("1:1–14");
  });
});

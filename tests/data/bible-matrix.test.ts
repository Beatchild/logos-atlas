import { describe, expect, it } from "vitest";
import rawMatrix from "@/data/openbible-book-matrix.json";
import type { BibleBookMatrix } from "../../scripts/build-bible-book-matrix";

const MATRIX = rawMatrix as BibleBookMatrix;

describe("66-Book Real OpenBible Matrix", () => {
  it("contains all 66 canonical books and >330,000 real aggregated cross-references", () => {
    expect(MATRIX.books.length).toBe(66);
    expect(MATRIX.totalCrossReferences).toBeGreaterThan(330000);
    expect(MATRIX.links.length).toBeGreaterThan(200);
  });

  it("includes real high-density cross-testament links (e.g. Psalms, Isaiah, Matthew, Hebrews, John)", () => {
    const crossTestament = MATRIX.links.filter((l) => l.isCrossTestament);
    expect(crossTestament.length).toBeGreaterThan(50);

    const hasIsaMat = MATRIX.links.some(
      (l) => (l.source === "ISA" && l.target === "MAT") || (l.source === "MAT" && l.target === "ISA")
    );
    const hasPsaHeb = MATRIX.links.some(
      (l) => (l.source === "PSA" && l.target === "HEB") || (l.source === "HEB" && l.target === "PSA")
    );
    expect(hasIsaMat).toBe(true);
    expect(hasPsaHeb).toBe(true);
  });
});

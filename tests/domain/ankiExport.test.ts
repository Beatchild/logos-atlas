import { describe, expect, it } from "vitest";
import { NODE_BY_ID } from "@/data/knowledge";
import { ANKI_TERMS, buildAnkiTsv, MICRO_COURSES } from "@/domain/ankiExport";

describe("Anki TSV Export & 7-Day Micro-Courses", () => {
  it("generates valid tab-separated Anki flashcards in KA and EN", () => {
    const tsvKa = buildAnkiTsv("ka");
    expect(tsvKa).toContain("#separator:tab");
    expect(tsvKa).toContain("Λόγος (Logos)");
    expect(tsvKa.split("\n").length).toBe(ANKI_TERMS.length + 3);

    const tsvEn = buildAnkiTsv("en");
    expect(tsvEn).toContain("Irreducible unique personhood");
  });

  it("all 7-day micro-courses have 7 days pointing to real Atlas nodes", () => {
    expect(MICRO_COURSES.length).toBeGreaterThanOrEqual(2);
    for (const c of MICRO_COURSES) {
      expect(c.days.length).toBe(7);
      for (const d of c.days) {
        expect(NODE_BY_ID[d.nodeId]).toBeDefined();
      }
    }
  });
});

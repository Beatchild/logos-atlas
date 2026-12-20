import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ECUMENICAL_COUNCILS } from "@/data/knowledge/ecumenical-councils";

describe("ecumenicalCouncils data integrity", () => {
  it("contains all 7 Ecumenical Councils plus Ruis-Urbnisi (1103) with unique IDs", () => {
    expect(ECUMENICAL_COUNCILS.length).toBe(8);
    const ids = new Set(ECUMENICAL_COUNCILS.map((c) => c.id));
    expect(ids.size).toBe(8);
    expect(ECUMENICAL_COUNCILS.some((c) => c.id === "ruis-urbnisi-1103")).toBe(true);
  });

  it("verifies every council scripture reference against real Georgian Bible JSON", () => {
    const bibleDir = path.resolve(process.cwd(), "public", "bible", "ka");
    for (const council of ECUMENICAL_COUNCILS) {
      expect(council.refs.length).toBeGreaterThanOrEqual(2);
      for (const ref of council.refs) {
        const filePath = path.join(bibleDir, `${ref.bookCode}.json`);
        expect(fs.existsSync(filePath), `Missing ${ref.bookCode}.json`).toBe(true);
        const parsed = JSON.parse(fs.readFileSync(filePath, "utf8")) as Record<
          string,
          Record<string, string>
        >;
        const chMap = parsed[String(ref.chapter)];
        expect(chMap, `Missing chapter ${ref.bookCode} ${ref.chapter}`).toBeDefined();
        expect(
          chMap[String(ref.verse)],
          `Missing verse ${ref.bookCode} ${ref.chapter}:${ref.verse}`
        ).toBeTruthy();
      }
    }
  });
});

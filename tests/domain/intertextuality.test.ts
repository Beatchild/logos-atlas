import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { INTERTEXT_LINKS } from "@/data/knowledge/intertextuality-ot-nt";
import { BIBLE_BOOKS } from "@/domain/bibleBooks";
import {
  MISSING_SOURCE_CHAPTERS,
  computeIntertextStats,
  filterIntertextLinks,
  isReaderChapterAvailable,
  readerChapterFor,
  toGeorgianPsalmChapter,
} from "@/domain/intertextuality";

const OT_CODES = new Set(BIBLE_BOOKS.filter((b) => b.testament === "OT").map((b) => b.code));
const NT_CODES = new Set(BIBLE_BOOKS.filter((b) => b.testament === "NT").map((b) => b.code));

function chaptersOf(code: string): Set<number> {
  const raw = readFileSync(join(process.cwd(), "public", "bible", "ka", `${code}.json`), "utf8");
  return new Set(Object.keys(JSON.parse(raw)).map(Number));
}

describe("intertextuality OT→NT dataset", () => {
  it("has unique ids and valid OT/NT book codes", () => {
    expect(new Set(INTERTEXT_LINKS.map((l) => l.id)).size).toBe(INTERTEXT_LINKS.length);
    expect(INTERTEXT_LINKS.length).toBeGreaterThanOrEqual(60);
    for (const l of INTERTEXT_LINKS) {
      expect(OT_CODES.has(l.ot.bookCode), `${l.id} OT ${l.ot.bookCode}`).toBe(true);
      expect(NT_CODES.has(l.nt.bookCode), `${l.id} NT ${l.nt.bookCode}`).toBe(true);
    }
  });

  it("every reference resolves to a real chapter in the Georgian Bible files", () => {
    const cache = new Map<string, Set<number>>();
    const get = (code: string) => {
      if (!cache.has(code)) cache.set(code, chaptersOf(code));
      return cache.get(code)!;
    };
    for (const l of INTERTEXT_LINKS) {
      for (const ref of [l.ot, l.nt]) {
        const present = get(ref.bookCode).has(readerChapterFor(ref));
        // availability flag must match the real files exactly
        expect(isReaderChapterAvailable(ref), `${l.id} ${ref.bookCode} ${ref.chapter}`).toBe(present);
      }
    }
  });

  it("MISSING_SOURCE_CHAPTERS lists exactly the chapters absent from the Bible files", () => {
    const actuallyMissing: string[] = [];
    for (const b of BIBLE_BOOKS) {
      const have = chaptersOf(b.code);
      const max = Math.max(...have);
      for (let i = 1; i <= max; i++) if (!have.has(i)) actuallyMissing.push(`${b.code}.${i}`);
    }
    expect(actuallyMissing.sort()).toEqual(Array.from(MISSING_SOURCE_CHAPTERS).sort());
  });

  it("maps English Psalm numbers to Georgian (Septuagint) numbering", () => {
    expect(toGeorgianPsalmChapter(23)).toBe(22);
    expect(toGeorgianPsalmChapter(51)).toBe(50);
    expect(toGeorgianPsalmChapter(110)).toBe(109);
    expect(toGeorgianPsalmChapter(8)).toBe(8);
  });

  it("filters and computes stats", () => {
    const stats = computeIntertextStats();
    expect(stats.total).toBe(INTERTEXT_LINKS.length);
    expect(stats.byType.quote + stats.byType.allusion + stats.byType.typology).toBe(stats.total);
    expect(filterIntertextLinks({ type: "typology" }).every((l) => l.type === "typology")).toBe(true);
    expect(filterIntertextLinks({ ntBook: "MAT" }).every((l) => l.nt.bookCode === "MAT")).toBe(true);
    expect(filterIntertextLinks({ query: "Immanuel" }).length).toBeGreaterThan(0);
  });
});

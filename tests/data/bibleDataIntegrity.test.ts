import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ALL_CHAPTER_COMMENTARIES } from "@/data/knowledge/bible-verse-commentaries";
import { BIBLE_BOOKS } from "@/domain/bibleBooks";

const DIR = join(process.cwd(), "public", "bible", "ka");
const read = (name: string) => JSON.parse(readFileSync(join(DIR, name), "utf8"));

describe("Georgian Bible data integrity", () => {
  it("every chapter present in the Bible files has a non-empty verse set and a commentary", () => {
    const missingCommentary: string[] = [];
    const emptyChapters: string[] = [];
    for (const b of BIBLE_BOOKS) {
      const data = read(`${b.code}.json`) as Record<string, Record<string, string>>;
      for (const [ch, verses] of Object.entries(data)) {
        if (Object.keys(verses).length === 0) emptyChapters.push(`${b.code}.${ch}`);
        if (!ALL_CHAPTER_COMMENTARIES[`${b.code}.${ch}`]) missingCommentary.push(`${b.code}.${ch}`);
      }
    }
    expect(emptyChapters).toEqual([]);
    expect(missingCommentary).toEqual([]);
  });

  it("_index.json totals match the actual shard contents", () => {
    const idx = read("_index.json") as {
      totalChapters: number;
      totalVerses: number;
      books: Array<{ code: string; chapters: number; verses: number }>;
    };
    let chapters = 0;
    let verses = 0;
    for (const book of idx.books) {
      const data = read(`${book.code}.json`) as Record<string, Record<string, string>>;
      const c = Object.keys(data).length;
      const v = Object.values(data).reduce((n, ch) => n + Object.keys(ch).length, 0);
      expect(c, `${book.code} chapters`).toBe(book.chapters);
      expect(v, `${book.code} verses`).toBe(book.verses);
      chapters += c;
      verses += v;
    }
    expect(chapters).toBe(idx.totalChapters);
    expect(verses).toBe(idx.totalVerses);
  });

  it("the search index stays in sync with the shards (1 Samuel 24 recovered)", () => {
    const ot = read("_search-ot.json") as Array<[number, number, number, string]>;
    const nt = read("_search-nt.json") as Array<[number, number, number, string]>;
    const idx = read("_index.json") as { totalVerses: number };
    expect(ot.length + nt.length).toBe(idx.totalVerses);
    expect(ot.some((r) => r[0] === 8 && r[1] === 24)).toBe(true);
  });
});

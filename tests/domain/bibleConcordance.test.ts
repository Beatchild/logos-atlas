import { describe, expect, it } from "vitest";
import {
  CONCORDANCE_CURATED_TERMS,
  runConcordanceSearch,
  splitHighlightSegments,
  type ConcordanceCorpusRow,
} from "@/domain/bibleConcordance";

const SAMPLE_OT: ConcordanceCorpusRow[] = [
  [0, 1, 1, "დასაბამად ქმნნა ღმერთმან ცაჲ და ქუეყანაჲ."],
  [0, 1, 3, "და თქუა ღმერთმან: იყავნ ნათელი! და იქმნა ნათელი."],
  [18, 22, 1, "უფალმან მმწყსოს მე და მე არაჲ მაკლდეს."],
];

const SAMPLE_NT: ConcordanceCorpusRow[] = [
  [42, 1, 1, "პირველითგან იყო სიტყუაჲ და სიტყუაჲ იგი იყო ღმრთისა თანა."],
  [42, 1, 4, "მის თანა ცხორებაჲ იყო და ცხორებაჲ იგი იყო ნათელ კაცთა."],
  [42, 1, 5, "და ნათელი იგი ბნელსა შინა ჩანს, და ბნელი იგი მას ვერ ეწია."],
];

const SAMPLE_DC: ConcordanceCorpusRow[] = [
  [66, 5, 12, "ნათელსა ცისასა არა ვხედავ."],
  [69, 1, 1, "ყოველი სიბრძნე უფლისა მიერ არს და მის თანა არს უკუნისამდე."],
];

describe("bibleConcordance domain", () => {
  it("counts OT, DC, and NT matches and aggregates per-book frequencies", () => {
    const res = runConcordanceSearch(SAMPLE_OT, SAMPLE_NT, "ნათელ", {
      dcRows: SAMPLE_DC,
    });
    expect(res.totalMatches).toBe(4);
    expect(res.otMatches).toBe(1);
    expect(res.dcMatches).toBe(1);
    expect(res.ntMatches).toBe(2);
    expect(res.booksMatched).toBe(3);
    expect(res.topBooks[0].bookCode).toBe("JHN");
    expect(res.topBooks[0].count).toBe(2);
    expect(res.topBooks.map((b) => b.bookCode)).toContain("TOB");
  });

  it("supports Testament scope (OT, DC, NT) and bookCodeFilter", () => {
    const ntOnly = runConcordanceSearch(SAMPLE_OT, SAMPLE_NT, "ნათელ", {
      scope: "NT",
      dcRows: SAMPLE_DC,
    });
    expect(ntOnly.totalMatches).toBe(2);
    expect(ntOnly.otMatches).toBe(0);
    expect(ntOnly.dcMatches).toBe(0);

    const dcOnly = runConcordanceSearch(SAMPLE_OT, SAMPLE_NT, "სიბრძნ", {
      scope: "DC",
      dcRows: SAMPLE_DC,
    });
    expect(dcOnly.totalMatches).toBe(1);
    expect(dcOnly.dcMatches).toBe(1);
    expect(dcOnly.hits[0].bookCode).toBe("SIR");
    expect(dcOnly.hits[0].testament).toBe("DC");

    const genOnly = runConcordanceSearch(SAMPLE_OT, SAMPLE_NT, "ნათელ", {
      scope: "ALL",
      bookCodeFilter: "GEN",
      dcRows: SAMPLE_DC,
    });
    expect(genOnly.hits.length).toBe(1);
    expect(genOnly.hits[0].bookCode).toBe("GEN");
  });

  it("returns empty result for queries shorter than 2 characters", () => {
    const res = runConcordanceSearch(SAMPLE_OT, SAMPLE_NT, "ნ");
    expect(res.totalMatches).toBe(0);
    expect(res.hits).toEqual([]);
  });

  it("splits highlight segments cleanly", () => {
    const segs = splitHighlightSegments("იყავნ ნათელი და იქმნა ნათელი.", "ნათელ");
    expect(segs.filter((s) => s.match).length).toBe(2);
    expect(segs.map((s) => s.text).join("")).toBe("იყავნ ნათელი და იქმნა ნათელი.");
  });

  it("provides curated Georgian theological search terms", () => {
    expect(CONCORDANCE_CURATED_TERMS.length).toBeGreaterThanOrEqual(10);
  });
});

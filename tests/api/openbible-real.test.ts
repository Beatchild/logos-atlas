import { describe, expect, it } from "vitest";
import { getOpenBibleMeta, lookupCrossReferences } from "@/data/openbibleLoader";

describe("Real OpenBible.info 338k Sharded Dataset", () => {
  it("loads real dataset metadata with >300,000 cross-references across 66 books", () => {
    const meta = getOpenBibleMeta();
    expect(meta.books).toBe(66);
    expect(meta.verses).toBeGreaterThan(25000);
    expect(meta.crossReferences).toBeGreaterThan(300000);
  });

  it("returns real high-vote cross-references for Genesis 1:1, John 1:1, Romans 8:28, and Revelation 21:1", () => {
    const gen = lookupCrossReferences("GEN.1.1", 77);
    expect(gen.count).toBeGreaterThan(15);
    expect(gen.crossReferences.some((r) => r.to.startsWith("JHN.1.1") || r.to.startsWith("ISA.42.5"))).toBe(true);

    const jhn = lookupCrossReferences("JHN.1.1", 77);
    expect(jhn.count).toBeGreaterThan(10);
    expect(jhn.crossReferences.some((r) => r.to === "WIS.7.26")).toBe(true);

    const rom = lookupCrossReferences("ROM.8.28", 66);
    expect(rom.count).toBeGreaterThan(5);

    const rev = lookupCrossReferences("REV.21.1", 77);
    expect(rev.count).toBeGreaterThanOrEqual(5);
  });

  it("maps Orthodox LXX Psalm 109:1 automatically to real OpenBible MT PSA.110.1", () => {
    const res = lookupCrossReferences("PSA.109.1", 77);
    expect(res.lxxRef).toBe("PSA.109.1");
    expect(res.mtRef).toBe("PSA.110.1");
    expect(res.count).toBeGreaterThan(10);
    expect(res.crossReferences.some((r) => r.to.startsWith("MAT.22.44") || r.to.startsWith("HEB.1.13"))).toBe(true);
  });
});

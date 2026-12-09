import { describe, expect, it } from "vitest";
import { filterNodesByCanon, mapPsalmReference, normalizeOsisRef } from "@/domain/versification";
import type { AtlasNode } from "@/domain/types";

const sampleNode = (id: string, isDeuterocanonical = false): AtlasNode => ({
  id,
  code: id.toUpperCase(),
  year: "100 BC",
  yearNum: -100,
  era: "antiquity",
  track: "scripture",
  weight: 7,
  isDeuterocanonical,
  original: "Σοφία",
  geo: { ka: "ალექსანდრია", en: "Alexandria", coords: "31.2°N 29.9°E", lat: 31.2, lng: 29.9, mx: 61, my: 76 },
  citations: [{ label: "Septuagint", archive: "Perseus", url: "https://www.perseus.tufts.edu" }],
  ka: { name: id, shortName: id, subtitle: "", essence: "", connections: "", sources: "", tradition: "", secular: "" },
  en: { name: id, shortName: id, subtitle: "", essence: "", connections: "", sources: "", tradition: "", secular: "" },
});

describe("versification & canon mapper", () => {
  it("keeps deuterocanonical nodes in 77 Orthodox canon and excludes them in 66 canon", () => {
    const nodes = [sampleNode("gen-1", false), sampleNode("wisdom-solomon", true), sampleNode("sirach", true)];
    expect(filterNodesByCanon(nodes, 77).map((n) => n.id)).toEqual(["gen-1", "wisdom-solomon", "sirach"]);
    expect(filterNodesByCanon(nodes, 66).map((n) => n.id)).toEqual(["gen-1"]);
  });

  it("maps Septuagint (LXX/Georgian) and Masoretic (MT) Psalm numbering accurately", () => {
    expect(mapPsalmReference(1, "LXX")).toEqual({ lxx: 1, mt: 1 });
    expect(mapPsalmReference(22, "LXX")).toEqual({ lxx: 22, mt: 23 });
    expect(mapPsalmReference(23, "MT")).toEqual({ lxx: 22, mt: 23 });
    expect(mapPsalmReference(109, "LXX")).toEqual({ lxx: 109, mt: 110 });
    expect(mapPsalmReference(110, "MT")).toEqual({ lxx: 109, mt: 110 });
    expect(mapPsalmReference(150, "LXX")).toEqual({ lxx: 150, mt: 150 });
  });

  it("normalizes LXX Psalm OSIS ref to canonical MT lookup key", () => {
    expect(normalizeOsisRef("PSA.109.1", 77)).toEqual({ canonicalRef: "PSA.110.1", lxxRef: "PSA.109.1", mtRef: "PSA.110.1" });
    expect(normalizeOsisRef("GEN.1.1", 77)).toEqual({ canonicalRef: "GEN.1.1", lxxRef: "GEN.1.1", mtRef: "GEN.1.1" });
  });
});

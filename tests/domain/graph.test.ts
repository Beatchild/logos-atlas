import { describe, expect, it } from "vitest";
import { computeKnockoutImpact, computePageRank, computeShortestPath } from "@/domain/graph";
import type { AtlasEdge, AtlasNode } from "@/domain/types";

const mkNode = (id: string, isDeuterocanonical = false): AtlasNode => ({
  id,
  code: id.toUpperCase(),
  year: "100 AD",
  yearNum: 100,
  era: "nt",
  track: "scripture",
  weight: 8,
  isDeuterocanonical,
  original: "Logos",
  geo: { ka: "ათენი", en: "Athens", coords: "37.9°N 23.7°E", lat: 37.9, lng: 23.7, mx: 50, my: 58 },
  citations: [{ label: "Source", archive: "Perseus", url: "https://www.perseus.tufts.edu" }],
  ka: { name: id, shortName: id, subtitle: "", essence: "", connections: "", sources: "", tradition: "", secular: "" },
  en: { name: id, shortName: id, subtitle: "", essence: "", connections: "", sources: "", tradition: "", secular: "" },
});

const mkEdge = (id: string, source: string, target: string): AtlasEdge => ({
  id,
  source,
  target,
  type: "philosophy",
  strength: 2,
  ka: "კავშირი",
  en: "Link",
});

describe("graph domain engine", () => {
  const nodes = [
    mkNode("gen-1"),
    mkNode("wisdom-solomon", true),
    mkNode("plato"),
    mkNode("john-1"),
    mkNode("petritsi"),
  ];
  const edges = [
    mkEdge("e1", "gen-1", "wisdom-solomon"),
    mkEdge("e2", "wisdom-solomon", "john-1"),
    mkEdge("e3", "plato", "john-1"),
    mkEdge("e4", "john-1", "petritsi"),
    mkEdge("e5", "gen-1", "plato"),
  ];

  it("finds shortest path between two nodes", () => {
    const path = computeShortestPath(nodes, edges, "gen-1", "petritsi", { canon: 77 });
    expect(path).not.toBeNull();
    expect(path?.length).toBe(4);
    expect(path?.[0]).toBe("gen-1");
    expect(path?.[path.length - 1]).toBe("petritsi");
  });

  it("never routes through deuterocanonical nodes in 66 canon and returns null if endpoint is hidden", () => {
    const path66 = computeShortestPath(nodes, edges, "gen-1", "petritsi", { canon: 66 });
    expect(path66).toEqual(["gen-1", "plato", "john-1", "petritsi"]);
    expect(computeShortestPath(nodes, edges, "wisdom-solomon", "petritsi", { canon: 66 })).toBeNull();
  });

  it("excludes knocked-out nodes from shortest path and reports disconnected path as null", () => {
    const disconnected = computeShortestPath(nodes, edges, "gen-1", "petritsi", {
      canon: 77,
      knockedOutId: "john-1",
    });
    expect(disconnected).toBeNull();
  });

  it("computes downstream knockout impact cleanly", () => {
    const impact = computeKnockoutImpact(nodes, edges, "plato");
    expect(impact.directLinks).toBe(2);
    expect(impact.affectedNodes.has("john-1")).toBe(true);
    expect(impact.affectedNodes.has("petritsi")).toBe(true);
    expect(impact.impactPercent).toBeGreaterThan(0);
  });

  it("computes normalized PageRank centrality favoring hub nodes", () => {
    const ranks = computePageRank(nodes, edges);
    const sum = Object.values(ranks).reduce((a, b) => a + b, 0);
    expect(sum).toBeCloseTo(1, 2);
    expect(ranks["john-1"]).toBeGreaterThan(ranks["gen-1"]);
  });
});

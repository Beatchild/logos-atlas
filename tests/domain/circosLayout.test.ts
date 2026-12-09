import { describe, expect, it } from "vitest";
import { computeCircosLayout } from "@/domain/circosLayout";
import { KNOWLEDGE_GRAPH } from "@/data/knowledge";
import { computePageRank } from "@/domain/graph";
import { ERA_ORDER } from "@/domain/types";

describe("Circos radial layout engine", () => {
  it("lays out all 79 nodes monotonically across all 5 preserved eras", () => {
    const ranks = computePageRank(KNOWLEDGE_GRAPH.nodes, KNOWLEDGE_GRAPH.edges);
    const layout = computeCircosLayout(KNOWLEDGE_GRAPH.nodes, {
      cx: 580,
      cy: 380,
      rNode: 212,
      rEra: 234,
      rElbow: 264,
      maxPerSide: 12,
      pageRanks: ranks,
    });

    expect(Object.keys(layout.nodePositions).length).toBe(KNOWLEDGE_GRAPH.nodes.length);
    for (const era of ERA_ORDER) {
      expect(layout.eraSpans[era]).toBeDefined();
      expect(layout.eraSpans[era]!.end).toBeGreaterThan(layout.eraSpans[era]!.start);
    }
  });

  it("maintains crisp vertical separation >= 22px between horizontal callout labels on each side", () => {
    const ranks = computePageRank(KNOWLEDGE_GRAPH.nodes, KNOWLEDGE_GRAPH.edges);
    const layout = computeCircosLayout(KNOWLEDGE_GRAPH.nodes, {
      cx: 580,
      cy: 380,
      rNode: 212,
      rEra: 234,
      rElbow: 264,
      maxPerSide: 12,
      priorityIds: new Set(["gen-1", "john-1", "petritsi"]),
      pageRanks: ranks,
    });

    const left = layout.callouts.filter((c) => c.isLeft).sort((a, b) => a.ly - b.ly);
    const right = layout.callouts.filter((c) => !c.isLeft).sort((a, b) => a.ly - b.ly);

    for (const side of [left, right]) {
      for (let i = 1; i < side.length; i++) {
        expect(side[i].ly - side[i - 1].ly).toBeGreaterThanOrEqual(22);
      }
    }

    const ids = new Set(layout.callouts.map((c) => c.id));
    expect(ids.has("gen-1")).toBe(true);
    expect(ids.has("john-1")).toBe(true);
    expect(ids.has("petritsi")).toBe(true);
  });
});

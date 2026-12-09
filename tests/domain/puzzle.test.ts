import { describe, expect, it } from "vitest";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { computeShortestPath } from "@/domain/graph";
import {
  getDailyPuzzle,
  getNeighborIds,
  isValidPuzzleStep,
  QUOTE_CHALLENGES,
  SIX_DEGREES_PUZZLES,
} from "@/domain/puzzle";

describe("6-Degrees Puzzle & Quote Challenges", () => {
  it("every curated puzzle has a real solvable shortest path in the 79-node graph", () => {
    for (const p of SIX_DEGREES_PUZZLES) {
      expect(NODE_BY_ID[p.startId]).toBeDefined();
      expect(NODE_BY_ID[p.targetId]).toBeDefined();
      const optimal = computeShortestPath(
        KNOWLEDGE_GRAPH.nodes,
        KNOWLEDGE_GRAPH.edges,
        p.startId,
        p.targetId
      );
      expect(optimal).not.toBeNull();
      expect(optimal!.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("deterministically picks a daily puzzle and validates live neighbor steps", () => {
    const p1 = getDailyPuzzle(new Date("2026-12-09T00:00:00Z"));
    const p2 = getDailyPuzzle(new Date("2026-12-09T18:30:00Z"));
    expect(p1.id).toBe(p2.id);

    const neighbors = getNeighborIds(KNOWLEDGE_GRAPH.edges, "gen-1");
    expect(neighbors.length).toBeGreaterThan(0);
    expect(isValidPuzzleStep(KNOWLEDGE_GRAPH.edges, "gen-1", neighbors[0])).toBe(true);
  });

  it("all quote challenges reference real nodes in the Knowledge Graph", () => {
    for (const q of QUOTE_CHALLENGES) {
      expect(NODE_BY_ID[q.answerNodeId]).toBeDefined();
      expect(q.choices).toContain(q.answerNodeId);
    }
  });
});

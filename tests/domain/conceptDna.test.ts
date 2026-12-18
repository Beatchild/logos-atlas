import { describe, expect, it } from "vitest";
import { NODE_BY_ID } from "@/data/knowledge";
import {
  CONCEPT_DNA_THREADS,
  FEATURED_INFLUENCE_PAIRS,
  buildConceptGraphLayout,
  findInfluenceChain,
} from "@/domain/conceptDna";

describe("conceptDna & influence path engine", () => {
  it("resolves every node ID in all 8 Concept DNA threads to a valid Atlas node", () => {
    expect(CONCEPT_DNA_THREADS.length).toBe(8);
    for (const thread of CONCEPT_DNA_THREADS) {
      expect(thread.nodeIds.length).toBeGreaterThanOrEqual(7);
      const invalid = thread.nodeIds.filter((id) => !NODE_BY_ID[id]);
      expect(invalid).toEqual([]);
    }
  });

  it("finds shortest influence chains for all featured pairs", () => {
    for (const pair of FEATURED_INFLUENCE_PAIRS) {
      const chain = findInfluenceChain(pair.startId, pair.endId);
      expect(chain.found).toBe(true);
      expect(chain.steps.length).toBeGreaterThanOrEqual(2);
      expect(chain.steps[0].node.id).toBe(pair.startId);
      expect(chain.steps[chain.steps.length - 1].node.id).toBe(pair.endId);
      expect(chain.hops).toBe(chain.steps.length - 1);
    }
  });

  it("builds valid SVG layout coordinates and edges for every Concept DNA thread", () => {
    for (const thread of CONCEPT_DNA_THREADS) {
      const layout = buildConceptGraphLayout(thread.nodeIds);
      expect(layout.nodes.length).toBe(thread.nodeIds.length);
      expect(layout.edges.length).toBeGreaterThanOrEqual(thread.nodeIds.length - 1);
      for (const n of layout.nodes) {
        expect(Number.isFinite(n.x)).toBe(true);
        expect(Number.isFinite(n.y)).toBe(true);
      }
    }
  });
});

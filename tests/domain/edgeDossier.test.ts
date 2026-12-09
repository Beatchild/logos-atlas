import { describe, expect, it } from "vitest";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { EDGE_DOSSIERS } from "@/data/knowledge/edge-dossiers";
import { resolveEdgeDossier } from "@/domain/edgeDossier";

describe("Deep Connection Dossiers", () => {
  it("maps every curated EDGE_DOSSIERS key to an existing edge in KNOWLEDGE_GRAPH", () => {
    const edgeKeys = new Set(KNOWLEDGE_GRAPH.edges.map((e) => `${e.source}->${e.target}`));
    for (const key of Object.keys(EDGE_DOSSIERS)) {
      expect(edgeKeys.has(key), `Orphaned edge dossier key: ${key}`).toBe(true);
    }
    expect(Object.keys(EDGE_DOSSIERS).length).toBeGreaterThanOrEqual(20);
  });

  it("resolves complete bilingual quotes, ideas, bridgeTerm, and analysis for every edge", () => {
    for (const edge of KNOWLEDGE_GRAPH.edges) {
      const src = NODE_BY_ID[edge.source];
      const tgt = NODE_BY_ID[edge.target];
      expect(src).toBeDefined();
      expect(tgt).toBeDefined();
      const dossier = resolveEdgeDossier(edge, src, tgt);
      expect(dossier.bridgeTerm.length).toBeGreaterThan(2);
      expect(dossier.ideas.ka.length).toBeGreaterThanOrEqual(2);
      expect(dossier.ideas.en.length).toBeGreaterThanOrEqual(2);
      expect(dossier.sourceQuote.ka.length).toBeGreaterThan(10);
      expect(dossier.targetQuote.en.length).toBeGreaterThan(10);
      expect(dossier.analysis.ka.length).toBeGreaterThan(30);
      expect(dossier.analysis.en.length).toBeGreaterThan(30);
    }
  });
});

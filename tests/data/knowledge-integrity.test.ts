import { describe, expect, it } from "vitest";
import { KNOWLEDGE_GRAPH } from "@/data/knowledge";
import { ERA_ORDER } from "@/domain/types";

describe("Curated bilingual knowledge graph integrity", () => {
  it("contains at least 75 curated nodes distributed across all 5 preserved eras", () => {
    expect(KNOWLEDGE_GRAPH.nodes.length).toBeGreaterThanOrEqual(75);
    for (const era of ERA_ORDER) {
      const count = KNOWLEDGE_GRAPH.nodes.filter((n) => n.era === era).length;
      expect(count, `Era ${era} should have >= 10 nodes`).toBeGreaterThanOrEqual(10);
    }
    const deuterocanon = KNOWLEDGE_GRAPH.nodes.filter((n) => n.isDeuterocanonical);
    expect(deuterocanon.length).toBeGreaterThanOrEqual(3);
  });

  it("ensures unique node IDs, full KA+EN copy, valid geo coordinates, and verifiable citations", () => {
    const ids = new Set<string>();
    for (const n of KNOWLEDGE_GRAPH.nodes) {
      expect(ids.has(n.id), `Duplicate node id ${n.id}`).toBe(false);
      ids.add(n.id);

      for (const locale of ["ka", "en"] as const) {
        expect(n[locale].name.trim().length, `${n.id}.${locale}.name`).toBeGreaterThan(1);
        expect(n[locale].shortName.trim().length, `${n.id}.${locale}.shortName`).toBeGreaterThan(1);
        expect(n[locale].subtitle.trim().length, `${n.id}.${locale}.subtitle`).toBeGreaterThan(2);
        expect(n[locale].essence.trim().length, `${n.id}.${locale}.essence`).toBeGreaterThan(10);
        expect(n[locale].connections.trim().length, `${n.id}.${locale}.connections`).toBeGreaterThan(10);
        expect(n[locale].sources.trim().length, `${n.id}.${locale}.sources`).toBeGreaterThan(4);
        expect(n[locale].tradition.trim().length, `${n.id}.${locale}.tradition`).toBeGreaterThan(10);
        expect(n[locale].secular.trim().length, `${n.id}.${locale}.secular`).toBeGreaterThan(10);
      }

      expect(n.geo.mx).toBeGreaterThanOrEqual(0);
      expect(n.geo.mx).toBeLessThanOrEqual(100);
      expect(n.geo.my).toBeGreaterThanOrEqual(0);
      expect(n.geo.my).toBeLessThanOrEqual(100);
      expect(n.citations.length, `${n.id} citations`).toBeGreaterThanOrEqual(1);
      for (const c of n.citations) {
        expect(c.url.startsWith("https://"), `${n.id} citation URL`).toBe(true);
      }
    }
  });

  it("contains >= 160 valid edges with no dangling endpoints, self-loops, or missing copy", () => {
    const nodeIds = new Set(KNOWLEDGE_GRAPH.nodes.map((n) => n.id));
    const edgeIds = new Set<string>();
    expect(KNOWLEDGE_GRAPH.edges.length).toBeGreaterThanOrEqual(160);

    for (const e of KNOWLEDGE_GRAPH.edges) {
      expect(edgeIds.has(e.id), `Duplicate edge ${e.id}`).toBe(false);
      edgeIds.add(e.id);
      expect(nodeIds.has(e.source), `Missing source ${e.source} on ${e.id}`).toBe(true);
      expect(nodeIds.has(e.target), `Missing target ${e.target} on ${e.id}`).toBe(true);
      expect(e.source).not.toBe(e.target);
      expect(e.ka.trim().length).toBeGreaterThan(8);
      expect(e.en.trim().length).toBeGreaterThan(8);
    }
  });

  it("provides >= 10 debates, >= 6 concept biographies, >= 3 passages, and >= 3 visual essays", () => {
    expect(KNOWLEDGE_GRAPH.debates.length).toBeGreaterThanOrEqual(10);
    expect(KNOWLEDGE_GRAPH.concepts.length).toBeGreaterThanOrEqual(6);
    expect(KNOWLEDGE_GRAPH.passages.length).toBeGreaterThanOrEqual(3);
    expect(KNOWLEDGE_GRAPH.essays.length).toBeGreaterThanOrEqual(3);
  });
});

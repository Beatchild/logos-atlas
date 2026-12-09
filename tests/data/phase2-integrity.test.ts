import { describe, expect, it } from "vitest";
import {
  CATHEDRAL_HOTSPOTS,
  EUSEBIAN_CANONS,
  GEO_HUBS,
  PALIMPSEST_MANUSCRIPTS,
} from "@/data/artifacts";
import { NODE_BY_ID } from "@/data/knowledge";

describe("Phase 2 Artifacts & Geo-Map Data Integrity", () => {
  it("contains bilingual Sinai/Jerusalem palimpsest manuscripts with upper & under layers", () => {
    expect(PALIMPSEST_MANUSCRIPTS.length).toBeGreaterThanOrEqual(2);
    for (const ms of PALIMPSEST_MANUSCRIPTS) {
      expect(ms.ka.upperLines.length).toBeGreaterThanOrEqual(3);
      expect(ms.ka.underLines.length).toBeGreaterThanOrEqual(3);
      expect(ms.en.underLines.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("contains Georgian Cross-Dome Cathedral X-Ray hotspots covering OT roots and NT fulfillment", () => {
    expect(CATHEDRAL_HOTSPOTS.length).toBeGreaterThanOrEqual(6);
    for (const h of CATHEDRAL_HOTSPOTS) {
      expect(h.ka.otRoot.length).toBeGreaterThan(10);
      expect(h.en.ntFulfillment.length).toBeGreaterThan(10);
    }
  });

  it("contains Eusebian 4-Gospel Canon Tables including Canon I (all 4 Gospels) and Canon X", () => {
    expect(EUSEBIAN_CANONS.some((c) => c.numeral === "I" && c.gospels.length === 4)).toBe(true);
    expect(EUSEBIAN_CANONS.some((c) => c.numeral === "X")).toBe(true);
  });

  it("contains chronological Geo-Map hubs including Mtskheta, Sinai, Athos Iviron, and Gelati", () => {
    const ids = new Set(GEO_HUBS.map((h) => h.id));
    expect(ids.has("jerusalem")).toBe(true);
    expect(ids.has("athens")).toBe(true);
    expect(ids.has("mtskheta")).toBe(true);
    expect(ids.has("sinai")).toBe(true);
    expect(ids.has("athos")).toBe(true);
    expect(ids.has("gelati")).toBe(true);

    // Every hub has at least one valid linked node in the main Knowledge Graph
    for (const hub of GEO_HUBS) {
      const validLinks = hub.linkedNodes.filter((id) => Boolean(NODE_BY_ID[id]));
      expect(validLinks.length).toBeGreaterThanOrEqual(1);
    }
  });
});

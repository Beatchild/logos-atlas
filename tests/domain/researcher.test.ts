import { describe, expect, it } from "vitest";
import { researchAtlas } from "@/domain/atlasResearcher";

describe("Citation-Locked AI Researcher", () => {
  it("retrieves grounded Georgian nodes, connections, and primary citations for Petritsi & Plato", () => {
    const res = researchAtlas("რა კავშირია პლატონსა და იოანე პეტრიწს შორის?", "ka", 77);
    expect(res.matchedNodes.length).toBeGreaterThanOrEqual(2);
    expect(res.matchedNodes.some((n) => n.id === "petritsi")).toBe(true);
    expect(res.matchedNodes.some((n) => n.id === "plato")).toBe(true);
    expect(res.matchedConnections.length).toBeGreaterThan(0);
    expect(res.matchedNodes[0].citations.length).toBeGreaterThan(0);
  });

  it("retrieves real OpenBible.info cross-references when a verse code is queried", () => {
    const res = researchAtlas("Explain JHN.1.1 and Logos", "en", 77);
    expect(res.matchedVerse).toBeDefined();
    expect(res.matchedVerse!.count).toBeGreaterThan(10);
    expect(res.matchedNodes.some((n) => n.id === "john-1")).toBe(true);
  });

  it("handles unmatched queries honestly without hallucinating", () => {
    const res = researchAtlas("xyz123unknownquery999", "en", 77);
    expect(res.matchedNodes.length).toBe(0);
    expect(res.summary).toContain("No verified match");
  });
});

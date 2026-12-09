import { describe, expect, it } from "vitest";
import { KNOWLEDGE_GRAPH } from "@/data/knowledge";
import { buildObsidianMarkdown } from "@/domain/markdownExport";

describe("Obsidian Markdown Export", () => {
  it("generates YAML frontmatter, WikiLinks, citations, and active shortest path", () => {
    const md = buildObsidianMarkdown({
      exploredIds: ["gen-1", "john-1", "petritsi"],
      nodes: KNOWLEDGE_GRAPH.nodes,
      edges: KNOWLEDGE_GRAPH.edges,
      shortestPath: ["gen-1", "john-1", "petritsi"],
      lang: "en",
      canon: 77,
    });

    expect(md).toContain("discovered_nodes: 3");
    expect(md).toContain("[[Genesis 1:1]] → [[John 1:1]] → [[Ioane Petritsi]]");
    expect(md).toContain("### Ioane Petritsi");
    expect(md).toContain("https://");
  });

  it("handles empty explored list cleanly in Georgian", () => {
    const md = buildObsidianMarkdown({
      exploredIds: [],
      nodes: KNOWLEDGE_GRAPH.nodes,
      edges: KNOWLEDGE_GRAPH.edges,
      shortestPath: null,
      lang: "ka",
      canon: 77,
    });
    expect(md).toContain("discovered_nodes: 0");
    expect(md).toContain("ჯერ არცერთი კვანძი");
  });
});

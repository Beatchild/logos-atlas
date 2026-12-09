import { describe, expect, it } from "vitest";
import { GET } from "@/app/api/archive/route";

describe("100-Year Open Archive Endpoint", () => {
  it("exports the complete bilingual Knowledge Graph and OpenBible metadata as downloadable JSON", async () => {
    const res = await GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Disposition")).toContain("logos-atlas-open-archive.json");

    const data = (await res.json()) as {
      schema: string;
      counts: { nodes: number; edges: number; passages: number };
      openBibleDataset: { crossReferences: number };
    };
    expect(data.schema).toBe("logos-atlas-open-archive/v1");
    expect(data.counts.nodes).toBeGreaterThanOrEqual(82);
    expect(data.counts.passages).toBeGreaterThanOrEqual(6);
    expect(data.openBibleDataset.crossReferences).toBeGreaterThan(300000);
  });
});

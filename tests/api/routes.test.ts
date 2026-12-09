import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { parseOpenBibleTsv } from "../../scripts/ingest-openbible";
import { GET as getGraph } from "@/app/api/graph/route";
import { GET as getPath } from "@/app/api/path/route";
import { GET as getCrossrefs } from "@/app/api/crossrefs/[ref]/route";

describe("OpenBible TSV ingestion & API routes", () => {
  it("parses OpenBible TSV format, filters negative votes, and sorts descending", () => {
    const sample = [
      "# OpenBible.info cross references",
      "From Verse\tTo Verse\tVotes",
      "Gen.1.1\tHeb.11.3\t120",
      "Gen.1.1\tJohn.1.1\t412",
      "Gen.1.1\tRev.1.1\t-5",
    ].join("\n");

    const idx = parseOpenBibleTsv(sample);
    expect(idx["GEN.1.1"]).toEqual([
      { to: "JHN.1.1", votes: 412 },
      { to: "HEB.11.3", votes: 120 },
    ]);
  });

  it("GET /api/graph respects canon=66 filtering", async () => {
    const res77 = await getGraph(new NextRequest("http://localhost/api/graph?canon=77"));
    const data77 = await res77.json();
    const res66 = await getGraph(new NextRequest("http://localhost/api/graph?canon=66"));
    const data66 = await res66.json();

    expect(data77.nodeCount).toBeGreaterThan(data66.nodeCount);
    expect(data66.nodes.some((n: { isDeuterocanonical?: boolean }) => n.isDeuterocanonical)).toBe(false);
  });

  it("GET /api/path computes shortest paths and respects knockout exclusion", async () => {
    const res = await getPath(new NextRequest("http://localhost/api/path?from=gen-1&to=petritsi&canon=77"));
    const data = await res.json();
    expect(data.connected).toBe(true);
    expect(data.path[0]).toBe("gen-1");
    expect(data.path[data.path.length - 1]).toBe("petritsi");

    const resKO = await getPath(
      new NextRequest("http://localhost/api/path?from=gen-1&to=petritsi&canon=77&knockout=john-1")
    );
    const dataKO = await resKO.json();
    expect(dataKO.path?.includes("john-1")).toBeFalsy();
  });

  it("GET /api/crossrefs/[ref] maps LXX Psalm 109 to canonical Psalm 110 cross-references", async () => {
    const res = await getCrossrefs(new NextRequest("http://localhost/api/crossrefs/PSA.109.1?canon=77"), {
      params: Promise.resolve({ ref: "PSA.109.1" }),
    });
    const data = await res.json();
    expect(data.lxxRef).toBe("PSA.109.1");
    expect(data.mtRef).toBe("PSA.110.1");
    expect(data.count).toBeGreaterThan(0);
    expect(
      data.crossReferences.some(
        (r: { to: string }) => r.to.startsWith("MAT.22.44") || r.to.startsWith("HEB.10.12")
      )
    ).toBe(true);
  });
});

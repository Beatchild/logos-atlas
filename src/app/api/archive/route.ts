import { NextResponse } from "next/server";
import { KNOWLEDGE_GRAPH } from "@/data/knowledge";
import { getOpenBibleMeta } from "@/data/openbibleLoader";

/**
 * #100 — 100-Year Open Archive Endpoint
 * Exports the entire curated bilingual Knowledge Graph + OpenBible metadata as a
 * self-contained, platform-independent JSON archive.
 */
export async function GET() {
  const payload = {
    schema: "logos-atlas-open-archive/v1",
    exportedAt: new Date().toISOString(),
    license: "CC-BY-4.0",
    openBibleDataset: getOpenBibleMeta(),
    counts: {
      nodes: KNOWLEDGE_GRAPH.nodes.length,
      edges: KNOWLEDGE_GRAPH.edges.length,
      debates: KNOWLEDGE_GRAPH.debates.length,
      concepts: KNOWLEDGE_GRAPH.concepts.length,
      passages: KNOWLEDGE_GRAPH.passages.length,
      essays: KNOWLEDGE_GRAPH.essays.length,
    },
    knowledgeGraph: {
      nodes: KNOWLEDGE_GRAPH.nodes,
      edges: KNOWLEDGE_GRAPH.edges,
      debates: KNOWLEDGE_GRAPH.debates,
      concepts: KNOWLEDGE_GRAPH.concepts,
      passages: KNOWLEDGE_GRAPH.passages,
      essays: KNOWLEDGE_GRAPH.essays,
    },
  };

  return new NextResponse(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="logos-atlas-open-archive.json"',
    },
  });
}

import { NextRequest, NextResponse } from "next/server";
import { KNOWLEDGE_GRAPH } from "@/data/knowledge";
import { filterEdges } from "@/domain/graph";
import { filterNodesByCanon } from "@/domain/versification";
import type { CanonMode, EdgeRelationType, EraId } from "@/domain/types";

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const canon: CanonMode = sp.get("canon") === "66" ? 66 : 77;
  const era = (sp.get("era") as EraId | null) || null;
  const relationFilter = (sp.get("relation") as EdgeRelationType | "all") || "all";
  const yearCutoff = sp.get("yearCutoff") ? Number(sp.get("yearCutoff")) : 2026;

  let nodes = filterNodesByCanon(KNOWLEDGE_GRAPH.nodes, canon);
  if (era) nodes = nodes.filter((n) => n.era === era);
  if (!Number.isNaN(yearCutoff)) nodes = nodes.filter((n) => n.yearNum <= yearCutoff);

  const visibleIds = new Set(nodes.map((n) => n.id));
  const edges = filterEdges(KNOWLEDGE_GRAPH.nodes, KNOWLEDGE_GRAPH.edges, {
    canon,
    relationFilter,
  }).filter((e) => visibleIds.has(e.source) && visibleIds.has(e.target));

  return NextResponse.json({
    canon,
    nodeCount: nodes.length,
    edgeCount: edges.length,
    nodes,
    edges,
  });
}

import { NextRequest, NextResponse } from "next/server";
import { KNOWLEDGE_GRAPH } from "@/data/knowledge";
import { computeShortestPath } from "@/domain/graph";
import type { CanonMode } from "@/domain/types";

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const from = sp.get("from");
  const to = sp.get("to");
  if (!from || !to) {
    return NextResponse.json({ error: "Missing 'from' or 'to' query parameter" }, { status: 400 });
  }
  const canon: CanonMode = sp.get("canon") === "66" ? 66 : 77;
  const knockout = sp.get("knockout") || null;

  const path = computeShortestPath(KNOWLEDGE_GRAPH.nodes, KNOWLEDGE_GRAPH.edges, from, to, {
    canon,
    knockedOutId: knockout,
  });

  return NextResponse.json({
    from,
    to,
    canon,
    knockedOutId: knockout,
    connected: path !== null,
    hops: path ? path.length - 1 : null,
    path,
  });
}

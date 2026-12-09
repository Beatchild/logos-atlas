import { NextRequest, NextResponse } from "next/server";
import openBibleSample from "@/data/openbible-sample.json";
import { normalizeOsisRef } from "@/domain/versification";
import type { CanonMode } from "@/domain/types";

const CROSSREFS = openBibleSample as Record<string, Array<{ to: string; votes: number }>>;

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ ref: string }> }
) {
  const { ref } = await context.params;
  const canon: CanonMode = request.nextUrl.searchParams.get("canon") === "66" ? 66 : 77;
  const normalized = normalizeOsisRef(ref, canon);

  let targets = CROSSREFS[normalized.canonicalRef] ?? [];
  if (canon === 66) {
    targets = targets.filter((t) => !t.to.startsWith("WIS.") && !t.to.startsWith("SIR.") && !t.to.startsWith("1MA."));
  }

  return NextResponse.json({
    query: ref,
    canon,
    ...normalized,
    count: targets.length,
    crossReferences: targets,
  });
}

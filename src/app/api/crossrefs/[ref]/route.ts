import { NextRequest, NextResponse } from "next/server";
import { lookupCrossReferences } from "@/data/openbibleLoader";
import type { CanonMode } from "@/domain/types";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ ref: string }> }
) {
  const { ref } = await context.params;
  const canon: CanonMode = request.nextUrl.searchParams.get("canon") === "66" ? 66 : 77;
  const result = lookupCrossReferences(ref, canon);
  return NextResponse.json(result);
}

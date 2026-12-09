import { NextRequest, NextResponse } from "next/server";
import { researchAtlas } from "@/domain/atlasResearcher";
import type { CanonMode, Locale } from "@/domain/types";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      query?: string;
      lang?: Locale;
      canon?: CanonMode;
    };
    const query = typeof body.query === "string" ? body.query.trim() : "";
    const lang: Locale = body.lang === "en" ? "en" : "ka";
    const canon: CanonMode = body.canon === 66 ? 66 : 77;

    if (!query) {
      return NextResponse.json({ error: "Query is required" }, { status: 400 });
    }

    const result = researchAtlas(query, lang, canon);

    // Optional live Gemini synthesis strictly locked to the retrieved Atlas context
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && result.matchedNodes.length > 0) {
      try {
        const contextJson = JSON.stringify({
          nodes: result.matchedNodes.map((n) => ({ name: n.name, year: n.year, essence: n.essence })),
          connections: result.matchedConnections,
          verse: result.matchedVerse,
        });
        const prompt =
          lang === "ka"
            ? `შენ ხარ LOGOS ATLAS-ის ვერიფიცირებული მკვლევარი. უპასუხე კითხვას მხოლოდ ქვემოთ მოცემული წყაროებიდან, 2–3 ზუსტი, ცოცხალი წინადადებით ქართულად. არ გამოიგონო ფაქტები.\nკითხვა: ${query}\nწყაროები: ${contextJson}`
            : `You are LOGOS ATLAS's citation-locked researcher. Answer in 2–3 clear sentences strictly using ONLY the provided verified sources. Never invent facts.\nQuestion: ${query}\nSources: ${contextJson}`;

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
            }),
          }
        );
        if (res.ok) {
          const data = (await res.json()) as {
            candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
          };
          const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (text) {
            result.summary = text;
            result.mode = "gemini-grounded";
          }
        }
      } catch {
        // Gracefully fall back to local-grounded synthesis
      }
    }

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}

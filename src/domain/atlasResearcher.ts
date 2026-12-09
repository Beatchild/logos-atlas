import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { lookupCrossReferences } from "@/data/openbibleLoader";
import type { CanonMode, Locale } from "@/domain/types";

export interface ResearcherHitNode {
  id: string;
  name: string;
  year: string;
  era: string;
  essence: string;
  citations: Array<{ label: string; archive: string; url: string }>;
}

export interface ResearcherAnswer {
  query: string;
  lang: Locale;
  mode: "local-grounded" | "gemini-grounded";
  summary: string;
  matchedNodes: ResearcherHitNode[];
  matchedConnections: Array<{ from: string; to: string; text: string }>;
  matchedVerse?: {
    ref: string;
    count: number;
    topRefs: Array<{ to: string; votes: number }>;
  };
}

const STOPWORDS = new Set([
  "რა", "და", "არის", "შორის", "კავშირია", "კავშირი", "ნიშნავს", "რას", "როგორ", "ვინ", "იყო",
  "the", "and", "for", "with", "what", "how", "does", "connect", "between", "from", "that", "this",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}.:_-]+/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOPWORDS.has(w));
}

function matchesToken(haystack: string, tok: string): boolean {
  if (haystack.includes(tok)) return true;
  // Support Georgian & inflected stems (e.g. "პეტრიწს" -> "პეტრიწ", "პლატონსა" -> "პლატონ")
  if (tok.length >= 6) {
    return haystack.includes(tok.slice(0, tok.length - 2)) || haystack.includes(tok.slice(0, 5));
  }
  if (tok.length === 5) {
    return haystack.includes(tok.slice(0, 4));
  }
  return false;
}

/**
 * Pure Citation-Locked Knowledge Graph Retriever & Synthesizer.
 * Never fabricates external facts: every claim is directly anchored to curated
 * Atlas nodes, edges, debates, concepts, or OpenBible.info cross-references.
 */
export function researchAtlas(
  query: string,
  lang: Locale = "ka",
  canon: CanonMode = 77
): ResearcherAnswer {
  const cleanQuery = query.trim();
  const tokens = tokenize(cleanQuery);

  // Detect optional OSIS verse pattern like GEN.1.1, PSA.109.1, JHN.1.1
  const verseMatch = cleanQuery.toUpperCase().match(/\b([1-3]?[A-Z]{2,4})\.(\d+)\.(\d+)\b/);
  let matchedVerse: ResearcherAnswer["matchedVerse"] | undefined;
  if (verseMatch) {
    const ref = verseMatch[0];
    const res = lookupCrossReferences(ref, canon);
    if (res.count > 0) {
      matchedVerse = {
        ref: canon === 77 ? res.lxxRef : res.mtRef,
        count: res.count,
        topRefs: res.crossReferences.slice(0, 8),
      };
    }
  }

  // Score all 82 curated nodes across both KA and EN fields
  const scoredNodes = KNOWLEDGE_GRAPH.nodes
    .map((node) => {
      const haystack = [
        node.id,
        node.code,
        node.year,
        node.original,
        node.geo.ka,
        node.geo.en,
        node.ka.name,
        node.ka.subtitle,
        node.ka.essence,
        node.ka.connections,
        node.en.name,
        node.en.subtitle,
        node.en.essence,
        node.en.connections,
      ]
        .join(" ")
        .toLowerCase();

      let score = 0;
      const kaName = node.ka.name.toLowerCase();
      const enName = node.en.name.toLowerCase();
      const kaSub = node.ka.subtitle.toLowerCase();
      const enSub = node.en.subtitle.toLowerCase();
      for (const tok of tokens) {
        if (matchesToken(kaName, tok) || matchesToken(enName, tok)) {
          score += 14;
        } else if (matchesToken(kaSub, tok) || matchesToken(enSub, tok)) {
          score += 6;
        } else if (matchesToken(haystack, tok)) {
          score += 2.5;
        }
      }
      return { node, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  const hitIds = new Set(scoredNodes.map((x) => x.node.id));
  const matchedNodes: ResearcherHitNode[] = scoredNodes.map(({ node }) => ({
    id: node.id,
    name: node[lang].name,
    year: node.year,
    era: node.era,
    essence: node[lang].essence,
    citations: node.citations,
  }));

  // Find direct curated edges connecting or touching the top matched nodes
  const matchedConnections = KNOWLEDGE_GRAPH.edges
    .filter((e) => hitIds.has(e.source) || hitIds.has(e.target))
    .sort((a, b) => {
      const aBoth = hitIds.has(a.source) && hitIds.has(a.target) ? 10 : 0;
      const bBoth = hitIds.has(b.source) && hitIds.has(b.target) ? 10 : 0;
      return bBoth + b.strength - (aBoth + a.strength);
    })
    .slice(0, 4)
    .map((e) => ({
      from: NODE_BY_ID[e.source]?.[lang].shortName ?? e.source,
      to: NODE_BY_ID[e.target]?.[lang].shortName ?? e.target,
      text: e[lang],
    }));

  // Build concise, grounded synthesis strictly from retrieved records
  let summary = "";
  if (matchedNodes.length === 0 && !matchedVerse) {
    summary =
      lang === "ka"
        ? "ვერიფიცირებულ ატლასში ზუსტი დამთხვევა ვერ მოიძებნა. სცადე კითხვა კონკრეტულ ფიგურაზე, ცნებაზე ან მუხლზე (მაგ: „იოანე პეტრიწი“, „პლატონი“, „აკედია“, „ქალკედონი“, „JHN.1.1“)."
        : "No verified match found in the Atlas knowledge base. Try asking about a thinker, concept, council, or verse (e.g., 'Ioane Petritsi', 'Plato', 'Acedia', 'Chalcedon', 'JHN.1.1').";
  } else {
    const parts: string[] = [];
    if (matchedNodes.length > 0) {
      const primary = matchedNodes[0];
      parts.push(`${primary.name} (${primary.year}): ${primary.essence}`);
      if (matchedConnections.length > 0) {
        parts.push(
          lang === "ka"
            ? `მთავარი კავშირი: ${matchedConnections[0].from} ↔ ${matchedConnections[0].to} — ${matchedConnections[0].text}`
            : `Key connection: ${matchedConnections[0].from} ↔ ${matchedConnections[0].to} — ${matchedConnections[0].text}`
        );
      }
    }
    if (matchedVerse) {
      parts.push(
        lang === "ka"
          ? `OpenBible.info ბაზაში ${matchedVerse.ref}-ზე ნაპოვნია ${matchedVerse.count} რეალური პარალელი (მათ შორის: ${matchedVerse.topRefs.slice(0, 4).map((r) => r.to).join(", ")}).`
          : `OpenBible.info records ${matchedVerse.count} verified cross-references for ${matchedVerse.ref} (top: ${matchedVerse.topRefs.slice(0, 4).map((r) => r.to).join(", ")}).`
      );
    }
    summary = parts.join(" ");
  }

  return {
    query: cleanQuery,
    lang,
    mode: "local-grounded",
    summary,
    matchedNodes,
    matchedConnections,
    matchedVerse,
  };
}

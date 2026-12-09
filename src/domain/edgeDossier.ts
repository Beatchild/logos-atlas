import type { AtlasEdge, AtlasNode, EdgeDossier, EdgeRelationType } from "./types";

const RELATION_IDEAS: Record<EdgeRelationType, { ka: string[]; en: string[] }> = {
  prophecy: {
    ka: ["წინასწარმეტყველება და ასრულება", "მესიანური ტიპოლოგია", "კანონიკური უწყვეტობა"],
    en: ["Prophecy & Fulfillment", "Messianic Typology", "Canonical Continuity"],
  },
  typology: {
    ka: ["სიმბოლური პარალელი", "სტრუქტურული ექო", "ტექსტის არქიტექტურა"],
    en: ["Symbolic Parallel", "Structural Echo", "Textual Architecture"],
  },
  philosophy: {
    ka: ["ფილოსოფიური სინთეზი", "ონტოლოგიური დიალოგი", "იდეების გენეალოგია"],
    en: ["Philosophical Synthesis", "Ontological Dialogue", "Genealogy of Ideas"],
  },
  patristic: {
    ka: ["პატრისტიკული ეგზეგეზა", "სამონასტრო-აკადემიური მემკვიდრეობა", "თეოლოგიური ტრანსფორმაცია"],
    en: ["Patristic Exegesis", "Monastic-Academic Heritage", "Theological Transformation"],
  },
  tension: {
    ka: ["ინტელექტუალური პოლემიკა", "კრიტიკული დიალექტიკა", "კონცეპტუალური დაძაბულობა"],
    en: ["Intellectual Polemic", "Critical Dialectic", "Conceptual Tension"],
  },
};

function shortTerm(raw: string): string {
  const first = raw.split("·")[0]?.trim() ?? raw.trim();
  return first.length > 36 ? `${first.slice(0, 33)}…` : first;
}

/**
 * Returns the curated scholarly dossier for an edge if present,
 * or synthesizes a structured contextual dossier from both endpoint nodes
 * so every single connection in the Atlas has texts, quotes, ideas, and analysis.
 */
export function resolveEdgeDossier(
  edge: AtlasEdge,
  source: AtlasNode,
  target: AtlasNode
): EdgeDossier & { isCurated: boolean } {
  if (edge.dossier) {
    return { ...edge.dossier, isCurated: true };
  }

  const sTerm = source.original ? shortTerm(source.original) : source.code;
  const tTerm = target.original ? shortTerm(target.original) : target.code;
  const bridgeTerm = sTerm === tTerm ? sTerm : `${sTerm} → ${tTerm}`;

  const relIdeas = RELATION_IDEAS[edge.type];
  const yearSpan = Math.abs(target.yearNum - source.yearNum);

  const sourceCite = source.citations[0]
    ? `${source.citations[0].label} (${source.citations[0].archive})`
    : `${source.en.name} (${source.year})`;
  const targetCite = target.citations[0]
    ? `${target.citations[0].label} (${target.citations[0].archive})`
    : `${target.en.name} (${target.year})`;

  return {
    isCurated: false,
    bridgeTerm,
    ideas: {
      ka: [...relIdeas.ka, `${source.geo.ka} → ${target.geo.ka}`],
      en: [...relIdeas.en, `${source.geo.en} → ${target.geo.en}`],
    },
    sourceQuote: {
      ref: `${source.ka.shortName} · ${source.year}`,
      original: source.original || undefined,
      ka: source.ka.essence,
      en: source.en.essence,
    },
    targetQuote: {
      ref: `${target.ka.shortName} · ${target.year}`,
      original: target.original || undefined,
      ka: target.ka.essence,
      en: target.en.essence,
    },
    analysis: {
      ka: `${edge.ka} ${yearSpan > 0 ? `დაახლოებით ${yearSpan}-წლიან ინტერვალში (${source.year} → ${target.year}) ` : ""}${source.ka.shortName}-ის საწყისი იმპულსი (${source.ka.tradition}) გარდაიქმნება ${target.ka.shortName}-ის ინტელექტუალურ ჰორიზონტში: ${target.ka.connections}`,
      en: `${edge.en} ${yearSpan > 0 ? `Across roughly ${yearSpan} years (${source.year} → ${target.year}), ` : ""}the foundational impulse of ${source.en.shortName} (${source.en.tradition}) is re-articulated inside ${target.en.shortName}'s framework: ${target.en.connections}`,
    },
    textualWitness: {
      ka: `წყაროები: ${sourceCite} ↔ ${targetCite}.`,
      en: `Primary witnesses: ${sourceCite} ↔ ${targetCite}.`,
    },
  };
}

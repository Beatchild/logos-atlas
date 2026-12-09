export type EraId = "ot" | "antiquity" | "nt" | "patristic" | "modern";
export type CanonMode = 77 | 66;
export type Locale = "ka" | "en";
export type ThemeMode = "dark" | "light";
export type EngineMode = "circos" | "bible66" | "cosmos";
export type LensId = "atlas" | "debates" | "reading" | "artifacts" | "studio";
export type EdgeRelationType = "prophecy" | "typology" | "philosophy" | "patristic" | "tension";
export type NodeTrack = "scripture" | "minds" | "council" | "artifact";

export interface GeoLocation {
  ka: string;
  en: string;
  coords: string;
  lat: number;
  lng: number;
  /** Normalized mini-map coordinates 0..100 */
  mx: number;
  my: number;
}

export interface Citation {
  label: string;
  archive: string;
  url: string;
}

export interface LocalizedNodeCopy {
  name: string;
  shortName: string;
  subtitle: string;
  essence: string;
  connections: string;
  sources: string;
  tradition: string;
  secular: string;
}

export interface AtlasNode {
  id: string;
  code: string;
  year: string;
  yearNum: number;
  era: EraId;
  track: NodeTrack;
  weight: number;
  isDeuterocanonical?: boolean;
  readingAnchor?: string;
  osisRef?: string;
  original: string;
  geo: GeoLocation;
  citations: Citation[];
  ka: LocalizedNodeCopy;
  en: LocalizedNodeCopy;
}

export interface EdgeQuote {
  ref: string;
  original?: string;
  ka: string;
  en: string;
}

export interface EdgeDossier {
  bridgeTerm: string;
  ideas: {
    ka: string[];
    en: string[];
  };
  sourceQuote: EdgeQuote;
  targetQuote: EdgeQuote;
  analysis: {
    ka: string;
    en: string;
  };
  textualWitness: {
    ka: string;
    en: string;
  };
}

export interface AtlasEdge {
  id: string;
  source: string;
  target: string;
  type: EdgeRelationType;
  strength: 1 | 2 | 3;
  ka: string;
  en: string;
  dossier?: EdgeDossier;
}

export interface DebateSide {
  name: string;
  thesis: string;
  root: string;
}

export interface DebateLocale {
  title: string;
  subtitle: string;
  sideA: DebateSide;
  sideB: DebateSide;
  legacy: string;
}

export interface Debate {
  id: string;
  year: string;
  participants: string[];
  ka: DebateLocale;
  en: DebateLocale;
}

export interface ConceptStage {
  era: string;
  text: string;
}

export interface ConceptBiography {
  id: string;
  term: string;
  relatedNodes: string[];
  ka: { title: string; stages: ConceptStage[] };
  en: { title: string; stages: ConceptStage[] };
}

export interface VerseLine {
  v: string;
  text: string;
}

export interface PrismLayer {
  label: string;
  text: string;
}

export interface ReadingPassageLocale {
  title: string;
  oldGeorgian: VerseLine[];
  modern: VerseLine[];
  original: VerseLine[];
  notes: Record<string, string>;
  chiasm: Array<{ code: string; level: number; label: string; highlight?: boolean }>;
  prism: {
    literal: PrismLayer;
    allegorical: PrismLayer;
    moral: PrismLayer;
    anagogical: PrismLayer;
  };
}

export interface ReadingPassage {
  id: string;
  code: string;
  osisRef: string;
  ka: ReadingPassageLocale;
  en: ReadingPassageLocale;
}

export interface VisualEssaySection {
  heading: string;
  body: string;
  focusNodeId?: string;
}

export interface VisualEssay {
  id: string;
  readTime: string;
  era: EraId;
  featuredNodes: string[];
  ka: { title: string; subtitle: string; sections: VisualEssaySection[] };
  en: { title: string; subtitle: string; sections: VisualEssaySection[] };
}

export interface LifeTheme {
  id: string;
  ka: string;
  en: string;
  nodes: string[];
}

export const ERA_ORDER: EraId[] = ["ot", "antiquity", "nt", "patristic", "modern"];

export const ERA_COLORS_DARK: Record<EraId, string> = {
  ot: "#D4A44B",
  antiquity: "#4EB8AC",
  nt: "#D95B43",
  patristic: "#659AD6",
  modern: "#C97D60",
};

export const ERA_COLORS_LIGHT: Record<EraId, string> = {
  ot: "#9B6B14",
  antiquity: "#166960",
  nt: "#B83B28",
  patristic: "#1E4E8C",
  modern: "#8F4830",
};

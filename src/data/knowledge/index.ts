import { NODES_OT } from "./nodes-ot";
import { NODES_ANTIQUITY } from "./nodes-antiquity";
import { NODES_NT } from "./nodes-nt";
import { NODES_PATRISTIC } from "./nodes-patristic";
import { NODES_MODERN } from "./nodes-modern";
import { EXPANSION_EDGES, EXPANSION_NODES } from "./nodes-expansion";
import { EDGES } from "./edges";
import { DEBATES } from "./debates";
import { CONCEPTS } from "./concepts";
import { PASSAGES } from "./passages";
import { ESSAYS } from "./essays";
import { LIFE_THEMES } from "../life-themes";
import { UI_STRINGS, TOUR_STOPS, COMPASS_QUESTIONS } from "../ui-strings";
import type { AtlasNode } from "@/domain/types";

export const ALL_NODES: AtlasNode[] = [
  ...NODES_OT,
  ...NODES_ANTIQUITY,
  ...NODES_NT,
  ...NODES_PATRISTIC,
  ...NODES_MODERN,
  ...EXPANSION_NODES,
];

export const NODE_BY_ID: Record<string, AtlasNode> = Object.fromEntries(
  ALL_NODES.map((n) => [n.id, n])
);

export const KNOWLEDGE_GRAPH = {
  nodes: ALL_NODES,
  edges: [...EDGES, ...EXPANSION_EDGES],
  debates: DEBATES,
  concepts: CONCEPTS,
  passages: PASSAGES,
  essays: ESSAYS,
  lifeThemes: LIFE_THEMES,
  uiStrings: UI_STRINGS,
  tourStops: TOUR_STOPS,
  compassQuestions: COMPASS_QUESTIONS,
};

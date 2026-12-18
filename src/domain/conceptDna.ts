import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { computeShortestPath } from "./graph";
import type { AtlasEdge, AtlasNode } from "./types";

export interface ConceptDnaThread {
  id: string;
  titleKa: string;
  titleEn: string;
  subtitleKa: string;
  subtitleEn: string;
  spanLabel: string;
  nodeIds: string[];
}

export interface InfluenceStep {
  node: AtlasNode;
  edgeFromPrev: AtlasEdge | null;
}

export interface InfluenceChainResult {
  startId: string;
  endId: string;
  found: boolean;
  hops: number;
  yearSpan: number;
  steps: InfluenceStep[];
}

export interface GraphLayoutNode {
  node: AtlasNode;
  x: number;
  y: number;
  index: number;
}

export interface GraphLayoutEdge {
  from: GraphLayoutNode;
  to: GraphLayoutNode;
  edge: AtlasEdge | null;
  isThreadLink: boolean;
}

export const CONCEPT_DNA_THREADS: ConceptDnaThread[] = [
  {
    id: "logos",
    titleKa: "ლოგოსი — სამყაროს აზრი",
    titleEn: "Logos — Cosmic Meaning",
    subtitleKa: "ჰერაკლიტეს ცეცხლოვანი წესრიგიდან იოანეს სახარებამდე, გელათამდე და XX საუკუნის ფილოსოფიამდე.",
    subtitleEn: "From Heraclitus’s cosmic order to John’s Prologue, Gelati Academy, and modern philosophy.",
    spanLabel: "ძვ.წ. 500 → 1990",
    nodeIds: ["heraclitus", "plato", "philo", "john-1", "athanasius", "maximus", "petritsi", "mamardashvili"],
  },
  {
    id: "georgian-golden",
    titleKa: "ქართული აზრის ოქროს ჯაჭვი",
    titleEn: "Georgian Intellectual Lineage",
    subtitleKa: "წმ. ნინოდან პეტრე იბერამდე, ათონამდე, გელათამდე, რუსთაველამდე და თანამედროვე საქართველომდე.",
    subtitleEn: "From St. Nino and Peter the Iberian through Athos, Gelati, Rustaveli, and modern Georgia.",
    spanLabel: "326 → 1990",
    nodeIds: [
      "st-nino",
      "peter-iberian",
      "grigol-khandzteli",
      "ekvtime-mtatsmindeli",
      "giorgi-mtatsmindeli",
      "petritsi",
      "david-builder",
      "rustaveli",
      "sulkhan-saba",
      "ilia-chavchavadze",
      "vazha-pshavela",
      "mamardashvili",
    ],
  },
  {
    id: "freedom",
    titleKa: "თავისუფლება და სინდისი",
    titleEn: "Freedom & Conscience",
    subtitleKa: "როგორ ჩამოყალიბდა პიროვნული თავისუფლებისა და შინაგანი პასუხისმგებლობის იდეა.",
    subtitleEn: "How personal freedom and moral conscience evolved across Scripture, Stoicism, and modernity.",
    spanLabel: "ძვ.წ. 1250 → 1975",
    nodeIds: ["exodus", "socrates", "epictetus", "gregory-nyssa", "augustine", "kierkegaard", "dostoevsky", "bonhoeffer", "arendt"],
  },
  {
    id: "theosis",
    titleKa: "თეოზისი — ადამიანის ფერისცვალება",
    titleEn: "Theosis & Inner Light",
    subtitleKa: "ადამიანის უსასრულო სულიერი ზრდის აღმოსავლური პატრისტიკული ტრადიცია.",
    subtitleEn: "The Eastern Patristic vision of endless spiritual growth and divine light.",
    spanLabel: "ძვ.წ. 1000 → 1359",
    nodeIds: ["gen-1", "ps-110", "irenaeus", "athanasius", "basil-great", "gregory-nazianzus", "dionysius", "maximus", "palamas"],
  },
  {
    id: "beauty",
    titleKa: "მშვენიერება და წმინდა ხელოვნება",
    titleEn: "Beauty & Sacred Art",
    subtitleKa: "პოეზიიდან და ხატწერიდან ბახის ფუგებამდე, ტარკოვსკის კინომდე და არვო პიარტამდე.",
    subtitleEn: "From sacred poetry and iconography to Bach’s fugues, Tarkovsky’s cinema, and Arvo Pärt.",
    spanLabel: "ძვ.წ. 950 → დღეს",
    nodeIds: ["song-of-songs", "dionysius", "john-damascus", "rustaveli", "dante", "andrei-rublev", "bach", "tarkovsky", "arvo-part"],
  },
  {
    id: "science-faith",
    titleKa: "მეცნიერება და რწმენა",
    titleEn: "Science & Faith Pioneers",
    subtitleKa: "სამყაროს გონივრული წესრიგის ძიება ბიბლიიდან დიდი აფეთქების თეორიამდე და კომპიუტერამდე.",
    subtitleEn: "The pursuit of cosmic intelligibility from Scripture and Aristotle to the Big Bang and computing.",
    spanLabel: "ძვ.წ. 500 → 1954",
    nodeIds: ["job", "aristotle", "basil-great", "aquinas", "kepler", "pascal", "faraday", "mendel", "lemaitre", "turing"],
  },
  {
    id: "justice",
    titleKa: "სამართლიანობა და მოწყალება",
    titleEn: "Justice & Mercy",
    subtitleKa: "იუბილეს კანონიდან და მთაზე ქადაგებიდან მოყვასის ეთიკამდე.",
    subtitleEn: "From the Jubilee law and Sermon on the Mount to modern ethics of the Other.",
    spanLabel: "ძვ.წ. 1200 → 1995",
    nodeIds: ["isa-53", "matthew-sermon", "james", "chrysostom", "francis-assisi", "ilia-chavchavadze", "simone-weil", "levinas"],
  },
  {
    id: "mystery",
    titleKa: "ტანჯვა, სიჩუმე და იმედი",
    titleEn: "Suffering, Stillness & Hope",
    subtitleKa: "როგორ პასუხობენ წმინდა წერილი და დიდი მოაზროვნეები ადამიანის უმძიმეს კითხვებს.",
    subtitleEn: "How Scripture and great thinkers confront suffering, silence, and enduring hope.",
    spanLabel: "ძვ.წ. 600 → 1943",
    nodeIds: ["job", "ecclesiastes", "jeremiah", "mark", "john-climacus", "pascal", "kierkegaard", "dostoevsky", "simone-weil"],
  },
];

export const FEATURED_INFLUENCE_PAIRS: Array<{
  startId: string;
  endId: string;
  labelKa: string;
  labelEn: string;
}> = [
  { startId: "heraclitus", endId: "petritsi", labelKa: "ჰერაკლიტე → პეტრიწი", labelEn: "Heraclitus → Petritsi" },
  { startId: "plato", endId: "rustaveli", labelKa: "პლატონი → რუსთაველი", labelEn: "Plato → Rustaveli" },
  { startId: "job", endId: "dostoevsky", labelKa: "იობი → დოსტოევსკი", labelEn: "Job → Dostoevsky" },
  { startId: "st-nino", endId: "mamardashvili", labelKa: "წმ. ნინო → მამარდაშვილი", labelEn: "St. Nino → Mamardashvili" },
  { startId: "aristotle", endId: "turing", labelKa: "არისტოტელე → ტიურინგი", labelEn: "Aristotle → Turing" },
  { startId: "john-1", endId: "arvo-part", labelKa: "იოანე 1 → არვო პიარტი", labelEn: "John 1 → Arvo Pärt" },
];

function findConnectingEdge(a: string, b: string): AtlasEdge | null {
  return (
    KNOWLEDGE_GRAPH.edges.find(
      (e) => (e.source === a && e.target === b) || (e.source === b && e.target === a)
    ) ?? null
  );
}

export function findInfluenceChain(startId: string, endId: string): InfluenceChainResult {
  const path = computeShortestPath(KNOWLEDGE_GRAPH.nodes, KNOWLEDGE_GRAPH.edges, startId, endId, {
    canon: 77,
  });

  if (!path || path.length === 0) {
    return {
      startId,
      endId,
      found: false,
      hops: 0,
      yearSpan: 0,
      steps: [],
    };
  }

  const steps: InfluenceStep[] = [];
  for (let i = 0; i < path.length; i++) {
    const node = NODE_BY_ID[path[i]];
    if (!node) continue;
    const edgeFromPrev = i > 0 ? findConnectingEdge(path[i - 1], path[i]) : null;
    steps.push({ node, edgeFromPrev });
  }

  const years = steps.map((s) => s.node.yearNum);
  const yearSpan =
    years.length >= 2 ? Math.abs(Math.max(...years) - Math.min(...years)) : 0;

  return {
    startId,
    endId,
    found: steps.length > 0,
    hops: Math.max(0, steps.length - 1),
    yearSpan,
    steps,
  };
}

export function buildConceptGraphLayout(
  nodeIds: string[],
  width = 960,
  height = 340
): { nodes: GraphLayoutNode[]; edges: GraphLayoutEdge[] } {
  const resolved = nodeIds
    .map((id) => NODE_BY_ID[id])
    .filter((n): n is AtlasNode => Boolean(n));

  if (resolved.length === 0) return { nodes: [], edges: [] };

  const padX = 72;
  const usableW = Math.max(200, width - padX * 2);
  const centerY = height / 2;

  const layoutNodes: GraphLayoutNode[] = resolved.map((node, i) => {
    const t = resolved.length === 1 ? 0.5 : i / (resolved.length - 1);
    const x = Math.round(padX + t * usableW);
    // Gentle alternating wave so labels never collide horizontally
    const waveOffset =
      resolved.length <= 4
        ? (i % 2 === 0 ? -36 : 36)
        : Math.round(Math.sin(i * 1.45) * 78);
    const y = Math.round(centerY + waveOffset);
    return { node, x, y, index: i };
  });

  const byId = new Map(layoutNodes.map((ln) => [ln.node.id, ln]));
  const layoutEdges: GraphLayoutEdge[] = [];
  const seenPairs = new Set<string>();

  // Sequential thread backbone edges
  for (let i = 0; i < layoutNodes.length - 1; i++) {
    const from = layoutNodes[i];
    const to = layoutNodes[i + 1];
    const key = `${from.node.id}::${to.node.id}`;
    seenPairs.add(key);
    layoutEdges.push({
      from,
      to,
      edge: findConnectingEdge(from.node.id, to.node.id),
      isThreadLink: true,
    });
  }

  // Additional real cross-links from KNOWLEDGE_GRAPH.edges among these nodes
  for (const e of KNOWLEDGE_GRAPH.edges) {
    const from = byId.get(e.source);
    const to = byId.get(e.target);
    if (!from || !to) continue;
    const key1 = `${from.node.id}::${to.node.id}`;
    const key2 = `${to.node.id}::${from.node.id}`;
    if (seenPairs.has(key1) || seenPairs.has(key2)) continue;
    seenPairs.add(key1);
    layoutEdges.push({
      from,
      to,
      edge: e,
      isThreadLink: false,
    });
  }

  return { nodes: layoutNodes, edges: layoutEdges };
}

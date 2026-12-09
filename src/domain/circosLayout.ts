import { ERA_ORDER, type AtlasNode, type EraId } from "./types";

export interface CircosNodePos {
  id: string;
  x: number;
  y: number;
  angle: number;
  node: AtlasNode;
}

export interface CalloutItem {
  id: string;
  node: AtlasNode;
  pos: CircosNodePos;
  outerPt: { x: number; y: number };
  elbow: { x: number; y: number };
  edgeX: number;
  textX: number;
  ly: number;
  isLeft: boolean;
}

export interface CircosLayoutResult {
  nodePositions: Record<string, CircosNodePos>;
  eraSpans: Partial<Record<EraId, { start: number; end: number }>>;
  callouts: CalloutItem[];
}

export function polarToXY(cx: number, cy: number, r: number, angleDeg: number): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

export function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number): string {
  const start = polarToXY(cx, cy, r, endAngle);
  const end = polarToXY(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

export interface CircosLayoutOptions {
  cx: number;
  cy: number;
  rNode: number;
  rEra: number;
  rElbow: number;
  /** Maximum horizontal labels per hemisphere to guarantee crisp zero-overlap editorial readability */
  maxPerSide?: number;
  /** Node IDs that MUST receive a horizontal label (selected, hovered, path, filtered) */
  priorityIds?: Set<string>;
  /** Optional PageRank scores for choosing landmark callouts when viewing all 79 nodes */
  pageRanks?: Record<string, number>;
}

export function computeCircosLayout(nodes: AtlasNode[], opts: CircosLayoutOptions): CircosLayoutResult {
  const { cx, cy, rNode, rEra, rElbow, maxPerSide = 12, priorityIds, pageRanks } = opts;

  const activeEras = ERA_ORDER.filter((era) => nodes.some((n) => n.era === era));
  const eraGapDeg = 8;
  const usableDeg = Math.max(60, 360 - eraGapDeg * activeEras.length);
  const stepDeg = nodes.length > 0 ? usableDeg / nodes.length : 1;

  const nodePositions: Record<string, CircosNodePos> = {};
  const eraSpans: Partial<Record<EraId, { start: number; end: number }>> = {};
  let cursorDeg = 4;

  for (const era of activeEras) {
    const group = nodes
      .filter((n) => n.era === era)
      .slice()
      .sort((a, b) => a.yearNum - b.yearNum);

    const startDeg = cursorDeg;
    group.forEach((node, idx) => {
      const angle = cursorDeg + idx * stepDeg + stepDeg * 0.5;
      const pt = polarToXY(cx, cy, rNode, angle);
      nodePositions[node.id] = { id: node.id, x: pt.x, y: pt.y, angle, node };
    });
    const endDeg = cursorDeg + group.length * stepDeg;
    eraSpans[era] = { start: startDeg + 1.2, end: Math.max(startDeg + 2, endDeg - 1.2) };
    cursorDeg = endDeg + eraGapDeg;
  }

  // Pick clean, balanced horizontal callouts (up to maxPerSide per side)
  const scoreNode = (n: AtlasNode): number => {
    const prio = priorityIds?.has(n.id) ? 1000 : 0;
    const pr = (pageRanks?.[n.id] ?? 0) * 100;
    return prio + n.weight * 3 + pr;
  };

  const rightAll: CircosNodePos[] = [];
  const leftAll: CircosNodePos[] = [];
  for (const pos of Object.values(nodePositions)) {
    if (pos.angle >= 180) leftAll.push(pos);
    else rightAll.push(pos);
  }

  const pickHemisphere = (list: CircosNodePos[]): CircosNodePos[] => {
    if (list.length <= maxPerSide) return list;
    return list
      .slice()
      .sort((a, b) => scoreNode(b.node) - scoreNode(a.node))
      .slice(0, maxPerSide);
  };

  const buildSide = (list: CircosNodePos[], isLeft: boolean): CalloutItem[] => {
    const items: CalloutItem[] = list.map((pos) => {
      const outerPt = polarToXY(cx, cy, rEra + 5, pos.angle);
      const elbow = polarToXY(cx, cy, rElbow, pos.angle);
      const edgeX = isLeft ? Math.min(elbow.x - 24, cx - rElbow - 16) : Math.max(elbow.x + 24, cx + rElbow + 16);
      const textX = isLeft ? edgeX - 8 : edgeX + 8;
      return { id: pos.id, node: pos.node, pos, outerPt, elbow, edgeX, textX, ly: elbow.y, isLeft };
    });

    items.sort((a, b) => a.ly - b.ly);
    const minY = 52;
    const maxY = 710;
    const minGap = Math.min(36, Math.max(24, (maxY - minY) / Math.max(1, items.length)));

    for (let pass = 0; pass < 10; pass++) {
      for (let i = 1; i < items.length; i++) {
        const diff = items[i].ly - items[i - 1].ly;
        if (diff < minGap) {
          const push = (minGap - diff) * 0.55;
          items[i - 1].ly -= push;
          items[i].ly += push;
        }
      }
      if (items.length > 0) {
        if (items[0].ly < minY) items[0].ly = minY;
        for (let i = 1; i < items.length; i++) {
          if (items[i].ly - items[i - 1].ly < minGap) {
            items[i].ly = items[i - 1].ly + minGap;
          }
        }
        const last = items[items.length - 1];
        if (last.ly > maxY) {
          last.ly = maxY;
          for (let i = items.length - 2; i >= 0; i--) {
            if (items[i + 1].ly - items[i].ly < minGap) {
              items[i].ly = items[i + 1].ly - minGap;
            }
          }
        }
      }
    }

    return items;
  };

  const callouts = [
    ...buildSide(pickHemisphere(rightAll), false),
    ...buildSide(pickHemisphere(leftAll), true),
  ];

  return { nodePositions, eraSpans, callouts };
}

import type { AtlasEdge, AtlasNode, CanonMode, EdgeRelationType, EraId } from "./types";
import { filterNodesByCanon } from "./versification";

export interface ShortestPathOptions {
  canon?: CanonMode;
  knockedOutId?: string | null;
}

export function computeShortestPath(
  nodes: AtlasNode[],
  edges: AtlasEdge[],
  startId: string,
  endId: string,
  opts: ShortestPathOptions = {}
): string[] | null {
  const canon = opts.canon ?? 77;
  const knockedOutId = opts.knockedOutId ?? null;

  const visibleNodes = filterNodesByCanon(nodes, canon);
  const visibleIds = new Set(visibleNodes.map((n) => n.id));
  if (knockedOutId) visibleIds.delete(knockedOutId);

  if (!visibleIds.has(startId) || !visibleIds.has(endId)) return null;
  if (startId === endId) return [startId];

  const adj: Record<string, string[]> = {};
  for (const edge of edges) {
    if (!visibleIds.has(edge.source) || !visibleIds.has(edge.target)) continue;
    (adj[edge.source] ??= []).push(edge.target);
    (adj[edge.target] ??= []).push(edge.source);
  }

  const queue: string[][] = [[startId]];
  const visited = new Set<string>([startId]);

  while (queue.length > 0) {
    const path = queue.shift()!;
    const current = path[path.length - 1];
    for (const next of adj[current] ?? []) {
      if (next === endId) return [...path, next];
      if (!visited.has(next)) {
        visited.add(next);
        queue.push([...path, next]);
      }
    }
  }

  return null;
}

export interface KnockoutImpact {
  directLinks: number;
  affectedNodes: Set<string>;
  impactPercent: number;
}

export function computeKnockoutImpact(
  nodes: AtlasNode[],
  edges: AtlasEdge[],
  targetId: string | null
): KnockoutImpact {
  if (!targetId) {
    return { directLinks: 0, affectedNodes: new Set(), impactPercent: 0 };
  }

  const affectedNodes = new Set<string>([targetId]);
  let directLinks = 0;
  const queue: string[] = [targetId];

  while (queue.length > 0) {
    const cur = queue.shift()!;
    for (const edge of edges) {
      if (edge.source === cur) {
        if (cur === targetId) directLinks++;
        if (!affectedNodes.has(edge.target)) {
          affectedNodes.add(edge.target);
          queue.push(edge.target);
        }
      } else if (edge.target === cur && cur === targetId) {
        directLinks++;
      }
    }
  }

  affectedNodes.delete(targetId);
  const denom = Math.max(1, nodes.length - 1);
  return {
    directLinks,
    affectedNodes,
    impactPercent: Math.round((affectedNodes.size / denom) * 100),
  };
}

export function computePageRank(
  nodes: AtlasNode[],
  edges: AtlasEdge[],
  iterations = 24
): Record<string, number> {
  const n = nodes.length;
  if (n === 0) return {};
  const damping = 0.85;
  const ids = nodes.map((node) => node.id);
  const idSet = new Set(ids);

  const incoming: Record<string, string[]> = {};
  const degree: Record<string, number> = {};
  for (const id of ids) {
    incoming[id] = [];
    degree[id] = 0;
  }

  for (const edge of edges) {
    if (!idSet.has(edge.source) || !idSet.has(edge.target)) continue;
    // Treat undirected intellectual influence for balanced hub scoring
    incoming[edge.target].push(edge.source);
    incoming[edge.source].push(edge.target);
    degree[edge.source]++;
    degree[edge.target]++;
  }

  let ranks: Record<string, number> = {};
  for (const id of ids) ranks[id] = 1 / n;

  for (let step = 0; step < iterations; step++) {
    const next: Record<string, number> = {};
    let total = 0;
    for (const id of ids) {
      let acc = 0;
      for (const src of incoming[id]) {
        acc += ranks[src] / Math.max(1, degree[src]);
      }
      next[id] = (1 - damping) / n + damping * acc;
      total += next[id];
    }
    for (const id of ids) next[id] /= total;
    ranks = next;
  }

  return ranks;
}

export function filterEdges(
  nodes: AtlasNode[],
  edges: AtlasEdge[],
  opts: {
    canon: CanonMode;
    relationFilter?: EdgeRelationType | "all";
    eraFilter?: EraId | null;
  }
): AtlasEdge[] {
  const visible = new Set(filterNodesByCanon(nodes, opts.canon).map((n) => n.id));
  return edges.filter((e) => {
    if (!visible.has(e.source) || !visible.has(e.target)) return false;
    if (opts.relationFilter && opts.relationFilter !== "all" && e.type !== opts.relationFilter) {
      return false;
    }
    return true;
  });
}

import type { AtlasEdge, AtlasNode, CanonMode, Locale } from "./types";

export interface MarkdownExportInput {
  exploredIds: string[];
  nodes: AtlasNode[];
  edges: AtlasEdge[];
  shortestPath: string[] | null;
  lang: Locale;
  canon: CanonMode;
}

/**
 * Exports the user's explored nodes, connections, primary sources, and active shortest path
 * as clean Obsidian/Notion-compatible Markdown with [[WikiLinks]] and YAML frontmatter.
 */
export function buildObsidianMarkdown(input: MarkdownExportInput): string {
  const { exploredIds, nodes, edges, shortestPath, lang, canon } = input;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const exploredNodes = exploredIds
    .map((id) => byId.get(id))
    .filter((n): n is AtlasNode => Boolean(n));

  const lines: string[] = [
    "---",
    `title: "Logos Atlas Study Trail"`,
    `canon: ${canon}`,
    `locale: ${lang}`,
    `discovered_nodes: ${exploredNodes.length}`,
    `total_nodes: ${nodes.length}`,
    `tags: [logos-atlas, theology, philosophy, scripture]`,
    "---",
    "",
    lang === "ka"
      ? `# Logos Atlas — პირადი კვლევის ჩანაწერები (${exploredNodes.length} / ${nodes.length})`
      : `# Logos Atlas — Personal Study Trail (${exploredNodes.length} / ${nodes.length})`,
    "",
  ];

  if (shortestPath && shortestPath.length > 1) {
    const chain = shortestPath
      .map((id) => {
        const n = byId.get(id);
        return n ? `[[${n[lang].shortName}]]` : id;
      })
      .join(" → ");
    lines.push(
      lang === "ka" ? "## აქტიური უმოკლესი გზა" : "## Active Shortest Path",
      "",
      chain,
      ""
    );
  }

  if (exploredNodes.length === 0) {
    lines.push(
      lang === "ka"
        ? "_ჯერ არცერთი კვანძი არ არის მონიშნული. დააჭირე ნებისმიერ წერტილს ატლასზე._"
        : "_No nodes explored yet. Click any node on the Atlas to begin building your study trail._"
    );
    return lines.join("\n");
  }

  lines.push(lang === "ka" ? "## აღმოჩენილი კვანძები" : "## Discovered Nodes", "");

  for (const node of exploredNodes) {
    const loc = node[lang];
    const related = edges
      .filter((e) => e.source === node.id || e.target === node.id)
      .map((e) => (e.source === node.id ? byId.get(e.target) : byId.get(e.source)))
      .filter((n): n is AtlasNode => Boolean(n))
      .slice(0, 6);

    lines.push(
      `### ${loc.name} (${node.year})`,
      `- **${lang === "ka" ? "კოდი" : "Code"}:** \`${node.code}\` · **${lang === "ka" ? "ადგილი" : "Origin"}:** ${node.geo[lang]} (${node.geo.coords})`,
      `- **${lang === "ka" ? "არსი" : "Essence"}:** ${loc.essence}`,
      `- **${lang === "ka" ? "კავშირები" : "Connections"}:** ${loc.connections}`
    );

    if (related.length > 0) {
      lines.push(
        `- **WikiLinks:** ${related.map((r) => `[[${r[lang].shortName}]]`).join(", ")}`
      );
    }

    if (node.citations.length > 0) {
      const citStr = node.citations.map((c) => `[${c.label} (${c.archive})](${c.url})`).join(" · ");
      lines.push(`- **${lang === "ka" ? "წყაროები" : "Primary Sources"}:** ${citStr}`);
    }

    lines.push("");
  }

  return lines.join("\n");
}

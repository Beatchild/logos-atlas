import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { KNOWLEDGE_GRAPH } from "@/data/knowledge";
import { NODE_ARTWORKS } from "@/data/knowledge/node-artworks";
import { NODE_STORY_PROFILES } from "@/data/knowledge/node-stories";

describe("Museum visual & beginner story coverage (100% of 90 nodes)", () => {
  it("provides a hand-crafted bilingual beginner story for every single Atlas node", () => {
    const missing = KNOWLEDGE_GRAPH.nodes
      .filter((n) => !NODE_STORY_PROFILES[n.id])
      .map((n) => n.id);
    expect(missing).toEqual([]);
  });

  it("maps every single Atlas node to a verified local JPEG museum plate", () => {
    const platesDir = path.join(process.cwd(), "public");
    const missingArt: string[] = [];
    const invalidFiles: string[] = [];

    for (const node of KNOWLEDGE_GRAPH.nodes) {
      const art = NODE_ARTWORKS[node.id];
      if (!art) {
        missingArt.push(node.id);
        continue;
      }
      const fullPath = path.join(platesDir, art.src.replace(/^\//, ""));
      if (!fs.existsSync(fullPath)) {
        invalidFiles.push(`${node.id} -> ${art.src} (missing)`);
        continue;
      }
      const buf = fs.readFileSync(fullPath);
      if (buf.length < 10000 || buf[0] !== 0xff || buf[1] !== 0xd8) {
        invalidFiles.push(`${node.id} -> ${art.src} (not a valid JPEG)`);
      }
    }

    expect(missingArt).toEqual([]);
    expect(invalidFiles).toEqual([]);
  });
});

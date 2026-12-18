import { describe, expect, it } from "vitest";
import { buildArenaChoices, QUOTE_ARENA_100 } from "@/domain/quoteArena";
import { NODE_BY_ID } from "@/data/knowledge";

describe("100-Quote Live Arena Engine", () => {
  it("builds exactly 100 unique quotes with valid Atlas node IDs", () => {
    expect(QUOTE_ARENA_100.length).toBe(100);
    expect(new Set(QUOTE_ARENA_100.map((q) => q.id)).size).toBe(100);
    expect(QUOTE_ARENA_100.map((q) => q.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);
  });

  it("generates 4 distinct author choices containing exactly 1 correct answer", () => {
    const sample = QUOTE_ARENA_100[0];
    const choices = buildArenaChoices(sample, QUOTE_ARENA_100, 3);
    expect(choices.length).toBe(4);
    expect(choices.filter((c) => c.isCorrect).length).toBe(1);
    expect(new Set(choices.map((c) => c.authorKa)).size).toBe(4);
  });
});

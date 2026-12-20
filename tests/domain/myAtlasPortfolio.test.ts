import { describe, expect, it } from "vitest";
import {
  QUOTE_STUDIO_PRESETS,
  TOTAL_REAL_BIBLE_CHAPTERS_77,
  exportPortfolioJson,
  parsePortfolioBackupJson,
  parsePortfolioSnapshot,
} from "@/domain/myAtlasPortfolio";

describe("myAtlasPortfolio domain", () => {
  it("computes 77-book reading progress, plan days, notes, and explored nodes", () => {
    const raw: Record<string, string> = {
      "logos-atlas-read-chapters-v20": JSON.stringify({
        LJE: [1], // 1-chapter DC book -> completed
        TOB: [1, 2, 3], // partial
      }),
      "logos_atlas_bible_heatmap_v1": JSON.stringify(["GEN.1", "GEN.2", "TOB.3"]),
      "logos-atlas-bible-plan-v1": JSON.stringify([1, 2, 3, 4, 5]),
      "logos-atlas-bible-notes-v1": JSON.stringify({
        "JHN.1.1": { note: "Logos" },
        "SIR.1.1": { note: "Wisdom" },
      }),
      "logos-atlas-explored-v1": JSON.stringify(["gen-1", "john-1", "petritsi"]),
      "logos-atlas-quiz-best-v1": "88",
    };

    const snap = parsePortfolioSnapshot(raw);
    expect(snap.totalBibleChapters).toBe(TOTAL_REAL_BIBLE_CHAPTERS_77);
    expect(snap.totalChaptersRead).toBe(6); // LJE(1) + TOB(1,2,3) + GEN(1,2)
    expect(snap.booksStarted).toBe(3);
    expect(snap.booksCompleted).toBe(1); // LJE
    expect(snap.planDaysDone).toBe(5);
    expect(snap.savedNotesCount).toBe(2);
    expect(snap.exploredNodesCount).toBe(3);
    expect(snap.quizBestScore).toBe(88);
  });

  it("exports and restores allowlisted JSON backups while stripping unknown keys", () => {
    const json = exportPortfolioJson({
      "logos-atlas-bible-plan-v1": "[1,2]",
      "untrusted-key": "should-be-dropped",
    });
    const parsed = parsePortfolioBackupJson(json);
    expect(parsed).toEqual({ "logos-atlas-bible-plan-v1": "[1,2]" });
    expect(parsePortfolioBackupJson("not-json")).toBeNull();
    expect(parsePortfolioBackupJson('{"app":"other","data":{}}')).toBeNull();
  });

  it("provides curated bilingual presets for the PNG Quote Studio", () => {
    expect(QUOTE_STUDIO_PRESETS.length).toBeGreaterThanOrEqual(10);
    const categories = new Set(QUOTE_STUDIO_PRESETS.map((p) => p.category));
    expect(categories.has("scripture")).toBe(true);
    expect(categories.has("patristic")).toBe(true);
    expect(categories.has("georgian")).toBe(true);
  });
});

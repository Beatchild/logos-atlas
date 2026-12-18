import { describe, expect, it } from "vitest";
import {
  ASK_ATLAS_STARTERS,
  formatDossierAsMarkdown,
  queryAskAtlas,
} from "@/domain/askAtlasEngine";

describe("askAtlasEngine (v13.0 Grounded Cross-Corpus Assistant)", () => {
  it("returns verified multi-corpus hits for all curated Georgian & English starter questions", () => {
    expect(ASK_ATLAS_STARTERS.length).toBeGreaterThanOrEqual(8);
    for (const starter of ASK_ATLAS_STARTERS) {
      const kaRes = queryAskAtlas(starter.ka);
      expect(kaRes.totalSourcesFound).toBeGreaterThanOrEqual(4);
      expect(kaRes.scripture.length).toBeGreaterThanOrEqual(1);

      const enRes = queryAskAtlas(starter.en);
      expect(enRes.totalSourcesFound).toBeGreaterThanOrEqual(4);
    }
  });

  it("cross-links Scripture, Patristics, Georgian Thought, and Rustaveli for love/friendship", () => {
    const res = queryAskAtlas("სიყვარული და მეგობრობა");
    expect(res.scripture.length).toBeGreaterThan(0);
    expect(res.rustaveli.length).toBeGreaterThan(0);
    expect(res.nodes.length).toBeGreaterThan(0);
  });

  it("exports a structured Markdown research dossier", () => {
    const res = queryAskAtlas("თავისუფლება და სინდისი");
    const md = formatDossierAsMarkdown(res, "ka");
    expect(md).toContain("# LOGOS ATLAS");
    expect(md).toContain("## წმინდა წერილი");
  });
});

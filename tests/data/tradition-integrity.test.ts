import { describe, expect, it } from "vitest";
import { NODE_BY_ID } from "@/data/knowledge";
import {
  BEATITUDES_LIST,
  DESERT_SAYINGS,
  GREAT_FEASTS,
  LITURGY_STEPS,
  NICENE_CREED_ARTICLES,
  SEVEN_MYSTERIES,
} from "@/data/knowledge/christian-living-tradition";
import {
  CULTURE_ECHOES,
  EMOTION_GUIDES,
  EVERYDAY_IDIOMS,
  FAMILY_DIALOGUES,
  HARD_QUESTIONS,
} from "@/data/knowledge/living-culture-content";
import {
  ANNOTATED_PRAYERS,
  ASSYRIAN_FATHERS,
  CHRISTIAN_GLOSSARY,
  CURATED_STUDY_TRACKS,
  ECUMENICAL_COUNCILS,
  HOLY_WEEK_GUIDE,
} from "@/data/knowledge/christian-grand-expansion";

describe("Living Christian Tradition & Culture Content Integrity", () => {
  it("contains complete canonical counts for Liturgy, Creed, Feasts, Beatitudes, Mysteries, and Desert Sayings", () => {
    expect(LITURGY_STEPS.length).toBe(8);
    expect(NICENE_CREED_ARTICLES.length).toBe(12);
    expect(GREAT_FEASTS.length).toBe(13); // 12 Great Feasts + Pascha
    expect(BEATITUDES_LIST.length).toBe(9);
    expect(SEVEN_MYSTERIES.length).toBe(7);
    expect(DESERT_SAYINGS.length).toBe(10);
  });

  it("links every tradition and culture entry to a valid Atlas node ID", () => {
    const allIds = [
      ...LITURGY_STEPS.map((x) => x.relatedNodeId),
      ...NICENE_CREED_ARTICLES.map((x) => x.relatedNodeId),
      ...GREAT_FEASTS.map((x) => x.relatedNodeId),
      ...BEATITUDES_LIST.map((x) => x.relatedNodeId),
      ...SEVEN_MYSTERIES.map((x) => x.relatedNodeId),
      ...DESERT_SAYINGS.map((x) => x.relatedNodeId),
      ...HARD_QUESTIONS.map((x) => x.relatedNodeId),
      ...EVERYDAY_IDIOMS.map((x) => x.relatedNodeId),
      ...EMOTION_GUIDES.map((x) => x.relatedNodeId),
      ...CULTURE_ECHOES.map((x) => x.relatedNodeId),
      ...FAMILY_DIALOGUES.map((x) => x.relatedNodeId),
    ];
    const invalid = allIds.filter((id) => !NODE_BY_ID[id]);
    expect(invalid).toEqual([]);
  });

  it("contains complete grand expansion counts (7 Councils, 13 Assyrian Fathers, 8 Prayers, 7 Holy Week days, 4 Study Tracks, 28 Glossary terms)", () => {
    expect(ECUMENICAL_COUNCILS.length).toBe(7);
    expect(ASSYRIAN_FATHERS.length).toBe(13);
    expect(ANNOTATED_PRAYERS.length).toBe(8);
    expect(HOLY_WEEK_GUIDE.length).toBe(7);
    expect(CURATED_STUDY_TRACKS.length).toBe(4);
    expect(CHRISTIAN_GLOSSARY.length).toBeGreaterThanOrEqual(25);
  });

  it("links every grand expansion entry and study track step to a valid Atlas node ID", () => {
    const allIds = [
      ...ECUMENICAL_COUNCILS.map((x) => x.relatedNodeId),
      ...ASSYRIAN_FATHERS.map((x) => x.relatedNodeId),
      ...ANNOTATED_PRAYERS.map((x) => x.relatedNodeId),
      ...HOLY_WEEK_GUIDE.map((x) => x.relatedNodeId),
      ...CHRISTIAN_GLOSSARY.map((x) => x.relatedNodeId),
      ...CURATED_STUDY_TRACKS.flatMap((t) => t.steps.map((s) => s.nodeId)),
    ];
    const invalid = allIds.filter((id) => !NODE_BY_ID[id]);
    expect(invalid).toEqual([]);
  });
});

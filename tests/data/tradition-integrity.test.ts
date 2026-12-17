import fs from "fs";
import path from "path";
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
import { BIBLE_77_BOOKS } from "@/data/knowledge/bible-77-passports";
import {
  GEORGIAN_MONUMENTS,
  MONTHLY_CALENDAR_HIGHLIGHTS,
  SYNC_CHRONICLE,
  WOMEN_SAINTS_THINKERS,
} from "@/data/knowledge/monumental-expansion";
import {
  BIBLICAL_CHARACTERS,
  GOSPEL_HARMONY_EVENTS,
  SACRED_SYMBOLS_GUIDE,
} from "@/data/knowledge/bible-people-symbols-harmony";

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

  it("contains complete monumental expansion datasets (77 Bible books, 16 Monuments, 11+ Chronicle eras, 10 Women Saints, 12 Calendar months)", () => {
    expect(BIBLE_77_BOOKS.length).toBe(77);
    expect(BIBLE_77_BOOKS.filter((b) => b.canon === "ot").length).toBe(39);
    expect(BIBLE_77_BOOKS.filter((b) => b.canon === "deuterocanon").length).toBe(11);
    expect(BIBLE_77_BOOKS.filter((b) => b.canon === "nt").length).toBe(27);
    expect(GEORGIAN_MONUMENTS.length).toBe(16);
    expect(SYNC_CHRONICLE.length).toBeGreaterThanOrEqual(11);
    expect(WOMEN_SAINTS_THINKERS.length).toBe(10);
    expect(MONTHLY_CALENDAR_HIGHLIGHTS.length).toBe(12);
  });

  it("links every monumental expansion entry to valid Atlas node IDs and verified local JPEG plates", () => {
    const allIds = [
      ...BIBLE_77_BOOKS.map((x) => x.relatedNodeId),
      ...GEORGIAN_MONUMENTS.map((x) => x.relatedNodeId),
      ...SYNC_CHRONICLE.map((x) => x.relatedNodeId),
      ...WOMEN_SAINTS_THINKERS.map((x) => x.relatedNodeId),
      ...MONTHLY_CALENDAR_HIGHLIGHTS.map((x) => x.relatedNodeId),
    ];
    expect(allIds.filter((id) => !NODE_BY_ID[id])).toEqual([]);

    const publicDir = path.resolve(process.cwd(), "public");
    const images = [
      ...GEORGIAN_MONUMENTS.map((m) => m.image),
      ...WOMEN_SAINTS_THINKERS.map((w) => w.image),
    ];
    const missingImages = images.filter((img) => !fs.existsSync(path.join(publicDir, img.replace(/^\//, ""))));
    expect(missingImages).toEqual([]);
  });

  it("contains complete living reference datasets (24 Biblical Characters, 20 Sacred Symbols, 20 Gospel Harmony events, and Offline PWA sw.js)", () => {
    expect(BIBLICAL_CHARACTERS.length).toBe(24);
    expect(BIBLICAL_CHARACTERS.filter((c) => c.testament === "ot").length).toBe(12);
    expect(BIBLICAL_CHARACTERS.filter((c) => c.testament === "nt").length).toBe(12);
    expect(SACRED_SYMBOLS_GUIDE.length).toBe(20);
    expect(GOSPEL_HARMONY_EVENTS.length).toBe(20);

    const allIds = [
      ...BIBLICAL_CHARACTERS.map((x) => x.relatedNodeId),
      ...SACRED_SYMBOLS_GUIDE.map((x) => x.relatedNodeId),
      ...GOSPEL_HARMONY_EVENTS.map((x) => x.relatedNodeId),
    ];
    expect(allIds.filter((id) => !NODE_BY_ID[id])).toEqual([]);

    const swPath = path.resolve(process.cwd(), "public", "sw.js");
    expect(fs.existsSync(swPath)).toBe(true);
  });
});

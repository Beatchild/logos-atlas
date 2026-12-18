import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { NODE_BY_ID } from "@/data/knowledge";
import { formatDayRangeLabel, getBibleReadingPlan365 } from "@/domain/bibleReadingPlan";
import { BIBLE_ORIGINAL_LEXICON } from "@/data/knowledge/bible-original-lexicon";
import { GEORGIAN_SACRED_CLASSICS } from "@/data/knowledge/georgian-hagiography-reader";
import { GEORGIAN_GOSPEL_MANUSCRIPTS } from "@/data/knowledge/georgian-gospel-manuscripts";
import { ENCYCLOPEDIA_100 } from "@/data/knowledge/encyclopedia-100";
import { PRAYER_HYMN_TREASURY } from "@/data/knowledge/prayer-hymn-treasury-24";
import { MASTER_TIMELINE_2000 } from "@/data/knowledge/timeline-2000-years";
import { GEORGIA_25_SACRED_SITES } from "@/data/knowledge/georgia-25-sacred-sites";
import { SACRED_ART_30_MASTERPIECES } from "@/data/knowledge/sacred-art-30-masterpieces";
import { LOGOS_MASTERY_QUIZ_20 } from "@/data/knowledge/logos-mastery-quiz-30";
import { BIBLE_BOOKS } from "@/domain/bibleBooks";
import { BIBLE_66_COMMENTARIES } from "@/data/knowledge/bible-66-commentaries";
import {
  ALL_CHAPTER_COMMENTARIES,
  ALL_VERSE_COMMENTARIES,
} from "@/data/knowledge/bible-verse-commentaries";
import {
  detectOldGeorgianWordsInChapter,
  OLD_GEORGIAN_GLOSSARY,
} from "@/data/knowledge/old-georgian-glossary";
import { BIBLE_LIFE_TOPICS_24 } from "@/data/knowledge/bible-life-topics-24";
import { MINI_COURSES_7DAY } from "@/data/knowledge/mini-courses-7day";
import { PATRISTIC_ANTHOLOGY_60 } from "@/data/knowledge/patristic-anthology-60";
import { WOMEN_OF_FAITH_30 } from "@/data/knowledge/women-of-faith-30";
import { HISTORICAL_JOURNEYS_5 } from "@/data/knowledge/historical-journeys-5";
import { toMkhedruli } from "@/components/artifacts/GeorgianScriptConverterLab";
import { RUSTAVELI_40_STANZAS } from "@/data/knowledge/rustaveli-40-atlas";
import { BIBLICAL_CITIES_50 } from "@/data/knowledge/biblical-cities-50";
import { GEORGIAN_THOUGHT_50 } from "@/data/knowledge/georgian-thought-50";
import { LESSON_PLANS_20 } from "@/data/knowledge/lesson-plans-20";
import {
  BIBLE_BOOK_PATRISTIC_LINKS,
  DEFAULT_NT_PATRISTIC_NOTES,
  DEFAULT_OT_PATRISTIC_NOTES,
} from "@/data/knowledge/bible-book-patristic-links";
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
import {
  GOSPEL_PARABLES_40,
  GOSPEL_MIRACLES_37,
} from "@/data/knowledge/gospel-parables-miracles";
import { GEORGIAN_ARCHITECTURE_EVOLUTION } from "@/data/knowledge/georgian-architecture-evolution";
import {
  GREAT_LENT_STAGES,
  LITURGICAL_12_FEASTS_AND_PASCHA,
} from "@/data/knowledge/liturgical-12-feasts-lent";
import {
  EXISTENTIAL_QUESTIONS_20,
  GREAT_DEBATES_12,
} from "@/data/knowledge/great-debates-and-questions";
import {
  HISTORIC_COUNCILS_19,
  PROPHETS_AND_APOSTLES_32,
} from "@/data/knowledge/councils-and-prophets-corpus";
import {
  AI_ERA_ANTHROPOLOGY,
  BIBLICAL_NATURE_PLACES,
  CHAPTER_READER_PACKS,
  ETHICAL_DILEMMAS_MAP,
  GEORGIAN_LIT_BIBLE,
  LORDS_PRAYER_ANATOMY,
  TEN_COMMANDMENTS,
  TENSION_LAYER_ENTRIES,
} from "@/data/knowledge/scripture-ethics-depth";
import {
  AUTOCEPHALY_CHRONICLE,
  COMPASS_RESULTS,
  FAMILY_EVENING_STORIES,
  GEORGIAN_GOSPELS_MARGINALIA,
  HAGIOGRAPHY_GEO_DRAMAS,
  INTELLECTUAL_COMPASS_QUESTIONS,
  MASTERPIECE_XRAYS,
  PROPHETS_VS_EMPIRES,
  SACRED_MAP_PINS,
  TEACHER_LESSON_PLANS,
} from "@/data/knowledge/georgia-art-classroom";
import {
  GUESS_QUOTE_GAME,
  LIGHT_EXHIBITION_ROOMS,
  THINKER_DESKS,
  TWELVE_APOSTLES,
} from "@/data/knowledge/exhibition-library-apostles";
import {
  COUNCIL_SIMULATIONS,
  GLOBAL_WORLDS_AND_INNOVATION,
  MANUSCRIPT_FRAGMENTS,
} from "@/data/knowledge/councils-restorer-global";
import {
  GLOBAL_6_LANGUAGE_BRIDGE,
  IIIF_MANUSCRIPT_ARCHIVE,
} from "@/data/knowledge/global-iiif-multilingual";
import {
  MUSIC_NOTATION_STAGES,
  SILENCE_EXHIBITION_ROOMS,
} from "@/data/knowledge/optics-notation-silence";
import {
  BIBLICAL_ERAS_RIBBON,
  CHURCH_AND_POWER_MODELS,
  DESERT_CITY_EXHIBITION_ROOMS,
  GOLDEN_QUOTES_TREASURY,
  INTERTESTAMENTAL_BRIDGE,
} from "@/data/knowledge/bridge-power-treasury";
import {
  CIVILIZATION_PILLARS,
  CURATED_MASTERPIECES,
  VINE_AND_ECOLOGY_CARDS,
} from "@/data/knowledge/civilization-vine-canon";
import {
  SEVEN_IAM_SAYINGS,
  SEVEN_SIGNS_JOHN,
} from "@/data/knowledge/johannine-signs-iam";
import {
  PILGRIMAGE_ROUTES,
  SEVEN_COVENANTS,
  VIRTUES_HEALING_MAP,
} from "@/data/knowledge/covenants-virtues-pilgrimage";
import {
  FOUR_GREAT_FASTS,
  LITURGICAL_COLORS,
  TEN_MYTHS_VS_REALITY,
  TWELVE_PARABLES_TWISTS,
} from "@/data/knowledge/myths-colors-parables";
import {
  GEORGIAN_ALPHABET_META,
  GEORGIAN_SCRIPT_SPECIMENS,
  ICONOGRAPHY_CODES,
  LIVING_PSALTER,
  toAsomtavruli,
  toNuskhuri,
} from "@/data/knowledge/psalter-iconography-scripts";
import {
  FAITH_AND_SCIENCE_PIONEERS,
  GEORGIANS_IN_HOLY_LAND,
  LITURGY_OF_THE_HOURS,
} from "@/data/knowledge/holyland-hours-science";
import {
  BIBLICAL_GENRES_GUIDE,
  GEORGIAN_STATECRAFT_PILLARS,
  SACRED_ARCHITECTURE_STYLES,
} from "@/data/knowledge/genres-architecture-statecraft";
import { ANIMATED_IDEA_JOURNEYS } from "@/components/simple/AnimatedDiscoveryAndTours";
import {
  LITURGICAL_YEAR_COMPASS,
  TEN_BIBLICAL_DIALOGUES,
} from "@/data/knowledge/dialogues-and-year-compass";
import {
  BIBLICAL_SACRED_MOUNTAINS,
  BIBLICAL_SACRED_NUMBERS,
  GEORGIAN_10_REGIONS,
  GEORGIAN_SPIRITUAL_POETRY,
} from "@/data/knowledge/georgia-regions-numbers-poetry";
import {
  CHRISTIAN_INSTITUTIONS_BIRTH,
  KIDS_5MIN_STORIES,
  LIFE_ETHICS_GUIDE,
} from "@/data/knowledge/ethics-institutions-kids-stories";
import { WORLD_GEO_CENTERS } from "@/components/artifacts/AnimatedWorldGeoAtlas";
import { GEORGIAN_CHANT_PRESETS } from "@/components/studio/GeorgianPolyphonyStudio";
import { THINKER_DUELS } from "@/components/debates/ThinkerDuelAndComparator";
import { MUSEUM_HOTSPOT_PLATES } from "@/components/artifacts/MuseumPlateHotspotInspector";
import { ALL_DIRECTORY_THINKERS } from "@/data/thinkers-archive";
import { BIBLE_INTERLINEAR_25 } from "@/data/knowledge/bible-interlinear-25";
import {
  GEORGIA_PILGRIMAGE_ROUTES_6,
  GEORGIA_SACRED_REGIONS_16,
} from "@/data/knowledge/georgia-pilgrimage-planner";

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

  it("validates all 20-feature grand expansion datasets, node links, and masterpiece X-Ray plates", () => {
    expect(TEN_COMMANDMENTS.length).toBe(10);
    expect(LORDS_PRAYER_ANATOMY.length).toBe(7);
    expect(CHAPTER_READER_PACKS.length).toBe(3);
    expect(BIBLICAL_NATURE_PLACES.length).toBe(12);
    expect(TENSION_LAYER_ENTRIES.length).toBe(6);
    expect(AI_ERA_ANTHROPOLOGY.length).toBe(5);
    expect(ETHICAL_DILEMMAS_MAP.length).toBe(5);
    expect(GEORGIAN_LIT_BIBLE.length).toBe(6);
    expect(SACRED_MAP_PINS.length).toBe(20);
    expect(GEORGIAN_GOSPELS_MARGINALIA.length).toBe(5);
    expect(AUTOCEPHALY_CHRONICLE.length).toBe(8);
    expect(HAGIOGRAPHY_GEO_DRAMAS.length).toBe(3);
    expect(PROPHETS_VS_EMPIRES.length).toBe(5);
    expect(MASTERPIECE_XRAYS.length).toBe(4);
    expect(TEACHER_LESSON_PLANS.length).toBe(6);
    expect(FAMILY_EVENING_STORIES.length).toBe(12);
    expect(INTELLECTUAL_COMPASS_QUESTIONS.length).toBe(5);

    const allIds = [
      ...TEN_COMMANDMENTS.map((x) => x.relatedNodeId),
      ...LORDS_PRAYER_ANATOMY.map((x) => x.relatedNodeId),
      ...CHAPTER_READER_PACKS.map((x) => x.relatedNodeId),
      ...BIBLICAL_NATURE_PLACES.map((x) => x.relatedNodeId),
      ...TENSION_LAYER_ENTRIES.map((x) => x.relatedNodeId),
      ...AI_ERA_ANTHROPOLOGY.map((x) => x.relatedNodeId),
      ...ETHICAL_DILEMMAS_MAP.map((x) => x.relatedNodeId),
      ...GEORGIAN_LIT_BIBLE.map((x) => x.relatedNodeId),
      ...SACRED_MAP_PINS.map((x) => x.relatedNodeId),
      ...GEORGIAN_GOSPELS_MARGINALIA.map((x) => x.relatedNodeId),
      ...AUTOCEPHALY_CHRONICLE.map((x) => x.relatedNodeId),
      ...HAGIOGRAPHY_GEO_DRAMAS.map((x) => x.relatedNodeId),
      ...PROPHETS_VS_EMPIRES.map((x) => x.relatedNodeId),
      ...MASTERPIECE_XRAYS.map((x) => x.relatedNodeId),
      ...TEACHER_LESSON_PLANS.map((x) => x.relatedNodeId),
      ...FAMILY_EVENING_STORIES.map((x) => x.relatedNodeId),
      ...Object.values(COMPASS_RESULTS).flatMap((r) => r.recommendedNodes),
    ];
    expect(allIds.filter((id) => !NODE_BY_ID[id])).toEqual([]);

    const publicDir = path.resolve(process.cwd(), "public");
    const missingPlates = MASTERPIECE_XRAYS.map((m) => m.image).filter(
      (img) => !fs.existsSync(path.join(publicDir, img.replace(/^\//, "")))
    );
    expect(missingPlates).toEqual([]);
  });

  it("validates 2026 Light Exhibition, Thinker Desks, Quote Challenge, and 12 Apostles datasets", () => {
    expect(LIGHT_EXHIBITION_ROOMS.length).toBe(7);
    expect(THINKER_DESKS.length).toBe(12);
    expect(GUESS_QUOTE_GAME.length).toBe(8);
    expect(TWELVE_APOSTLES.length).toBe(12);

    const allIds = [
      ...LIGHT_EXHIBITION_ROOMS.map((x) => x.relatedNodeId),
      ...THINKER_DESKS.map((x) => x.nodeId),
      ...GUESS_QUOTE_GAME.map((x) => x.relatedNodeId),
      ...TWELVE_APOSTLES.map((x) => x.relatedNodeId),
    ];
    expect(allIds.filter((id) => !NODE_BY_ID[id])).toEqual([]);

    const publicDir = path.resolve(process.cwd(), "public");
    const missing = LIGHT_EXHIBITION_ROOMS.map((r) => r.image).filter(
      (img) => !fs.existsSync(path.join(publicDir, img.replace(/^\//, "")))
    );
    expect(missing).toEqual([]);
  });

  it("validates Council Simulator, Manuscript Restorer, and Global Forgotten Worlds datasets", () => {
    expect(COUNCIL_SIMULATIONS.length).toBe(3);
    expect(MANUSCRIPT_FRAGMENTS.length).toBe(6);
    expect(GLOBAL_WORLDS_AND_INNOVATION.length).toBe(6);

    const allIds = [
      ...COUNCIL_SIMULATIONS.map((x) => x.relatedNodeId),
      ...MANUSCRIPT_FRAGMENTS.map((x) => x.relatedNodeId),
      ...GLOBAL_WORLDS_AND_INNOVATION.map((x) => x.relatedNodeId),
    ];
    expect(allIds.filter((id) => !NODE_BY_ID[id])).toEqual([]);
  });

  it("validates 66 public OpenBible CDN shards, IIIF archive, and 6-language Global Bridge", () => {
    expect(IIIF_MANUSCRIPT_ARCHIVE.length).toBe(5);
    expect(GLOBAL_6_LANGUAGE_BRIDGE.length).toBe(6);
    expect(IIIF_MANUSCRIPT_ARCHIVE.map((x) => x.relatedNodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    const openBiblePublic = path.resolve(process.cwd(), "public", "openbible");
    expect(fs.existsSync(path.join(openBiblePublic, "GEN.json"))).toBe(true);
    expect(fs.existsSync(path.join(openBiblePublic, "JHN.json"))).toBe(true);
    expect(fs.existsSync(path.join(openBiblePublic, "REV.json"))).toBe(true);
  });

  it("validates Music Notation Evolution and Silence Exhibition II datasets", () => {
    expect(MUSIC_NOTATION_STAGES.length).toBe(4);
    expect(SILENCE_EXHIBITION_ROOMS.length).toBe(4);
    const ids = [
      ...MUSIC_NOTATION_STAGES.map((x) => x.relatedNodeId),
      ...SILENCE_EXHIBITION_ROOMS.map((x) => x.relatedNodeId),
    ];
    expect(ids.filter((id) => !NODE_BY_ID[id])).toEqual([]);
    const publicDir = path.resolve(process.cwd(), "public");
    expect(
      SILENCE_EXHIBITION_ROOMS.map((r) => r.image).filter(
        (img) => !fs.existsSync(path.join(publicDir, img.replace(/^\//, "")))
      )
    ).toEqual([]);
  });

  it("validates Intertestamental Bridge, Biblical Ribbon, Church & Power, Desert & City Exhibition III, and 30 Golden Quotes", () => {
    expect(INTERTESTAMENTAL_BRIDGE.length).toBe(6);
    expect(BIBLICAL_ERAS_RIBBON.length).toBe(8);
    expect(CHURCH_AND_POWER_MODELS.length).toBe(5);
    expect(DESERT_CITY_EXHIBITION_ROOMS.length).toBe(4);
    expect(GOLDEN_QUOTES_TREASURY.length).toBe(30);

    const ids = [
      ...INTERTESTAMENTAL_BRIDGE.map((x) => x.relatedNodeId),
      ...BIBLICAL_ERAS_RIBBON.map((x) => x.relatedNodeId),
      ...CHURCH_AND_POWER_MODELS.map((x) => x.relatedNodeId),
      ...DESERT_CITY_EXHIBITION_ROOMS.map((x) => x.relatedNodeId),
      ...GOLDEN_QUOTES_TREASURY.map((x) => x.relatedNodeId),
    ];
    expect(ids.filter((id) => !NODE_BY_ID[id])).toEqual([]);

    const publicDir = path.resolve(process.cwd(), "public");
    expect(
      DESERT_CITY_EXHIBITION_ROOMS.map((r) => r.image).filter(
        (img) => !fs.existsSync(path.join(publicDir, img.replace(/^\//, "")))
      )
    ).toEqual([]);
  });

  it("validates Vine/Ecology, Civilization Pillars, and 12 Curated Masterpieces datasets", () => {
    expect(VINE_AND_ECOLOGY_CARDS.length).toBe(6);
    expect(CIVILIZATION_PILLARS.length).toBe(3);
    expect(CURATED_MASTERPIECES.length).toBe(12);
    const ids = [
      ...VINE_AND_ECOLOGY_CARDS.map((x) => x.relatedNodeId),
      ...CIVILIZATION_PILLARS.map((x) => x.relatedNodeId),
      ...CURATED_MASTERPIECES.map((x) => x.relatedNodeId),
    ];
    expect(ids.filter((id) => !NODE_BY_ID[id])).toEqual([]);
  });

  it("validates the 7 Signs and 7 'I AM' Sayings of John's Gospel", () => {
    expect(SEVEN_SIGNS_JOHN.length).toBe(7);
    expect(SEVEN_IAM_SAYINGS.length).toBe(7);
    const ids = [
      ...SEVEN_SIGNS_JOHN.map((x) => x.relatedNodeId),
      ...SEVEN_IAM_SAYINGS.map((x) => x.relatedNodeId),
    ];
    expect(ids.filter((id) => !NODE_BY_ID[id])).toEqual([]);
  });

  it("validates 7 Covenants, 8 Virtues Healing Map, and 5 Pilgrimage Routes", () => {
    expect(SEVEN_COVENANTS.length).toBe(7);
    expect(VIRTUES_HEALING_MAP.length).toBe(8);
    expect(PILGRIMAGE_ROUTES.length).toBe(5);
    const ids = [
      ...SEVEN_COVENANTS.map((x) => x.relatedNodeId),
      ...VIRTUES_HEALING_MAP.map((x) => x.relatedNodeId),
      ...PILGRIMAGE_ROUTES.map((x) => x.relatedNodeId),
    ];
    expect(ids.filter((id) => !NODE_BY_ID[id])).toEqual([]);
  });

  it("validates Liturgical Colors, 4 Great Fasts, 12 Parables, and 10 Historical Myths vs Reality", () => {
    expect(LITURGICAL_COLORS.length).toBe(6);
    expect(FOUR_GREAT_FASTS.length).toBe(4);
    expect(TWELVE_PARABLES_TWISTS.length).toBe(12);
    expect(TEN_MYTHS_VS_REALITY.length).toBe(10);
    const ids = [
      ...LITURGICAL_COLORS.map((x) => x.relatedNodeId),
      ...FOUR_GREAT_FASTS.map((x) => x.relatedNodeId),
      ...TWELVE_PARABLES_TWISTS.map((x) => x.relatedNodeId),
      ...TEN_MYTHS_VS_REALITY.map((x) => x.relatedNodeId),
    ];
    expect(ids.filter((id) => !NODE_BY_ID[id])).toEqual([]);
  });

  it("validates the 12-State Living Psalter, 8 Iconography Codes, and 3-Script Georgian Paleography Lab", () => {
    expect(LIVING_PSALTER.length).toBe(12);
    expect(ICONOGRAPHY_CODES.length).toBe(8);
    expect(GEORGIAN_SCRIPT_SPECIMENS.length).toBe(6);
    expect(GEORGIAN_ALPHABET_META.length).toBe(38);
    expect(toAsomtavruli("აბგ")).toBe("ႠႡႢ");
    expect(toNuskhuri("აბგ")).toBe("ⴀⴁⴂ");
    const ids = [
      ...LIVING_PSALTER.map((x) => x.relatedNodeId),
      ...ICONOGRAPHY_CODES.map((x) => x.relatedNodeId),
      ...GEORGIAN_SCRIPT_SPECIMENS.map((x) => x.relatedNodeId),
    ];
    expect(ids.filter((id) => !NODE_BY_ID[id])).toEqual([]);
  });

  it("validates Georgians in the Holy Land, Liturgy of the Hours, and Faith & Science Pioneers", () => {
    expect(GEORGIANS_IN_HOLY_LAND.length).toBe(6);
    expect(LITURGY_OF_THE_HOURS.length).toBe(7);
    expect(FAITH_AND_SCIENCE_PIONEERS.length).toBe(8);
    const ids = [
      ...GEORGIANS_IN_HOLY_LAND.map((x) => x.relatedNodeId),
      ...LITURGY_OF_THE_HOURS.map((x) => x.relatedNodeId),
      ...FAITH_AND_SCIENCE_PIONEERS.map((x) => x.relatedNodeId),
    ];
    expect(ids.filter((id) => !NODE_BY_ID[id])).toEqual([]);
  });

  it("validates 8 Biblical Literary Genres, 6 Sacred Architecture Styles, and 8 Georgian Statecraft Pillars", () => {
    expect(BIBLICAL_GENRES_GUIDE.length).toBe(8);
    expect(SACRED_ARCHITECTURE_STYLES.length).toBe(6);
    expect(GEORGIAN_STATECRAFT_PILLARS.length).toBe(8);
    const ids = [
      ...BIBLICAL_GENRES_GUIDE.map((x) => x.relatedNodeId),
      ...SACRED_ARCHITECTURE_STYLES.map((x) => x.relatedNodeId),
      ...GEORGIAN_STATECRAFT_PILLARS.map((x) => x.relatedNodeId),
    ];
    expect(ids.filter((id) => !NODE_BY_ID[id])).toEqual([]);
  });

  it("validates all 4 Animated Idea Journeys and their 20 stop node IDs", () => {
    expect(ANIMATED_IDEA_JOURNEYS.length).toBe(4);
    const stopIds = ANIMATED_IDEA_JOURNEYS.flatMap((j) => j.stops.map((s) => s.nodeId));
    expect(stopIds.length).toBe(20);
    expect(stopIds.filter((id) => !NODE_BY_ID[id])).toEqual([]);
  });

  it("validates 10 Biblical Dialogues and 12-Month Liturgical Year Compass", () => {
    expect(TEN_BIBLICAL_DIALOGUES.length).toBe(10);
    expect(LITURGICAL_YEAR_COMPASS.length).toBe(12);
    const ids = [
      ...TEN_BIBLICAL_DIALOGUES.map((x) => x.relatedNodeId),
      ...LITURGICAL_YEAR_COMPASS.map((x) => x.relatedNodeId),
    ];
    expect(ids.filter((id) => !NODE_BY_ID[id])).toEqual([]);
  });

  it("validates 10 Georgian Regions, Sacred Numbers & Mountains, Spiritual Poetry, Life Ethics, Institutions, and 10 Kids Stories", () => {
    expect(GEORGIAN_10_REGIONS.length).toBe(10);
    expect(BIBLICAL_SACRED_NUMBERS.length).toBe(6);
    expect(BIBLICAL_SACRED_MOUNTAINS.length).toBe(8);
    expect(GEORGIAN_SPIRITUAL_POETRY.length).toBe(7);
    expect(LIFE_ETHICS_GUIDE.length).toBe(8);
    expect(CHRISTIAN_INSTITUTIONS_BIRTH.length).toBe(6);
    expect(KIDS_5MIN_STORIES.length).toBe(10);
    const ids = [
      ...GEORGIAN_10_REGIONS.map((x) => x.relatedNodeId),
      ...BIBLICAL_SACRED_NUMBERS.map((x) => x.relatedNodeId),
      ...BIBLICAL_SACRED_MOUNTAINS.map((x) => x.relatedNodeId),
      ...GEORGIAN_SPIRITUAL_POETRY.map((x) => x.relatedNodeId),
      ...LIFE_ETHICS_GUIDE.map((x) => x.relatedNodeId),
      ...CHRISTIAN_INSTITUTIONS_BIRTH.map((x) => x.relatedNodeId),
      ...KIDS_5MIN_STORIES.map((x) => x.relatedNodeId),
    ];
    expect(ids.filter((id) => !NODE_BY_ID[id])).toEqual([]);
  });

  it("validates 12 World Geo-Atlas Centers and 12 Georgian Polyphony Chant Presets", () => {
    expect(WORLD_GEO_CENTERS.length).toBe(12);
    expect(GEORGIAN_CHANT_PRESETS.length).toBe(24);
    const ids = WORLD_GEO_CENTERS.map((c) => c.nodeId);
    expect(ids.filter((id) => !NODE_BY_ID[id])).toEqual([]);
  });

  it("validates 5 Thinker Duels and 4 Museum Hotspot Plates", () => {
    expect(THINKER_DUELS.length).toBe(5);
    expect(MUSEUM_HOTSPOT_PLATES.length).toBe(4);
    const ids = [
      ...THINKER_DUELS.flatMap((d) => [d.leftNodeId, d.rightNodeId]),
      ...MUSEUM_HOTSPOT_PLATES.map((p) => p.relatedNodeId),
    ];
    expect(ids.filter((id) => !NODE_BY_ID[id])).toEqual([]);
  });

  it("validates Grand Prosopography Directory (1,000+ unique verified thinkers linked to Atlas nodes)", () => {
    expect(ALL_DIRECTORY_THINKERS.length).toBeGreaterThanOrEqual(1000);
    const idSet = new Set(ALL_DIRECTORY_THINKERS.map((t) => t.id));
    expect(idSet.size).toBe(ALL_DIRECTORY_THINKERS.length);
    const badLinks = ALL_DIRECTORY_THINKERS.map((t) => t.linkedNodeId).filter(
      (id) => !NODE_BY_ID[id]
    );
    expect(badLinks).toEqual([]);
  });

  it("validates Complete Sharded Georgian Bible (66 books, 1,185+ chapters, 30,000+ verses)", () => {
    const bibleDir = path.resolve(process.cwd(), "public", "bible", "ka");
    const indexPath = path.join(bibleDir, "_index.json");
    expect(fs.existsSync(indexPath)).toBe(true);
    const index = JSON.parse(fs.readFileSync(indexPath, "utf8")) as {
      totalBooks: number;
      totalChapters: number;
      totalVerses: number;
      books: Array<{ code: string; chapters: number; verses: number }>;
    };
    expect(index.totalBooks).toBe(66);
    expect(index.totalChapters).toBeGreaterThanOrEqual(1180);
    expect(index.totalVerses).toBeGreaterThanOrEqual(30000);
    expect(index.books.length).toBe(66);

    for (const sample of ["GEN", "PSA", "MAT", "JHN", "REV"]) {
      const bookPath = path.join(bibleDir, `${sample}.json`);
      expect(fs.existsSync(bookPath)).toBe(true);
      const bookJson = JSON.parse(fs.readFileSync(bookPath, "utf8")) as Record<
        string,
        Record<string, string>
      >;
      expect(typeof bookJson["1"]?.["1"]).toBe("string");
      expect(bookJson["1"]["1"].length).toBeGreaterThan(10);
    }

    const otCorpus = JSON.parse(
      fs.readFileSync(path.join(bibleDir, "_search-ot.json"), "utf8")
    ) as unknown[];
    const ntCorpus = JSON.parse(
      fs.readFileSync(path.join(bibleDir, "_search-nt.json"), "utf8")
    ) as unknown[];
    expect(otCorpus.length + ntCorpus.length).toBeGreaterThanOrEqual(30000);

    const patristicNodeIds = [
      ...Object.values(BIBLE_BOOK_PATRISTIC_LINKS).flatMap((list) => list.map((n) => n.nodeId)),
      ...DEFAULT_OT_PATRISTIC_NOTES.map((n) => n.nodeId),
      ...DEFAULT_NT_PATRISTIC_NOTES.map((n) => n.nodeId),
    ];
    expect(patristicNodeIds.filter((id) => !NODE_BY_ID[id])).toEqual([]);

    const plan = getBibleReadingPlan365();
    expect(plan.length).toBe(365);
    const totalChaptersInPlan = plan.reduce((sum, d) => sum + d.chapters.length, 0);
    expect(totalChaptersInPlan).toBe(1189);
    const uniqueBooks = new Set(plan.flatMap((d) => d.chapters.map((c) => c.bookCode)));
    expect(uniqueBooks.size).toBe(66);
    expect(formatDayRangeLabel(plan[0], "ka")).toContain("დაბადება");
    expect(formatDayRangeLabel(plan[364], "ka")).toContain("გამოცხადება");

    expect(BIBLE_ORIGINAL_LEXICON.length).toBe(60);
    expect(BIBLE_ORIGINAL_LEXICON.map((t) => t.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(OLD_GEORGIAN_GLOSSARY.length).toBeGreaterThanOrEqual(200);
    expect(GOSPEL_PARABLES_40.length).toBe(40);
    expect(GOSPEL_MIRACLES_37.length).toBe(37);
    expect(Object.keys(ALL_CHAPTER_COMMENTARIES).length).toBeGreaterThanOrEqual(150);

    expect(GEORGIAN_SACRED_CLASSICS.length).toBe(24);
    expect(
      GEORGIAN_SACRED_CLASSICS.map((w) => w.relatedNodeId).filter((id) => !NODE_BY_ID[id])
    ).toEqual([]);

    expect(GEORGIAN_GOSPEL_MANUSCRIPTS.length).toBe(16);
    expect(new Set(GEORGIAN_GOSPEL_MANUSCRIPTS.map((m) => m.id)).size).toBe(16);
    expect(toMkhedruli(toAsomtavruli("მშვიდობა"))).toBe("მშვიდობა");
    expect(toMkhedruli(toNuskhuri("მშვიდობა"))).toBe("მშვიდობა");
    expect(
      GEORGIAN_GOSPEL_MANUSCRIPTS.map((m) => m.relatedNodeId).filter((id) => !NODE_BY_ID[id])
    ).toEqual([]);
  });

  it("validates 100-Concept Grand Encyclopedia and 16-Text Prayer & Hymn Treasury", () => {
    expect(ENCYCLOPEDIA_100.length).toBe(100);
    expect(new Set(ENCYCLOPEDIA_100.map((e) => e.id)).size).toBe(100);
    expect(ENCYCLOPEDIA_100.map((e) => e.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(PRAYER_HYMN_TREASURY.length).toBe(40);
    expect(new Set(PRAYER_HYMN_TREASURY.map((p) => p.id)).size).toBe(40);
    expect(PRAYER_HYMN_TREASURY.map((p) => p.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(LITURGICAL_12_FEASTS_AND_PASCHA.length).toBe(13);
    expect(
      LITURGICAL_12_FEASTS_AND_PASCHA.map((f) => f.nodeId).filter((id) => !NODE_BY_ID[id])
    ).toEqual([]);
    expect(GREAT_LENT_STAGES.length).toBe(10);
    expect(GREAT_LENT_STAGES.map((s) => s.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(GREAT_DEBATES_12.length).toBe(12);
    expect(
      GREAT_DEBATES_12.flatMap((d) => [d.nodeAId, d.nodeBId]).filter((id) => !NODE_BY_ID[id])
    ).toEqual([]);
    expect(EXISTENTIAL_QUESTIONS_20.length).toBe(20);
    expect(
      EXISTENTIAL_QUESTIONS_20.flatMap((q) => [
        q.fatherNodeId,
        q.philosopherNodeId,
        q.georgianNodeId,
      ]).filter((id) => !NODE_BY_ID[id])
    ).toEqual([]);

    expect(MASTER_TIMELINE_2000.length).toBe(60);
    expect(new Set(MASTER_TIMELINE_2000.map((e) => e.id)).size).toBe(60);
    expect(MASTER_TIMELINE_2000.map((e) => e.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(GEORGIA_25_SACRED_SITES.length).toBe(50);
    expect(new Set(GEORGIA_25_SACRED_SITES.map((s) => s.id)).size).toBe(50);
    expect(GEORGIA_25_SACRED_SITES.map((s) => s.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(GEORGIAN_ARCHITECTURE_EVOLUTION.length).toBe(8);
    expect(
      GEORGIAN_ARCHITECTURE_EVOLUTION.map((a) => a.nodeId).filter((id) => !NODE_BY_ID[id])
    ).toEqual([]);

    expect(SACRED_ART_30_MASTERPIECES.length).toBe(100);
    expect(new Set(SACRED_ART_30_MASTERPIECES.map((m) => m.id)).size).toBe(100);
    expect(
      SACRED_ART_30_MASTERPIECES.map((m) => m.nodeId).filter((id) => !NODE_BY_ID[id])
    ).toEqual([]);

    expect(HISTORIC_COUNCILS_19.length).toBe(19);
    expect(new Set(HISTORIC_COUNCILS_19.map((c) => c.id)).size).toBe(19);
    expect(HISTORIC_COUNCILS_19.map((c) => c.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(PROPHETS_AND_APOSTLES_32.length).toBe(32);
    expect(new Set(PROPHETS_AND_APOSTLES_32.map((p) => p.id)).size).toBe(32);
    expect(PROPHETS_AND_APOSTLES_32.map((p) => p.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(PATRISTIC_ANTHOLOGY_60.length).toBe(60);
    expect(new Set(PATRISTIC_ANTHOLOGY_60.map((p) => p.id)).size).toBe(60);
    expect(PATRISTIC_ANTHOLOGY_60.map((p) => p.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(WOMEN_OF_FAITH_30.length).toBe(30);
    expect(new Set(WOMEN_OF_FAITH_30.map((w) => w.id)).size).toBe(30);
    expect(WOMEN_OF_FAITH_30.filter((w) => w.sphere === "scripture").length).toBe(10);
    expect(WOMEN_OF_FAITH_30.filter((w) => w.sphere === "church").length).toBe(10);
    expect(WOMEN_OF_FAITH_30.filter((w) => w.sphere === "georgia").length).toBe(10);
    expect(WOMEN_OF_FAITH_30.map((w) => w.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(HISTORICAL_JOURNEYS_5.length).toBe(5);
    const allJourneyStops = HISTORICAL_JOURNEYS_5.flatMap((r) => r.stops);
    expect(allJourneyStops.length).toBe(32);
    expect(allJourneyStops.map((s) => s.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(RUSTAVELI_40_STANZAS.length).toBe(40);
    expect(new Set(RUSTAVELI_40_STANZAS.map((r) => r.id)).size).toBe(40);
    expect(RUSTAVELI_40_STANZAS.map((r) => r.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(BIBLICAL_CITIES_50.length).toBe(50);
    expect(new Set(BIBLICAL_CITIES_50.map((c) => c.id)).size).toBe(50);
    expect(BIBLICAL_CITIES_50.map((c) => c.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(GEORGIAN_THOUGHT_50.length).toBe(50);
    expect(new Set(GEORGIAN_THOUGHT_50.map((g) => g.id)).size).toBe(50);
    expect(GEORGIAN_THOUGHT_50.map((g) => g.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(LESSON_PLANS_20.length).toBe(20);
    expect(new Set(LESSON_PLANS_20.map((l) => l.id)).size).toBe(20);
    expect(LESSON_PLANS_20.map((l) => l.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(LOGOS_MASTERY_QUIZ_20.length).toBe(100);
    expect(new Set(LOGOS_MASTERY_QUIZ_20.map((q) => q.id)).size).toBe(100);
    expect(LOGOS_MASTERY_QUIZ_20.map((q) => q.nodeId).filter((id) => !NODE_BY_ID[id])).toEqual([]);

    expect(MINI_COURSES_7DAY.length).toBe(10);
    expect(MINI_COURSES_7DAY.reduce((s, c) => s + c.days.length, 0)).toBe(70);
    expect(
      MINI_COURSES_7DAY.flatMap((c) => c.days)
        .filter((d) => d.actionType === "atlas")
        .map((d) => d.targetId)
        .filter((id) => !NODE_BY_ID[id])
    ).toEqual([]);

    const missingBookCommentaries = BIBLE_BOOKS.map((b) => b.code).filter(
      (code) => !BIBLE_66_COMMENTARIES[code]
    );
    expect(missingBookCommentaries).toEqual([]);
    expect(Object.keys(ALL_CHAPTER_COMMENTARIES).length).toBeGreaterThanOrEqual(1185);
    // Verify 100% coverage of key OT & NT books (including newly completed Leviticus, Numbers, Deuteronomy, Isaiah, Jeremiah, Ezekiel, Minor Prophets, Job, Chronicles)
    for (let i = 1; i <= 150; i++) {
      expect(ALL_CHAPTER_COMMENTARIES[`PSA.${i}`]).toBeDefined();
    }
    for (const [book, max] of [
      ["GEN", 50],
      ["EXO", 40],
      ["LEV", 27],
      ["NUM", 36],
      ["DEU", 34],
      ["JOS", 24],
      ["JDG", 21],
      ["RUT", 4],
      ["JOB", 42],
      ["PRO", 31],
      ["ECC", 12],
      ["SNG", 8],
      ["ISA", 66],
      ["JER", 52],
      ["EZK", 48],
      ["DAN", 12],
      ["JON", 4],
      ["MAL", 4],
      ["MAT", 28],
      ["MRK", 16],
      ["LUK", 24],
      ["JHN", 21],
      ["REV", 22],
    ] as const) {
      for (let i = 1; i <= max; i++) {
        expect(ALL_CHAPTER_COMMENTARIES[`${book}.${i}`]).toBeDefined();
      }
    }
    expect(Object.keys(ALL_VERSE_COMMENTARIES).length).toBeGreaterThanOrEqual(45);
    expect(OLD_GEORGIAN_GLOSSARY.length).toBeGreaterThanOrEqual(55);
    const detected = detectOldGeorgianWordsInChapter([
      { num: 1, text: "დასაბამად ქმნნა ღმერთმან ცაჲ და ქუეყანაჲ." },
    ]);
    expect(detected.length).toBeGreaterThanOrEqual(2);

    expect(BIBLE_LIFE_TOPICS_24.length).toBe(24);
    const validBookCodes = new Set(BIBLE_BOOKS.map((b) => b.code));
    const badTopicCodes = BIBLE_LIFE_TOPICS_24.flatMap((t) => t.refs.map((r) => r.bookCode)).filter(
      (code) => !validBookCodes.has(code)
    );
    expect(badTopicCodes).toEqual([]);

    expect(MINI_COURSES_7DAY.length).toBe(10);
    const badCourseNodes = MINI_COURSES_7DAY.flatMap((c) => c.days)
      .filter((d) => d.actionType === "atlas")
      .map((d) => d.targetId)
      .filter((id) => !NODE_BY_ID[id]);
    expect(badCourseNodes).toEqual([]);

    // Verify 25 Trilingual Interlinear passages (v14.0)
    expect(BIBLE_INTERLINEAR_25.length).toBe(25);
    expect(new Set(BIBLE_INTERLINEAR_25.map((p) => p.id)).size).toBe(25);
    for (const p of BIBLE_INTERLINEAR_25) {
      expect(validBookCodes.has(p.bookCode)).toBe(true);
      expect(p.words.length).toBeGreaterThanOrEqual(2);
    }

    // Verify Georgia 16 Sacred Regions & 6 Pilgrimage Routes (v14.5)
    expect(GEORGIA_SACRED_REGIONS_16.length).toBe(16);
    const badRegionNodes = GEORGIA_SACRED_REGIONS_16.map((r) => r.nodeId).filter((id) => !NODE_BY_ID[id]);
    expect(badRegionNodes).toEqual([]);
    expect(GEORGIA_PILGRIMAGE_ROUTES_6.length).toBe(6);
    for (const r of GEORGIA_PILGRIMAGE_ROUTES_6) {
      expect(r.stops.length).toBeGreaterThanOrEqual(3);
      expect(r.psalmChapter).toBeGreaterThanOrEqual(1);
      expect(r.psalmChapter).toBeLessThanOrEqual(150);
    }
  });
});

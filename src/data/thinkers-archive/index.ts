import { ALL_NODES } from "../knowledge";
import { BIBLICAL_PATRISTIC_MEDIEVAL_TUPLES } from "./biblical-patristic-medieval";
import { GEORGIAN_ARCHIVE_TUPLES } from "./georgian-and-caucasus";
import { MODERN_SCIENCE_ART_TUPLES } from "./modern-science-art-philosophy";
import { WAVE2_ANTIQUITY_PATRISTIC } from "./wave2-antiquity-patristic";
import { WAVE2_GEORGIA_SLAVIC_EAST } from "./wave2-georgia-slavic-east";
import { WAVE2_MEDIEVAL_RENAISSANCE } from "./wave2-medieval-renaissance";
import { WAVE2_MODERN_WORLD } from "./wave2-modern-world";
import { WAVE3_ANTIQUITY_SCRIPTURE_EAST } from "./wave3-antiquity-scripture-east";
import { WAVE3_GEORGIA_HERITAGE } from "./wave3-georgia-byzantine-medieval";
import { WAVE3_LITERATURE_PHILOSOPHY_ETHICS } from "./wave3-literature-philosophy-ethics";
import { WAVE3_SCIENCE_ART_MUSIC } from "./wave3-science-art-music";
import { expandTuples, type DirectoryThinker, type ThinkerField } from "./types";

function inferField(era: string, id: string): ThinkerField {
  if (
    [
      "st-nino",
      "peter-iberian",
      "grigol-khandzteli",
      "ioane-zosime",
      "ekvtime-mtatsmindeli",
      "giorgi-mtatsmindeli",
      "ephrem-mtsire",
      "david-builder",
      "arsen-ikaltoeli",
      "petritsi",
      "rustaveli",
      "sulkhan-saba",
      "guramishvili",
      "ilia-chavchavadze",
      "vazha-pshavela",
      "ekvtime-takaishvili",
      "grigol-peradze",
      "mamardashvili",
    ].includes(id)
  ) {
    return "georgia";
  }
  if (["kepler", "galileo", "newton", "faraday", "mendel", "cantor", "lemaitre", "turing", "pythagoras"].includes(id)) {
    return "science";
  }
  if (["bach", "arvo-part", "tarkovsky", "andrei-rublev", "hildegard"].includes(id)) {
    return "art-music";
  }
  if (["dante", "dostoevsky", "tolstoy", "tolkien", "cs-lewis", "chesterton"].includes(id)) {
    return "literature";
  }
  if (era === "antiquity" || ["kant", "nietzsche", "heidegger", "arendt", "levinas", "ricoeur", "baudrillard", "kierkegaard", "berdyaev", "pascal"].includes(id)) {
    return "philosophy";
  }
  return "theology";
}

const CORE_DIRECTORY_THINKERS: DirectoryThinker[] = ALL_NODES.map((n) => ({
  id: n.id,
  year: n.year,
  yearNum: n.yearNum,
  era: n.era,
  field: inferField(n.era, n.id),
  linkedNodeId: n.id,
  isCore: true,
  ka: { name: n.ka.name, role: n.ka.subtitle },
  en: { name: n.en.name, role: n.en.subtitle },
}));

const ARCHIVE_SHARDS: DirectoryThinker[] = [
  ...expandTuples(GEORGIAN_ARCHIVE_TUPLES),
  ...expandTuples(BIBLICAL_PATRISTIC_MEDIEVAL_TUPLES),
  ...expandTuples(MODERN_SCIENCE_ART_TUPLES),
  ...expandTuples(WAVE2_ANTIQUITY_PATRISTIC),
  ...expandTuples(WAVE2_MEDIEVAL_RENAISSANCE),
  ...expandTuples(WAVE2_GEORGIA_SLAVIC_EAST),
  ...expandTuples(WAVE2_MODERN_WORLD),
  ...expandTuples(WAVE3_ANTIQUITY_SCRIPTURE_EAST),
  ...expandTuples(WAVE3_GEORGIA_HERITAGE),
  ...expandTuples(WAVE3_SCIENCE_ART_MUSIC),
  ...expandTuples(WAVE3_LITERATURE_PHILOSOPHY_ETHICS),
];

const seen = new Set<string>(CORE_DIRECTORY_THINKERS.map((t) => t.id));
const dedupedArchive = ARCHIVE_SHARDS.filter((t) => {
  if (seen.has(t.id)) return false;
  seen.add(t.id);
  return true;
});

/**
 * Combined Prosopography Directory (124 Core Atlas Nodes + Verified Historical Archive Shards).
 * Designed to scale cleanly to 1,000+ thinkers across 3,500 years.
 */
export const ALL_DIRECTORY_THINKERS: DirectoryThinker[] = [
  ...CORE_DIRECTORY_THINKERS,
  ...dedupedArchive,
].sort((a, b) => a.yearNum - b.yearNum);

export const DIRECTORY_TARGET_COUNT = 1000;

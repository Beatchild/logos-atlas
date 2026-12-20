import { KNOWLEDGE_GRAPH } from "@/data/knowledge";
import { BIBLE_BOOKS } from "./bibleBooks";
import { ALL_CHAPTER_COMMENTARIES, type ChapterCommentary } from "@/data/knowledge/bible-verse-commentaries";
import { PATRISTIC_ANTHOLOGY_60, type PatristicExcerpt } from "@/data/knowledge/patristic-anthology-60";
import { GEORGIAN_THOUGHT_50, type GeorgianThoughtEntry } from "@/data/knowledge/georgian-thought-50";
import { RUSTAVELI_40_STANZAS, type RustaveliAtlasEntry } from "@/data/knowledge/rustaveli-40-atlas";
import { ALL_DIRECTORY_THINKERS } from "@/data/thinkers-archive";
import type { AtlasNode, Locale } from "./types";

export interface ScriptureHit {
  bookCode: string;
  chapter: number;
  bookKa: string;
  bookEn: string;
  commentary: ChapterCommentary;
  score: number;
}

export interface ThinkerHit {
  nameKa: string;
  nameEn: string;
  years: string;
  roleKa: string;
  roleEn: string;
  nodeId?: string;
}

export interface AskAtlasDossier {
  query: string;
  expandedTerms: string[];
  totalSourcesFound: number;
  scripture: ScriptureHit[];
  nodes: AtlasNode[];
  patristics: PatristicExcerpt[];
  georgian: GeorgianThoughtEntry[];
  rustaveli: RustaveliAtlasEntry[];
  thinkers: ThinkerHit[];
}

export const ASK_ATLAS_STARTERS: Array<{ ka: string; en: string }> = [
  { ka: "რა არის თავისუფლება და სინდისი?", en: "What is freedom and conscience?" },
  { ka: "რატომ არსებობს ტანჯვა და იმედი?", en: "Why do suffering and hope coexist?" },
  { ka: "ლოგოსი — ფილოსოფია და სახარება", en: "Logos in Greek philosophy and the Gospel" },
  { ka: "რუსთაველი, სიყვარული და მეგობრობა", en: "Rustaveli, love, and friendship" },
  { ka: "მეცნიერება, კოსმოსი და რწმენა", en: "Science, cosmos, and faith" },
  { ka: "სამართლიანობა, მოწყალება და პატიება", en: "Justice, mercy, and forgiveness" },
  { ka: "სიჩუმე, ლოცვა და შინაგანი სიმშვიდე", en: "Silence, prayer, and inner peace" },
  { ka: "საქართველო, გელათი და ათონი", en: "Georgia, Gelati Academy, and Mount Athos" },
];

const SYNONYM_GROUPS: string[][] = [
  ["თავისუფლ", "ნება", "სინდის", "freedom", "liberty", "conscience", "free"],
  ["ტანჯვ", "ტკივილ", "იობ", "იმედ", "suffering", "pain", "job", "hope", "grief"],
  ["ლოგოს", "სიტყვ", "გონებ", "აზრ", "logos", "word", "reason", "heraclitus", "john"],
  ["სიყვარულ", "მიჯნურ", "მეგობრ", "აგაპე", "love", "friendship", "agape", "charity"],
  ["მეცნიერ", "კოსმოს", "ვარსკვლავ", "სამყარო", "science", "cosmos", "astronomy", "physics", "creation"],
  ["სამართალ", "მოწყალ", "პატიებ", "ღარიბ", "justice", "mercy", "forgive", "poor", "compassion"],
  ["სიჩუმ", "ლოცვ", "სიმშვიდ", "მშვიდობ", "silence", "prayer", "peace", "stillness", "hesychasm"],
  ["საქართველო", "ქართულ", "გელათ", "ათონ", "რუსთაველ", "პეტრიწ", "ნინო", "georgia", "gelati", "athos", "rustaveli"],
  ["ხელოვნ", "მშვენიერ", "მუსიკ", "ხატ", "art", "beauty", "music", "icon", "poetry"],
];

const STOP_WORDS = new Set([
  "რა", "არის", "და", "როგორ", "რატომ", "ვინ", "სად", "თუ", "ან", "რომ", "ეს", "ის",
  "what", "is", "are", "and", "or", "the", "of", "in", "to", "a", "how", "why", "who", "do", "does",
]);

const BOOK_META_MAP = new Map(BIBLE_BOOKS.map((b) => [b.code, b]));

function extractQueryTerms(rawQuery: string): string[] {
  const cleaned = rawQuery
    .toLowerCase()
    .replace(/[?!.,;:()„“"'—–\-]/g, " ")
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));

  const expanded = new Set<string>(cleaned);
  for (const token of cleaned) {
    // Also add 5-char stem for inflected Georgian nouns
    const stem = token.length > 5 ? token.slice(0, Math.max(5, token.length - 2)) : token;
    if (stem.length >= 4) expanded.add(stem);

    for (const group of SYNONYM_GROUPS) {
      if (group.some((g) => token.includes(g) || g.includes(token))) {
        for (const syn of group) expanded.add(syn);
      }
    }
  }
  return Array.from(expanded);
}

function scoreText(haystack: string, terms: string[], weight = 1): number {
  const lower = haystack.toLowerCase();
  let score = 0;
  for (const t of terms) {
    if (lower.includes(t)) score += weight;
  }
  return score;
}

export function queryAskAtlas(rawQuery: string): AskAtlasDossier {
  const query = rawQuery.trim();
  const terms = extractQueryTerms(query);

  if (terms.length === 0) {
    return {
      query,
      expandedTerms: [],
      totalSourcesFound: 0,
      scripture: [],
      nodes: [],
      patristics: [],
      georgian: [],
      rustaveli: [],
      thinkers: [],
    };
  }

  // 1. Scripture (1,188 chapter commentaries)
  const scriptureScored: ScriptureHit[] = [];
  for (const comm of Object.values(ALL_CHAPTER_COMMENTARIES)) {
    const score =
      scoreText(`${comm.titleKa} ${comm.titleEn}`, terms, 3) +
      scoreText(`${comm.summaryKa} ${comm.summaryEn} ${comm.takeawayKa} ${comm.takeawayEn}`, terms, 1);
    if (score >= 2) {
      const [bookCode, chStr] = comm.key.split(".");
      const meta = BOOK_META_MAP.get(bookCode);
      if (meta) {
        scriptureScored.push({
          bookCode,
          chapter: Number(chStr) || 1,
          bookKa: meta.ka,
          bookEn: meta.en,
          commentary: comm,
          score,
        });
      }
    }
  }
  scriptureScored.sort((a, b) => b.score - a.score);
  const scripture = scriptureScored.slice(0, 6);

  // 2. Atlas Nodes
  const nodesScored = KNOWLEDGE_GRAPH.nodes
    .map((node) => ({
      node,
      score:
        scoreText(`${node.ka.name} ${node.en.name} ${node.ka.subtitle} ${node.en.subtitle}`, terms, 3) +
        scoreText(`${node.ka.essence} ${node.en.essence} ${node.ka.connections} ${node.en.connections}`, terms, 1),
    }))
    .filter((x) => x.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((x) => x.node);

  // 3. Patristics (60)
  const patristics = PATRISTIC_ANTHOLOGY_60.map((item) => ({
    item,
    score:
      scoreText(`${item.authorKa} ${item.authorEn} ${item.workKa} ${item.workEn} ${item.theme}`, terms, 3) +
      scoreText(`${item.quoteKa} ${item.quoteEn} ${item.meaningKa} ${item.meaningEn}`, terms, 1),
  }))
    .filter((x) => x.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((x) => x.item);

  // 4. Georgian Thought (50)
  const georgian = GEORGIAN_THOUGHT_50.map((item) => ({
    item,
    score:
      scoreText(`${item.authorKa} ${item.authorEn} ${item.workKa} ${item.workEn}`, terms, 3) +
      scoreText(`${item.quoteKa} ${item.quoteEn} ${item.commentaryKa} ${item.commentaryEn}`, terms, 1),
  }))
    .filter((x) => x.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((x) => x.item);

  // 5. Rustaveli (40)
  const rustaveli = RUSTAVELI_40_STANZAS.map((item) => ({
    item,
    score:
      scoreText(`${item.theme} ${item.echoSourceKa} ${item.echoSourceEn}`, terms, 2) +
      scoreText(`${item.quoteKa} ${item.quoteEn} ${item.insightKa} ${item.insightEn}`, terms, 1),
  }))
    .filter((x) => x.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.item);

  // 6. 1,000+ Thinkers Archive
  const thinkers: ThinkerHit[] = ALL_DIRECTORY_THINKERS.map((t) => ({
    t,
    score:
      scoreText(`${t.ka.name} ${t.en.name} ${t.field}`, terms, 3) +
      scoreText(`${t.ka.role} ${t.en.role} ${t.era}`, terms, 1),
  }))
    .filter((x) => x.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map(({ t }) => ({
      nameKa: t.ka.name,
      nameEn: t.en.name,
      years: t.year,
      roleKa: t.ka.role,
      roleEn: t.en.role,
      nodeId: t.linkedNodeId,
    }));

  const totalSourcesFound =
    scripture.length +
    nodesScored.length +
    patristics.length +
    georgian.length +
    rustaveli.length +
    thinkers.length;

  return {
    query,
    expandedTerms: terms.slice(0, 8),
    totalSourcesFound,
    scripture,
    nodes: nodesScored,
    patristics,
    georgian,
    rustaveli,
    thinkers,
  };
}

export function formatDossierAsMarkdown(dossier: AskAtlasDossier, lang: Locale): string {
  const lines: string[] = [];
  lines.push(`# LOGOS ATLAS — ${dossier.query}`);
  lines.push("");

  if (dossier.scripture.length > 0) {
    lines.push(lang === "ka" ? "## წმინდა წერილი (1,186 თავი)" : "## Holy Scripture (1,186 Chapters)");
    for (const s of dossier.scripture) {
      lines.push(
        `- **${lang === "ka" ? s.bookKa : s.bookEn} ${s.chapter}** — ${
          lang === "ka" ? s.commentary.titleKa : s.commentary.titleEn
        }: ${lang === "ka" ? s.commentary.takeawayKa : s.commentary.takeawayEn}`
      );
    }
    lines.push("");
  }

  if (dossier.patristics.length > 0) {
    lines.push(lang === "ka" ? "## წმინდა მამები (პატრისტიკა)" : "## Church Fathers");
    for (const p of dossier.patristics) {
      lines.push(
        `- **${lang === "ka" ? p.authorKa : p.authorEn}** (${p.century}): „${
          lang === "ka" ? p.quoteKa : p.quoteEn
        }“`
      );
    }
    lines.push("");
  }

  if (dossier.georgian.length > 0) {
    lines.push(lang === "ka" ? "## ქართული აზროვნება" : "## Georgian Thought");
    for (const g of dossier.georgian) {
      lines.push(
        `- **${lang === "ka" ? g.authorKa : g.authorEn}** (${g.year}): „${
          lang === "ka" ? g.quoteKa : g.quoteEn
        }“`
      );
    }
    lines.push("");
  }

  if (dossier.rustaveli.length > 0) {
    lines.push(lang === "ka" ? "## შოთა რუსთაველი" : "## Shota Rustaveli");
    for (const r of dossier.rustaveli) {
      lines.push(
        `- **${r.stanzaRef}**: „${lang === "ka" ? r.quoteKa : r.quoteEn}“ — ${
          lang === "ka" ? r.insightKa : r.insightEn
        }`
      );
    }
    lines.push("");
  }

  return lines.join("\n").trim();
}

export type NoteCategory =
  | "bible"
  | "patristics"
  | "georgia"
  | "philosophy"
  | "research";

export interface StudyNote {
  id: string;
  title: string;
  reference: string;
  body: string;
  category: NoteCategory;
  createdAt: number;
  updatedAt: number;
}

export interface SrsCardState {
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  dueAt: number; // epoch ms
}

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * SM-2 Spaced Repetition update.
 * quality: 1 = Again (reset), 3 = Good, 5 = Easy
 */
export function computeNextSrsState(
  prev: SrsCardState | undefined,
  quality: 1 | 3 | 5,
  nowMs: number = Date.now()
): SrsCardState {
  const base: SrsCardState = prev ?? {
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    dueAt: nowMs,
  };

  if (quality < 3) {
    return {
      repetitions: 0,
      intervalDays: 1,
      easeFactor: Math.max(1.3, Number((base.easeFactor - 0.2).toFixed(2))),
      dueAt: nowMs + DAY_MS,
    };
  }

  const nextReps = base.repetitions + 1;
  let nextInterval = 1;
  if (nextReps === 1) {
    nextInterval = quality === 5 ? 3 : 1;
  } else if (nextReps === 2) {
    nextInterval = quality === 5 ? 7 : 4;
  } else {
    const mult = quality === 5 ? base.easeFactor * 1.25 : base.easeFactor;
    nextInterval = Math.max(1, Math.round(base.intervalDays * mult));
  }

  const efDelta = 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02);
  const nextEf = Math.max(1.3, Number((base.easeFactor + efDelta).toFixed(2)));

  return {
    repetitions: nextReps,
    intervalDays: nextInterval,
    easeFactor: nextEf,
    dueAt: nowMs + nextInterval * DAY_MS,
  };
}

export function isCardDue(state: SrsCardState | undefined, nowMs: number = Date.now()): boolean {
  if (!state) return true;
  return state.dueAt <= nowMs;
}

const CATEGORY_LABELS: Record<NoteCategory, { ka: string; en: string }> = {
  bible: { ka: "ბიბლია", en: "Scripture" },
  patristics: { ka: "პატრისტიკა", en: "Patristics" },
  georgia: { ka: "საქართველო", en: "Georgia" },
  philosophy: { ka: "ფილოსოფია", en: "Philosophy" },
  research: { ka: "კვლევა", en: "Research" },
};

export function exportNotesToMarkdown(notes: StudyNote[], lang: "ka" | "en"): string {
  const header =
    lang === "ka"
      ? `# LOGOS ATLAS — პერსონალური სასწავლო რვეული\n\n> სულ ჩანაწერები: ${notes.length}\n\n---\n`
      : `# LOGOS ATLAS — Personal Study Notebook\n\n> Total notes: ${notes.length}\n\n---\n`;

  if (notes.length === 0) {
    return `${header}\n${lang === "ka" ? "_ჩანაწერები ჯერ არ არის დამატებული._" : "_No notes yet._"}\n`;
  }

  const sections = notes.map((n) => {
    const cat = CATEGORY_LABELS[n.category][lang];
    const date = new Date(n.updatedAt).toISOString().slice(0, 10);
    const refLine = n.reference.trim() ? `\n> **${n.reference.trim()}**\n` : "";
    return `## ${n.title}\n\n- **${lang === "ka" ? "კატეგორია" : "Category"}:** ${cat}\n- **${lang === "ka" ? "თარიღი" : "Date"}:** ${date}${refLine}\n${n.body.trim()}\n`;
  });

  return `${header}\n${sections.join("\n---\n\n")}`;
}

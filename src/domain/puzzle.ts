import type { AtlasEdge } from "./types";

export interface SixDegreesPuzzle {
  id: string;
  startId: string;
  targetId: string;
  ka: { title: string; hint: string };
  en: { title: string; hint: string };
}

export interface QuoteChallenge {
  id: string;
  answerNodeId: string;
  choices: string[];
  ka: { quote: string; clue: string };
  en: { quote: string; clue: string };
}

export const SIX_DEGREES_PUZZLES: SixDegreesPuzzle[] = [
  {
    id: "gen-to-petritsi",
    startId: "gen-1",
    targetId: "petritsi",
    ka: {
      title: "დაბადება 1:1 → იოანე პეტრიწი",
      hint: "იპოვე 2,500-წლიანი ბილიკი შესაქმიდან XII საუკუნის გელათის აკადემიამდე.",
    },
    en: {
      title: "Genesis 1:1 → Ioane Petritsi",
      hint: "Trace a 2,500-year path from Creation to 12th-century Gelati Academy.",
    },
  },
  {
    id: "job-to-dostoevsky",
    startId: "job",
    targetId: "dostoevsky",
    ka: {
      title: "იობის წიგნი → ფ. დოსტოევსკი",
      hint: "როგორ მივიდა ძველი აღთქმის ტანჯვის კითხვა XIX საუკუნის ეგზისტენციალურ რომანამდე?",
    },
    en: {
      title: "Book of Job → F. Dostoevsky",
      hint: "How did the Old Testament question of innocent suffering reach 19th-century literature?",
    },
  },
  {
    id: "plato-to-palamas",
    startId: "plato",
    targetId: "palamas",
    ka: {
      title: "პლატონი → გრიგოლ პალამა",
      hint: "ათენის აკადემიიდან XIV საუკუნის ათონისა და ჰესიქაზმის სინთეზამდე.",
    },
    en: {
      title: "Plato → St. Gregory Palamas",
      hint: "From the Athenian Academy to 14th-century Mount Athos and Hesychasm.",
    },
  },
  {
    id: "exodus-to-pascal",
    startId: "exodus",
    targetId: "pascal",
    ka: {
      title: "გამოსვლა 3:14 → ბლეზ პასკალი",
      hint: "შეუწველი მაყვლიდან („მე ვარ, რომელი ვარ“) პასკალის „ცეცხლის ღამემდე“.",
    },
    en: {
      title: "Exodus 3:14 → Blaise Pascal",
      hint: "From the Burning Bush ('I AM WHO I AM') to Pascal's 'Night of Fire'.",
    },
  },
];

export const QUOTE_CHALLENGES: QuoteChallenge[] = [
  {
    id: "q-nyssa",
    answerNodeId: "gregory-nyssa",
    choices: ["gregory-nyssa", "aristotle", "aquinas"],
    ka: {
      quote: "„რა ფასად იყიდი ადამიანს, რომელიც ღვთის ხატად და მთელი სამყაროს მფლობელად არის შექმნილი?“",
      clue: "IV საუკუნე · კაპადოკია · ანტიკურ სამყაროში მონობის პირველი ფილოსოფიური პროტესტი",
    },
    en: {
      quote: "'For what price could you buy a human being created in the image of God and ruler of the whole earth?'",
      clue: "4th century · Cappadocia · Antiquity's first explicit philosophical condemnation of slavery",
    },
  },
  {
    id: "q-pascal",
    answerNodeId: "pascal",
    choices: ["pascal", "plato", "augustine"],
    ka: {
      quote: "„გულს თავისი მიზეზები აქვს, რომლებიც გონებამ არ იცის.“",
      clue: "XVII საუკუნე · საფრანგეთი · მათემატიკოსი და ფილოსოფოსი",
    },
    en: {
      quote: "'The heart has its reasons of which reason knows nothing.'",
      clue: "17th century · France · Mathematician and philosopher",
    },
  },
  {
    id: "q-petritsi",
    answerNodeId: "petritsi",
    choices: ["petritsi", "proclus", "maximus"],
    ka: {
      quote: "„პირველი ერთი ყოველივე არსებულის სათავე და საზომია — გონება კი მისი სხივის ანარეკლი.“",
      clue: "XII საუკუნე · გელათის აკადემია · პროკლეს ქართული კომენტარები",
    },
    en: {
      quote: "'The First One is the source and measure of all that exists; intellect is the reflection of its ray.'",
      clue: "12th century · Gelati Academy · Georgian commentary on Proclus",
    },
  },
  {
    id: "q-maximus",
    answerNodeId: "maximus",
    choices: ["maximus", "origen", "palamas"],
    ka: {
      quote: "„ყოველ ქმნილებას თავისი ღვთაებრივი ლოგოსი (აზრი) აქვს ჩადებული და სამყარო ერთი დიდი კოსმოსური ლიტურგიაა.“",
      clue: "VII საუკუნე · კონსტანტინოპოლი / ლაზიკა (საქართველო)",
    },
    en: {
      quote: "'Every created thing holds its own divine logos, and the cosmos itself is a living liturgy.'",
      clue: "7th century · Constantinople / exiled in Lazica (Western Georgia)",
    },
  },
];

export function getDailyPuzzle(date: Date = new Date()): SixDegreesPuzzle {
  const dayKey =
    date.getUTCFullYear() * 372 + date.getUTCMonth() * 31 + date.getUTCDate();
  return SIX_DEGREES_PUZZLES[Math.abs(dayKey) % SIX_DEGREES_PUZZLES.length];
}

export function getNeighborIds(edges: AtlasEdge[], nodeId: string): string[] {
  const set = new Set<string>();
  for (const e of edges) {
    if (e.source === nodeId) set.add(e.target);
    else if (e.target === nodeId) set.add(e.source);
  }
  return Array.from(set);
}

export function isValidPuzzleStep(
  edges: AtlasEdge[],
  fromId: string,
  toId: string
): boolean {
  return edges.some(
    (e) =>
      (e.source === fromId && e.target === toId) ||
      (e.source === toId && e.target === fromId)
  );
}

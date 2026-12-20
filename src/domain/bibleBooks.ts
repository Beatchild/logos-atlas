export interface BibleBookMeta {
  code: string;
  openBible: string;
  testament: "OT" | "NT" | "DC";
  ka: string;
  en: string;
}

export interface CanonicalBibleBookMeta extends BibleBookMeta {
  testament: "OT" | "NT";
}

export const BIBLE_BOOKS: CanonicalBibleBookMeta[] = [
  { code: "GEN", openBible: "GEN", testament: "OT", ka: "დაბადება", en: "Genesis" },
  { code: "EXO", openBible: "EXOD", testament: "OT", ka: "გამოსვლა", en: "Exodus" },
  { code: "LEV", openBible: "LEV", testament: "OT", ka: "ლევიანნი", en: "Leviticus" },
  { code: "NUM", openBible: "NUM", testament: "OT", ka: "რიცხვნი", en: "Numbers" },
  { code: "DEU", openBible: "DEUT", testament: "OT", ka: "მეორე რჯული", en: "Deuteronomy" },
  { code: "JOS", openBible: "JOSH", testament: "OT", ka: "იესო ნავეს ძე", en: "Joshua" },
  { code: "JDG", openBible: "JUDG", testament: "OT", ka: "მსაჯულნი", en: "Judges" },
  { code: "RUT", openBible: "RUTH", testament: "OT", ka: "რუთი", en: "Ruth" },
  { code: "1SA", openBible: "1SAM", testament: "OT", ka: "1 მეფეთა (1 სამ.)", en: "1 Samuel" },
  { code: "2SA", openBible: "2SAM", testament: "OT", ka: "2 მეფეთა (2 სამ.)", en: "2 Samuel" },
  { code: "1KI", openBible: "1KGS", testament: "OT", ka: "3 მეფეთა (1 მეფ.)", en: "1 Kings" },
  { code: "2KI", openBible: "2KGS", testament: "OT", ka: "4 მეფეთა (2 მეფ.)", en: "2 Kings" },
  { code: "1CH", openBible: "1CHR", testament: "OT", ka: "1 ნეშტთა", en: "1 Chronicles" },
  { code: "2CH", openBible: "2CHR", testament: "OT", ka: "2 ნეშტთა", en: "2 Chronicles" },
  { code: "EZR", openBible: "EZRA", testament: "OT", ka: "ეზრა", en: "Ezra" },
  { code: "NEH", openBible: "NEH", testament: "OT", ka: "ნეემია", en: "Nehemiah" },
  { code: "EST", openBible: "ESTH", testament: "OT", ka: "ესთერი", en: "Esther" },
  { code: "JOB", openBible: "JOB", testament: "OT", ka: "იობი", en: "Job" },
  { code: "PSA", openBible: "PS", testament: "OT", ka: "ფსალმუნნი", en: "Psalms" },
  { code: "PRO", openBible: "PROV", testament: "OT", ka: "იგავნი სოლომონისა", en: "Proverbs" },
  { code: "ECC", openBible: "ECCL", testament: "OT", ka: "ეკლესიასტე", en: "Ecclesiastes" },
  { code: "SNG", openBible: "SONG", testament: "OT", ka: "ქებათა ქება", en: "Song of Songs" },
  { code: "ISA", openBible: "ISA", testament: "OT", ka: "ესაია", en: "Isaiah" },
  { code: "JER", openBible: "JER", testament: "OT", ka: "იერემია", en: "Jeremiah" },
  { code: "LAM", openBible: "LAM", testament: "OT", ka: "გოდება იერემიასი", en: "Lamentations" },
  { code: "EZK", openBible: "EZEK", testament: "OT", ka: "ეზეკიელი", en: "Ezekiel" },
  { code: "DAN", openBible: "DAN", testament: "OT", ka: "დანიელი", en: "Daniel" },
  { code: "HOS", openBible: "HOS", testament: "OT", ka: "ოსია", en: "Hosea" },
  { code: "JOL", openBible: "JOEL", testament: "OT", ka: "იოველი", en: "Joel" },
  { code: "AMO", openBible: "AMOS", testament: "OT", ka: "ამოსი", en: "Amos" },
  { code: "OBA", openBible: "OBAD", testament: "OT", ka: "აბდია", en: "Obadiah" },
  { code: "JON", openBible: "JONAH", testament: "OT", ka: "იონა", en: "Jonah" },
  { code: "MIC", openBible: "MIC", testament: "OT", ka: "მიქა", en: "Micah" },
  { code: "NAH", openBible: "NAH", testament: "OT", ka: "ნაუმი", en: "Nahum" },
  { code: "HAB", openBible: "HAB", testament: "OT", ka: "აბაკუმი", en: "Habakkuk" },
  { code: "ZEP", openBible: "ZEPH", testament: "OT", ka: "სოფონია", en: "Zephaniah" },
  { code: "HAG", openBible: "HAG", testament: "OT", ka: "ანგია", en: "Haggai" },
  { code: "ZEC", openBible: "ZECH", testament: "OT", ka: "ზაქარია", en: "Zechariah" },
  { code: "MAL", openBible: "MAL", testament: "OT", ka: "მალაქია", en: "Malachi" },
  { code: "MAT", openBible: "MATT", testament: "NT", ka: "მათეს სახარება", en: "Matthew" },
  { code: "MRK", openBible: "MARK", testament: "NT", ka: "მარკოზის სახარება", en: "Mark" },
  { code: "LUK", openBible: "LUKE", testament: "NT", ka: "ლუკას სახარება", en: "Luke" },
  { code: "JHN", openBible: "JOHN", testament: "NT", ka: "იოანეს სახარება", en: "John" },
  { code: "ACT", openBible: "ACTS", testament: "NT", ka: "საქმე მოციქულთა", en: "Acts" },
  { code: "ROM", openBible: "ROM", testament: "NT", ka: "რომაელთა", en: "Romans" },
  { code: "1CO", openBible: "1COR", testament: "NT", ka: "1 კორინთელთა", en: "1 Corinthians" },
  { code: "2CO", openBible: "2COR", testament: "NT", ka: "2 კორინთელთა", en: "2 Corinthians" },
  { code: "GAL", openBible: "GAL", testament: "NT", ka: "გალატელთა", en: "Galatians" },
  { code: "EPH", openBible: "EPH", testament: "NT", ka: "ეფესელთა", en: "Ephesians" },
  { code: "PHP", openBible: "PHIL", testament: "NT", ka: "ფილიპელთა", en: "Philippians" },
  { code: "COL", openBible: "COL", testament: "NT", ka: "კოლასელთა", en: "Colossians" },
  { code: "1TH", openBible: "1THESS", testament: "NT", ka: "1 თესალონიკელთა", en: "1 Thessalonians" },
  { code: "2TH", openBible: "2THESS", testament: "NT", ka: "2 თესალონიკელთა", en: "2 Thessalonians" },
  { code: "1TI", openBible: "1TIM", testament: "NT", ka: "1 ტიმოთეს", en: "1 Timothy" },
  { code: "2TI", openBible: "2TIM", testament: "NT", ka: "2 ტიმოთეს", en: "2 Timothy" },
  { code: "TIT", openBible: "TITUS", testament: "NT", ka: "ტიტეს", en: "Titus" },
  { code: "PHM", openBible: "PHLM", testament: "NT", ka: "ფილიმონის", en: "Philemon" },
  { code: "HEB", openBible: "HEB", testament: "NT", ka: "ებრაელთა", en: "Hebrews" },
  { code: "JAS", openBible: "JAS", testament: "NT", ka: "იაკობის", en: "James" },
  { code: "1PE", openBible: "1PET", testament: "NT", ka: "1 პეტრეს", en: "1 Peter" },
  { code: "2PE", openBible: "2PET", testament: "NT", ka: "2 პეტრეს", en: "2 Peter" },
  { code: "1JN", openBible: "1JOHN", testament: "NT", ka: "1 იოანეს", en: "1 John" },
  { code: "2JN", openBible: "2JOHN", testament: "NT", ka: "2 იოანეს", en: "2 John" },
  { code: "3JN", openBible: "3JOHN", testament: "NT", ka: "3 იოანეს", en: "3 John" },
  { code: "JUD", openBible: "JUDE", testament: "NT", ka: "იუდას", en: "Jude" },
  { code: "REV", openBible: "REV", testament: "NT", ka: "გამოცხადება", en: "Revelation" },
];

export const DEUTEROCANON_BOOKS: BibleBookMeta[] = [
  { code: "TOB", openBible: "TOB", testament: "DC", ka: "ტობითი", en: "Tobit" },
  { code: "JDT", openBible: "JDT", testament: "DC", ka: "ივდითი", en: "Judith" },
  { code: "WIS", openBible: "WIS", testament: "DC", ka: "სიბრძნე სოლომონისა", en: "Wisdom of Solomon" },
  { code: "SIR", openBible: "SIR", testament: "DC", ka: "სიბრძნე ზირაქისა", en: "Sirach (Ecclesiasticus)" },
  { code: "BAR", openBible: "BAR", testament: "DC", ka: "ბარუქი", en: "Baruch" },
  { code: "LJE", openBible: "LJE", testament: "DC", ka: "ეპისტოლე იერემიასი", en: "Letter of Jeremiah" },
  { code: "1MA", openBible: "1MA", testament: "DC", ka: "1 მაკაბელთა", en: "1 Maccabees" },
  { code: "2MA", openBible: "2MA", testament: "DC", ka: "2 მაკაბელთა", en: "2 Maccabees" },
  { code: "3MA", openBible: "3MA", testament: "DC", ka: "3 მაკაბელთა", en: "3 Maccabees" },
  { code: "1ES", openBible: "1ES", testament: "DC", ka: "2 ეზრა (1 ეზდრა)", en: "1 Esdras (2 Ezra)" },
  { code: "2ES", openBible: "2ES", testament: "DC", ka: "3 ეზრა", en: "2 Esdras (3 Ezra)" },
];

export const ALL_BIBLE_BOOKS_77: BibleBookMeta[] = [...BIBLE_BOOKS, ...DEUTEROCANON_BOOKS];

const OPENBIBLE_TO_STD: Record<string, string> = {};
for (const b of BIBLE_BOOKS) {
  OPENBIBLE_TO_STD[b.openBible] = b.code;
  OPENBIBLE_TO_STD[b.code] = b.code;
}
// Common aliases
OPENBIBLE_TO_STD["EZE"] = "EZK";
OPENBIBLE_TO_STD["PSALM"] = "PSA";
OPENBIBLE_TO_STD["PSALMS"] = "PSA";

/**
 * Normalizes any OpenBible or OSIS verse reference (including ranges like "Prov.8.22-Prov.8.30")
 * into standard uppercase 3-letter OSIS book codes ("PRO.8.22-PRO.8.30").
 */
export function normalizeBookCodeInRef(raw: string): string {
  const clean = raw.trim().toUpperCase();
  if (!clean) return clean;
  return clean
    .split("-")
    .map((part) => {
      const dot = part.indexOf(".");
      if (dot === -1) return OPENBIBLE_TO_STD[part] ?? part;
      const book = part.slice(0, dot);
      const rest = part.slice(dot + 1);
      return `${OPENBIBLE_TO_STD[book] ?? book}.${rest}`;
    })
    .join("-");
}

export function extractBookCode(ref: string): string {
  const normalized = normalizeBookCodeInRef(ref);
  const dot = normalized.indexOf(".");
  return dot === -1 ? normalized : normalized.slice(0, dot);
}

import fs from "node:fs";
import path from "node:path";

const BOOK_CODES_66 = [
  "GEN", "EXO", "LEV", "NUM", "DEU", "JOS", "JDG", "RUT",
  "1SA", "2SA", "1KI", "2KI", "1CH", "2CH", "EZR", "NEH", "EST",
  "JOB", "PSA", "PRO", "ECC", "SNG",
  "ISA", "JER", "LAM", "EZK", "DAN",
  "HOS", "JOL", "AMO", "OBA", "JON", "MIC", "NAH", "HAB", "ZEP", "HAG", "ZEC", "MAL",
  "MAT", "MRK", "LUK", "JHN", "ACT",
  "ROM", "1CO", "2CO", "GAL", "EPH", "PHP", "COL",
  "1TH", "2TH", "1TI", "2TI", "TIT", "PHM",
  "HEB", "JAS", "1PE", "2PE", "1JN", "2JN", "3JN", "JUD", "REV",
];

const DEFAULT_XML =
  process.argv[2] ||
  "C:\\Users\\jabas\\.gemini\\antigravity\\brain\\1d92b591-3dfd-4475-8881-fecd0944493c\\scratch\\GeorgianBible.xml";

const OUT_DIR = path.resolve(process.cwd(), "public", "bible", "ka");
fs.mkdirSync(OUT_DIR, { recursive: true });

function decodeXmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
    .replace(/\s+/g, " ")
    .trim();
}

const xml = fs.readFileSync(DEFAULT_XML, "utf8");

const bookRegex = /<book\s+number="(\d+)">([\s\S]*?)<\/book>/g;
const chapterRegex = /<chapter\s+number="(\d+)">([\s\S]*?)<\/chapter>/g;
const verseRegex = /<verse\s+number="(\d+)">([\s\S]*?)<\/verse>/g;

const indexBooks = [];
const otCorpusRows = [];
const ntCorpusRows = [];
let totalChapters = 0;
let totalVerses = 0;

let bookMatch;
while ((bookMatch = bookRegex.exec(xml)) !== null) {
  const bookNum = Number(bookMatch[1]);
  const bookBody = bookMatch[2];
  if (bookNum < 1 || bookNum > BOOK_CODES_66.length) {
    console.warn(`Skipping unexpected book number: ${bookNum}`);
    continue;
  }
  const bookIdx = bookNum - 1;
  const code = BOOK_CODES_66[bookIdx];
  const isOT = bookNum <= 39;
  const chaptersObj = {};
  let bookChapters = 0;
  let bookVerses = 0;

  chapterRegex.lastIndex = 0;
  let chapMatch;
  while ((chapMatch = chapterRegex.exec(bookBody)) !== null) {
    const chapNum = chapMatch[1];
    const chapNumInt = Number(chapNum);
    const chapBody = chapMatch[2];
    const versesObj = {};

    verseRegex.lastIndex = 0;
    let verseMatch;
    while ((verseMatch = verseRegex.exec(chapBody)) !== null) {
      const verseNum = verseMatch[1];
      const text = decodeXmlEntities(verseMatch[2]);
      if (text) {
        versesObj[verseNum] = text;
        (isOT ? otCorpusRows : ntCorpusRows).push([bookIdx, chapNumInt, Number(verseNum), text]);
        bookVerses++;
      }
    }

    if (Object.keys(versesObj).length > 0) {
      chaptersObj[chapNum] = versesObj;
      bookChapters++;
    }
  }

  fs.writeFileSync(
    path.join(OUT_DIR, `${code}.json`),
    JSON.stringify(chaptersObj),
    "utf8"
  );

  indexBooks.push({
    code,
    number: bookNum,
    testament: bookNum <= 39 ? "OT" : "NT",
    chapters: bookChapters,
    verses: bookVerses,
  });

  totalChapters += bookChapters;
  totalVerses += bookVerses;
}

const indexData = {
  translationKa: "ქართული ბიბლია (ძველი და ახალი აღთქმა · Public Domain)",
  translationEn: "Georgian Bible (Old & New Testament · Public Domain)",
  totalBooks: indexBooks.length,
  totalChapters,
  totalVerses,
  books: indexBooks,
};

fs.writeFileSync(
  path.join(OUT_DIR, "_index.json"),
  JSON.stringify(indexData, null, 2),
  "utf8"
);

const oldCorpusPath = path.join(OUT_DIR, "_corpus.json");
if (fs.existsSync(oldCorpusPath)) fs.unlinkSync(oldCorpusPath);

const otPath = path.join(OUT_DIR, "_search-ot.json");
const ntPath = path.join(OUT_DIR, "_search-nt.json");
fs.writeFileSync(otPath, JSON.stringify(otCorpusRows), "utf8");
fs.writeFileSync(ntPath, JSON.stringify(ntCorpusRows), "utf8");
const otKb = Math.round(fs.statSync(otPath).size / 1024);
const ntKb = Math.round(fs.statSync(ntPath).size / 1024);

console.log(
  `Built ${indexBooks.length} books, ${totalChapters} chapters, ${totalVerses} verses -> ${OUT_DIR} (OT: ${otKb} KB, NT: ${ntKb} KB)`
);

for (const sample of ["GEN", "PSA", "MAT", "JHN", "REV"]) {
  const p = path.join(OUT_DIR, `${sample}.json`);
  if (fs.existsSync(p)) {
    const d = JSON.parse(fs.readFileSync(p, "utf8"));
    console.log(`  [${sample} 1:1]`, d["1"]?.["1"]?.slice(0, 80));
  }
}

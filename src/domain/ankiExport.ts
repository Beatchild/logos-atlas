import type { Locale } from "./types";

export interface AnkiTerm {
  term: string;
  origin: string;
  ka: string;
  en: string;
  tag: string;
}

export interface MicroCourse {
  id: string;
  ka: { title: string; subtitle: string };
  en: { title: string; subtitle: string };
  days: Array<{ day: number; nodeId: string; ka: string; en: string }>;
}

export const ANKI_TERMS: AnkiTerm[] = [
  {
    term: "Λόγος (Logos)",
    origin: "Greek · John 1:1 / Heraclitus",
    ka: "აზრი, გონი, შემოქმედებითი სიტყვა და სამყაროს შინაგანი წესრიგი.",
    en: "Meaning, reason, creative Word, and intelligible cosmic pattern.",
    tag: "logos-atlas::philosophy",
  },
  {
    term: "Ὑπόστασις (Hypostasis)",
    origin: "Greek · Cappadocian Fathers",
    ka: "უნიკალური, განუმეორებელი პიროვნება — კაპადოკიელთა მიერ გადატრიალებული ცნება.",
    en: "Irreducible unique personhood—redefined by the 4th-century Cappadocian Fathers.",
    tag: "logos-atlas::patristics",
  },
  {
    term: "Ἀκηδία (Acedia)",
    origin: "Greek · Evagrius of Pontus",
    ka: "„შუადღის დემონი“ — შინაგანი სიცარიელე, მოუსვენრობა და ყურადღების გაფანტვა.",
    en: "The 'noonday demon'—restless listlessness, burnout, and flight from silence.",
    tag: "logos-atlas::psychology",
  },
  {
    term: "Νῆψις (Nepsis)",
    origin: "Greek · Desert Fathers",
    ka: "ფხიზელი ყურადღება — საკუთარი აზრების მშვიდი დაკვირვება.",
    en: "Inner watchfulness and non-reactive metacognitive awareness.",
    tag: "logos-atlas::psychology",
  },
  {
    term: "Ἀγάπη (Agape)",
    origin: "Greek · 1 Cor 13",
    ka: "თავისუფალი, უანგარო სიყვარული, რომელიც არაფერს ითხოვს სანაცვლოდ.",
    en: "Self-giving, unconditional love—elevated by Paul above eros and philia.",
    tag: "logos-atlas::ethics",
  },
  {
    term: "Θέωσις (Theosis)",
    origin: "Greek · St. Athanasius / Maximus",
    ka: "განღმრთობა — ადამიანის მარადიული მონაწილეობა ღვთაებრივ სიცოცხლეში.",
    en: "Deification—human participation in divine life by grace.",
    tag: "logos-atlas::patristics",
  },
  {
    term: "Ὁμοούσιος (Homoousios)",
    origin: "Greek · Council of Nicaea (325)",
    ka: "„ერთარსი“ — მამისა და ძის სრული არსობრივი ერთობა.",
    en: "'Of one essence'—Nicene confession of the Son's full divinity.",
    tag: "logos-atlas::councils",
  },
  {
    term: "ხანმეტობა (Khanmeti)",
    origin: "Old Georgian · 5th–7th c.",
    ka: "V–VII საუკუნის ქართული ხელნაწერების უნიკალური „ხ-“ პრეფიქსი (სინას პალიმფსესტები).",
    en: "Archaic 'kh-' verbal prefix dating early Georgian manuscripts to the 5th–7th centuries.",
    tag: "logos-atlas::georgia",
  },
];

export const MICRO_COURSES: MicroCourse[] = [
  {
    id: "course-job",
    ka: { title: "7 დღე იობისა და ადამიანური ტანჯვის გარშემო", subtitle: "ძველი აღთქმიდან პასკალამდე და დოსტოევსკამდე" },
    en: { title: "7 Days with Job & the Question of Suffering", subtitle: "From the Whirlwind to Pascal and Dostoevsky" },
    days: [
      { day: 1, nodeId: "job", ka: "იობის კითხვა და მეგობრების ყალბი პასუხები", en: "Job's honest protest vs. pious clichés" },
      { day: 2, nodeId: "ecclesiastes", ka: "ეკლესიასტე — დროისა და ამაოების პოეზია", en: "Ecclesiastes — facing impermanence" },
      { day: 3, nodeId: "isa-53", ka: "ესაია 53 — თანაგრძნობა და ჭრილობების განკურნება", en: "Isaiah 53 — solidarity with the wounded" },
      { day: 4, nodeId: "evagrius", ka: "ევაგრე პონტოელი — აკედია და შინაგანი სიბნელე", en: "Evagrius — navigating acedia" },
      { day: 5, nodeId: "pascal", ka: "ბლეზ პასკალი — მოაზროვნე ლერწამი", en: "Blaise Pascal — the thinking reed" },
      { day: 6, nodeId: "kierkegaard", ka: "სიორენ კირკეგორი — ეჭვი და რწმენის ნახტომი", en: "Kierkegaard — anxiety and freedom" },
      { day: 7, nodeId: "dostoevsky", ka: "დოსტოევსკი — „ძმები კარამაზოვები“ და იობის ექო", en: "Dostoevsky — The Brothers Karamazov" },
    ],
  },
  {
    id: "course-gelati",
    ka: { title: "7 დღე ქართულ ინტელექტუალურ ხიდზე", subtitle: "წმ. ნინოდან ტაო-კლარჯეთამდე, სინამდე, ათონამდე და გელათამდე" },
    en: { title: "7 Days Across the Georgian Intellectual Bridge", subtitle: "From St. Nino to Tao-Klarjeti, Sinai, Athos & Gelati" },
    days: [
      { day: 1, nodeId: "st-nino", ka: "წმ. ნინო და IV ს. იბერიის შემობრუნება", en: "St. Nino and 4th-c. Christian Iberia" },
      { day: 2, nodeId: "grigol-khandzteli", ka: "გრიგოლ ხანძთელი — ტაო-კლარჯეთის რენესანსი", en: "Grigol of Khandzta — Tao-Klarjeti scriptoria" },
      { day: 3, nodeId: "ioane-zosime", ka: "იოანე ზოსიმე და სინას მთის ხელნაწერები", en: "Ioane Zosime at Mount Sinai" },
      { day: 4, nodeId: "giorgi-mtatsmindeli", ka: "გიორგი მთაწმინდელი — ათონის ივერთა აკადემია", en: "Giorgi Mtatsmindeli at Athos Iviron" },
      { day: 5, nodeId: "ephrem-mtsire", ka: "ეფრემ მცირე — შავი მთის კრიტიკული სკოლა", en: "Ephrem Mtsire — Black Mountain philology" },
      { day: 6, nodeId: "arsen-ikaltoeli", ka: "არსენ იყალთოელი — იყალთოს აკადემია და დოგმატიკონი", en: "Arsen of Ikalto — Dogmatikon & Academy" },
      { day: 7, nodeId: "petritsi", ka: "იოანე პეტრიწი — გელათი, პროკლე და რუსთაველი", en: "Ioane Petritsi — Gelati's New Athens" },
    ],
  },
];

/**
 * Builds an Anki-importable TSV deck (Front \t Back \t Tags) for spaced repetition.
 */
export function buildAnkiTsv(lang: Locale): string {
  const header = "#separator:tab\n#html:false\n#tags column:3";
  const rows = ANKI_TERMS.map((item) => {
    const front = `${item.term} (${item.origin})`;
    const back = item[lang].replace(/\t/g, " ");
    return `${front}\t${back}\t${item.tag}`;
  });
  return [header, ...rows].join("\n");
}

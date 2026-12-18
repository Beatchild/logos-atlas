import { BIBLE_BOOKS } from "./bibleBooks";
import { ALL_CHAPTER_COMMENTARIES } from "@/data/knowledge/bible-verse-commentaries";

export interface DailyReadingItem {
  bookCode: string;
  chapter: number;
  labelKa: string;
  labelEn: string;
  titleKa: string;
  titleEn: string;
}

export interface DailyLectionaryEntry {
  dateIso: string;
  dateLabelKa: string;
  dateLabelEn: string;
  feastOrSaintKa: string;
  feastOrSaintEn: string;
  isMajorFeast: boolean;
  gospel: DailyReadingItem;
  epistle: DailyReadingItem;
  psalm: DailyReadingItem;
  reflectionKa: string;
  reflectionEn: string;
}

const MONTHS_KA = [
  "იანვარი", "თებერვალი", "მარტი", "აპრილი", "მაისი", "ივნისი",
  "ივლისი", "აგვისტო", "სექტემბერი", "ოქტომბერი", "ნოემბერი", "დეკემბერი",
];
const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS_KA = [
  "კვირა", "ორშაბათი", "სამშაბათი", "ოთხშაბათი", "ხუთშაბათი", "პარასკევი", "შაბათი",
];
const WEEKDAYS_EN = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
];

// Fixed Orthodox & Georgian Church calendar highlights (MM-DD)
const FIXED_FEASTS: Record<string, { ka: string; en: string; major: boolean }> = {
  "01-07": { ka: "ქრისტეშობა — დიდი დღესასწაული", en: "Nativity of Christ (Orthodox Christmas)", major: true },
  "01-14": { ka: "წმ. ბასილი დიდის ხსენება", en: "St. Basil the Great", major: false },
  "01-19": { ka: "ნათლისღება — გაცხადება უფლისა", en: "Theophany (Baptism of Christ)", major: true },
  "01-27": { ka: "ნინოობა — წმ. ნინო, ქართველთა განმანათლებელი", en: "Feast of St. Nino, Enlightener of Georgia", major: true },
  "02-08": { ka: "წმ. მეფე დავით აღმაშენებლის ხსენება", en: "St. King David the Builder", major: true },
  "02-15": { ka: "მირქმა უფლისა", en: "Presentation of the Lord (Meeting)", major: true },
  "04-07": { ka: "ხარება ყოვლადწმიდა ღვთისმშობლისა", en: "Annunciation of the Theotokos", major: true },
  "05-06": { ka: "გიორგობა — წმ. დიდმოწამე გიორგი", en: "Feast of St. George", major: true },
  "05-12": { ka: "წმ. ანდრია პირველწოდებული — საქართველოში შემოსვლის დღე", en: "St. Andrew the First-Called in Georgia", major: true },
  "05-14": { ka: "თამარობა — წმ. კეთილმსახური მეფე თამარი", en: "Feast of St. Queen Tamar", major: true },
  "05-26": { ka: "წმ. ექვთიმე მთაწმინდელის ხსენება", en: "St. Ekvtime of Mount Athos", major: false },
  "06-01": { ka: "ნინოობა — წმ. ნინოს საქართველოში შემოსვლა", en: "Arrival of St. Nino in Georgia", major: true },
  "07-10": { ka: "წმ. გიორგი მთაწმინდელის ხსენება", en: "St. Giorgi of Mount Athos", major: false },
  "07-12": { ka: "პეტრე-პავლობა", en: "Feast of Sts. Peter and Paul", major: true },
  "08-02": { ka: "ილიაობა — წმ. ილია მართალი (ჭავჭავაძე)", en: "St. Ilia the Righteous (Chavchavadze)", major: true },
  "08-19": { ka: "ფერისცვალება უფლისა", en: "Transfiguration of the Lord", major: true },
  "08-28": { ka: "მარიამობა — მიძინება ღვთისმშობლისა", en: "Dormition of the Theotokos", major: true },
  "09-21": { ka: "ღვთისმშობლობა", en: "Nativity of the Theotokos", major: true },
  "09-27": { ka: "ჯვართამაღლება", en: "Elevation of the Holy Cross", major: true },
  "10-14": { ka: "სვეტიცხოვლობა — მცხეთობა", en: "Svetitskhovloba — Feast of the Living Pillar", major: true },
  "10-18": { ka: "წმ. გრიგოლ ხანძთელის ხსენება", en: "St. Grigol Khandzteli of Tao-Klarjeti", major: false },
  "11-23": { ka: "გიორგობა — წმ. გიორგის ბორბალზე წამება", en: "Giorgoba — Feast of St. George", major: true },
  "12-04": { ka: "ტაძრად მიყვანება ღვთისმშობლისა", en: "Entrance of the Theotokos into the Temple", major: true },
  "12-06": { ka: "წმ. გრიგოლ ფერაძის ხსენება", en: "St. Grigol Peradze", major: false },
  "12-19": { ka: "ნიკოლოზობა — წმ. ნიკოლოზ სასწაულთმოქმედი", en: "Feast of St. Nicholas the Wonderworker", major: true },
  "12-25": { ka: "წმ. სპირიდონ ტრიმიფუნტელი", en: "St. Spyridon of Trimythous", major: false },
};

const ROTATING_SAINTS: Array<{ ka: string; en: string }> = [
  { ka: "წმ. იოანე ოქროპირის სწავლების დღე", en: "Reflection of St. John Chrysostom" },
  { ka: "წმ. მაქსიმე აღმსარებლის ხსოვნა", en: "Contemplation of St. Maximus the Confessor" },
  { ka: "წმ. გრიგოლ ნოსელის ფილოსოფიური დღე", en: "Wisdom of St. Gregory of Nyssa" },
  { ka: "იოანე პეტრიწისა და გელათის აკადემიის დღე", en: "Gelati Academy & Ioane Petritsi" },
  { ka: "წმ. ათანასე დიდის სიმტკიცის დღე", en: "Steadfastness of St. Athanasius the Great" },
  { ka: "წმ. ეფრემ ასურის ჰიმნოგრაფიის დღე", en: "Hymns of St. Ephrem the Syrian" },
  { ka: "წმ. გაბრიელ ქიქოძის სიტყვის დღე", en: "Homilies of St. Gabriel Kikodze" },
  { ka: "წმ. ექვთიმე თაყაიშვილის საგანძურის დღე", en: "Heritage of St. Ekvtime Takaishvili" },
  { ka: "წმ. იოანე დამასკელის გალობის დღე", en: "Sacred Song of St. John of Damascus" },
  { ka: "წმ. ავგუსტინეს აღსარების დღე", en: "Confessions of St. Augustine" },
  { ka: "წმ. იოანე კლიმაქსის „კლემაქსის“ დღე", en: "Ladder of St. John Climacus" },
  { ka: "წმ. გრიგოლ პალამას შინაგანი სინათლის დღე", en: "Inner Light of St. Gregory Palamas" },
];

const GOSPEL_POOL: Array<[string, number]> = [
  ...Array.from({ length: 28 }, (_, i): [string, number] => ["MAT", i + 1]),
  ...Array.from({ length: 16 }, (_, i): [string, number] => ["MRK", i + 1]),
  ...Array.from({ length: 24 }, (_, i): [string, number] => ["LUK", i + 1]),
  ...Array.from({ length: 21 }, (_, i): [string, number] => ["JHN", i + 1]),
];

const EPISTLE_POOL: Array<[string, number]> = [
  ...Array.from({ length: 16 }, (_, i): [string, number] => ["ROM", i + 1]),
  ...Array.from({ length: 16 }, (_, i): [string, number] => ["1CO", i + 1]),
  ...Array.from({ length: 6 }, (_, i): [string, number] => ["GAL", i + 1]),
  ...Array.from({ length: 6 }, (_, i): [string, number] => ["EPH", i + 1]),
  ...Array.from({ length: 4 }, (_, i): [string, number] => ["PHP", i + 1]),
  ...Array.from({ length: 4 }, (_, i): [string, number] => ["COL", i + 1]),
  ...Array.from({ length: 5 }, (_, i): [string, number] => ["JAS", i + 1]),
  ...Array.from({ length: 5 }, (_, i): [string, number] => ["1PE", i + 1]),
  ...Array.from({ length: 5 }, (_, i): [string, number] => ["1JN", i + 1]),
  ...Array.from({ length: 13 }, (_, i): [string, number] => ["HEB", i + 1]),
];

const BOOK_MAP = new Map(BIBLE_BOOKS.map((b) => [b.code, b]));

function buildReadingItem(bookCode: string, chapter: number): DailyReadingItem {
  const meta = BOOK_MAP.get(bookCode) ?? BIBLE_BOOKS[0];
  const comm = ALL_CHAPTER_COMMENTARIES[`${bookCode}.${chapter}`];
  return {
    bookCode,
    chapter,
    labelKa: `${meta.ka} · თავი ${chapter}`,
    labelEn: `${meta.en} ${chapter}`,
    titleKa: comm?.titleKa ?? `${meta.ka} ${chapter}`,
    titleEn: comm?.titleEn ?? `${meta.en} Chapter ${chapter}`,
  };
}

export function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.max(1, Math.floor(diff / 86_400_000));
}

export function getDailyLectionary(date: Date = new Date()): DailyLectionaryEntry {
  const y = date.getFullYear();
  const m = date.getMonth();
  const d = date.getDate();
  const wd = date.getDay();
  const doy = getDayOfYear(date);

  const mm = String(m + 1).padStart(2, "0");
  const dd = String(d).padStart(2, "0");
  const mmdd = `${mm}-${dd}`;
  const dateIso = `${y}-${mm}-${dd}`;

  const feast = FIXED_FEASTS[mmdd];
  const fallbackSaint = ROTATING_SAINTS[doy % ROTATING_SAINTS.length];

  const [gCode, gChap] = GOSPEL_POOL[doy % GOSPEL_POOL.length];
  const [eCode, eChap] = EPISTLE_POOL[doy % EPISTLE_POOL.length];
  const psalmNum = ((doy - 1) % 150) + 1;

  const gospel = buildReadingItem(gCode, gChap);
  const epistle = buildReadingItem(eCode, eChap);
  const psalm = buildReadingItem("PSA", psalmNum);

  const comm =
    ALL_CHAPTER_COMMENTARIES[`${gCode}.${gChap}`] ??
    ALL_CHAPTER_COMMENTARIES[`PSA.${psalmNum}`];

  return {
    dateIso,
    dateLabelKa: `${d} ${MONTHS_KA[m]} · ${WEEKDAYS_KA[wd]}`,
    dateLabelEn: `${WEEKDAYS_EN[wd]}, ${MONTHS_EN[m]} ${d}`,
    feastOrSaintKa: feast ? feast.ka : fallbackSaint.ka,
    feastOrSaintEn: feast ? feast.en : fallbackSaint.en,
    isMajorFeast: Boolean(feast?.major),
    gospel,
    epistle,
    psalm,
    reflectionKa:
      comm?.takeawayKa ?? "დღეს ერთი წუთით შეჩერდი, წაიკითხე დღის სახარება და მშვიდობით დაიწყე დღე.",
    reflectionEn:
      comm?.takeawayEn ?? "Pause briefly today to read the daily Gospel and anchor your day in clarity.",
  };
}

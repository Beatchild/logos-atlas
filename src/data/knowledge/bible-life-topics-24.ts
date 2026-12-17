export type LifeTopicGroup = "peace" | "relationships" | "wisdom" | "hope";

export interface LifeTopicVerseRef {
  bookCode: string;
  chapter: number;
  verse: number;
  labelKa: string;
  labelEn: string;
}

export interface BibleLifeTopic {
  id: string;
  group: LifeTopicGroup;
  titleKa: string;
  titleEn: string;
  noteKa: string;
  noteEn: string;
  refs: LifeTopicVerseRef[];
}

export const BIBLE_LIFE_TOPICS_24: BibleLifeTopic[] = [
  // === INNER PEACE (6) ===
  {
    id: "anxiety",
    group: "peace",
    titleKa: "როცა შფოთავ და გეშინია",
    titleEn: "When Anxious or Afraid",
    noteKa: "შიში გვართმევს დღევანდელ დღეს — ეს მუხლები გვაბრუნებს სიმშვიდესა და ნდობაში.",
    noteEn: "Anxiety steals today—these passages restore calm trust and presence.",
    refs: [
      { bookCode: "PSA", chapter: 22, verse: 1, labelKa: "ფსალმ. 22:1–4", labelEn: "Psalm 23:1–4" },
      { bookCode: "MAT", chapter: 6, verse: 25, labelKa: "მათე 6:25–34", labelEn: "Matt 6:25–34" },
      { bookCode: "PHP", chapter: 4, verse: 6, labelKa: "ფილიპ. 4:6–7", labelEn: "Phil 4:6–7" },
    ],
  },
  {
    id: "burnout",
    group: "peace",
    titleKa: "როცა გადაღლილი და გადამწვარი ხარ",
    titleEn: "When Exhausted & Burned Out",
    noteKa: "გადაწვის დროს ღმერთმა ელიას ჯერ ძილი და დასვენება მისცა, მერე ესაუბრა.",
    noteEn: "When Elijah burned out, God gave him sleep and food before any advice.",
    refs: [
      { bookCode: "MAT", chapter: 11, verse: 28, labelKa: "მათე 11:28–30", labelEn: "Matt 11:28–30" },
      { bookCode: "1KI", chapter: 19, verse: 12, labelKa: "3 მეფ. 19:4–12", labelEn: "1 Kings 19:4–12" },
      { bookCode: "ISA", chapter: 40, verse: 31, labelKa: "ესაია 40:28–31", labelEn: "Isaiah 40:28–31" },
    ],
  },
  {
    id: "loneliness",
    group: "peace",
    titleKa: "როცა თავს მარტოდ გრძნობ",
    titleEn: "When Feeling Alone",
    noteKa: "ბიბლიის პირველივე თავებში წერია, რომ ადამიანი მარტოობისთვის არ შექმნილა.",
    noteEn: "From Genesis to Psalms, Scripture affirms you are deeply known and never forgotten.",
    refs: [
      { bookCode: "PSA", chapter: 138, verse: 1, labelKa: "ფსალმ. 138:1–14", labelEn: "Psalm 139:1–14" },
      { bookCode: "GEN", chapter: 2, verse: 18, labelKa: "დაბადება 2:18", labelEn: "Gen 2:18" },
      { bookCode: "ROM", chapter: 8, verse: 38, labelKa: "რომაელთა 8:38–39", labelEn: "Rom 8:38–39" },
    ],
  },
  {
    id: "silence-prayer",
    group: "peace",
    titleKa: "როცა სიჩუმე და ლოცვა გჭირდება",
    titleEn: "Seeking Silence & Prayer",
    noteKa: "ნამდვილი ლოცვა ბევრი სიტყვა კი არა, გულის გულწრფელი გაჩერებაა.",
    noteEn: "Authentic prayer is not many words, but quiet honesty of heart.",
    refs: [
      { bookCode: "MAT", chapter: 6, verse: 6, labelKa: "მათე 6:6–13", labelEn: "Matt 6:6–13" },
      { bookCode: "PSA", chapter: 45, verse: 10, labelKa: "ფსალმ. 45:10", labelEn: "Psalm 46:10" },
      { bookCode: "1TH", chapter: 5, verse: 16, labelKa: "1 თეს. 5:16–18", labelEn: "1 Thess 5:16–18" },
    ],
  },
  {
    id: "gratitude",
    group: "peace",
    titleKa: "როცა მადლიერება და სიხარული გავსებს",
    titleEn: "Gratitude & Joy",
    noteKa: "მადლიერება ჩვეულებრივ დღეს დღესასწაულად აქცევს.",
    noteEn: "Gratitude turns ordinary days into a living feast.",
    refs: [
      { bookCode: "PSA", chapter: 102, verse: 1, labelKa: "ფსალმ. 102:1–5", labelEn: "Psalm 103:1–5" },
      { bookCode: "PHP", chapter: 4, verse: 4, labelKa: "ფილიპ. 4:4–8", labelEn: "Phil 4:4–8" },
      { bookCode: "LUK", chapter: 1, verse: 46, labelKa: "ლუკა 1:46–55", labelEn: "Luke 1:46–55" },
    ],
  },
  {
    id: "wonder",
    group: "peace",
    titleKa: "როცა ბუნებისა და სამყაროს სიდიადე გაოცებს",
    titleEn: "Awe & Wonder at Creation",
    noteKa: "ვარსკვლავები, ზღვა და ველის შროშანები — სამყარო შემოქმედის საგალობელია.",
    noteEn: "Stars, oceans, and wildflowers sing of the Creator's artistry.",
    refs: [
      { bookCode: "GEN", chapter: 1, verse: 1, labelKa: "დაბადება 1:1–31", labelEn: "Gen 1:1–31" },
      { bookCode: "JOB", chapter: 38, verse: 4, labelKa: "იობი 38:4–18", labelEn: "Job 38:4–18" },
      { bookCode: "PSA", chapter: 18, verse: 1, labelKa: "ფსალმ. 18:1–4", labelEn: "Psalm 19:1–4" },
    ],
  },

  // === RELATIONSHIPS (6) ===
  {
    id: "love-family",
    group: "relationships",
    titleKa: "სიყვარული და ოჯახის სიმტკიცე",
    titleEn: "Love & Family",
    noteKa: "სიყვარული მხოლოდ გრძნობა კი არა, ყოველდღიური მოთმინება და სიკეთეა.",
    noteEn: "Love is measured in daily patience, honesty, and steadfast care.",
    refs: [
      { bookCode: "1CO", chapter: 13, verse: 4, labelKa: "1 კორ. 13:4–13", labelEn: "1 Cor 13:4–13" },
      { bookCode: "SNG", chapter: 8, verse: 6, labelKa: "ქებათა ქება 8:6–7", labelEn: "Song 8:6–7" },
      { bookCode: "1JN", chapter: 4, verse: 7, labelKa: "1 იოანე 4:7–12", labelEn: "1 John 4:7–12" },
    ],
  },
  {
    id: "friendship",
    group: "relationships",
    titleKa: "ნამდვილი მეგობრობა",
    titleEn: "True Friendship",
    noteKa: "იესომ მოწაფეებს არა მონები, არამედ მეგობრები უწოდა.",
    noteEn: "Jesus called His disciples friends, not servants.",
    refs: [
      { bookCode: "JHN", chapter: 15, verse: 13, labelKa: "იოანე 15:12–15", labelEn: "John 15:12–15" },
      { bookCode: "PRO", chapter: 17, verse: 17, labelKa: "იგავნი 17:17", labelEn: "Prov 17:17" },
      { bookCode: "RUT", chapter: 1, verse: 16, labelKa: "რუთი 1:16–17", labelEn: "Ruth 1:16–17" },
    ],
  },
  {
    id: "forgiveness",
    group: "relationships",
    titleKa: "როცა პატიება გიჭირს",
    titleEn: "When Forgiveness Feels Hard",
    noteKa: "პატიება შურისძიების ჯაჭვს წყვეტს და პირველ რიგში შენს გულს ათავისუფლებს.",
    noteEn: "Forgiveness breaks the chain of bitterness and frees your own heart.",
    refs: [
      { bookCode: "LUK", chapter: 15, verse: 20, labelKa: "ლუკა 15:11–32", labelEn: "Luke 15:11–32" },
      { bookCode: "MAT", chapter: 18, verse: 21, labelKa: "მათე 18:21–22", labelEn: "Matt 18:21–22" },
      { bookCode: "COL", chapter: 3, verse: 12, labelKa: "კოლას. 3:12–14", labelEn: "Col 3:12–14" },
    ],
  },
  {
    id: "anger",
    group: "relationships",
    titleKa: "როცა გაბრაზებული და ნაწყენი ხარ",
    titleEn: "When Angry or Hurt",
    noteKa: "მშვიდი პასუხი რისხვას აცხრობს; სიბრაზეს ნუ დაიტოვებ მზის ჩასვლამდე.",
    noteEn: "A gentle answer turns away wrath; do not let anger harden into hatred.",
    refs: [
      { bookCode: "EPH", chapter: 4, verse: 26, labelKa: "ეფეს. 4:26–32", labelEn: "Eph 4:26–32" },
      { bookCode: "JAS", chapter: 1, verse: 19, labelKa: "იაკობის 1:19–20", labelEn: "James 1:19–20" },
      { bookCode: "PRO", chapter: 15, verse: 1, labelKa: "იგავნი 15:1", labelEn: "Prov 15:1" },
    ],
  },
  {
    id: "difficult-people",
    group: "relationships",
    titleKa: "როცა უსამართლოდ გექცევიან",
    titleEn: "Facing Hostility or Unfairness",
    noteKa: "ბოროტებას ბოროტებით პასუხი მხოლოდ ამრავლებს — სძლიე ბოროტსა კეთილითა.",
    noteEn: "Answering hostility with cruelty multiplies it; overcome evil with good.",
    refs: [
      { bookCode: "ROM", chapter: 12, verse: 17, labelKa: "რომაელთა 12:17–21", labelEn: "Rom 12:17–21" },
      { bookCode: "MAT", chapter: 5, verse: 44, labelKa: "მათე 5:43–48", labelEn: "Matt 5:43–48" },
      { bookCode: "1PE", chapter: 3, verse: 9, labelKa: "1 პეტრე 3:8–15", labelEn: "1 Pet 3:8–15" },
    ],
  },
  {
    id: "compassion-neighbor",
    group: "relationships",
    titleKa: "ვინ არის ჩემი მოყვასი?",
    titleEn: "Who Is My Neighbor?",
    noteKa: "თანაგრძნობა არ ცნობს სტატუსს, ეროვნებას და წინასწარგანწყობას.",
    noteEn: "Compassion crosses every social, ethnic, and cultural boundary.",
    refs: [
      { bookCode: "LUK", chapter: 10, verse: 29, labelKa: "ლუკა 10:25–37", labelEn: "Luke 10:25–37" },
      { bookCode: "MAT", chapter: 25, verse: 35, labelKa: "მათე 25:34–40", labelEn: "Matt 25:34–40" },
      { bookCode: "GAL", chapter: 3, verse: 28, labelKa: "გალატ. 3:28", labelEn: "Gal 3:28" },
    ],
  },

  // === WISDOM & CHOICES (6) ===
  {
    id: "decisions",
    group: "wisdom",
    titleKa: "როცა მნიშვნელოვანი გადაწყვეტილება გაქვს მისაღები",
    titleEn: "Making a Big Decision",
    noteKa: "სიბრძნე სიმშვიდეში, გულწრფელ რჩევასა და სინდისის სიცხადეში იბადება.",
    noteEn: "Clarity grows out of humility, wise counsel, and an undivided heart.",
    refs: [
      { bookCode: "PRO", chapter: 3, verse: 5, labelKa: "იგავნი 3:5–6", labelEn: "Prov 3:5–6" },
      { bookCode: "JAS", chapter: 1, verse: 5, labelKa: "იაკობის 1:5", labelEn: "James 1:5" },
      { bookCode: "DEU", chapter: 30, verse: 19, labelKa: "მეორე რჯ. 30:19", labelEn: "Deut 30:19" },
    ],
  },
  {
    id: "work-purpose",
    group: "wisdom",
    titleKa: "შრომა, ნიჭი და ცხოვრების აზრი",
    titleEn: "Work, Calling & Purpose",
    noteKa: "ყოველი პატიოსანი საქმე, სიყვარულით გაკეთებული, სამყაროს განახლებაში მონაწილეობს.",
    noteEn: "Honest craft done with love becomes a quiet service to the world.",
    refs: [
      { bookCode: "COL", chapter: 3, verse: 23, labelKa: "კოლას. 3:23–24", labelEn: "Col 3:23–24" },
      { bookCode: "GEN", chapter: 2, verse: 15, labelKa: "დაბადება 2:15", labelEn: "Gen 2:15" },
      { bookCode: "ECC", chapter: 3, verse: 12, labelKa: "ეკლეს. 3:12–13", labelEn: "Eccl 3:12–13" },
    ],
  },
  {
    id: "money-generosity",
    group: "wisdom",
    titleKa: "ფული, ქონება და გულუხვობა",
    titleEn: "Money & Generosity",
    noteKa: "ქონება კარგი მსახურია, მაგრამ სასტიკი ბატონი — გაცემა ადამიანს ათავისუფლებს.",
    noteEn: "Wealth is a useful tool but a cruel master; generosity sets the heart free.",
    refs: [
      { bookCode: "MAT", chapter: 6, verse: 19, labelKa: "მათე 6:19–24", labelEn: "Matt 6:19–24" },
      { bookCode: "1TI", chapter: 6, verse: 6, labelKa: "1 ტიმ. 6:6–10", labelEn: "1 Tim 6:6–10" },
      { bookCode: "2CO", chapter: 9, verse: 6, labelKa: "2 კორ. 9:6–8", labelEn: "2 Cor 9:6–8" },
    ],
  },
  {
    id: "courage",
    group: "wisdom",
    titleKa: "როცა სიმამაცე გჭირდება წნეხის ქვეშ",
    titleEn: "Courage Under Pressure",
    noteKa: "სინდისის თავისუფლება არცერთ იმპერიას არ ემორჩილება.",
    noteEn: "Moral courage stands steady even when the crowd demands conformity.",
    refs: [
      { bookCode: "DAN", chapter: 3, verse: 17, labelKa: "დანიელი 3:16–18", labelEn: "Dan 3:16–18" },
      { bookCode: "JOS", chapter: 1, verse: 9, labelKa: "იესო ნავეს 1:9", labelEn: "Josh 1:9" },
      { bookCode: "2TI", chapter: 1, verse: 7, labelKa: "2 ტიმ. 1:7", labelEn: "2 Tim 1:7" },
    ],
  },
  {
    id: "humility",
    group: "wisdom",
    titleKa: "თავმდაბლობა და ეგოს დაძლევა",
    titleEn: "Humility Over Ego",
    noteKa: "თავმდაბლობა საკუთარი თავის დამცირება კი არა, სიმართლის ხედვა და სხვისი დაფასებაა.",
    noteEn: "Humility is not thinking less of yourself, but thinking of yourself less.",
    refs: [
      { bookCode: "PHP", chapter: 2, verse: 3, labelKa: "ფილიპ. 2:3–8", labelEn: "Phil 2:3–8" },
      { bookCode: "MIC", chapter: 6, verse: 8, labelKa: "მიქა 6:8", labelEn: "Micah 6:8" },
      { bookCode: "MAT", chapter: 5, verse: 3, labelKa: "მათე 5:3–5", labelEn: "Matt 5:3–5" },
    ],
  },
  {
    id: "speech-truth",
    group: "wisdom",
    titleKa: "სიტყვის ძალა და სიმართლე",
    titleEn: "Power of Words & Truth",
    noteKa: "ერთ სიტყვას შეუძლია ადამიანი დაჭრას ან გადაარჩინოს — ისაუბრე სიმართლით და სითბოთი.",
    noteEn: "Words can wound or heal—pair honesty with gentleness.",
    refs: [
      { bookCode: "JAS", chapter: 3, verse: 2, labelKa: "იაკობის 3:2–10", labelEn: "James 3:2–10" },
      { bookCode: "JHN", chapter: 8, verse: 32, labelKa: "იოანე 8:31–32", labelEn: "John 8:31–32" },
      { bookCode: "PRO", chapter: 12, verse: 18, labelKa: "იგავნი 12:18", labelEn: "Prov 12:18" },
    ],
  },

  // === CRISIS & HOPE (6) ===
  {
    id: "grief",
    group: "hope",
    titleKa: "გლოვისა და დანაკარგის დროს",
    titleEn: "In Grief & Loss",
    noteKa: "ლაზარეს საფლავთან თავად იესომ იტირა — ცრემლი სიყვარულის ნიშანია და არა სისუსტის.",
    noteEn: "Jesus wept at Lazarus's tomb—grief is honored, and every tear will be wiped away.",
    refs: [
      { bookCode: "JHN", chapter: 11, verse: 35, labelKa: "იოანე 11:25–35", labelEn: "John 11:25–35" },
      { bookCode: "PSA", chapter: 33, verse: 18, labelKa: "ფსალმ. 33:18", labelEn: "Psalm 34:18" },
      { bookCode: "REV", chapter: 21, verse: 4, labelKa: "გამოცხ. 21:4–5", labelEn: "Rev 21:4–5" },
    ],
  },
  {
    id: "doubt",
    group: "hope",
    titleKa: "როცა ეჭვები და რთული კითხვები გაქვს",
    titleEn: "When Wrestling With Doubt",
    noteKa: "ბიბლია არ კრძალავს კითხვებს — იობი, აბაკუმი და თომა მოციქული გულწრფელად ეკითხებოდნენ ღმერთს.",
    noteEn: "Scripture welcomes honest questions—Job, Habakkuk, and Thomas were met with grace.",
    refs: [
      { bookCode: "MRK", chapter: 9, verse: 24, labelKa: "მარკოზი 9:24", labelEn: "Mark 9:24" },
      { bookCode: "JHN", chapter: 20, verse: 27, labelKa: "იოანე 20:24–29", labelEn: "John 20:24–29" },
      { bookCode: "JUD", chapter: 1, verse: 22, labelKa: "იუდას 1:22", labelEn: "Jude 1:22" },
    ],
  },
  {
    id: "fresh-start",
    group: "hope",
    titleKa: "როცა შეცდომა დაუშვი და ახლიდან გინდა დაწყება",
    titleEn: "After Failure — A Fresh Start",
    noteKa: "შენი შეცდომა შენი საბოლოო სახელი არ არის — ყოველ დილით ახალია წყალობა.",
    noteEn: "Your worst mistake is never your final name—mercy begins fresh every morning.",
    refs: [
      { bookCode: "PSA", chapter: 50, verse: 10, labelKa: "ფსალმ. 50:10–17", labelEn: "Psalm 51:10–17" },
      { bookCode: "LAM", chapter: 3, verse: 22, labelKa: "გოდება 3:22–23", labelEn: "Lam 3:22–23" },
      { bookCode: "2CO", chapter: 5, verse: 17, labelKa: "2 კორ. 5:17", labelEn: "2 Cor 5:17" },
    ],
  },
  {
    id: "justice",
    group: "hope",
    titleKa: "სამართლიანობის ძიება უსამართლო სამყაროში",
    titleEn: "Longing for Justice",
    noteKa: "წინასწარმეტყველები ამოსი და მიქა ღარიბთა და დაჩაგრულთა უშიშარი დამცველები იყვნენ.",
    noteEn: "Prophets Amos and Micah thundered for justice and protection of the vulnerable.",
    refs: [
      { bookCode: "AMO", chapter: 5, verse: 24, labelKa: "ამოსი 5:24", labelEn: "Amos 5:24" },
      { bookCode: "ISA", chapter: 1, verse: 17, labelKa: "ესაია 1:17", labelEn: "Isaiah 1:17" },
      { bookCode: "JAS", chapter: 2, verse: 14, labelKa: "იაკობის 2:14–17", labelEn: "James 2:14–17" },
    ],
  },
  {
    id: "hope-darkness",
    group: "hope",
    titleKa: "იმედი ყველაზე ბნელ პერიოდში",
    titleEn: "Hope in Dark Times",
    noteKa: "ნათელი ბნელში ანათებს და ბნელმა იგი ვერ მოიცვა (იოანე 1:5).",
    noteEn: "The light shines in the darkness, and the darkness has not overcome it.",
    refs: [
      { bookCode: "JHN", chapter: 1, verse: 5, labelKa: "იოანე 1:1–5", labelEn: "John 1:1–5" },
      { bookCode: "ROM", chapter: 8, verse: 28, labelKa: "რომაელთა 8:28–39", labelEn: "Rom 8:28–39" },
      { bookCode: "HEB", chapter: 11, verse: 1, labelKa: "ებრაელთა 11:1–6", labelEn: "Heb 11:1–6" },
    ],
  },
  {
    id: "time-eternity",
    group: "hope",
    titleKa: "დრო, წარმავლობა და მარადისობა",
    titleEn: "Time, Mortality & Eternity",
    noteKa: "დროის სიმოკლე გვასწავლის არა პესიმიზმს, არამედ იმის დაფასებას, რაც მართლა რჩება.",
    noteEn: "Remembering how brief life is teaches us to treasure what truly endures.",
    refs: [
      { bookCode: "ECC", chapter: 3, verse: 1, labelKa: "ეკლეს. 3:1–11", labelEn: "Eccl 3:1–11" },
      { bookCode: "PSA", chapter: 89, verse: 12, labelKa: "ფსალმ. 89:12", labelEn: "Psalm 90:12" },
      { bookCode: "1CO", chapter: 13, verse: 13, labelKa: "1 კორ. 13:13", labelEn: "1 Cor 13:13" },
    ],
  },
];

export interface CommandmentEntry {
  number: string;
  relatedNodeId: string;
  ka: { otText: string; gospelFulfillment: string; modernMeaning: string };
  en: { otText: string; gospelFulfillment: string; modernMeaning: string };
}

export interface LordsPrayerPetition {
  number: string;
  greekRoot: string;
  relatedNodeId: string;
  ka: { oldGeo: string; modern: string; patristicNote: string };
  en: { oldGeo: string; modern: string; patristicNote: string };
}

export interface ChapterVerseRow {
  verse: string;
  kaOld: string;
  kaModern: string;
  en: string;
  noteKa: string;
  noteEn: string;
}

export interface ChapterReaderPack {
  id: string;
  relatedNodeId: string;
  ka: { title: string; subtitle: string };
  en: { title: string; subtitle: string };
  verses: ChapterVerseRow[];
}

export interface BiblicalNatureItem {
  id: string;
  kind: "plant" | "place" | "animal";
  ref: string;
  relatedNodeId: string;
  ka: { name: string; symbol: string; fact: string };
  en: { name: string; symbol: string; fact: string };
}

export interface TensionEntry {
  id: string;
  refs: string;
  relatedNodeId: string;
  ka: { title: string; tension: string; churchView: string; academicView: string };
  en: { title: string; tension: string; churchView: string; academicView: string };
}

export interface AiEraCard {
  id: string;
  relatedNodeId: string;
  ka: { title: string; challenge: string; patristicAnswer: string; thinkers: string };
  en: { title: string; challenge: string; patristicAnswer: string; thinkers: string };
}

export interface EthicalDilemmaEntry {
  id: string;
  relatedNodeId: string;
  ka: { topic: string; ancientFathers: string; modernPhilosophy: string; takeaway: string };
  en: { topic: string; ancientFathers: string; modernPhilosophy: string; takeaway: string };
}

export interface GeorgianLitEntry {
  id: string;
  century: string;
  relatedNodeId: string;
  ka: { author: string; work: string; biblicalRoot: string; quote: string };
  en: { author: string; work: string; biblicalRoot: string; quote: string };
}

/** #1 Ten Commandments (OT <-> Sermon on the Mount <-> Modern Life) */
export const TEN_COMMANDMENTS: CommandmentEntry[] = [
  { number: "01", relatedNodeId: "exodus",
    ka: { otText: "მე ვარ უფალი ღმერთი შენი — არ გყავდეს სხვა ღმერთები.", gospelFulfillment: "„გიყვარდეს უფალი მთელი გულითა და გონებით“ (მათ. 22:37).", modernMeaning: "ნუ აქცევ ფულს, სტატუსს ან იდეოლოგიას შენი ცხოვრების აბსოლუტურ ბატონად." },
    en: { otText: "I am the Lord your God — have no other gods before Me.", gospelFulfillment: "'Love the Lord with all your heart and mind' (Matt 22:37).", modernMeaning: "Do not let money, status, or ideology enslave your ultimate allegiance." } },
  { number: "02", relatedNodeId: "john-damascus",
    ka: { otText: "არ გაიკეთო კერპი.", gospelFulfillment: "„ღმერთი სულია და სულითა და ჭეშმარიტებით უნდა ვცეთ თაყვანი“ (იოან. 4:24).", modernMeaning: "ნუ ჩასვამ უსასრულო ღმერთსა და სიმართლეს პატარა ადამიანურ ჩარჩოებში." },
    en: { otText: "Do not make idols.", gospelFulfillment: "'Worship in spirit and in truth' (John 4:24).", modernMeaning: "Refuse to shrink truth or God into tribal formulas or illusions." } },
  { number: "03", relatedNodeId: "matthew-sermon",
    ka: { otText: "არ ახსენო ღვთის სახელი ამაოდ.", gospelFulfillment: "„იყოს თქვენი სიტყვა: ჰო — ჰო, არა — არა“ (მათ. 5:37).", modernMeaning: "ნუ გამოიყენებ რწმენასა და წმინდა სიტყვებს მანიპულაციისთვის ან სიძულვილის გასამართლებლად." },
    en: { otText: "Do not take God's name in vain.", gospelFulfillment: "'Let your yes be yes, and your no be no' (Matt 5:37).", modernMeaning: "Never weaponize sacred language for manipulation or pride." } },
  { number: "04", relatedNodeId: "gen-1",
    ka: { otText: "გახსოვდეს შაბათის დღე (დასვენება).", gospelFulfillment: "„შაბათი ადამიანისთვის შეიქმნა და არა ადამიანი შაბათისთვის“ (მარკ. 2:27).", modernMeaning: "ადამიანი არ არის მხოლოდ მწარმოებელი მანქანა — სიჩუმე, ოჯახი და დასვენება წმინდაა." },
    en: { otText: "Remember the Sabbath day of rest.", gospelFulfillment: "'The Sabbath was made for humanity' (Mark 2:27).", modernMeaning: "You are a person, not a productivity machine — guard stillness and rest." } },
  { number: "05", relatedNodeId: "luke",
    ka: { otText: "პატივი ეცი მამასა და დედას.", gospelFulfillment: "იესო ჯვრიდანაც ზრუნავს დედაზე (იოან. 19:26–27).", modernMeaning: "მადლიერება წინაპრების, ოჯახისა და მეხსიერების მიმართ ადამიანს ფესვებს უმაგრებს." },
    en: { otText: "Honor your father and mother.", gospelFulfillment: "Even from the Cross, Jesus cares for His mother (John 19:26).", modernMeaning: "Gratitude toward elders and heritage grounds human dignity." } },
  { number: "06", relatedNodeId: "matthew-sermon",
    ka: { otText: "არა კლა.", gospelFulfillment: "„ვინც უმიზეზოდ უბრაზდება და შეურაცხყოფს ძმას, გულში უკვე ძალადობს“ (მათ. 5:22).", modernMeaning: "სიცოცხლის პატივისცემა იწყება სიტყვიერი ძალადობის, ბულინგისა და სიძულვილის შეჩერებით." },
    en: { otText: "Do not murder.", gospelFulfillment: "Jesus heals anger and contempt at the root of the heart (Matt 5:22).", modernMeaning: "Protecting life begins by refusing hatred, cruelty, and dehumanizing speech." } },
  { number: "07", relatedNodeId: "corinthians-13",
    ka: { otText: "არა იმრუშო.", gospelFulfillment: "„ნეტარნი არიან გულით წმინდანი“ (მათ. 5:8).", modernMeaning: "ერთგულება და ადამიანის პატივისცემა — სხვა ადამიანი არასდროს არის მოხმარების საგანი." },
    en: { otText: "Do not commit adultery.", gospelFulfillment: "'Blessed are the pure in heart' (Matt 5:8).", modernMeaning: "Fidelity and reverence — never treating another person as an object." } },
  { number: "08", relatedNodeId: "basil-great",
    ka: { otText: "არა იპარო.", gospelFulfillment: "„გაეცით და მოგეცემათ“ (ლუკ. 6:38).", modernMeaning: "პატიოსნება შრომაში, საზოგადოებრივ ქონებაში და სხვისი დროისა თუ შრომის პატივისცემა." },
    en: { otText: "Do not steal.", gospelFulfillment: "'Give, and it will be given to you' (Luke 6:38).", modernMeaning: "Integrity in work, fair wages, and honoring others' labor." } },
  { number: "09", relatedNodeId: "james",
    ka: { otText: "არა ცილი სწამო.", gospelFulfillment: "„ჭეშმარიტება გაგათავისუფლებთ“ (იოან. 8:32).", modernMeaning: "დეზინფორმაციისა და ჭორების ეპოქაში სიმართლის ერთგულება და სხვისი რეპუტაციის დაცვა." },
    en: { otText: "Do not bear false witness.", gospelFulfillment: "'The truth will set you free' (John 8:32).", modernMeaning: "Refusing gossip, slander, and digital misinformation." } },
  { number: "10", relatedNodeId: "evagrius",
    ka: { otText: "არა გული გითქვამდეს სხვისი ქონებისკენ.", gospelFulfillment: "„ადამიანის სიცოცხლე მისი ქონების სიუხვეზე არ არის დამოკიდებული“ (ლუკ. 12:15).", modernMeaning: "შურისგან და უსასრულო შედარებისგან გათავისუფლება — მადლიერება იმისთვის, რაც გაქვს." },
    en: { otText: "Do not covet what belongs to another.", gospelFulfillment: "'Life does not consist in an abundance of possessions' (Luke 12:15).", modernMeaning: "Freedom from envy and social-media comparison through gratitude." } },
];

/** #2 Lord's Prayer — 7 Petitions Anatomy */
export const LORDS_PRAYER_ANATOMY: LordsPrayerPetition[] = [
  { number: "01", greekRoot: "Πάτερ ἡμῶν (მამაო ჩვენო)", relatedNodeId: "gregory-nyssa",
    ka: { oldGeo: "მამაო ჩვენო, რომელი ხარ ცათა შინა, წმიდა იყავნ სახელი შენი", modern: "ჩვენო ზეციერო მამაო, წმინდა იყოს შენი სახელი", patristicNote: "წმ. გრიგოლ ნოსელი: იესო გვასწავლის ვთქვათ „ჩვენო“ და არა „ჩემო“ — ლოცვა მარტოხელა ეგოიზმს ამსხვრევს." },
    en: { oldGeo: "მამაო ჩვენო, წმიდა იყავნ სახელი შენი", modern: "Our Father in heaven, hallowed be Your name", patristicNote: "St. Gregory of Nyssa notes we say 'Our' Father, not 'My' Father — uniting us with all humanity." } },
  { number: "02", greekRoot: "Βασιλεία (სასუფეველი)", relatedNodeId: "matthew-sermon",
    ka: { oldGeo: "მოვედინ სუფევა შენი", modern: "მოვიდეს შენი სასუფეველი", patristicNote: "სასუფეველი არ არის გეოგრაფიული ტერიტორია, არამედ სივრცე, სადაც სიყვარული, სამართალი და მშვიდობა მეფობს." },
    en: { oldGeo: "მოვედინ სუფევა შენი", modern: "Your kingdom come", patristicNote: "The Kingdom is not a geopolitical empire, but wherever mercy, truth, and peace reign." } },
  { number: "03", greekRoot: "Θέλημα (ნება)", relatedNodeId: "maximus",
    ka: { oldGeo: "იყავნ ნება შენი, ვითარცა ცათა შინა, ეგრეცა ქვეყანასა ზედა", modern: "იყოს შენი ნება როგორც ცაში, ისე დედამიწაზე", patristicNote: "წმ. მაქსიმე აღმსარებელი: ღმერთის ნება ადამიანის თავისუფლების ჩახშობა კი არა, მისი განკურნებაა." },
    en: { oldGeo: "იყავნ ნება შენი", modern: "Your will be done, on earth as in heaven", patristicNote: "St. Maximus teaches God's will never crushes human freedom — it heals it into love." } },
  { number: "04", greekRoot: "Ἐπιούσιος (არსობისა)", relatedNodeId: "chrysostom",
    ka: { oldGeo: "პური ჩვენი არსობისა მომეც ჩვენ დღეს", modern: "ჩვენი ყოველდღიური (არსობის) პური მოგვეცი დღეს", patristicNote: "უნიკალური ბერძნული სიტყვა epiousios ნიშნავს როგორც „დღევანდელ საზრდოს“, ისე „მომავალი დღის სულიერ პურს“ (ევქარისტიას)." },
    en: { oldGeo: "პური ჩვენი არსობისა მომეც ჩვენ დღეს", modern: "Give us this day our daily (essential) bread", patristicNote: "The rare Greek word epiousios holds both daily sustenance and the spiritual bread of the Eucharist." } },
  { number: "05", greekRoot: "Ἄφες ὀφειλήματα (მომიტევე თანანადებნი)", relatedNodeId: "luke",
    ka: { oldGeo: "და მომიტევენ ჩვენ თანანადებნი ჩვენნი, ვითარცა ჩვენ მივუტევებთ თანამდებთა მათ ჩვენთა", modern: "გვაპატიე ჩვენი შეცოდებები, როგორც ჩვენ ვპატიობთ მათ, ვინც გვაწყენინა", patristicNote: "ერთადერთი თხოვნა პირობით: პატიების მიღება შეუძლებელია დაკეტილი, გაბრაზებული გულით." },
    en: { oldGeo: "მომიტევენ ჩვენ თანანადებნი ჩვენნი", modern: "Forgive us our debts, as we forgive our debtors", patristicNote: "The one petition with a mirror: a closed, unforgiving heart cannot receive mercy." } },
  { number: "06", greekRoot: "Πειρασμός (განსაცდელი)", relatedNodeId: "evagrius",
    ka: { oldGeo: "და ნუ შემიყვანებ ჩვენ განსაცდელსა", modern: "და ნუ ჩაგვაგდებ მძიმე განსაცდელში", patristicNote: "თავმდაბალი აღიარება, რომ საკუთარ თავზე ზედმეტი დაჯერება სახიფათოა — ვითხოვთ სიფხიზლეს და ძალას." },
    en: { oldGeo: "ნუ შემიყვანებ ჩვენ განსაცდელსა", modern: "Lead us not into temptation / overwhelming trial", patristicNote: "Humble awareness of human fragility, asking for strength before crises break us." } },
  { number: "07", greekRoot: "Ῥῦσαι ἀπὸ τοῦ πονηροῦ (გვიხსენ ბოროტისაგან)", relatedNodeId: "dostoevsky",
    ka: { oldGeo: "არამედ მიხსენ ჩვენ ბოროტისაგან", modern: "არამედ დაგვიფარე ბოროტებისგან", patristicNote: "თავისუფლების ლოცვა — რომ შიშმა, სიძულვილმა და უიმედობამ ვერ დაიპყროს ადამიანის სული." },
    en: { oldGeo: "მიხსენ ჩვენ ბოროტისაგან", modern: "But deliver us from evil", patristicNote: "A prayer for liberation from fear, cruelty, and despair." } },
];

/** #3 Verse-by-Verse Chapter Reader Packs (3 Landmark Passages) */
export const CHAPTER_READER_PACKS: ChapterReaderPack[] = [
  {
    id: "psalm-22",
    relatedNodeId: "ps-110",
    ka: { title: "ფსალმუნი 22 (23) — მწყემსის ფსალმუნი", subtitle: "ძველი ქართული ↔ თანამედროვე ↔ კომენტარი" },
    en: { title: "Psalm 23 (LXX 22) — The Good Shepherd", subtitle: "Classical Georgian ↔ English ↔ Commentary" },
    verses: [
      { verse: "1–2", kaOld: "უფალმან მმწყსოს მე და მე არაი მაკლდეს. ადგილსა მწვანვილსა მუნ დამამკვიდრა მე.", kaModern: "უფალია ჩემი მწყემსი, არაფერი მომაკლდება. მწვანე საძოვრებზე დამასვენებს.", en: "The Lord is my shepherd; I shall not want. He makes me lie down in green pastures.", noteKa: "დავით მეფე, ყოფილი მწყემსი, ღმერთს არა ცივ მეფედ, არამედ მზრუნველ მწყემსად ხატავს.", noteEn: "King David, a former shepherd, portrays God as a tender caretaker rather than a distant ruler." },
      { verse: "4", kaOld: "დაღაცათუ ვიდოდი შორის აჩრდილთა სიკვდილისათა, არა შემეშინოს მე ბოროტისაგან, რამეთუ შენ ჩემ თანა ხარ.", kaModern: "სიკვდილის ჩრდილის ხეობაშიც რომ ვიარო, ბოროტისა არ შემეშინდება, რადგან შენ ჩემთან ხარ.", en: "Even though I walk through the valley of the shadow of death, I will fear no evil, for You are with me.", noteKa: "აქ ფსალმუნი „ის“-იდან „შენ“-ზე გადადის — ყველაზე ბნელ წუთებში ღმერთი პირადად ახლოსაა.", noteEn: "Notice the shift from 'He' to 'You' — in life's darkest valley, faith becomes direct presence." },
      { verse: "6", kaOld: "წყალობაი შენი, უფალო, თანამავალ მეყავნ მე ყოველთა დღეთა ცხოვრებისა ჩემისათა.", kaModern: "სიკეთე და წყალობა გამომყვება ჩემი სიცოცხლის ყველა დღეს.", en: "Surely goodness and mercy shall follow me all the days of my life.", noteKa: "ებრაული ზმნა „რადოფ“ ნიშნავს „გამოდევნებას“ — ღმერთის წყალობა სიყვარულით დაგვედევნება.", noteEn: "The Hebrew verb literally means 'pursue' — mercy actively chases after us." },
    ],
  },
  {
    id: "john-prologue",
    relatedNodeId: "john-1",
    ka: { title: "იოანე 1:1–14 — ლოგოსის პროლოგი", subtitle: "მუხლ-მუხლ წაკითხვა" },
    en: { title: "John 1:1–14 — Prologue of the Logos", subtitle: "Verse-by-Verse Reader" },
    verses: [
      { verse: "1", kaOld: "პირველითგან იყო სიტყვა, და სიტყვა იგი იყო ღმრთისა თანა, და ღმერთი იყო სიტყვა იგი.", kaModern: "დასაწყისში იყო სიტყვა (ლოგოსი), სიტყვა იყო ღმერთთან და სიტყვა იყო ღმერთი.", en: "In the beginning was the Logos, and the Logos was with God, and the Logos was God.", noteKa: "ბერძნული „ლოგოსი“ აერთიანებს სიტყვას, აზრს და სამყაროს ჰარმონიას (ჰერაკლიტე → სტოიკოსები → იოანე).", noteEn: "Bridges Genesis 1:1 with Greek philosophy's search for cosmic meaning (Logos)." },
      { verse: "5", kaOld: "და ნათელი იგი ბნელსა შინა ჩანს, და ბნელი იგი მას ვერ ეწია.", kaModern: "და სინათლე ბნელში ანათებს, და ბნელმა ვერ დაძლია იგი.", en: "The light shines in the darkness, and the darkness has not overcome it.", noteKa: "ყველაზე მცირე სანთელიც კი საკმარისია, რომ სიბნელე გაფანტოს — სიბნელე სინათლეს ვერასდროს შთანთქავს.", noteEn: "Darkness is never an equal power to light — a single flame dispels an entire dark room." },
      { verse: "14", kaOld: "და სიტყვა იგი ხორციელ იქმნა და დაემკვიდრა ჩვენ შორის.", kaModern: "და სიტყვა ადამიანად იქცა და ჩვენ შორის დაიდო კარავი.", en: "And the Word became flesh and dwelt (pitched His tent) among us.", noteKa: "ბერძნული ზმნა eskenosen ნიშნავს „კარავი გაშალა“ — ღმერთი ადამიანის მეზობლად დასახლდა.", noteEn: "Literally 'pitched His tent among us' — echoing God's presence with Israel in the desert." },
    ],
  },
  {
    id: "beatitudes-read",
    relatedNodeId: "matthew-sermon",
    ka: { title: "მათე 5:3–12 — ნეტარებანი", subtitle: "მთაზე ქადაგების შესავალი" },
    en: { title: "Matthew 5:3–12 — The Beatitudes", subtitle: "Opening of the Sermon on the Mount" },
    verses: [
      { verse: "3", kaOld: "ნეტარ იყვნენ გლახაკნი სულითა, რამეთუ მათი არს სასუფეველი ცათა.", kaModern: "ბედნიერნი არიან სულით თავმდაბალნი, რადგან მათია ზეციური სამეფო.", en: "Blessed are the poor in spirit, for theirs is the kingdom of heaven.", noteKa: "„გლახაკი სულით“ ნიშნავს ადამიანს, რომელიც ამპარტავნებით არ არის სავსე და ღიაა სწავლისა და სიყვარულისთვის.", noteEn: "Not lack of talent, but humble openness free from arrogance." },
      { verse: "8", kaOld: "ნეტარ იყვნენ წმიდანი გულითა, რამეთუ მათ ღმერთი იხილონ.", kaModern: "ბედნიერნი არიან გულით სუფთანი, რადგან ისინი იხილავენ ღმერთს.", en: "Blessed are the pure in heart, for they shall see God.", noteKa: "წმ. სიმონა ვეილი და კაპადოკიელები: სუფთა გული ნიშნავს გაუორებელ, გულწრფელ ხედვას.", noteEn: "Purity of heart means undivided sincerity — seeing reality without distortion." },
      { verse: "9", kaOld: "ნეტარ იყვნენ მშვიდობის-მყოფელნი, რამეთუ იგინი ძედ ღმრთისად იწოდნენ.", kaModern: "ბედნიერნი არიან მშვიდობისმყოფელნი, რადგან მათ ღვთის შვილები ეწოდებათ.", en: "Blessed are the peacemakers, for they shall be called children of God.", noteKa: "არა უბრალოდ „მშვიდობის მოყვარულნი“, არამედ „მშვიდობის შემქმნელნი“ — აქტიური შერიგება.", noteEn: "Not passive peace-wishers, but active reconcilers who bridge divisions." },
    ],
  },
];

/** #4 Biblical Nature, Plants & Sacred Places (12 Items) */
export const BIBLICAL_NATURE_PLACES: BiblicalNatureItem[] = [
  { id: "vine", kind: "plant", ref: "იოან. 15:1", relatedNodeId: "st-nino",
    ka: { name: "ვაზი", symbol: "სიცოცხლის ერთობა და სიხარული", fact: "ქრისტე საკუთარ თავს „ჭეშმარიტ ვაზს“ უწოდებს; საქართველოში ვაზის 8000-წლიანი კულტურა და წმ. ნინოს ვაზის ჯვარი ამ სახეს ცოცხლად აგრძელებს." },
    en: { name: "Grapevine", symbol: "Living Communion & Joy", fact: "Christ calls Himself 'the True Vine' — resonating deeply with Georgia's 8,000-year wine heritage and St. Nino's cross." } },
  { id: "olive", kind: "plant", ref: "დაბ. 8:11; რომ. 11", relatedNodeId: "gen-1",
    ka: { name: "ზეთისხილი", symbol: "მშვიდობა, კურნება და სიბრძნე", fact: "წარღვნის შემდეგ მტრედმა ნოეს სწორედ ზეთისხილის რტო მოუტანა; ზეთი უძველესი სამკურნალო საშუალება იყო." },
    en: { name: "Olive Tree", symbol: "Peace, Healing & Endurance", fact: "The dove returned to Noah's ark with an olive leaf; olive oil symbolized healing and anointing." } },
  { id: "mustard-seed", kind: "plant", ref: "მათ. 13:31", relatedNodeId: "matthew-sermon",
    ka: { name: "მდოგვის მარცვალი", symbol: "პატარა სიკეთის დიდი ძალა", fact: "უმცირესი თესლიდან უზარმაზარი მცენარე იზრდება — როგორც ერთი კეთილი საქმე ცვლის მთელ გარემოს." },
    en: { name: "Mustard Seed", symbol: "Quiet Beginnings, Vast Growth", fact: "One of the tiniest seeds growing into a shelter for birds — Jesus' favorite image for small acts of goodness." } },
  { id: "fig-tree", kind: "plant", ref: "იოან. 1:48; მარკ. 11", relatedNodeId: "mark",
    ka: { name: "ლეღვის ხე", symbol: "სიმშვიდე და სწავლის ჩრდილი", fact: "ძველ ისრაელში ლეღვის ხის ჩრდილში წმინდა წერილს კითხულობდნენ; უნაყოფო ლეღვი ცარიელი ფორმალიზმის გაფრთხილებაა." },
    en: { name: "Fig Tree", symbol: "Peace & Study", fact: "Rabbis studied Scripture under fig trees; a fruitless leafy tree warns against empty outward show." } },
  { id: "cedar", kind: "plant", ref: "ფსალმ. 91:13", relatedNodeId: "ps-110",
    ka: { name: "ლიბანის კედარი", symbol: "სიმტკიცე და ღირსება", fact: "ათასწლიანი ხე, რომლისგანაც სოლომონის ტაძარი აიგო — მართალი ადამიანის გამძლეობის მეტაფორა." },
    en: { name: "Cedar of Lebanon", symbol: "Resilience & Dignity", fact: "Used to build Solomon's Temple and cited in the Psalms as an image of steady integrity." } },
  { id: "jordan", kind: "place", ref: "მარკ. 1:9", relatedNodeId: "mark",
    ka: { name: "მდინარე იორდანე", symbol: "გარდატეხა და განახლება", fact: "მდინარე, რომელიც ერწყმის გალილეის ზღვას და მკვდარ ზღვას — ქრისტეს ნათლისღების ადგილი." },
    en: { name: "Jordan River", symbol: "Renewal & Crossing", fact: "Site of Israel's crossing into the land and Christ's Baptism by John." } },
  { id: "galilee", kind: "place", ref: "მათ. 4:18", relatedNodeId: "matthew-sermon",
    ka: { name: "გალილეის ზღვა (ტბა)", symbol: "უბრალო ადამიანთა სამყარო", fact: "მტკნარი ტბა, რომლის ნაპირებზეც ცხოვრობდნენ მეთევზე მოციქულები და ითქვა იგავების უმეტესობა." },
    en: { name: "Sea of Galilee", symbol: "Everyday Life & Calling", fact: "Freshwater lake where fisherman apostles lived and most parables were spoken." } },
  { id: "sinai", kind: "place", ref: "გამ. 19", relatedNodeId: "ioane-zosime",
    ka: { name: "სინას მთა", symbol: "გამოცხადება და ხელნაწერთა საგანძური", fact: "ადგილი, სადაც მოსემ 10 მცნება მიიღო და სადაც საუკუნეების მანძილზე ქართველი ბერები უძველეს წიგნებს ქმნიდნენ." },
    en: { name: "Mount Sinai", symbol: "Revelation & Georgian Manuscripts", fact: "Where Moses received the Ten Commandments and where Georgian monks preserved priceless manuscripts." } },
  { id: "tabor", kind: "place", ref: "მათ. 17:1", relatedNodeId: "palamas",
    ka: { name: "თაბორის მთა", symbol: "ფერისცვალების ნათელი", fact: "გალილეის მთა, სადაც მოწაფეებმა ქრისტეს შეუქმნელი სინათლე იხილეს." },
    en: { name: "Mount Tabor", symbol: "Uncreated Light", fact: "Mountain of the Transfiguration, central to Eastern Christian contemplation." } },
  { id: "jerusalem", kind: "place", ref: "ფსალმ. 121", relatedNodeId: "rustaveli",
    ka: { name: "იერუსალიმი", symbol: "მშვიდობის ქალაქი", fact: "სამი მონოთეისტური ტრადიციის წმინდა ქალაქი და ქართული ჯვრის მონასტრის სამშობლო წმინდა მიწაზე." },
    en: { name: "Jerusalem", symbol: "City of Peace", fact: "Sacred city of Scripture and home to the medieval Georgian Monastery of the Cross." } },
  { id: "bethlehem", kind: "place", ref: "მიქ. 5:2; ლუკ. 2", relatedNodeId: "luke",
    ka: { name: "ბეთლემი („პურის სახლი“)", symbol: "თავმდაბალი დასაწყისი", fact: "ებრაულად „ბეთ-ლეხემ“ ნიშნავს „პურის სახლს“ — სწორედ ამ პატარა ქალაქში იშვა სიცოცხლის პური." },
    en: { name: "Bethlehem ('House of Bread')", symbol: "Humble Beginnings", fact: "Means 'House of Bread' in Hebrew — the modest town where Christ was born." } },
  { id: "desert", kind: "place", ref: "ლუკ. 4:1", relatedNodeId: "evagrius",
    ka: { name: "უდაბნო", symbol: "სიჩუმისა და სიმართლის სკოლა", fact: "უდაბნოში ქრება ზედმეტი ხმაური — სწორედ იქ (ეგვიპტეში, იუდეაში და დავით გარეჯში) იბადებოდა უღრმესი სიბრძნე." },
    en: { name: "The Desert", symbol: "School of Stillness", fact: "Stripped of distractions, deserts from Egypt to David Gareja birthed deep spiritual psychology." } },
];

/** #5 Tension Layer — Honest Scriptural Tensions (6 Classic Questions) */
export const TENSION_LAYER_ENTRIES: TensionEntry[] = [
  { id: "paul-vs-james", refs: "რომ. 3:28 ↔ იაკ. 2:24", relatedNodeId: "james",
    ka: { title: "პავლე vs იაკობი: რწმენა თუ საქმე?", tension: "პავლე წერს: „ადამიანი მართლდება რწმენით, საქმეთა გარეშე“, იაკობი კი: „რწმენა საქმის გარეშე მკვდარია“.", churchView: "ორივე ერთსა და იმავეს ამბობს სხვადასხვა მსმენელთან: პავლე უპირისპირდება ამპარტავნებას (თითქოს ღმერთის სიყვარულს იყიდი), იაკობი კი — უმოქმედო სიტყვებს. ცოცხალი რწმენა ყოველთვის სიყვარულში ვლინდება.", academicView: "განსხვავებული აუდიტორიები: პავლე წერს წარმართ-ქრისტიანებს რიტუალურ კანონზე, იაკობი — იერუსალიმის თემს სოციალურ პასუხისმგებლობაზე." },
    en: { title: "Paul vs. James: Faith or Works?", tension: "Paul writes we are justified by faith apart from works; James writes faith without works is dead.", churchView: "Complementary lenses: Paul rejects earning God's love through pride, while James rejects empty verbal faith lacking compassion.", academicView: "Different audiences: Paul addresses Mosaic boundary markers; James addresses social ethics toward the poor." } },
  { id: "two-creations", refs: "დაბ. 1 ↔ დაბ. 2", relatedNodeId: "gen-1",
    ka: { title: "შესაქმის ორი თხრობა (დაბადება 1 და 2)", tension: "პირველ თავში კოსმოსური 6 დღეა, მეორეში — ედემის ბაღი და თიხისგან ადამიანის გამოძერწვა.", churchView: "წმ. ბასილი და გრიგოლ ნოსელი მათ პოეტურ-თეოლოგიურ ერთიანობად კითხულობენ: დაბ. 1 აჩვენებს სამყაროს დიდებულ წესრიგს, დაბ. 2 — ღმერთის პირად სიახლოვეს ადამიანთან.", academicView: "ორი უძველესი ლიტერატურული ტრადიცია (სამღვდელო ჰიმნი და იაჰვისტური ნარატივი), განზრახ გაერთიანებული სრული სურათისთვის." },
    en: { title: "Two Creation Accounts (Genesis 1 & 2)", tension: "Genesis 1 presents a cosmic seven-day hymn; Genesis 2 zooms into a garden and clay.", churchView: "Two complementary portraits: cosmic order (Gen 1) and intimate relationship (Gen 2).", academicView: "Two ancient literary traditions intentionally placed side by side by biblical editors." } },
  { id: "ot-mercy", refs: "ძველი აღთქმა ↔ მთაზე ქადაგება", relatedNodeId: "gregory-nyssa",
    ka: { title: "ძველი აღთქმის სიმკაცრე და სახარების პატიება", tension: "რატომ არის ძველ აღთქმაში „თვალი თვალის წილ“, სახარებაში კი — „გიყვარდეთ მტრები“?", churchView: "წმ. იოანე ოქროპირი ამას „ღვთაებრივ პედაგოგიკას“ უწოდებს: უძველეს ხანაში „თვალი თვალის წილ“ უკვე შურისძიების შეზღუდვა იყო, სახარებამ კი კაცობრიობა სრულ თავისუფლებამდე აიყვანა.", academicView: "ისტორიული ეთიკის ევოლუცია ბრინჯაოს ხანის სამართლიდან (Lex Talionis) უნივერსალურ ჰუმანიზმამდე." },
    en: { title: "Old Testament Law vs. Gospel Mercy", tension: "How does 'an eye for an eye' connect to 'love your enemies'?", churchView: "St. John Chrysostom calls it 'divine pedagogy': limiting revenge was the first moral step before the fullness of forgiveness.", academicView: "Traces ancient Near Eastern legal reform (Lex Talionis) maturing into universal ethics." } },
  { id: "freedom-grace", refs: "რომ. 9 ↔ 1 ტიმ. 2:4", relatedNodeId: "maximus",
    ka: { title: "ღვთის განგება და ადამიანის თავისუფალი ნება", tension: "თუ ღმერთმა ყველაფერი იცის, მართლა თავისუფალია თუ არა ადამიანი?", churchView: "წმ. იოანე დამასკელი მკაფიოდ განასხვავებს: ღმერთი წინასწარ ხედავს (Foreknowledge), მაგრამ არ აიძულებს (Predestination). სიყვარული იძულებით შეუძლებელია.", academicView: "ანტიკური და შუა საუკუნეების ფილოსოფიის მთავარი პრობლემა (ბოეციუსი, მაქსიმე, ავგუსტინე)." },
    en: { title: "Divine Providence vs. Human Free Will", tension: "If God knows the future, are human choices truly free?", churchView: "St. John of Damascus distinguishes foreknowledge from coercion: God sees freely chosen actions without forcing them.", academicView: "A central question of classical philosophy from Boethius and Maximus to modern ethics." } },
  { id: "synoptic-john", refs: "მათე/მარკოზი/ლუკა ↔ იოანე", relatedNodeId: "john-1",
    ka: { title: "სინოპტიკოსებისა და იოანეს განსხვავებული სტილი", tension: "რატომ ყვებიან სინოპტიკოსები იგავებს, იოანე კი — გრძელ ფილოსოფიურ დიალოგებს?", churchView: "კლიმენტი ალექსანდრიელი (II ს.) იოანეს „სულიერ სახარებას“ უწოდებს — მან შეგნებულად შეავსო წინა სამი სახარება ღრმა შინაგანი განმარტებებით.", academicView: "ოთხი განსხვავებული ლიტერატურული პორტრეტი — როგორც ოთხი კამერის რაკურსი ერთსა და იმავე პიროვნებაზე." },
    en: { title: "Synoptics vs. the Gospel of John", tension: "Why do Matthew, Mark, and Luke focus on parables while John records long philosophical dialogues?", churchView: "Clement of Alexandria (2nd c.) called John the 'Spiritual Gospel,' intentionally complementing the earlier three.", academicView: "Four distinct eyewitness-rooted portraits offering complementary literary perspectives." } },
  { id: "law-fulfilled", refs: "მათ. 5:17 ↔ გალ. 3:25", relatedNodeId: "paul-athens",
    ka: { title: "რჯული გაუქმდა თუ აღსრულდა?", tension: "იესო ამბობს: „არ მოვსულვარ რჯულის გასაუქმებლად, არამედ აღსასრულებლად“ — მაშინ რატომ აღარ იცავენ ქრისტიანები ძველ რიტუალურ წესებს?", churchView: "„აღსრულება“ ნიშნავს მიზნის მიღწევას: როგორც თესლი „აღსრულდება“ ხედ გადაქცევისას, ისე ძველი რიტუალები სიყვარულის მცნებაში შევიდა.", academicView: "იერუსალიმის მოციქულთა კრებამ (საქმ. 15) გამიჯნა მორალური პრინციპები და ლოკალური ტაძრის წესები." },
    en: { title: "Is the Old Law Abolished or Fulfilled?", tension: "Jesus says He came to fulfill the Law, yet Christians don't follow ancient ritual codes.", churchView: "Fulfillment is like a seed becoming a tree: ancient shadows reached their living goal in love.", academicView: "The Council of Jerusalem (Acts 15) distinguished universal moral ethics from local ritual codes." } },
];

/** #12 Christian Anthropology in the AI Era (5 Cards) */
export const AI_ERA_ANTHROPOLOGY: AiEraCard[] = [
  { id: "person-vs-algo", relatedNodeId: "turing",
    ka: { title: "პიროვნება vs ალგორითმი", challenge: "როცა ხელოვნური ინტელექტი წერს ტექსტებს, ხატავს და აანალიზებს, რა რჩება უნიკალურად ადამიანური?", patristicAnswer: "კაპადოკიელების „ჰიპოსტასი“: ადამიანი არ არის მხოლოდ ინფორმაციის გადამამუშავებელი ინტელექტი — პიროვნება არის სიყვარულის, სინდისის, თავისუფალი არჩევანისა და თანაგრძნობის უნარი.", thinkers: "წმ. გრიგოლ ნოსელი · ალან ტურინგი · მერაბ მამარდაშვილი" },
    en: { title: "Personhood vs. Algorithm", challenge: "When AI writes, paints, and reasons, what remains irreducibly human?", patristicAnswer: "Cappadocian 'Hypostasis': a person is not a data processor, but a free being capable of love, moral responsibility, and vulnerability.", thinkers: "St. Gregory of Nyssa · Alan Turing · Merab Mamardashvili" } },
  { id: "attention-nepsis", relatedNodeId: "simone-weil",
    ka: { title: "ყურადღების ეკონომიკა vs ნეფსისი", challenge: "უსასრულო სქროლი და შეტყობინებები ადამიანის ყურადღებას ნაწილებად შლის.", patristicAnswer: "უდაბნოს მამების „ნეფსისი“ (სიფხიზლე) და სიმონა ვეილის „წმინდა ყურადღება“ გვასწავლის, რომ სიჩუმე და ფოკუსი ადამიანის შინაგანი თავისუფლების პირობაა.", thinkers: "ევაგრე პონტოელი · სიმონა ვეილი" },
    en: { title: "Attention Economy vs. Nepsis", challenge: "Endless feeds fracture human focus and inner stillness.", patristicAnswer: "Desert watchfulness (Nepsis) and Simone Weil's 'attention' treat focused presence as the purest form of generosity.", thinkers: "Evagrius Ponticus · Simone Weil" } },
  { id: "loneliness-koinonia", relatedNodeId: "levinas",
    ka: { title: "ციფრული მარტოობა vs კოინონია", challenge: "ათასობით ონლაინ კონტაქტის ფონზე თანამედროვე ადამიანი უფრო მარტოა, ვიდრე ოდესმე.", patristicAnswer: "სახარებისეული „კოინონია“ და ლევინასის „სხვისი სახე“: ნამდვილი შეხვედრა მოითხოვს რეალურ მყოფობას, თვალებში ყურებას და ერთმანეთის ტვირთის გაზიარებას.", thinkers: "წმ. ბასილი დიდი · ემანუელ ლევინასი" },
    en: { title: "Digital Loneliness vs. Koinonia", challenge: "Hyper-connectivity often deepens isolation and curated performance.", patristicAnswer: "Christian Koinonia and Levinas's 'Face of the Other' insist that real communion happens in embodied presence.", thinkers: "St. Basil the Great · Emmanuel Levinas" } },
  { id: "truth-simulation", relatedNodeId: "baudrillard",
    ka: { title: "სიმულაკრი vs ცოცხალი სიმართლე", challenge: "Deepfake-ებისა და სინთეზური კონტენტის ეპოქაში როგორ გავარჩიოთ ნამდვილი ყალბისგან?", patristicAnswer: "ბოდრიარის „სიმულაკრზე“ ქრისტიანული პასუხია განკაცება (Incarnation): სიმართლე აბსტრაქცია კი არა, ხორციელი, გადამოწმებადი, ცოცხალი რეალობაა.", thinkers: "ჟან ბოდრიარი · იოანე 1:14" },
    en: { title: "Simulation vs. Embodied Truth", challenge: "In an age of deepfakes and synthetic media, what anchors reality?", patristicAnswer: "The Incarnation answers Baudrillard's hyperreality: truth is embodied, testable, and encountered in flesh and blood.", thinkers: "Jean Baudrillard · John 1:14" } },
  { id: "work-creativity", relatedNodeId: "mamardashvili",
    ka: { title: "ავტოპილოტი vs ცნობიერების ძალისხმევა", challenge: "თუ ყველაფერს მანქანა გააკეთებს, ხომ არ დაგვეზარება თავად აზროვნება?", patristicAnswer: "მერაბ მამარდაშვილი: ადამიანობა მუდმივი „ძალისხმევაა“. ტექნოლოგია ინსტრუმენტია, მაგრამ აზრის დაბადება და პასუხისმგებლობა მხოლოდ ცოცხალ ცნობიერებას შეუძლია.", thinkers: "მერაბ მამარდაშვილი · ჰანა არენდტი" },
    en: { title: "Autopilot vs. Effort of Consciousness", challenge: "When tools automate thinking, we risk outsourcing judgment.", patristicAnswer: "Mamardashvili's 'effort of consciousness' and Arendt's call to 'think what we are doing' keep AI a servant, never a substitute for conscience.", thinkers: "Merab Mamardashvili · Hannah Arendt" } },
];

/** #13 Ethical Dilemmas Cartography (5 Great Themes) */
export const ETHICAL_DILEMMAS_MAP: EthicalDilemmaEntry[] = [
  { id: "slavery", relatedNodeId: "gregory-nyssa",
    ka: { topic: "მონობა და ადამიანის ღირსება", ancientFathers: "IV საუკუნეში წმ. გრიგოლ ნოსელმა საჯაროდ დაგმო მონობა: „ვინ გაყიდის მას, ვინც ღმერთის ხატადაა შექმნილი?“", modernPhilosophy: "ადამიანის უფლებათა საყოველთაო დეკლარაცია და კანტის პრინციპი — ადამიანი ყოველთვის მიზანია და არა საშუალება.", takeaway: "Imago Dei (დაბ. 1:27) გახდა თანამედროვე ადამიანის უფლებების უძველესი ფესვი." },
    en: { topic: "Slavery & Human Dignity", ancientFathers: "In 379 AD, St. Gregory of Nyssa issued history's earliest recorded wholesale condemnation of slavery based on Imago Dei.", modernPhilosophy: "Echoes in Kant's categorical imperative and the Universal Declaration of Human Rights.", takeaway: "Genesis 1:27 laid the moral bedrock for universal human dignity." } },
  { id: "wealth-poverty", relatedNodeId: "chrysostom",
    ka: { topic: "სიმდიდრე და სოციალური უთანასწორობა", ancientFathers: "წმ. ბასილი და ოქროპირი: „ზედმეტი პური შენს კარადაში მშიერს ეკუთვნის“. ბასილიმ პირველი უფასო საავადმყოფო ააშენა.", modernPhilosophy: "სოციალური სოლიდარობა, საჯარო ჯანდაცვა და სამართლიანი ეკონომიკის დებატები.", takeaway: "ქველმოქმედება ქრისტიანობაში მოწყალება კი არა, სამართლიანობის აღდგენაა." },
    en: { topic: "Wealth & Inequality", ancientFathers: "St. Basil & St. Chrysostom: 'The extra coat in your closet belongs to the naked.' Basil founded the first public hospital.", modernPhilosophy: "Modern debates on public healthcare, social safety nets, and fair economics.", takeaway: "Generosity is not optional charity, but justice restored." } },
  { id: "war-peace", relatedNodeId: "augustine",
    ka: { topic: "ომი, თავდაცვა და მშვიდობა", ancientFathers: "ადრეული პაციფიზმი (ტერტულიანე), წმ. ბასილის წუხილი ომზე და ავგუსტინეს „სამართლიანი ომის“ მკაცრი ზღვრები.", modernPhilosophy: "საერთაშორისო ჰუმანიტარული სამართალი და მშვიდობის მშენებლობა.", takeaway: "ძალადობა არასდროს არის სიკეთე — თავდაცვაც კი მხოლოდ სხვათა გადარჩენის უკიდურესი ზომაა." },
    en: { topic: "War, Defense & Peace", ancientFathers: "Early Christian peacemaking, St. Basil's grief over bloodshed, and Augustine's strict limits on force.", modernPhilosophy: "Geneva Conventions and modern international humanitarian law.", takeaway: "Peace is the norm; force is mourned even when tragically necessary to protect the innocent." } },
  { id: "ecology", relatedNodeId: "maximus",
    ka: { topic: "ბუნება და ეკოლოგია", ancientFathers: "წმ. მაქსიმეს „კოსმიური ლიტურგია“ და წმ. ჰილდეგარდის „Viriditas“ — ადამიანი ბუნების მესაკუთრე კი არა, მებაღე და მცველია.", modernPhilosophy: "თანამედროვე ეკოლოგიური ეთიკა და მდგრადი განვითარება.", takeaway: "დაბადება 2:15 („დასამუშავებლად და დასაცავად“) მოგვიწოდებს მზრუნველობისკენ და არა ძარცვისკენ." },
    en: { topic: "Nature & Ecology", ancientFathers: "St. Maximus's 'Cosmic Liturgy' and Hildegard's 'Viriditas' see humanity as creation's caretaker, not exploiter.", modernPhilosophy: "Contemporary environmental ethics and climate stewardship.", takeaway: "Genesis 2:15 calls humanity 'to till and to keep' the earth." } },
  { id: "power-conscience", relatedNodeId: "arendt",
    ka: { topic: "ძალაუფლება და სინდისის თავისუფლება", ancientFathers: "წინასწარმეტყველები მეფეთა წინაშე, წმ. მაქსიმეს უარი იმპერატორზე და წმ. შუშანიკის სიმტკიცე.", modernPhilosophy: "ჰანა არენდტი „ბოროტების ბანალურობაზე“ — როცა ადამიანი წყვეტს დამოუკიდებელ აზროვნებას.", takeaway: "არც ერთი სახელმწიფო არ დგას ადამიანის სინდისზე მაღლა." },
    en: { topic: "Power & Freedom of Conscience", ancientFathers: "Prophets confronting kings, St. Maximus resisting an emperor, St. Shushanik refusing coercion.", modernPhilosophy: "Hannah Arendt on the 'banality of evil' when citizens stop thinking for themselves.", takeaway: "No political power stands above human conscience." } },
];

/** #14 Georgian Literature & Its Biblical Layer (6 Giants) */
export const GEORGIAN_LIT_BIBLE: GeorgianLitEntry[] = [
  { id: "rustaveli-lit", century: "XII–XIII სს.", relatedNodeId: "rustaveli",
    ka: { author: "შოთა რუსთაველი", work: "„ვეფხისტყაოსანი“", biblicalRoot: "ფსევდო-დიონისე („ბრძენი დივნოსი“), ფსალმუნები, ეკლესიასტე და 1 კორინთელთა 13.", quote: "„ბოროტსა სძლია კეთილმან, არსება მისი გრძელია.“" },
    en: { author: "Shota Rustaveli", work: "The Knight in the Panther's Skin", biblicalRoot: "Pseudo-Dionysius ('wise Divnos'), Psalms, Ecclesiastes, and 1 Corinthians 13.", quote: "'Good has conquered evil; its essence is enduring.'" } },
  { id: "guramishvili", century: "XVIII ს.", relatedNodeId: "sulkhan-saba",
    ka: { author: "დავით გურამიშვილი", work: "„დავითიანი“", biblicalRoot: "მეფე დავითის ფსალმუნთა პოეტური გადააზრება და განათლების სიბრძნე (იგავნი).", quote: "„სწავლა სიკვდიმდე შენია, მუდამ შენთანა მყოფელი.“" },
    en: { author: "Davit Guramishvili", work: "Davitiani", biblicalRoot: "Deeply modeled on the Psalms of David and the Book of Proverbs.", quote: "'Learning stays with you until death, a companion forever.'" } },
  { id: "ilia-lit", century: "XIX ს.", relatedNodeId: "ilia-chavchavadze",
    ka: { author: "წმ. ილია მართალი (ჭავჭავაძე)", work: "„განდეგილი“ · პუბლიცისტიკა", biblicalRoot: "სახარებისეული მოყვასის სიყვარული, მოქმედი რწმენა (იაკობის ეპისტოლე) და სოციალური პასუხისმგებლობა.", quote: "„მამული, ენა, სარწმუნოება.“" },
    en: { author: "St. Ilia Chavchavadze", work: "The Hermit & Essays", biblicalRoot: "Gospel solidarity with one's neighbor and active civic faith (Epistle of James).", quote: "'Homeland, Language, Faith.'" } },
  { id: "vazha", century: "XIX–XX სს.", relatedNodeId: "maximus",
    ka: { author: "ვაჟა-ფშაველა", work: "„ალუდა ქეთელაური“ · „სტუმარ-მასპინძელი“", biblicalRoot: "კეთილი სამარიელისა და მტრის ღირსების აღიარების სახარებისეული სიმაღლე + ბუნების კოსმიური სიცოცხლე.", quote: "„დღეს სტუმარია ეგ ჩემი, თუნდ ზღვა ემართოს სისხლისა.“" },
    en: { author: "Vazha-Pshavela", work: "Aluda Ketelauri & Host and Guest", biblicalRoot: "Gospel recognition of the enemy's human dignity and cosmic reverence for nature.", quote: "'Today he is my guest, though an ocean of blood stood between us.'" } },
  { id: "galaktion", century: "XX ს.", relatedNodeId: "song-of-songs",
    ka: { author: "გალაკტიონ ტაბიძე", work: "„ქებათა ქება ნიკორწმინდას“ · „მთაწმინდის მთვარე“", biblicalRoot: "ქებათა ქება, ქართული ტაძრის ქვის ჰიმნოგრაფია და სინათლის სიმბოლიკა.", quote: "„მაქვს მკერდს მიდებული ქნარი, როგორც მინდა...“" },
    en: { author: "Galaktion Tabidze", work: "Song of Songs to Nikortsminda", biblicalRoot: "Directly invokes the biblical Song of Songs and Georgian cathedral relief poetry.", quote: "Turns Nikortsminda's carved stone into lyrical music." } },
  { id: "mamardashvili-lit", century: "XX ს.", relatedNodeId: "mamardashvili",
    ka: { author: "მერაბ მამარდაშვილი", work: "ლექციები პრუსტსა და დეკარტზე", biblicalRoot: "„ცნობიერების ძალისხმევა“, მეტანოია (აზროვნების გამოღვიძება) და სიმართლის ღირსება.", quote: "„სიმართლე სამშობლოზე მაღლა დგას.“" },
    en: { author: "Merab Mamardashvili", work: "Lectures on Consciousness", biblicalRoot: "Reinterprets Metanoia as the wakeful effort of becoming truly human.", quote: "'Truth stands above even partisan loyalty.'" } },
];

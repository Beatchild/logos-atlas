export interface GeorgianRegionHeritage {
  id: string;
  number: string;
  relatedNodeId: string;
  ka: {
    region: string;
    flagshipMonuments: string;
    patronOrThinker: string;
    artAndChant: string;
    highlight: string;
  };
  en: {
    region: string;
    flagshipMonuments: string;
    patronOrThinker: string;
    artAndChant: string;
    highlight: string;
  };
}

export interface BiblicalNumberKey {
  number: string;
  relatedNodeId: string;
  ka: { symbol: string; meaning: string; examples: string };
  en: { symbol: string; meaning: string; examples: string };
}

export interface BiblicalMountainKey {
  id: string;
  elevation: string;
  relatedNodeId: string;
  ka: { name: string; whatHappened: string; meaning: string };
  en: { name: string; whatHappened: string; meaning: string };
}

export interface GeorgianPoetryEntry {
  id: string;
  century: string;
  relatedNodeId: string;
  ka: {
    author: string;
    work: string;
    excerpt: string;
    modernMeaning: string;
  };
  en: {
    author: string;
    work: string;
    excerpt: string;
    modernMeaning: string;
  };
}

/** 1. Spiritual Map of 10 Georgian Regions */
export const GEORGIAN_10_REGIONS: GeorgianRegionHeritage[] = [
  {
    id: "kartli",
    number: "01",
    relatedNodeId: "st-nino",
    ka: {
      region: "ქართლი",
      flagshipMonuments: "სვეტიცხოველი, მცხეთის ჯვარი, სამთავისი, ატენის სიონი, ყინწვისი",
      patronOrThinker: "წმ. ნინო, მეფე მირიანი, იოანე ზედაზნელი",
      artAndChant: "სვეტიცხოვლისა და ქართლ-კახური გალობის კლასიკური სკოლა",
      highlight: "საქართველოს გაქრისტიანების აკვანი და კვართის საცავი.",
    },
    en: {
      region: "Kartli",
      flagshipMonuments: "Svetitskhoveli, Jvari, Samtavisi, Ateni Sioni, Kintsvisi",
      patronOrThinker: "St. Nino, King Mirian, St. Ioane Zedazneli",
      artAndChant: "Classical Svetitskhoveli & East Georgian polyphonic chant",
      highlight: "Cradle of Georgian Christianity and home of the Kintsvisi Archangel.",
    },
  },
  {
    id: "kakheti",
    number: "02",
    relatedNodeId: "arsen-ikaltoeli",
    ka: {
      region: "კახეთი",
      flagshipMonuments: "ალავერდი, იყალთო, დავით გარეჯი, გრემი, ბოდბე, ნეკრესი",
      patronOrThinker: "წმ. დავით გარეჯელი, წმ. იოსებ ალავერდელი, არსენ იყალთოელი",
      artAndChant: "დავით გარეჯის ფრესკული სკოლა და ალავერდის ვაზის ტრადიცია",
      highlight: "უდაბნოს მონასტრები, იყალთოს აკადემია და ბოდბის წმ. ნინოს სავანე.",
    },
    en: {
      region: "Kakheti",
      flagshipMonuments: "Alaverdi, Ikalto, Davit Gareja, Gremi, Bodbe, Nekresi",
      patronOrThinker: "St. Davit Garejeli, St. Ioseb Alaverdeli, Arsen Ikaltoeli",
      artAndChant: "Davit Gareja desert fresco school & monastic viticulture",
      highlight: "Desert monasteries, Ikalto Academy, and St. Nino's shrine at Bodbe.",
    },
  },
  {
    id: "imereti",
    number: "03",
    relatedNodeId: "petritsi",
    ka: {
      region: "იმერეთი",
      flagshipMonuments: "გელათი, ბაგრატის ტაძარი, მოწამეთა, უბისა, კაცხის სვეტი",
      patronOrThinker: "დავით აღმაშენებელი, იოანე პეტრიწი, წმ. დავით და კონსტანტინე",
      artAndChant: "გელათის აკადემიის საგალობელთა და მოზაიკის სკოლა",
      highlight: "„ახალი ათენი“ — შუა საუკუნეების საქართველოს უმაღლესი ფილოსოფიური ცენტრი.",
    },
    en: {
      region: "Imereti",
      flagshipMonuments: "Gelati, Bagrati, Motsameta, Ubisi, Katskhi Pillar",
      patronOrThinker: "King David IV, Ioane Petritsi, Sts. David & Constantine",
      artAndChant: "Gelati Academy polyphonic school & 12th c. apse mosaic",
      highlight: "'The New Athens'—medieval Georgia's premier philosophical university.",
    },
  },
  {
    id: "samtskhe-javakheti",
    number: "04",
    relatedNodeId: "rustaveli",
    ka: {
      region: "სამცხე-ჯავახეთი",
      flagshipMonuments: "ვარძია, საფარა, ზარზმა, კუმურდო, ჭულე",
      patronOrThinker: "მეფე თამარი, სერაპიონ ზარზმელი, შოთა რუსთაველი",
      artAndChant: "საფარისა და ზარზმის XIV საუკუნის მაღალმხატვრული ფრესკები",
      highlight: "კლდეში ნაკვეთი ქალაქი ვარძია და სამხრეთ საქართველოს უძველესი კერები.",
    },
    en: {
      region: "Samtskhe-Javakheti",
      flagshipMonuments: "Vardzia, Sapara, Zarzma, Kumurdo, Chule",
      patronOrThinker: "Queen Tamar, St. Serapion of Zarzma, Shota Rustaveli",
      artAndChant: "14th-century Sapara & Zarzma mural schools",
      highlight: "The rock-hewn monastic city of Vardzia and southern cathedral gems.",
    },
  },
  {
    id: "racha",
    number: "05",
    relatedNodeId: "giorgi-mtatsmindeli",
    ka: {
      region: "რაჭა",
      flagshipMonuments: "ნიკორწმინდა (1010–1014), ბარაკონი, მრავალძალი",
      patronOrThinker: "ბაგრატ III და XI საუკუნის ქართველი ქვისმთლელი ოსტატები",
      artAndChant: "ქართული ქვის ჩუქურთმის უმაღლესი მწვერვალი (ნიკორწმინდა)",
      highlight: "ნიკორწმინდის ფასადები ქვაში მოთხრობილი ფერისცვალებისა და მეორედ მოსვლის წიგნია.",
    },
    en: {
      region: "Racha",
      flagshipMonuments: "Nikortsminda (1010–1014), Barakoni, Mravaldzali",
      patronOrThinker: "King Bagrat III & 11th-century master stone sculptors",
      artAndChant: "Pinnacle of Georgian stone relief carving at Nikortsminda",
      highlight: "Nikortsminda's facades narrate the Transfiguration directly in carved stone.",
    },
  },
  {
    id: "svaneti",
    number: "06",
    relatedNodeId: "ioane-zosime",
    ka: {
      region: "სვანეთი",
      flagshipMonuments: "ლაღამი, კალას წმ. კვირიკე (ლაგურკა), უშგულის ლამარია, ადიში",
      patronOrThinker: "მხატვარი თევდორე (XI–XII სს.), ადიშის ოთხთავის მცველები",
      artAndChant: "897 წლის ადიშის ოთხთავი და უნიკალური ჭედური ხატების საცავი",
      highlight: "საქართველოს „სამუზეუმო საგანძური“ — მთებმა საუკუნეების მანძილზე დაიცვა ხელნაწერები და ხატები.",
    },
    en: {
      region: "Svaneti",
      flagshipMonuments: "Laghami, Lagurka (Kala), Ushguli Lamaria, Adishi",
      patronOrThinker: "Royal painter Tevdore (11th–12th c.), guardians of the Adishi Gospels",
      artAndChant: "897 AD Adishi Four Gospels & alpine repoussé icon treasury",
      highlight: "Georgia's mountain vault—preserving medieval icons and codices intact for a millennium.",
    },
  },
  {
    id: "samegrelo",
    number: "07",
    relatedNodeId: "st-nino",
    ka: {
      region: "სამეგრელო",
      flagshipMonuments: "მარტვილის მონასტერი, ცაიში, ხობის მონასტერი, წალენჯიხა",
      patronOrThinker: "წმ. გიორგი ჭყონდიდელი (დავით აღმაშენებლის აღმზრდელი)",
      artAndChant: "წალენჯიხის პალეოლოგოსური ფრესკები და მარტვილის მინანქრები",
      highlight: "ჭყონდიდის საეპისკოპოსო — ქართული დიპლომატიისა და განათლების ბურჯი.",
    },
    en: {
      region: "Samegrelo",
      flagshipMonuments: "Martvili, Tsaishi, Khobi, Tsalenjikha",
      patronOrThinker: "St. Giorgi Chkondideli (mentor of King David IV)",
      artAndChant: "Tsalenjikha Palaeologan frescoes & Martvili cloisonné enamels",
      highlight: "Seat of Chkondidi—pillar of medieval Georgian statesmanship and education.",
    },
  },
  {
    id: "guria",
    number: "08",
    relatedNodeId: "giorgi-mtatsmindeli",
    ka: {
      region: "გურია",
      flagshipMonuments: "შემოქმედის მონასტერი, ჯუმათი, ლიხაური, აჭი",
      patronOrThinker: "შემოქმედელი მგალობლები და დასავლეთ საქართველოს ოსტატები",
      artAndChant: "შემოქმედის უნიკალური პოლიფონიური გალობის სკოლა (კრიმანჭული და საგალობელი)",
      highlight: "ქართული საეკლესიო მრავალხმიანობის ერთ-ერთი უმდიდრესი კერა.",
    },
    en: {
      region: "Guria",
      flagshipMonuments: "Shemokmedi, Jumati, Likhauri, Achi",
      patronOrThinker: "Master chanters of Shemokmedi Monastery",
      artAndChant: "Shemokmedi polyphonic chant school—intricate West Georgian harmonies",
      highlight: "One of the richest surviving centers of Georgian sacred polyphony.",
    },
  },
  {
    id: "adjara",
    number: "09",
    relatedNodeId: "paul-athens",
    ka: {
      region: "აჭარა",
      flagshipMonuments: "სხალთის ტაძარი (XIII ს.), პეტრას ციხე-ბაზილიკა, გონიო",
      patronOrThinker: "წმ. ანდრია პირველწოდებული და წმ. მატათა მოციქული (გონიო)",
      artAndChant: "სხალთის XIII–XIV საუკუნის ფრესკული მხატვრობა",
      highlight: "საქართველოში ქრისტიანობის პირველი მოციქულებრივი კარიბჭე (I საუკუნე).",
    },
    en: {
      region: "Adjara",
      flagshipMonuments: "Skhalta Cathedral (13th c.), Petra Basilica, Gonio",
      patronOrThinker: "Apostles St. Andrew & St. Matthias (traditionally buried at Gonio)",
      artAndChant: "13th–14th c. Skhalta wall paintings",
      highlight: "First apostolic gateway of Christianity into Georgia in the 1st century.",
    },
  },
  {
    id: "tao-klarjeti",
    number: "10",
    relatedNodeId: "grigol-khandzteli",
    ka: {
      region: "ტაო-კლარჯეთი",
      flagshipMonuments: "ოშკი, ხანძთა, იშხანი, ხახული, შატბერდი, ოპიზა, ბანა",
      patronOrThinker: "წმ. გრიგოლ ხანძთელი, გიორგი მერჩულე, ბექა და ბეშქენ ოპიზრები",
      artAndChant: "შატბერდის კრებული, ხახულის კარედი და ოპიზის ოქრომჭედლობა",
      highlight: "„საქართველოს სინა“ — VIII–X საუკუნეების სამონასტრო და საგანმანათლებლო აღორძინება.",
    },
    en: {
      region: "Tao-Klarjeti",
      flagshipMonuments: "Oshki, Khandzta, Ishkhani, Khakhuli, Shatberdi, Opiza, Bana",
      patronOrThinker: "St. Grigol Khandzteli, Giorgi Merchule, Beka & Beshken Opizari",
      artAndChant: "Shatberdi Codex, Khakhuli Triptych & Opiza metalwork",
      highlight: "'Georgia's Sinai'—the 8th–10th century monastic and literary renaissance.",
    },
  },
];

/** 2A. Six Symbolic Numbers of the Bible */
export const BIBLICAL_SACRED_NUMBERS: BiblicalNumberKey[] = [
  {
    number: "3",
    relatedNodeId: "nicaea-325",
    ka: {
      symbol: "სისავსე და ერთობა",
      meaning: "წმინდა სამება, მესამე დღის აღდგომა, რწმენა–იმედი–სიყვარული.",
      examples: "იონა 3 დღე ვეშაპში; აღდგომა მე-3 დღეს; წმინდაო, წმინდაო, წმინდაო (ეს. 6).",
    },
    en: {
      symbol: "Wholeness & Unity",
      meaning: "The Holy Trinity, Resurrection on the third day, Faith–Hope–Love.",
      examples: "Jonah's 3 days; Christ rising on the 3rd day; 'Holy, Holy, Holy' (Isa 6).",
    },
  },
  {
    number: "7",
    relatedNodeId: "gen-1",
    ka: {
      symbol: "შესაქმის სრულყოფილება",
      meaning: "შვიდი დღე შესაქმისა, შვიდი საიდუმლო, შვიდი მსოფლიო კრება — „დასრულებული ჰარმონია“.",
      examples: "შესაქმის 7 დღე; მამაო ჩვენოს 7 თხოვნა; იოანეს 7 სასწაული.",
    },
    en: {
      symbol: "Perfection of Creation",
      meaning: "Seven days of creation, seven sacraments, seven councils—complete harmony.",
      examples: "7 days of Genesis; 7 petitions of the Lord's Prayer; 7 signs of John.",
    },
  },
  {
    number: "12",
    relatedNodeId: "exodus",
    ka: {
      symbol: "ერისა და კაცობრიობის ერთობა",
      meaning: "ისრაელის 12 ტომი და 12 მოციქული — მთელი ხალხის მოწვევა ერთ სუფრასთან.",
      examples: "12 მოციქული; ახალი იერუსალიმის 12 კარიბჭე (გამოცხ. 21).",
    },
    en: {
      symbol: "People of God",
      meaning: "12 tribes of Israel and 12 Apostles—all humanity gathered at one table.",
      examples: "12 Apostles; 12 gates of the New Jerusalem (Rev 21).",
    },
  },
  {
    number: "40",
    relatedNodeId: "evagrius",
    ka: {
      symbol: "გამოცდა და მომზადება",
      meaning: "არა უბრალოდ არითმეტიკა, არამედ საკმარისი დრო გულის შესაცვლელად და ახალი ცხოვრების დასაწყებად.",
      examples: "40 დღე წყალდიდობა; 40 წელი უდაბნოში; 40 დღე დიდი მარხვა.",
    },
    en: {
      symbol: "Testing & Preparation",
      meaning: "The full season needed for transformation before entering a new chapter.",
      examples: "40 days of the Flood; 40 years in Sinai; 40 days of Great Lent.",
    },
  },
  {
    number: "70",
    relatedNodeId: "septuagint",
    ka: {
      symbol: "მსოფლიოს ყველა ერი",
      meaning: "ძველ ბიბლიურ გეოგრაფიაში დედამიწის 70 ხალხი — სიმბოლო იმისა, რომ სიკეთე ყველა ერისთვისაა.",
      examples: "70 მთარგმნელი (სეპტუაგინტა); იესოს მიერ გაგზავნილი 70 მოწაფე; „სამოცდაათგზის შვიდჯერ“ პატიება.",
    },
    en: {
      symbol: "All Nations of Earth",
      meaning: "In Genesis 10, 70 nations represent all humanity—universal outreach.",
      examples: "70 translators of the Septuagint; 70 disciples sent out; forgiving '70 × 7'.",
    },
  },
  {
    number: "1000",
    relatedNodeId: "revelation",
    ka: {
      symbol: "დროის სისავსე და მარადისობა",
      meaning: "ძველ ენაში „ათასი“ ნიშნავს უზარმაზარ, დაუთვლელ სიდიდეს და არა კალენდარულ მექანიკას.",
      examples: "„ათასი წელი შენს თვალში, ვითარცა ერთი დღე“ (ფს. 89 / 2 პეტ. 3:8).",
    },
    en: {
      symbol: "Fullness of Time",
      meaning: "In ancient idiom, 'a thousand' signifies vastness and eternity, not a literal stopwatch.",
      examples: "'A thousand years in your sight are like a single day' (Ps 90 / 2 Pet 3:8).",
    },
  },
];

/** 2B. Eight Sacred Mountains & Waters of Scripture */
export const BIBLICAL_SACRED_MOUNTAINS: BiblicalMountainKey[] = [
  {
    id: "ararat",
    elevation: "5,137 მ",
    relatedNodeId: "gen-1",
    ka: { name: "არარატის მთა", whatHappened: "წყალდიდობის შემდეგ ნოეს კიდობანი აქ გაჩერდა და ცისარტყელის აღთქმა დაიდო.", meaning: "კაცობრიობის ახალი დასაწყისი და მშვიდობის ნიშანი." },
    en: { name: "Mount Ararat", whatHappened: "Noah's ark came to rest here after the Flood, sealed by the rainbow covenant.", meaning: "A fresh start for humanity and a promise of peace." },
  },
  {
    id: "sinai",
    elevation: "2,285 მ",
    relatedNodeId: "exodus",
    ka: { name: "სინას მთა", whatHappened: "მოსემ იხილა შეუწველი მაყვლოვანი და მიიღო 10 მცნება; საუკუნეების შემდეგ აქ ქართველი ბერები მოღვაწეობდნენ.", meaning: "თავისუფლებისა და ზნეობრივი კანონის დაბადება." },
    en: { name: "Mount Sinai", whatHappened: "Moses met the Burning Bush and received the Ten Commandments; later a vital Georgian monastic hub.", meaning: "Birth of moral law and freedom." },
  },
  {
    id: "carmel",
    elevation: "546 მ",
    relatedNodeId: "amos",
    ka: { name: "ქარმელის მთა", whatHappened: "ილია წინასწარმეტყველმა ცრუ კერპებსა და ცოცხალ ღმერთს შორის არჩევანი დააყენა.", meaning: "გამბედაობა, რომ არ იცხოვრო ორმაგი სტანდარტით." },
    en: { name: "Mount Carmel", whatHappened: "Elijah challenged the people to choose courageously between idols and living truth.", meaning: "Refusing to live a divided, double-minded life." },
  },
  {
    id: "zion",
    elevation: "765 მ",
    relatedNodeId: "ps-110",
    ka: { name: "სიონის მთა (იერუსალიმი)", whatHappened: "დავითის ქალაქი, სოლომონის ტაძარი, საიდუმლო სერობა და სულთმოფენობა.", meaning: "წმინდა ქალაქი — ადამიანთა და ღმერთის შეხვედრის ადგილი." },
    en: { name: "Mount Zion (Jerusalem)", whatHappened: "City of David, Last Supper, and Pentecost.", meaning: "The meeting place of heaven, earth, and all peoples." },
  },
  {
    id: "beatitudes",
    elevation: "125 მ",
    relatedNodeId: "matthew-sermon",
    ka: { name: "ნეტარებათა მთა (გალილეა)", whatHappened: "იესომ წარმოთქვა მთაზე ქადაგება: „ნეტარ არიან მშვიდობისმყოფელნი...“", meaning: "სახარების ეთიკური კონსტიტუცია." },
    en: { name: "Mount of Beatitudes", whatHappened: "Jesus delivered the Sermon on the Mount overlooking the Sea of Galilee.", meaning: "The ethical constitution of the Gospel." },
  },
  {
    id: "tabor",
    elevation: "575 მ",
    relatedNodeId: "palamas",
    ka: { name: "თაბორის მთა", whatHappened: "ქრისტეს ფერისცვალება მოწაფეების წინაშე — შეუქმნელი ნათლის გაბრწყინება.", meaning: "ადამიანისა და მატერიალური სამყაროს ფერისცვალების დაპირება." },
    en: { name: "Mount Tabor", whatHappened: "The Transfiguration of Christ in radiant, uncreated light.", meaning: "Promise of the transfiguration of humanity and creation." },
  },
  {
    id: "olives",
    elevation: "826 მ",
    relatedNodeId: "luke",
    ka: { name: "ზეთისხილის მთა და გეთსიმანია", whatHappened: "იესოს ღამის ლოცვა, იერუსალიმზე გლოვა და ამაღლება.", meaning: "გულწრფელი ლოცვა ყველაზე მძიმე ღამეში." },
    en: { name: "Mount of Olives & Gethsemane", whatHappened: "Jesus's night of prayer before the Cross and his Ascension.", meaning: "Honest surrender in life's darkest hour." },
  },
  {
    id: "jordan",
    elevation: "−400 მ",
    relatedNodeId: "john-1",
    ka: { name: "მდინარე იორდანე", whatHappened: "დედამიწის ყველაზე დაბალ წერტილში იესო მოინათლა იოანე ნათლისმცემლისგან.", meaning: "ღმერთი ეშვება ყველაზე დაბალ სიღრმეში, რათა ყველა ადამიანს მისწვდეს." },
    en: { name: "River Jordan", whatHappened: "At the lowest dry point on Earth, Jesus was baptized by John.", meaning: "Grace descends to the lowest depth so no one is out of reach." },
  },
];

/** 3. Anthology of Georgian Spiritual Poetry & Literature (10th–19th c.) */
export const GEORGIAN_SPIRITUAL_POETRY: GeorgianPoetryEntry[] = [
  {
    id: "modrekili",
    century: "X ს. (978–988)",
    relatedNodeId: "grigol-khandzteli",
    ka: {
      author: "წმ. მიქაელ მოდრეკილი",
      work: "„იადგარი“ (შატბერდის მონასტერი)",
      excerpt: "„ნათელო დაუვალო, განმანათლებელო სულთა ჩუენთაო, მოგუეც მშჳდობაჲ შენი.“",
      modernMeaning: "მსოფლიოში ერთ-ერთი უძველესი სანოტო ნიშნებით (ნევმებით) გაფორმებული ჰიმნოგრაფიული კრებული — ქართული პოეზიისა და მუსიკის ერთიანობა.",
    },
    en: {
      author: "St. Mikael Modrekili",
      work: "Iadgari (Shatberdi Monastery)",
      excerpt: "'O Unsetting Light, illuminator of our souls, grant us your peace.'",
      modernMeaning: "One of the earliest surviving music-notated hymnals in Christendom, uniting Georgian verse and sacred melody.",
    },
  },
  {
    id: "minchkhi",
    century: "X ს.",
    relatedNodeId: "ioane-zosime",
    ka: {
      author: "იოანე მინჩხი",
      work: "დიდმარხვის საგალობლები",
      excerpt: "„აღდეგ, სულო ჩემო, რაჲსა გძინავს? აღსასრული მოახლოებულ არს.“",
      modernMeaning: "შინაგანი გამოფხიზლების პოეზია — ადამიანის გულის გაღვიძება გულგრილობისგან.",
    },
    en: {
      author: "Ioane Minchkhi",
      work: "Lenten Hymns",
      excerpt: "'Awake, my soul, why do you sleep? The time of renewal draws near.'",
      modernMeaning: "Poetry of inner awakening—rousing the human heart from numbness and routine.",
    },
  },
  {
    id: "david-hymns",
    century: "XII ს. (1120-იანი წწ.)",
    relatedNodeId: "arsen-ikaltoeli",
    ka: {
      author: "წმ. მეფე დავით IV აღმაშენებელი",
      work: "„გალობანი სინანულისანი“",
      excerpt: "„რომელმან წყალნი შეკრიბენ... და არცა ერთი დატევე წყალობისაგან შენისა.“",
      modernMeaning: "გამარჯვებული მეფე დიდგორიდან მობრუნებული საკუთარ სისუსტეზე წერს — ძალაუფლების უკიდურესი თავმდაბლობა.",
    },
    en: {
      author: "King David IV the Builder",
      work: "Hymns of Repentance",
      excerpt: "'You who gathered the waters... and left not a single soul outside your mercy.'",
      modernMeaning: "A triumphant king writing with radical humility—placing conscience above imperial pride.",
    },
  },
  {
    id: "rustaveli-poetry",
    century: "XII ს.",
    relatedNodeId: "rustaveli",
    ka: {
      author: "შოთა რუსთაველი",
      work: "„ვეფხისტყაოსანი“",
      excerpt: "„ბოროტსა სძლია კეთილმან, არსება მისი გრძელია.“",
      modernMeaning: "დიონისე არეოპაგელისა და გელათის ფილოსოფიის პოეტური ფორმულა: ბოროტებას არსება არ აქვს, მხოლოდ სიკეთეა მარადიული.",
    },
    en: {
      author: "Shota Rustaveli",
      work: "The Knight in the Panther's Skin",
      excerpt: "'Good has conquered evil; its essence is enduring.'",
      modernMeaning: "Dionysian and Gelati philosophy in immortal Georgian verse: evil is temporary, only goodness endures.",
    },
  },
  {
    id: "sulkhan-saba-fables",
    century: "XVII–XVIII სს.",
    relatedNodeId: "sulkhan-saba",
    ka: {
      author: "სულხან-საბა ორბელიანი",
      work: "„სიბრძნე სიცრუისა“",
      excerpt: "„მეფესა თვითონ უნდა ჰქონდეს სიბრძნე და მოწყალება, რათა ქვეყანა აშენოს.“",
      modernMeaning: "იგავების ენით გადმოცემული ქრისტიანული პედაგოგიკა და განმანათლებლობა — ბავშვებისთვისაც და სახელმწიფო მოღვაწეებისთვისაც.",
    },
    en: {
      author: "Sulkhan-Saba Orbeliani",
      work: "The Book of Wisdom and Lies",
      excerpt: "'Wisdom and mercy together build a nation.'",
      modernMeaning: "Christian pedagogy told through witty Georgian fables for both children and statesmen.",
    },
  },
  {
    id: "guramishvili",
    century: "XVIII ს. (1787)",
    relatedNodeId: "sulkhan-saba",
    ka: {
      author: "დავით გურამიშვილი",
      work: "„დავითიანი“ (სწავლა მოსწავლეთა)",
      excerpt: "„სწავლა სიბერემდეო, — უთქვამთ ბრძენთა ძველთაგან.“",
      modernMeaning: "უცხოობაში მყოფი პოეტის აღსარება, სადაც ბიბლიური ფსალმუნი, ქართული ტკივილი და განათლების სიყვარული ერთიანდება.",
    },
    en: {
      author: "Davit Guramishvili",
      work: "Davitiani",
      excerpt: "'Seek learning until old age—so the wise of old have taught.'",
      modernMeaning: "An exiled poet's confession weaving biblical psalms with love of learning and homeland.",
    },
  },
  {
    id: "vazha-pshavela",
    century: "XIX–XX სს.",
    relatedNodeId: "ilia-chavchavadze",
    ka: {
      author: "ვაჟა-ფშაველა",
      work: "„ალუდა ქეთელაური“ · „სტუმარ-მასპინძელი“",
      excerpt: "„დღეს სტუმარია ეგ ჩემი, თუნდ ზღვა ემართოს სისხლისა.“",
      modernMeaning: "სახარებისეული მოყვასისა და სტუმართმოყვარეობის უმაღლესი მხატვრული გამოხატულება: ადამიანის ღირსება ტომობრივ მტრობაზე მაღლა დგას.",
    },
    en: {
      author: "Vazha-Pshavela",
      work: "Aluda Ketelauri & Host and Guest",
      excerpt: "'Today he is my guest, though an ocean of blood stood between us.'",
      modernMeaning: "Gospel hospitality and enemy-love expressed at the summit of Georgian mountain epic.",
    },
  },
];

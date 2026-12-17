export interface BiblicalGenreGuide {
  id: string;
  number: string;
  examples: string;
  relatedNodeId: string;
  ka: {
    name: string;
    commonMistake: string;
    readingKey: string;
    sampleInsight: string;
  };
  en: {
    name: string;
    commonMistake: string;
    readingKey: string;
    sampleInsight: string;
  };
}

export interface SacredArchitectureStyle {
  id: string;
  era: string;
  signature: string;
  relatedNodeId: string;
  ka: {
    name: string;
    howToSpot: string;
    theologyInStone: string;
    examples: string;
  };
  en: {
    name: string;
    howToSpot: string;
    theologyInStone: string;
    examples: string;
  };
}

export interface GeorgianStatecraftFigure {
  id: string;
  years: string;
  relatedNodeId: string;
  ka: {
    name: string;
    title: string;
    legacy: string;
    ethicalBreakthrough: string;
  };
  en: {
    name: string;
    title: string;
    legacy: string;
    ethicalBreakthrough: string;
  };
}

/** 1. How to Read the 8 Literary Genres of the Bible */
export const BIBLICAL_GENRES_GUIDE: BiblicalGenreGuide[] = [
  {
    id: "narrative",
    number: "01",
    examples: "შესაქმე · მეფეთა · საქმე მოციქულთა",
    relatedNodeId: "gen-1",
    ka: {
      name: "ისტორიული თხრობა",
      commonMistake: "ფიქრი, რომ ბიბლიური პერსონაჟის ყველა საქციელი მისაბაძი მაგალითია.",
      readingKey: "ბიბლია ადამიანებს შელამაზების გარეშე აღწერს — დააკვირდი შედეგს და არა მხოლოდ მოქმედებას.",
      sampleInsight: "მეფე დავითის შეცდომები დაუფარავადაა აღწერილი, რათა გამოჩნდეს: ღმერთი იდეალურებს კი არა, გულწრფელ მონანულებს ეხმარება.",
    },
    en: {
      name: "Historical Narrative",
      commonMistake: "Assuming everything a biblical character does is being endorsed as a moral model.",
      readingKey: "Scripture describes human flaws without airbrushing—watch the consequences, not just the action.",
      sampleInsight: "King David's failures are recorded openly to show that integrity begins with honest repentance, not perfection.",
    },
  },
  {
    id: "poetry",
    number: "02",
    examples: "ფსალმუნნი · ქებათა ქება",
    relatedNodeId: "song-of-songs",
    ka: {
      name: "პოეზია და ჰიმნოგრაფია",
      commonMistake: "პოეტური მეტაფორების სიტყვასიტყვით, სამეცნიერო ანგარიშივით წაკითხვა.",
      readingKey: "ებრაული პოეზია აზრის გამეორებაზე (პარალელიზმზე) დგას — ერთი ფრაზა მეორეს აძლიერებს და ემოციურ სიმართლეს გადმოსცემს.",
      sampleInsight: "როცა ფსალმუნი ამბობს „მთები სიხარულით ტაშს შემოჰკრავენ“, ეს სამყაროს ცოცხალი სილამაზის პოეტური განცდაა.",
    },
    en: {
      name: "Poetry & Hymnody",
      commonMistake: "Reading vivid poetic metaphors as literal scientific journalism.",
      readingKey: "Hebrew poetry rhymes ideas (parallelism) rather than sounds—feel the emotional and spiritual weight.",
      sampleInsight: "When Psalms say 'the rivers clap their hands,' they express the living joy of creation, not literal anatomy.",
    },
  },
  {
    id: "wisdom",
    number: "03",
    examples: "იგავნი · ეკლესიასტე · იობი",
    relatedNodeId: "job",
    ka: {
      name: "სიბრძნის ლიტერატურა",
      commonMistake: "იგავების წაკითხვა ისე, თითქოს ისინი 100%-იანი მექანიკური ფორმულები იყოს.",
      readingKey: "იგავნი გვაძლევს ცხოვრების საერთო წესს, ხოლო იობი და ეკლესიასტე — მის რთულ გამონაკლისებს. სამივე ერთად უნდა წაიკითხო.",
      sampleInsight: "იგავნი ამბობს: „შრომა ნაყოფს იძლევა“; იობი ამატებს: „მაგრამ ზოგჯერ მართალიც უმიზეზოდ იტანჯება“.",
    },
    en: {
      name: "Wisdom Literature",
      commonMistake: "Treating Proverbs as mechanical guarantees rather than general life wisdom.",
      readingKey: "Read Proverbs (general patterns) alongside Job and Ecclesiastes (life's hard exceptions) as one dialogue.",
      sampleInsight: "Proverbs teaches that diligence tends toward flourishing; Job reminds us that innocent suffering still exists.",
    },
  },
  {
    id: "prophecy",
    number: "04",
    examples: "ესაია · ამოსი · იერემია",
    relatedNodeId: "amos",
    ka: {
      name: "წინასწარმეტყველება",
      commonMistake: "წინასწარმეტყველის აღქმა მხოლოდ მომავლის მკითხავად.",
      readingKey: "ბიბლიური წინასწარმეტყველი უპირველესად სინდისის ხმაა აწმყოში — იგი ამხელს უსამართლობას, კორუფციასა და ღარიბთა ჩაგვრას.",
      sampleInsight: "ამოსი პირდაპირ ეუბნება მმართველებს: „სამართალი წყალივით იდინოს“ — სწორედ ესაა წინასწარმეტყველების გული.",
    },
    en: {
      name: "Prophecy",
      commonMistake: "Reducing prophets to fortune-tellers predicting distant dates.",
      readingKey: "Biblical prophets are primarily truth-tellers in the present—confronting injustice, hypocrisy, and oppression.",
      sampleInsight: "Amos cries, 'Let justice roll down like waters'—ethical conscience is the heartbeat of prophecy.",
    },
  },
  {
    id: "gospel",
    number: "05",
    examples: "მათე · მარკოზი · ლუკა · იოანე",
    relatedNodeId: "luke",
    ka: {
      name: "სახარება (ევანგელიე)",
      commonMistake: "ოთხი სახარების აღქმა ერთმანეთის მექანიკურ ასლად.",
      readingKey: "ოთხი მახარებელი ერთსა და იმავე პიროვნებას ოთხი სხვადასხვა კუთხიდან ხატავს — როგორც ოთხი მხატვარი ერთ პორტრეტს.",
      sampleInsight: "მარკოზი სწრაფი და დრამატულია, ლუკა — თანამგრძნობი და ისტორიული, იოანე — ღრმად ფილოსოფიური.",
    },
    en: {
      name: "Gospel (Euangelion)",
      commonMistake: "Expecting the four Gospels to read like identical modern police reports.",
      readingKey: "Four witnesses paint the same living person from four angles—each highlighting distinct facets of Jesus.",
      sampleInsight: "Mark is urgent and vivid; Luke highlights compassion and outsiders; John contemplates cosmic depth.",
    },
  },
  {
    id: "parable",
    number: "06",
    examples: "კეთილი სამარიელი · უძღები შვილი",
    relatedNodeId: "matthew-sermon",
    ka: {
      name: "იგავი (Parable)",
      commonMistake: "იგავის ყველა წვრილმანი დეტალის გადატვირთვა ხელოვნური ალეგორიებით.",
      readingKey: "იპოვე ერთი მთავარი მოულოდნელი შებრუნება და ჰკითხე თავს: „ამ ამბავში რომელი პერსონაჟი ვარ მე?“",
      sampleInsight: "უძღები შვილის იგავში მთავარი შოკი მამის სირბილია — ძველ აღმოსავლეთში უხუცესი კაცი არასდროს დარბოდა.",
    },
    en: {
      name: "Parable",
      commonMistake: "Forcing every minor prop in a parable to carry a secret allegorical code.",
      readingKey: "Find the single surprising twist and ask: 'Which character in this mirror am I right now?'",
      sampleInsight: "In the Prodigal Son, the cultural shock is the dignified father running down the road to embrace his child.",
    },
  },
  {
    id: "epistle",
    number: "07",
    examples: "რომაელთა · 1 კორინთელთა · იაკობი",
    relatedNodeId: "corinthians-13",
    ka: {
      name: "ეპისტოლე (წერილი)",
      commonMistake: "ერთი წინადადების ამოგლეჯა კონტექსტისა და ადრესატის გაუთვალისწინებლად.",
      readingKey: "ეს რეალური წერილებია კონკრეტული ქალაქებისთვის (კორინთო, რომი, ფილიპე) — ყოველთვის იკითხე, რა კითხვას პასუხობს ავტორი.",
      sampleInsight: "1 კორინთელთა მე-13 თავი (სიყვარულის ჰიმნი) დაიწერა არა ქორწილისთვის, არამედ ერთმანეთთან მოკამათე თემის შესარიგებლად.",
    },
    en: {
      name: "Epistle (Letter)",
      commonMistake: "Pulling a single sentence out of context without noticing who it was written to.",
      readingKey: "These are real letters addressing real community crises—always ask what question the author is answering.",
      sampleInsight: "1 Corinthians 13 (the hymn of love) was written not for weddings, but to heal a fractured, arguing church.",
    },
  },
  {
    id: "apocalyptic",
    number: "08",
    examples: "დანიელი · იოანეს გამოცხადება",
    relatedNodeId: "revelation",
    ka: {
      name: "აპოკალიფსური ლიტერატურა",
      commonMistake: "სიმბოლური ხილვების (მხეცები, რიცხვები) შიშის მომგვრელ ჰორორად ან კალენდრად წაკითხვა.",
      readingKey: "„აპოკალიფსისი“ ბერძნულად ნიშნავს „ფარდის გადაწევას“ — ეს არის დევნის დროს დაწერილი იმედის წიგნი: ბოროტება დროებითია.",
      sampleInsight: "გამოცხადება სრულდება არა განადგურებით, არამედ განახლებული ქალაქით, სადაც „ყოველ ცრემლს მოსწმენდს“.",
    },
    en: {
      name: "Apocalyptic Literature",
      commonMistake: "Reading symbolic visions and numbers as a fear-driven doomsday timetable.",
      readingKey: "Apokalypsis means 'unveiling'—written in symbolic code to give hope under persecution that tyranny is temporary.",
      sampleInsight: "Revelation ends not in annihilation, but in a healed city where 'every tear is wiped away.'",
    },
  },
];

/** 2. Six Great Sacred Architecture Styles Compared */
export const SACRED_ARCHITECTURE_STYLES: SacredArchitectureStyle[] = [
  {
    id: "basilica",
    era: "IV–VI სს.",
    signature: "გრძელი ნავი · სვეტების რიგი",
    relatedNodeId: "st-nino",
    ka: {
      name: "ადრექრისტიანული ბაზილიკა",
      howToSpot: "მართკუთხა გრძელი დარბაზი, სამი ნავი და აღმოსავლეთით ნახევარწრიული აფსიდა — გუმბათის გარეშე.",
      theologyInStone: "ტაძარი როგორც „ხომალდი“ (ნავი), რომელიც მორწმუნეებს მშვიდად მიაცილებს აღმოსავლეთისკენ — ამომავალი სინათლისკენ.",
      examples: "ბოლნისის სიონი (478–493), ურბნისი, ანჩისხატი, რომის სანტა-საბინა.",
    },
    en: {
      name: "Early Christian Basilica",
      howToSpot: "Long rectangular hall divided by columns into three aisles, ending in an eastern apse—without a central dome.",
      theologyInStone: "The church as a ship ('nave') carrying the community together toward the rising light in the east.",
      examples: "Bolnisi Sioni (478–493), Urbnisi, Anchiskhati, Santa Sabina in Rome.",
    },
  },
  {
    id: "byzantine-dome",
    era: "VI ს.",
    signature: "გიგანტური ცენტრალური გუმბათი",
    relatedNodeId: "chrysostom",
    ka: {
      name: "ბიზანტიური გუმბათოვანი სტილი",
      howToSpot: "ფართო, თითქოს ჰაერში დაკიდებული ნახევარსფერული გუმბათი, რომლის ძირშიც სარკმლების გვირგვინია.",
      theologyInStone: "ცა და მიწა ერთ სივრცეში — გუმბათი განასახიერებს ცის კამარას, რომელიც მიწაზე ეშვება.",
      examples: "აია-სოფია (537 წ., კონსტანტინოპოლი), რავენის სან-ვიტალე.",
    },
    en: {
      name: "Byzantine Domed Style",
      howToSpot: "A vast hemispherical dome resting on pendentives with a ring of windows making it appear suspended in light.",
      theologyInStone: "Heaven meeting earth—the dome is the vault of the cosmos descending to embrace the congregation.",
      examples: "Hagia Sophia (537 AD, Constantinople), San Vitale in Ravenna.",
    },
  },
  {
    id: "georgian-cross-dome",
    era: "VI–XIII სს.",
    signature: "კონუსური გუმბათი · ქვის ჩუქურთმა",
    relatedNodeId: "giorgi-mtatsmindeli",
    ka: {
      name: "ქართული ტეტრაკონქი და ჯვარ-გუმბათოვანი",
      howToSpot: "მაღალი, დახვეწილი პროპორციები, კონუსური (ქოლგისებრი) გუმბათის ყელი და ფასადებზე უნიკალური ქვის ორნამენტი (ვაზი, ჯვარი).",
      theologyInStone: "მთის პეიზაჟთან შერწყმული ვერტიკალი — ქართული ტაძარი ბუნებას კი არ ფარავს, არამედ მის გვირგვინად იქცევა.",
      examples: "მცხეთის ჯვარი (586–605), სვეტიცხოველი, სამთავისი, ნიკორწმინდა, გელათი.",
    },
    en: {
      name: "Georgian Tetraconch & Cross-Dome",
      howToSpot: "Soaring vertical proportions, conical drum dome, warm golden tuff stone, and intricate carved vine and cross reliefs.",
      theologyInStone: "Architecture in dialogue with mountains—crowning the landscape rather than dominating it.",
      examples: "Jvari Monastery (586–605), Svetitskhoveli, Samtavisi, Nikortsminda, Gelati.",
    },
  },
  {
    id: "romanesque",
    era: "XI–XII სს.",
    signature: "მასიური კედლები · მრგვალი თაღები",
    relatedNodeId: "hildegard",
    ka: {
      name: "რომანული სტილი (დასავლეთ ევროპა)",
      howToSpot: "სქელი ქვის კედლები, მრგვალი თაღები, მცირე სარკმლები და ძლიერი აკუსტიკური სიჩუმე.",
      theologyInStone: "„მყარი ციხესიმაგრე“ — სულიერი თავშესაფარი და სიმშვიდე შუა საუკუნეების ცვალებად სამყაროში.",
      examples: "შპაიერის ტაძარი, სანტიაგო-დე-კომპოსტელა, დურჰამის კათედრალი.",
    },
    en: {
      name: "Romanesque Style (Western Europe)",
      howToSpot: "Thick stone walls, rounded semicircular arches, sturdy piers, and hushed, resonant interiors.",
      theologyInStone: "A 'mighty fortress' of stillness and permanence amidst a turbulent medieval world.",
      examples: "Speyer Cathedral, Santiago de Compostela, Durham Cathedral.",
    },
  },
  {
    id: "gothic",
    era: "XII–XV სს.",
    signature: "წვეტიანი თაღი · ფერადი ვიტრაჟი",
    relatedNodeId: "aquinas",
    ka: {
      name: "გოთიკური სტილი",
      howToSpot: "ცისკენ აწვდილი წვეტიანი თაღები, გარე საყრდენი კონტრფორსები და გიგანტური ფერადი ვიტრაჟის ვარდულები.",
      theologyInStone: "დიონისე არეოპაგელის სინათლის თეოლოგია ქვაში: კედლები თითქოს ქრება და ფერად შუქად იქცევა.",
      examples: "შარტრის ტაძარი, პარიზის ღვთისმშობლის ტაძარი (ნოტრ-დამი), სენ-შაპელი.",
    },
    en: {
      name: "Gothic Style",
      howToSpot: "Pointed arches, flying buttresses, soaring ribbed vaults, and luminous stained-glass rose windows.",
      theologyInStone: "Dionysius the Areopagite's theology of light built in stone—walls dissolve into colored radiance.",
      examples: "Chartres Cathedral, Notre-Dame de Paris, Sainte-Chapelle.",
    },
  },
  {
    id: "rock-hewn",
    era: "VI–XIII სს.",
    signature: "კლდეში ნაკვეთი · მონოლითი",
    relatedNodeId: "grigol-khandzteli",
    ka: {
      name: "კლდეში ნაკვეთი მონასტრები",
      howToSpot: "ტაძრები და სენაკები არა აშენებულია, არამედ პირდაპირ ცოცხალ კლდეშია გამოკვეთილი.",
      theologyInStone: "უკიდურესი თავმდაბლობა და მდგრადობა — ბუნებრივი კლდე ხდება წმინდა სივრცე და საცავი.",
      examples: "ვარძია (XII ს.), დავით გარეჯი (VI ს.), კაპადოკია, ლალიბელა (ეთიოპია).",
    },
    en: {
      name: "Rock-Hewn Monasteries",
      howToSpot: "Churches, refectories, and cells carved directly into living cliffs rather than built from stacked blocks.",
      theologyInStone: "Radical humility and permanence—the mountain itself becomes sanctuary and scriptorium.",
      examples: "Vardzia (12th c.), Davit Gareja (6th c.), Cappadocia, Lalibela (Ethiopia).",
    },
  },
];

/** 3. Eight Pillars of Georgian Christian Statecraft & Ethics */
export const GEORGIAN_STATECRAFT_PILLARS: GeorgianStatecraftFigure[] = [
  {
    id: "mirian-nana",
    years: "IV ს. (337 წ.)",
    relatedNodeId: "st-nino",
    ka: {
      name: "წმ. მეფე მირიანი და დედოფალი ნანა",
      title: "ქართლის გაქრისტიანება",
      legacy: "ქრისტიანობა სახელმწიფო რელიგიად გამოაცხადეს — საქართველო მსოფლიოს ერთ-ერთი უძველესი ქრისტიანული ქვეყანა გახდა.",
      ethicalBreakthrough: "კულტურული არჩევანი ხმელთაშუაზღვისპირეთის წიგნიერებისა და ევროპული ცივილიზაციის სასარგებლოდ.",
    },
    en: {
      name: "King Mirian III & Queen Nana",
      title: "Baptism of Kartli (337 AD)",
      legacy: "Established Christianity as the state faith of Iberia, making Georgia one of the world's oldest Christian nations.",
      ethicalBreakthrough: "Anchored Georgia permanently in Mediterranean literacy, philosophy, and ecumenical culture.",
    },
  },
  {
    id: "vakhtang-gorgasali",
    years: "V ს. (440–502)",
    relatedNodeId: "peter-iberian",
    ka: {
      name: "წმ. მეფე ვახტანგ გორგასალი",
      title: "ავტოკეფალია და თბილისის დაარსება",
      legacy: "დააარსა მცხეთის კათალიკოსობა, გააძლიერა ეკლესიის დამოუკიდებლობა და საფუძველი ჩაუყარა თბილისს.",
      ethicalBreakthrough: "სახელმწიფოებრივი თავისუფლებისა და სულიერი დამოუკიდებლობის ერთიანობა.",
    },
    en: {
      name: "King Vakhtang I Gorgasali",
      title: "Autocephaly & Founding of Tbilisi",
      legacy: "Established the Catholicosate of Mtskheta, secured ecclesiastical independence, and founded Tbilisi.",
      ethicalBreakthrough: "United civic sovereignty with spiritual and institutional independence.",
    },
  },
  {
    id: "ashot-kurapalati",
    years: "IX ს. (786–826)",
    relatedNodeId: "grigol-khandzteli",
    ka: {
      name: "წმ. აშოტ დიდი კურაპალატი",
      title: "ტაო-კლარჯეთის აღორძინება",
      legacy: "წმ. გრიგოლ ხანძთელთან ერთად შექმნა ტაო-კლარჯეთის სამონასტრო და საგანმანათლებლო რესპუბლიკა.",
      ethicalBreakthrough: "მეფე, რომელმაც მოუსმინა ბერის მკაცრ ზნეობრივ შენიშვნას — ძალაუფლებაზე მაღლა სინდისის დაყენება.",
    },
    en: {
      name: "Ashot I the Great (Kuropalates)",
      title: "Tao-Klarjeti Renaissance",
      legacy: "Partnered with St. Grigol Khandzteli to build the monastic and scholarly network of Tao-Klarjeti.",
      ethicalBreakthrough: "Modeled moral accountability by accepting ethical correction from a monk rather than silencing him.",
    },
  },
  {
    id: "david-builder",
    years: "1089–1125",
    relatedNodeId: "arsen-ikaltoeli",
    ka: {
      name: "წმ. მეფე დავით IV აღმაშენებელი",
      title: "გელათის აკადემია და შემწყნარებლობა",
      legacy: "დააარსა გელათისა და იყალთოს აკადემიები, დაწერა „გალობანი სინანულისანი“ და გააერთიანა საქართველო.",
      ethicalBreakthrough: "თბილისში დაიცვა მუსლიმი და ებრაელი მოქალაქეების უფლებები, აკრძალა მათი შევიწროება და შეუმცირა გადასახადები.",
    },
    en: {
      name: "King David IV the Builder",
      title: "Gelati Academy & Civic Tolerance",
      legacy: "Founded the Gelati and Ikalto academies, authored the Hymns of Repentance, and unified medieval Georgia.",
      ethicalBreakthrough: "Protected Muslim and Jewish citizens of Tbilisi with legal charters and lower taxes—rare in the 12th century.",
    },
  },
  {
    id: "queen-tamar",
    years: "1184–1213",
    relatedNodeId: "rustaveli",
    ka: {
      name: "წმ. მეფე თამარი",
      title: "ოქროს ხანა და ჰუმანიზმი",
      legacy: "მისი მეფობისას შეიქმნა „ვეფხისტყაოსანი“, აშენდა ვარძია და აყვავდა ქართული მეცნიერება და ხელოვნება.",
      ethicalBreakthrough: "XII საუკუნის ევროპაში უპრეცედენტო ნაბიჯით გააუქმა სიკვდილით დასჯა და სხეულის დასახიჩრება.",
    },
    en: {
      name: "Queen Tamar the Great",
      title: "Golden Age & Legal Humanism",
      legacy: "Presided over Georgia's Golden Age—Vardzia, Rustaveli's epic, and flourishing monastic scholarship.",
      ethicalBreakthrough: "Abolished capital punishment and judicial mutilation in the 12th century—centuries ahead of Europe.",
    },
  },
  {
    id: "demetre-devoted",
    years: "1259–1289",
    relatedNodeId: "grigol-peradze",
    ka: {
      name: "წმ. მეფე დემეტრე II თავდადებული",
      title: "თავგანწირვა ხალხისთვის",
      legacy: "მონღოლთა ურდოში საკუთარი ნებით წავიდა, რათა ქვეყანა მასობრივი აოხრებისგან გადაერჩინა.",
      ethicalBreakthrough: "ლიდერობის ქრისტიანული განმარტება: მმართველი ხალხს კი არ სწირავს საკუთარ ტახტს, არამედ თავად დგება წინა ხაზზე.",
    },
    en: {
      name: "King Demetre II the Devoted",
      title: "Self-Sacrifice for the People",
      legacy: "Voluntarily surrendered to the Mongol court to spare Georgia from devastating invasion.",
      ethicalBreakthrough: "Embodied servant leadership: a ruler shields the people with his own life rather than sacrificing them.",
    },
  },
  {
    id: "queen-ketevan",
    years: "1560–1624",
    relatedNodeId: "sulkhan-saba",
    ka: {
      name: "წმ. ქეთევან დედოფალი",
      title: "ღირსებისა და თავისუფლების სიმბოლო",
      legacy: "ათწლიანი ტყვეობის შემდეგ შირაზში მოწამეობრივად აღესრულა — მისი ისტორია ევროპელმა დრამატურგებმაც (გრიფიუსი) ასახეს.",
      ethicalBreakthrough: "აჩვენა, რომ ადამიანის შინაგანი სინდისის დამონება იმპერიულ ძალასაც არ შეუძლია.",
    },
    en: {
      name: "Queen Ketevan the Martyr",
      title: "Symbol of Conscience & Dignity",
      legacy: "Endured a decade of captivity in Shiraz without surrendering her faith; her story inspired European Baroque drama.",
      ethicalBreakthrough: "Proved that imperial power cannot conquer an unyielding human conscience.",
    },
  },
  {
    id: "ilia-chavchavadze",
    years: "1837–1907",
    relatedNodeId: "ilia-chavchavadze",
    ka: {
      name: "წმ. ილია მართალი (ჭავჭავაძე)",
      title: "განათლება და სამოქალაქო სინდისი",
      legacy: "დააარსა წერა-კითხვის გამავრცელებელი საზოგადოება, თანამედროვე პრესა და ეროვნული თვითშეგნების სკოლა.",
      ethicalBreakthrough: "ქრისტიანული ეთიკა აქცია ცოცხალ სამოქალაქო პასუხისმგებლობად: „მოძრაობა და მარტო მოძრაობა“ სიკეთისთვის.",
    },
    en: {
      name: "St. Ilia the Righteous (Chavchavadze)",
      title: "Literacy & Civic Conscience",
      legacy: "Founded the Society for the Spreading of Literacy Among Georgians and modern Georgian civic journalism.",
      ethicalBreakthrough: "Translated Christian ethics into active civic responsibility, education, and human dignity.",
    },
  },
];

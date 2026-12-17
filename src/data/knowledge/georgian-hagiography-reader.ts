export interface GeorgianClassicWork {
  id: string;
  year: string;
  authorKa: string;
  authorEn: string;
  titleKa: string;
  titleEn: string;
  placeKa: string;
  placeEn: string;
  originalOldKa: string;
  modernKa: string;
  english: string;
  insightKa: string;
  insightEn: string;
  bibleEchoRef: string;
  relatedNodeId: string;
}

export const GEORGIAN_SACRED_CLASSICS: GeorgianClassicWork[] = [
  {
    id: "shushanik",
    year: "476–483 AD",
    authorKa: "იაკობ ცურტაველი",
    authorEn: "Iakob Tsurtaveli",
    titleKa: "შუშანიკის წამება",
    titleEn: "Martyrdom of Queen Shushanik",
    placeKa: "ცურტავი (ქვემო ქართლი)",
    placeEn: "Tsurtavi (Lower Kartli)",
    originalOldKa:
      "„და აწ დამტკიცებულად გითხრა თქუენ აღსასრული წმიდისა და სანატრელისა შუშანიკისი... ხოლო წმიდამან შუშანიკ ჰრქუა: „უკუეთუ არა მოიქცე შენ ღმრთისა მიმართ ჭეშმარიტისა, არღარა ვარ მე თანა-მეცხედრე შენდა.““",
    modernKa:
      "ქართული ლიტერატურის ჩვენამდე მოღწეული პირველი ძეგლი: დედოფალი შუშანიკი უარს ამბობს ქმრის (ვარსქენ პიტიახშის) პოლიტიკურ კომპრომისზე და ირჩევს სინდისის აბსოლუტურ თავისუფლებას.",
    english:
      "The oldest surviving work of Georgian literature: Queen Shushanik refuses her husband Varsken's political apostasy, choosing absolute freedom of conscience over royal comfort.",
    insightKa:
      "შუშანიკის სახე V საუკუნეშივე აყალიბებს ქართული კულტურის მთავარ ეთიკურ ღერძს: ადამიანის შინაგანი ღირსება სახელმწიფოებრივ იძულებაზე მაღლა დგას.",
    insightEn:
      "Already in the 5th century, Shushanik establishes a core Georgian ethical axis: personal dignity and conscience stand above political coercion.",
    bibleEchoRef: "DAN.3.17",
    relatedNodeId: "st-nino",
  },
  {
    id: "abo-tbileli",
    year: "786–790 AD",
    authorKa: "იოანე საბანისძე",
    authorEn: "Ioane Sabanisdze",
    titleKa: "აბო თბილელის წამება",
    titleEn: "Martyrdom of Abo of Tbilisi",
    placeKa: "თბილისი · მეტეხის კლდე",
    placeEn: "Tbilisi · Metekhi Cliff",
    originalOldKa:
      "„არა ხოლო თუ ბერძენთა სარწმუნოებაჲ ესე ღმრთისა მიერ მოიპოვეს, არამედ ჩუენცა, შორიელთა ამათ მკჳდრთა... და იგი იყო ნათესავით არაბი, ხოლო სარწმუნოებითა და სიყუარულითა — შვილი ქართლისაჲ.“",
    modernKa:
      "არაბი მენელსაცხებლე აბო თბილისში თავისუფალი არჩევანით იღებს ქრისტიანობას და ქართული ენისა და რწმენის სიყვარულისთვის ეწამება.",
    english:
      "A young Arab perfumer in 8th-century Tbilisi freely embraces Christianity and Georgian culture, becoming the patron saint of the city.",
    insightKa:
      "იოანე საბანისძე გვთავაზობს უნივერსალურ იდენტობას: ქართველობა და ქრისტიანობა სისხლისმიერი ჩაკეტილობა კი არა, სულიერი და კულტურული არჩევანია.",
    insightEn:
      "Sabanisdze articulates a universal vision of belonging: spiritual and cultural kinship transcends ethnic boundaries.",
    bibleEchoRef: "GAL.3.28",
    relatedNodeId: "david-builder",
  },
  {
    id: "grigol-khandzteli",
    year: "951 AD",
    authorKa: "გიორგი მერჩულე",
    authorEn: "Giorgi Merchule",
    titleKa: "გრიგოლ ხანძთელის ცხოვრება",
    titleEn: "Life of Grigol of Khandzta",
    placeKa: "ტაო-კლარჯეთი · ხანძთა",
    placeEn: "Tao-Klarjeti · Khandzta",
    originalOldKa:
      "„ქართლად ფრიადი ქუეყანაჲ აღირაცხების, რომელსაცა შინა ქართულითა ენითა ჟამი შეიწირვის და ლოცვაჲ ყოველი აღესრულების.“",
    modernKa:
      "საქართველოს ერთიანობის კლასიკური განმარტება: ქართლი არის ყოველი სივრცე, სადაც ქართული ენით სრულდება ღვთისმსახურება, ლოცვა და კულტურული შემოქმედება.",
    english:
      "'Kartli is reckoned to be that vast land in which the liturgy and all prayers are celebrated in the Georgian language' — the foundational manifesto of Georgian cultural unity.",
    insightKa:
      "ტაო-კლარჯეთის მონასტრები იქცა არა მხოლოდ ასკეტურ სავანეებად, არამედ პირველ ქართულ უნივერსიტეტებად, ბიბლიოთეკებად და საზოგადოებრივ ცენტრებად.",
    insightEn:
      "The monasteries of Tao-Klarjeti functioned as Georgia's earliest academies, scriptoria, and engines of national renewal.",
    bibleEchoRef: "PSA.133.1",
    relatedNodeId: "giorgi-mtatsmindeli",
  },
  {
    id: "ioane-zosime",
    year: "X ს. (10th c.)",
    authorKa: "იოანე ზოსიმე",
    authorEn: "Ioane Zosime",
    titleKa: "ქებაჲ და დიდებაჲ ქართულისა ენისაჲ",
    titleEn: "Praise and Glorification of the Georgian Language",
    placeKa: "სინას მთა · წმ. ეკატერინეს მონასტერი",
    placeEn: "Mount Sinai · St. Catherine's Monastery",
    originalOldKa:
      "„დამარხულ არს ენაჲ ქართული დღემდე მეორედ მოსვლისა მისისა საწამებელად... და ესე ენაჲ მძინარე არს დღესამომდე, და სახარებასა შინა ამას ენასა ლაზარე ჰრქჳან.“",
    modernKa:
      "სინას მთაზე შექმნილი მისტიკური ჰიმნი ქართულ ენას ლაზარეს ადარებს — დამდაბლებულ, მაგრამ მარადიული აღდგომისა და სიბრძნის საიდუმლოების მატარებელ ენას.",
    english:
      "Composed at Mount Sinai, this mystical hymn likens the Georgian language to Lazarus—sleeping yet preserved to awaken and bear witness to every hidden mystery.",
    insightKa:
      "იოანე ზოსიმე აერთიანებს ენის ფილოსოფიას, სახარებისეულ სიმბოლიკასა და ძველ ქართულ რიცხვით (იზოფსეფიურ) ტრადიციას.",
    insightEn:
      "Ioane Zosime fuses linguistic mysticism, Gospel typology, and classical Georgian isopsephy into a singular poetic theology.",
    bibleEchoRef: "JHN.11.43",
    relatedNodeId: "ioane-zosime",
  },
  {
    id: "galobani-sinanulisani",
    year: "XII ს. (c. 1125)",
    authorKa: "წმ. დავით აღმაშენებელი",
    authorEn: "King David IV the Builder",
    titleKa: "გალობანი სინანულისანი",
    titleEn: "Hymns of Repentance",
    placeKa: "გელათი · ქუთაისი",
    placeEn: "Gelati · Kutaisi",
    originalOldKa:
      "„რომლისა წინაშე ქედდადრეკილ არს ყოველი მუჴლი... რაჲ-მე მივსცე უფალსა ყოვლისავეთჳს, რომელი მომაგო მე? მხოლოჲ გული შემუსრვილი და დამდაბლებული.“",
    modernKa:
      "ძლევამოსილი მეფე სიცოცხლის ბოლოს ტრიუმფალურ გამარჯვებებზე კი არ საუბრობს, არამედ ადამიანურ სისუსტესა და უფლის წინაშე სრულ სიმდაბლეზე.",
    english:
      "At the height of his empire, King David composes not a boast of conquest, but a deeply vulnerable confession echoing David's 50th Psalm.",
    insightKa:
      "„გალობანი სინანულისანი“ ევროპული შუა საუკუნეების ერთ-ერთი უიშვიათესი ნიმუშია, სადაც მმართველი საკუთარ თავს მკაცრი ზნეობრივი თვითკრიტიკით უყურებს.",
    insightEn:
      "One of the rarest medieval royal texts in Europe: an undefeated monarch subjecting his own soul to uncompromising moral self-examination.",
    bibleEchoRef: "PSA.51.17",
    relatedNodeId: "david-builder",
  },
  {
    id: "vepkhistqaosani",
    year: "XII–XIII სს.",
    authorKa: "შოთა რუსთაველი",
    authorEn: "Shota Rustaveli",
    titleKa: "ვეფხისტყაოსანი · პროლოგი და ჰიმნი სიყვარულს",
    titleEn: "The Knight in the Panther's Skin · Prologue",
    placeKa: "საქართველო · ოქროს ხანა",
    placeEn: "Georgia · Golden Age",
    originalOldKa:
      "„რომელმან შექმნა სამყარო ძალითა მით ძლიერითა, ზეგარდმო არსნი სულითა ყვნა ზეცით მონაბერითა... რასაცა გასცემ, შენია; რაც არა — დაკარგულია.“",
    modernKa:
      "რუსთაველის კოსმოლოგია და ეთიკა აერთიანებს იოანეს სახარების სიყვარულს, დიონისე არეოპაგელის ნათლის ფილოსოფიასა და ადამიანური მეგობრობის თავგანწირვას.",
    english:
      "Rustaveli's prologue unites biblical creation, Areopagitic light metaphysics, and an ethic of radical generosity: 'What you give away is yours; what you keep is lost.'",
    insightKa:
      "„ბოროტსა სძლია კეთილმან, არსება მისი გრძელია“ — არეოპაგიტული და პეტრიწისეული აზროვნების პოეტური მწვერვალი.",
    insightEn:
      "'Good has conquered evil; its essence endures' — the poetic summit of Georgian Areopagitic and Gelati Neoplatonic synthesis.",
    bibleEchoRef: "1CO.13.8",
    relatedNodeId: "petritsi",
  },
];

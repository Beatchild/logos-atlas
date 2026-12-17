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
  {
    id: "evstati-mtskheteli",
    year: "VI ს. (c. 545)",
    authorKa: "უცნობი ქართველი ავტორი",
    authorEn: "Anonymous Georgian Author",
    titleKa: "ევსტათი მცხეთელის მარტვილობა",
    titleEn: "Martyrdom of Eustathius of Mtskheta",
    placeKa: "მცხეთა · თბილისი",
    placeEn: "Mtskheta · Tbilisi",
    originalOldKa:
      "„არა იძულებითა ვიქმენ ქრისტეანე, არამედ წმიდათა წიგნთა სმენითა და თავისუფლითა ნებითა ჩემითა.“",
    modernKa:
      "სპარსელი ხელოსანი გვირობანდაკი მცხეთაში სახარებისა და ქრისტიანული თემის გაცნობის შემდეგ თავისუფალი ნებით ინათლება და იცავს სინდისის თავისუფლებას.",
    english:
      "A Persian artisan in 6th-century Mtskheta freely embraces Christianity after listening to Scripture—offering a clear early summary of the Bible's story.",
    insightKa:
      "ძეგლი შეიცავს VI საუკუნის უიშვიათეს ქართულ კატეხიზმოს — მთელი ძველი და ახალი აღთქმის მოკლე, ცოცხალ გადმოცემას.",
    insightEn:
      "Contains a priceless 6th-century Georgian catechetical summary of both Old and New Testaments.",
    bibleEchoRef: "ACT.10.34",
    relatedNodeId: "st-nino",
  },
  {
    id: "serapion-zarzmeli",
    year: "X ს.",
    authorKa: "ბასილი ზარზმელი",
    authorEn: "Basil of Zarzma",
    titleKa: "სერაპიონ ზარზმელის ცხოვრება",
    titleEn: "Life of Serapion of Zarzma",
    placeKa: "სამცხე · ზარზმა",
    placeEn: "Samtskhe · Zarzma",
    originalOldKa:
      "„და აღაშენეს მონასტერი წმიდაჲ უდაბნოსა შინა, და იქმნა ადგილი იგი ნავსაყუდელ სულთა მაშურალთა.“",
    modernKa:
      "კლარჯეთის სკოლის მოწაფეები სამცხეში, ველურ მთებში აარსებენ ზარზმის მონასტერს, რომელიც გაჭირვებულთა და მაძიებელთა თავშესაფრად იქცევა.",
    english:
      "Disciples of the Klarjeti school found Zarzma Monastery in the rugged mountains of Samtskhe as a refuge of hospitality and learning.",
    insightKa:
      "აჩვენებს, როგორ ქმნიდნენ ქართველი ბერები უდაბნოში საზოგადოებრივ ერთობას, გზებს, ბაღებსა და ბიბლიოთეკებს.",
    insightEn:
      "Illustrates how Georgian monks transformed wilderness into thriving communities of mercy and culture.",
    bibleEchoRef: "MAT.11.28",
    relatedNodeId: "giorgi-mtatsmindeli",
  },
  {
    id: "sulkhan-saba",
    year: "XVII–XVIII სს.",
    authorKa: "სულხან-საბა ორბელიანი",
    authorEn: "Sulkhan-Saba Orbeliani",
    titleKa: "სიბრძნე სიცრუისა და ლექსიკონი ქართული",
    titleEn: "Wisdom of Lies & Georgian Dictionary",
    placeKa: "ქართლი · ევროპა",
    placeEn: "Kartli · Europe",
    originalOldKa:
      "„მეფესა სიმართლე და სიბრძნე ჰშვენის, ხოლო სიბრძნე იგავითა უმჯობესად შევა გულსა კაცისასა.“",
    modernKa:
      "იგავ-არაკების საშუალებით სულხან-საბა ადამიანურ ხასიათს, სამართლიანობას, მეგობრობასა და განათლების ძალას გვასწავლის, ხოლო „სიტყვის კონით“ ქართულ ენას უკვდავყოფს.",
    english:
      "Through sparkling fables and Georgia's first encyclopedic dictionary, Sulkhan-Saba united Christian humanism with European enlightenment.",
    insightKa:
      "სულხან-საბა ქართული ენისა და ევროპული დიალოგის ხიდია — მისი „სიტყვის კონა“ დღემდე ძველი ქართული სიტყვების მთავარი გასაღებია.",
    insightEn:
      "Sulkhan-Saba's dictionary remains the indispensable key to classical Georgian biblical and literary vocabulary.",
    bibleEchoRef: "PRO.1.5",
    relatedNodeId: "sulkhan-saba",
  },
  {
    id: "davit-guramishvili",
    year: "1787 წ.",
    authorKa: "დავით გურამიშვილი",
    authorEn: "Davit Guramishvili",
    titleKa: "დავითიანი · სწავლა მოსწავლეთა",
    titleEn: "Davitiani · Counsel to Learners",
    placeKa: "ქართლი · უკრაინა (მირგოროდი)",
    placeEn: "Kartli · Myrhorod, Ukraine",
    originalOldKa:
      "„სწავლა სიკვდიმდე შენია, მუდამ შენთანა მყოფელი... ისმინე სწავლის მძებნელო, მოჰყევ დავითის მცნებასა.“",
    modernKa:
      "ემიგრაციაში დაწერილი სულიერი ავტობიოგრაფია და პედაგოგიური პოემა, რომელიც ცოდნის სიყვარულს, შრომასა და უფლის წინაშე სიმართლეს უგალობს.",
    english:
      "Written in exile, this spiritual autobiography and hymn to lifelong learning declares: 'Wisdom stays with you until death.'",
    insightKa:
      "გურამიშვილი აერთიანებს ფსალმუნთა სინანულს, ქართულ ხალხურ მელოდიასა და განათლებისადმი უდიდეს პატივისცემას.",
    insightEn:
      "Fuses Psalmic repentance, Georgian lyrical cadence, and a passionate call to lifelong learning.",
    bibleEchoRef: "PRO.4.7",
    relatedNodeId: "guramishvili",
  },
  {
    id: "ilia-gandegili",
    year: "1883 წ.",
    authorKa: "წმ. ილია მართალი (ჭავჭავაძე)",
    authorEn: "St. Ilia Chavchavadze",
    titleKa: "განდეგილი და მამაო ჩვენო",
    titleEn: "The Hermit & Our Father",
    placeKa: "თბილისი · ყაზბეგი",
    placeEn: "Tbilisi · Kazbegi",
    originalOldKa:
      "„არა მხოლოდ განმარტოებითა, არამედ ქვეყნისა და მოყვასისა სიყვარულითა იზომება სულისა სიძლიერე.“",
    modernKa:
      "ილია ჭავჭავაძე სვამს უღრმეს ქრისტიანულ კითხვას: რა არის ნამდვილი სიწმინდე — სამყაროსგან გაქცევა თუ ადამიანთა შორის ცოცხალი სიყვარული და პასუხისმგებლობა?",
    english:
      "Ilia probes the deepest spiritual question: is holiness fleeing the world, or loving and serving humanity in the midst of life?",
    insightKa:
      "წმ. ილია მართალმა სახარებისეული მოწყალება თანამედროვე ქართულ სამოქალაქო ეთიკად აქცია.",
    insightEn:
      "St. Ilia transformed Gospel compassion into modern Georgian civic responsibility and enlightenment.",
    bibleEchoRef: "MAT.5.14",
    relatedNodeId: "ilia-chavchavadze",
  },
  {
    id: "vazha-stumar-maspindzeli",
    year: "1893 წ.",
    authorKa: "ვაჟა-ფშაველა",
    authorEn: "Vazha-Pshavela",
    titleKa: "სტუმარ-მასპინძელი",
    titleEn: "Host and Guest",
    placeKa: "ჩარგალი · ფშავი",
    placeEn: "Chargali · Pshavi",
    originalOldKa:
      "„დღეს სტუმარია ეგ ჩემი, თუნდ ზღვა ემართოს სისხლისა!“",
    modernKa:
      "ჯოყოლა და ზვიადაური — ორი მოსისხლე მტერი — სტუმართმოყვარეობისა და ადამიანური ღირსების სახელით ამსხვრევენ თემის შურისძიების წესს.",
    english:
      "Jokola and Zviadauri shatter blood-feud hatred through radical hospitality—echoing the Gospel command to love the enemy.",
    insightKa:
      "ვაჟა-ფშაველამ მთის ადათში ჩამარხული სახარებისეული ფილოქსენია (უცხოს სიყვარული) მსოფლიო ლიტერატურის მწვერვალზე აიყვანა.",
    insightEn:
      "Vazha elevated ancient Georgian hospitality into a universal poetic monument to Gospel mercy.",
    bibleEchoRef: "HEB.13.2",
    relatedNodeId: "vazha-pshavela",
  },
];

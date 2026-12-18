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
  {
    id: "ephrem-mtsire-utsyeba",
    year: "XI ს. (c. 1090)",
    authorKa: "წმ. ეფრემ მცირე",
    authorEn: "St. Ephrem Mtsire",
    titleKa: "უწყებაჲ მიზეზსა ქართველთა მოქცევისასა",
    titleEn: "Account of the Conversion of Georgia",
    placeKa: "შავი მთა (ანტიოქია)",
    placeEn: "Black Mountain (Antioch)",
    originalOldKa:
      "„არა უმცირეს არს ქართველთა ეკლესიაჲ სხვათა სამოციქულო საყდართა, რამეთუ წმიდათა მოციქულთა და წმიდისა ნინოჲს მიერ განათლდა.“",
    modernKa:
      "ეფრემ მცირემ ბერძნულ-სირიულ წყაროებზე დაყრდნობით მეცნიერულად დაასაბუთა ქართული ეკლესიის სამოციქულო წარმოშობა და შექმნა ქართული სამთარგმნელო სკოლის მკაცრი აკადემიური სტანდარტი.",
    english:
      "Using Greek and Syriac historical archives, Ephrem Mtsire defended the apostolic autocephaly of the Georgian Church and forged Georgia's rigorous philological translation standard.",
    insightKa:
      "ეფრემ მცირე ქართული ფილოლოგიური მეთოდის ფუძემდებელია — მისი პრინციპი იყო ზუსტი ციტირება, კომენტარი და წყაროსადმი პატივისცემა.",
    insightEn:
      "Founder of Georgian scholarly philology: precise source citation, marginal commentary, and intellectual rigor.",
    bibleEchoRef: "ACT.17.11",
    relatedNodeId: "ephrem-mtsire",
  },
  {
    id: "arsen-ikaltoeli-dogmatikon",
    year: "XII ს. (c. 1114)",
    authorKa: "წმ. არსენ იყალთოელი",
    authorEn: "St. Arsen Ikaltoeli",
    titleKa: "დოგმატიკონი და რუის-ურბნისის ძეგლისწერა",
    titleEn: "Dogmatikon & Ruisi-Urbnisi Synod Act",
    placeKa: "იყალთო და გელათი",
    placeEn: "Ikalto & Gelati",
    originalOldKa:
      "„არა სიმდიდრითა და ძალითა, არამედ წმიდითა ცხორებითა და სწავლითა აღორძინდების ეკლესიაჲ.“",
    modernKa:
      "დავით აღმაშენებლის სულიერი მოძღვრისა და იყალთოს აკადემიის რექტორის თეოლოგიურ-ფილოსოფიური ენციკლოპედია და საეკლესიო რეფორმის მანიფესტი.",
    english:
      "Theological encyclopedia and reform charter authored by King David IV's mentor and founder of Ikalto Academy.",
    insightKa:
      "არსენ იყალთოელმა აჩვენა, რომ სახელმწიფოსა და ეკლესიის გაძლიერება განათლებისა და ზნეობრივი წმენდის გარეშე შეუძლებელია.",
    insightEn:
      "Proved that lasting civic and spiritual renewal depends on education and moral accountability.",
    bibleEchoRef: "PRO.3.13",
    relatedNodeId: "arsen-ikaltoeli",
  },
  {
    id: "mikael-modrekili-iadgari",
    year: "978–988 AD",
    authorKa: "წმ. მიქაელ მოდრეკილი",
    authorEn: "St. Mikael Modrekili",
    titleKa: "იადგარი (ნევმირებული ჰიმნოგრაფია)",
    titleEn: "Iadgari — 10th-Century Neumatic Hymnal",
    placeKa: "შატბერდი · ტაო-კლარჯეთი",
    placeEn: "Shatberdi · Tao-Klarjeti",
    originalOldKa:
      "„შევკრიბენ საგალობელნი ესე წმიდათა მამათა ჩუენთაჲ, რაჲთა ჴმითა ტკბილითა იდიდებოდეს ღმერთი ენასა ზედა ქართულსა.“",
    modernKa:
      "X საუკუნის უნიკალური სანოტო-ნევმური კრებული, რომელმაც გადაარჩინა ადრეული ქართველი ჰიმნოგრაფების პოეზია და მუსიკალური კულტურა.",
    english:
      "Monumental 10th-century musical hymnal preserving early Georgian sacred poetry and unique neumatic chant notation.",
    insightKa:
      "მიქაელ მოდრეკილის „იადგარი“ ადასტურებს, რომ ქართულს X საუკუნეშივე ჰქონდა საკუთარი დახვეწილი მუსიკალური დამწერლობა.",
    insightEn:
      "Demonstrates Georgia's sophisticated indigenous musical notation system already in the 10th century.",
    bibleEchoRef: "PSA.150.6",
    relatedNodeId: "ioane-zosime",
  },
  {
    id: "ioane-shavteli-abdulmesiani",
    year: "XIII ს. დასაწყისი",
    authorKa: "იოანე შავთელი",
    authorEn: "Ioane Shavteli",
    titleKa: "აბდულმესიანი (ქრისტეს მონის ჰიმნი)",
    titleEn: "Abdulmesiani (Hymn to the Servant of Christ)",
    placeKa: "ვარძია და თბილისი",
    placeEn: "Vardzia & Tbilisi",
    originalOldKa:
      "„სამებაო, ერთარსებაო, შენ გიგალობ და შენ გევედრები — განამტკიცე ქვეყანაჲ მშჳდობითა და სიბრძნითა.“",
    modernKa:
      "თამარ მეფისა და დავით სოსლანის ეპოქის დიდებული ოდა, სადაც მეფის იდეალი არა სისასტიკე, არამედ ქრისტიანული მოწყალება, სამართლიანობა და მშვიდობისმყოფელობაა.",
    english:
      "Golden Age ode portraying ideal leadership not as domination, but as mercy, justice, and peacemaking.",
    insightKa:
      "ქართული ოქროს ხანის პოლიტიკური თეოლოგია: ძალაუფლება გამართლებულია მხოლოდ მაშინ, როცა ის დაუცველებს იცავს.",
    insightEn:
      "Articulates Georgian Golden Age political theology: authority is legitimate only when serving justice and mercy.",
    bibleEchoRef: "PSA.72.1",
    relatedNodeId: "rustaveli",
  },
  {
    id: "davit-guramishvili-davitiani",
    year: "1787 წ.",
    authorKa: "დავით გურამიშვილი",
    authorEn: "Davit Guramishvili",
    titleKa: "დავითიანი · სწავლა მოსწავლეთა",
    titleEn: "Davitiani — Wisdom for Learners",
    placeKa: "მირგოროდი (ემიგრაცია)",
    placeEn: "Myrhorod (Exile)",
    originalOldKa:
      "„სწავლა სიკვდიმდე შენია, მუდამ შენთანა მყოფელი; მას გეცილების ვერავინ, არ არის გასაყოფელი.“",
    modernKa:
      "ტყვეობასა და ემიგრაციაში დაწერილი პოეტური აღსარება, სადაც განათლება, სიმართლე და რწმენა ადამიანის ერთადერთი წაურთმეველი განძია.",
    english:
      "Written in exile, this poetic confession celebrates lifelong learning, truth, and faith as the only wealth no tyrant can confiscate.",
    insightKa:
      "გურამიშვილმა ქრისტიანული სიმართლის ძიება და ქართული განმანათლებლობა ერთ უკვდავ სტრიქონში შეაერთა.",
    insightEn:
      "Unites Christian spiritual sobriety with Georgia's enduring reverence for lifelong education.",
    bibleEchoRef: "PRO.4.7",
    relatedNodeId: "sulkhan-saba",
  },
  {
    id: "anton-katolikos-tskobilsityvaoba",
    year: "1769 წ.",
    authorKa: "ანტონ I კათალიკოსი",
    authorEn: "Catholicos Anton I",
    titleKa: "წყობილსიტყვაობა",
    titleEn: "Tskobilsityvaoba (Ordered Discourse)",
    placeKa: "თბილისი და თელავი",
    placeEn: "Tbilisi & Telavi",
    originalOldKa:
      "„სიბრძნე და მეცნიერებაჲ ორნი ფრთენი არიან სულისანი, რომლითა აღფრინდების ჭეშმარიტებისა მიმართ.“",
    modernKa:
      "XVIII საუკუნის ქართული კულტურის, ფილოსოფიისა და ლიტერატურის პირველი სისტემური ენციკლოპედია ლექსად — პეტრიწიდან რუსთაველამდე.",
    english:
      "18th-century verse encyclopedia surveying Georgian philosophy, theology, and letters from Petritsi to Rustaveli.",
    insightKa:
      "ანტონ I-მა მძიმე ისტორიულ ეპოქაში შეაჯამა ქართული ინტელექტუალური ტრადიცია და გაუხსნა გზა ახალ სემინარიებს.",
    insightEn:
      "Preserved and systematized Georgia's intellectual canon during a turbulent century.",
    bibleEchoRef: "PRO.8.1",
    relatedNodeId: "sulkhan-saba",
  },
  {
    id: "gabriel-kikodze-psychology",
    year: "1858 წ.",
    authorKa: "წმ. გაბრიელ ეპისკოპოსი (ქიქოძე)",
    authorEn: "St. Bishop Gabriel Kikodze",
    titleKa: "ცდისეული ფსიქოლოგიის საფუძვლები",
    titleEn: "Foundations of Empirical Psychology",
    placeKa: "ქუთაისი · იმერეთი",
    placeEn: "Kutaisi · Imereti",
    originalOldKa:
      "„ჭეშმარიტი მეცნიერება და ჭეშმარიტი სარწმუნოება არასოდეს ეწინააღმდეგებიან ერთმანეთს, რამეთუ ორივე ერთი ჭეშმარიტებისაგან მომდინარეობს.“",
    modernKa:
      "ქართველი წმინდანი ეპისკოპოსის მიერ დაწერილი სამეცნიერო ფსიქოლოგიის სახელმძღვანელო, რომელიც ევროპის უნივერსიტეტებშიც გამოიყენებოდა.",
    english:
      "Pioneering scientific psychology treatise written by a Georgian bishop who championed harmony between empirical science and Christian faith.",
    insightKa:
      "გაბრიელ ქიქოძე ცოცხალი მაგალითია იმისა, რომ ღრმა ქრისტიანული რწმენა და თანამედროვე სამეცნიერო აზროვნება სრულ ჰარმონიაშია.",
    insightEn:
      "Embodies the harmonious synthesis of rigorous empirical science and pastoral spirituality.",
    bibleEchoRef: "PSA.138.14",
    relatedNodeId: "ilia-chavchavadze",
  },
  {
    id: "kirion-ii-autocephaly",
    year: "1917 წ.",
    authorKa: "წმ. კირიონ II (საძაგლიშვილი)",
    authorEn: "St. Catholicos Kirion II",
    titleKa: "ქართული ავტოკეფალიის აღდგენის მანიფესტი",
    titleEn: "Restoration of Georgian Autocephaly",
    placeKa: "მცხეთა · სვეტიცხოველი",
    placeEn: "Mtskheta · Svetitskhoveli",
    originalOldKa:
      "„ერის სულიერი თავისუფლება მისი სახელმწიფოებრივი და კულტურული სიცოცხლის უპირველესი საფუძველია.“",
    modernKa:
      "ისტორიკოსი და პატრიარქი, რომელმაც 106-წლიანი გაუქმების შემდეგ საქართველოს ეკლესიას ისტორიული დამოუკიდებლობა დაუბრუნა.",
    english:
      "Scholar and Catholicos-Patriarch who led the historic 1917 restoration of the Georgian Church's ancient independence.",
    insightKa:
      "კირიონ II-ის ღვაწლი აჩვენებს, როგორ იცავს ისტორიული მეხსიერება და არქივების ცოდნა ერის თავისუფლებას.",
    insightEn:
      "Demonstrates how archival scholarship and spiritual courage guard national freedom.",
    bibleEchoRef: "GAL.5.1",
    relatedNodeId: "ilia-chavchavadze",
  },
  {
    id: "ambrosi-khelaia-1924",
    year: "1924 წ.",
    authorKa: "წმ. ამბროსი აღმსარებელი (ხელაია)",
    authorEn: "St. Patriarch Ambrosi Khelaia",
    titleKa: "სიტყვა საბჭოთა სასამართლოზე",
    titleEn: "Defense Speech Before the Soviet Tribunal",
    placeKa: "თბილისი",
    placeEn: "Tbilisi",
    originalOldKa:
      "„ჩემი სული ღმერთს ეკუთვნის, ჩემი გული — სამშობლოს, ჩემი მძორი კი — თქვენთვის დამითმია, ჯალათებო!“",
    modernKa:
      "გენუის კონფერენციისადმი გაგზავნილი მემორანდუმის შემდეგ ტოტალიტარული სასამართლოს წინაშე წარმოთქმული XX საუკუნის ერთ-ერთი უმამაცესი სიტყვა.",
    english:
      "One of the 20th century's bravest testimonies of conscience before a totalitarian court: 'My soul belongs to God, my heart to my homeland.'",
    insightKa:
      "ამბროსი ხელაიას სიტყვა ქართული და ევროპული თავისუფლების უკვდავი დოკუმენტია ტოტალიტარიზმის წინააღმდეგ.",
    insightEn:
      "Stands alongside Bonhoeffer as an immortal testament of moral courage against totalitarianism.",
    bibleEchoRef: "MAT.10.28",
    relatedNodeId: "grigol-peradze",
  },
  {
    id: "grigol-peradze-auschwitz",
    year: "1931–1942 წწ.",
    authorKa: "წმ. მღვდელმოწამე გრიგოლ ფერაძე",
    authorEn: "St. Grigol Peradze",
    titleKa: "წმინდა ნინოს ეპისტოლეები და ოსვენციმის თავგანწირვა",
    titleEn: "Patristic Letters & Martyrdom at Auschwitz",
    placeKa: "ვარშავა · ოსვენციმი",
    placeEn: "Warsaw · Auschwitz",
    originalOldKa:
      "„სიყვარული მხოლოდ სიტყვით არ მტკიცდება — იგი მტკიცდება მაშინ, როცა სხვის სიცოცხლეს საკუთარზე მაღლა აყენებ.“",
    modernKa:
      "ვარშავის უნივერსიტეტის პატრისტიკის პროფესორი, რომელმაც მეორე მსოფლიო ომში დევნილი ოჯახები გადაარჩინა და ოსვენციმში მრავალშვილიანი მამის ნაცვლად შევიდა გაზის კამერაში.",
    english:
      "Professor of Patristics in Warsaw who sheltered persecuted families and stepped into the Auschwitz gas chamber in place of a father of children.",
    insightKa:
      "გრიგოლ ფერაძემ იოანე 15:13 („სული დადოს მეგობრებისთვის“) XX საუკუნის ყველაზე ბნელ ადგილას ცოცხალ სინათლედ აქცია.",
    insightEn:
      "Lived John 15:13 literally in the darkest hour of the 20th century.",
    bibleEchoRef: "JHN.15.13",
    relatedNodeId: "grigol-peradze",
  },
  {
    id: "ekvtime-takaishvili-treasure",
    year: "1921–1945 წწ.",
    authorKa: "წმ. ექვთიმე ღვთისკაცი (თაყაიშვილი)",
    authorEn: "St. Ekvtime Takaishvili",
    titleKa: "საქართველოს განძის დაცვის დღიურები",
    titleEn: "Chronicles of Guarding Georgia's National Treasure",
    placeKa: "მარსელი · პარიზი · თბილისი",
    placeEn: "Marseille · Paris · Tbilisi",
    originalOldKa:
      "„არც ერთი ნივთი არ გაიყიდება — ეს განძი მომავალი თავისუფალი საქართველოს სულიერი მეხსიერებაა.“",
    modernKa:
      "24 წლის განმავლობაში უკიდურეს სიღარიბეში მცხოვრებმა მეცნიერმა უკლებლივ დაუბრუნა სამშობლოს ქართული ხელნაწერები, ხატები და ოქრომჭედლობის შედევრები.",
    english:
      "Living in poverty in France for 24 years, he guarded Georgia's medieval manuscripts, icons, and treasury intact until returning every piece home in 1945.",
    insightKa:
      "ექვთიმე თაყაიშვილი უანგარო პასუხისმგებლობისა და კულტურული მემკვიდრეობის ერთგულების უმაღლესი სიმბოლოა.",
    insightEn:
      "Ultimate emblem of incorruptible stewardship and devotion to cultural memory.",
    bibleEchoRef: "MAT.25.21",
    relatedNodeId: "ekvtime-takaishvili",
  },
  {
    id: "konstantine-svetitskhoveli",
    year: "1939 წ.",
    authorKa: "კონსტანტინე გამსახურდია",
    authorEn: "Konstantine Gamsakhurdia",
    titleKa: "დიდოსტატის კონსტანტინეს მარჯვენა",
    titleEn: "The Hand of the Great Master (Svetitskhoveli)",
    placeKa: "მცხეთა · სვეტიცხოველი",
    placeEn: "Mtskheta · Svetitskhoveli",
    originalOldKa:
      "„ხელოვნება თავად უკვდავებაა; მხოლოდ ოსტატს ვერ ეწევა სიკვდილი — იგი ქვაში და სინათლეში რჩება.“",
    modernKa:
      "სვეტიცხოვლის ხუროთმოძღვრის, კონსტანტინე არსუკისძის დრამატული ამბავი შემოქმედებითი თავისუფლების, მსხვერპლისა და სილამაზის მარადიულობის შესახებ.",
    english:
      "Monumental novel on Arsukisdze, architect of Svetitskhoveli, exploring creative freedom, sacrifice, and the immortality of sacred art.",
    insightKa:
      "სვეტიცხოვლის ფასადზე გამოკვეთილი მარჯვენა ხელი შემოქმედის უსასყიდლო თავდადების მარადიული ნიშანია.",
    insightEn:
      "The carved mason's hand on Svetitskhoveli stands as an eternal emblem of artistic devotion.",
    bibleEchoRef: "PSA.117.22",
    relatedNodeId: "mamardashvili",
  },
];

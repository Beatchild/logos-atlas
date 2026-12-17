export interface SacredMonument {
  id: string;
  scope: "georgia" | "abroad";
  century: string;
  image: string;
  relatedNodeId: string;
  ka: {
    name: string;
    location: string;
    style: string;
    significance: string;
    highlight: string;
  };
  en: {
    name: string;
    location: string;
    style: string;
    significance: string;
    highlight: string;
  };
}

export interface SyncChronicleRow {
  era: string;
  relatedNodeId: string;
  ka: {
    georgia: string;
    byzantium: string;
    west: string;
    scienceArt: string;
  };
  en: {
    georgia: string;
    byzantium: string;
    west: string;
    scienceArt: string;
  };
}

export interface WomanThinkerSaint {
  id: string;
  century: string;
  image: string;
  relatedNodeId: string;
  ka: {
    name: string;
    role: string;
    story: string;
    contribution: string;
    quote: string;
  };
  en: {
    name: string;
    role: string;
    story: string;
    contribution: string;
    quote: string;
  };
}

export interface MonthlyLiturgicalGuide {
  month: number; // 0-11
  relatedNodeId: string;
  ka: {
    monthName: string;
    season: string;
    feasts: string;
    fastingNote: string;
    readingPrompt: string;
  };
  en: {
    monthName: string;
    season: string;
    feasts: string;
    fastingNote: string;
    readingPrompt: string;
  };
}

/**
 * 1. Georgia's Sacred Monuments & Abroad Monastic Centers (16 Landmarks)
 */
export const GEORGIAN_MONUMENTS: SacredMonument[] = [
  {
    id: "bolnisi-sioni",
    scope: "georgia",
    century: "478–493 წწ.",
    image: "/plates/bolnisi-sioni.jpg",
    relatedNodeId: "st-nino",
    ka: {
      name: "ბოლნისის სიონი",
      location: "ქვემო ქართლი, ბოლნისი",
      style: "სამნავიანი ბაზილიკა",
      significance: "საქართველოს ტერიტორიაზე შემორჩენილი უძველესი დათარიღებული ქართული ასომთავრული წარწერის (493–494 წწ.) და ბოლნური ჯვრის სახლი.",
      highlight: "წარწერაში მოხსენიებულია დავით ეპისკოპოსი — ქართული წერილობითი კულტურის ქვაკუთხედი.",
    },
    en: {
      name: "Bolnisi Sioni Basilica",
      location: "Kvemo Kartli, Georgia",
      style: "Three-nave Basilica",
      significance: "Home to the oldest dated Georgian Asomtavruli inscription inside Georgia (493–494 AD) and the iconic Bolnisi Cross.",
      highlight: "A foundational monument of early Georgian architecture and epigraphy.",
    },
  },
  {
    id: "jvari-mtskheta",
    scope: "georgia",
    century: "586–605 წწ.",
    image: "/plates/svetitskhoveli.jpg",
    relatedNodeId: "st-nino",
    ka: {
      name: "მცხეთის ჯვრის მონასტერი",
      location: "მცხეთა (მტკვრისა და არაგვის შესართავი)",
      style: "ტეტრაკონქი (ჯვარ-გუმბათოვანი)",
      significance: "წმინდა ნინოს აღმართული ხის ჯვრის ადგილას აგებული შედევრი, რომელმაც საუკუნეების მანძილზე განსაზღვრა კავკასიური არქიტექტურის იდეალი.",
      highlight: "UNESCO-ს მსოფლიო მემკვიდრეობა — ჰარმონია კლდესა და ხუროთმოძღვრებას შორის.",
    },
    en: {
      name: "Jvari Monastery",
      location: "Mtskheta (Confluence of Mtkvari & Aragvi)",
      style: "Tetraconch Cross-Dome",
      significance: "Built where St. Nino erected the wooden cross; set the architectural canon of Georgian cross-dome churches.",
      highlight: "UNESCO World Heritage site rising organically from its cliffside.",
    },
  },
  {
    id: "svetitskhoveli",
    scope: "georgia",
    century: "1010–1029 წწ.",
    image: "/plates/svetitskhoveli.jpg",
    relatedNodeId: "giorgi-mtatsmindeli",
    ka: {
      name: "სვეტიცხოვლის საკათედრო ტაძარი",
      location: "მცხეთა",
      style: "ჯვარ-გუმბათოვანი (ხუროთმოძღვარი არსუკიძე)",
      significance: "ქართული ეკლესიის სულიერი ცენტრი, სადაც გადმოცემით დაფლულია ქრისტეს კვართი და განისვენებენ ქართველი მეფეები.",
      highlight: "არსუკიძის მარჯვენის რელიეფი და მსოფლიოში უნიკალური ქვის აკუსტიკა.",
    },
    en: {
      name: "Svetitskhoveli Cathedral",
      location: "Mtskheta",
      style: "Cross-Dome Cathedral (Architect Arsukisdze)",
      significance: "Spiritual heart of the Georgian Church, traditional burial site of Christ's Seamless Robe and Georgian monarchs.",
      highlight: "UNESCO World Heritage monument famed for its stone carving and acoustics.",
    },
  },
  {
    id: "alaverdi",
    scope: "georgia",
    century: "XI საუკუნე",
    image: "/plates/alaverdi-monastery.jpg",
    relatedNodeId: "arsen-ikaltoeli",
    ka: {
      name: "ალავერდის საკათედრო ტაძარი",
      location: "კახეთი, ალაზნის ველი",
      style: "მონუმენტური ჯვარ-გუმბათოვანი (50 მ სიმაღლე)",
      significance: "წმ. იოსებ ალავერდელის VI საუკუნის მონასტერზე აგებული ტაძარი, რომელიც კავკასიონის ფონზე ცაში აზიდული თეთრი კოშკივით დგას.",
      highlight: "1000-წლიანი უწყვეტი სამონასტრო ქვევრის მარანი და მწიგნობრობის სკოლა.",
    },
    en: {
      name: "Alaverdi Cathedral",
      location: "Kakheti, Alazani Valley",
      style: "Monumental Cross-Dome (50 m high)",
      significance: "Built atop St. Joseph of Alaverdi's 6th-century foundation, soaring against the Greater Caucasus range.",
      highlight: "Home to a 1,000-year unbroken monastic qvevri winemaking tradition.",
    },
  },
  {
    id: "gelati",
    scope: "georgia",
    century: "1106 წ.",
    image: "/plates/gelati-monastery.jpg",
    relatedNodeId: "petritsi",
    ka: {
      name: "გელათის მონასტერი და აკადემია",
      location: "იმერეთი, ქუთაისი",
      style: "სამონასტრო-საუნივერსიტეტო ანსამბლი",
      significance: "დავით აღმაშენებლის დაარსებული „მეორე ათენი“ და „სხვა იერუსალიმი“, სადაც იოანე პეტრიწი და არსენ იყალთოელი ასწავლიდნენ.",
      highlight: "XII საუკუნის ოქროს მოზაიკა და გელათის ოთხთავის მინიატურები.",
    },
    en: {
      name: "Gelati Monastery & Academy",
      location: "Imereti, Kutaisi",
      style: "Monastic University Ensemble",
      significance: "Founded by King David the Builder as a 'Second Athens', where Ioane Petritsi and Arsen Ikaltoeli taught philosophy and astronomy.",
      highlight: "12th-century golden apse mosaic and UNESCO World Heritage complex.",
    },
  },
  {
    id: "kintsvisi",
    scope: "georgia",
    century: "XII–XIII საუკუნეები",
    image: "/plates/kintsvisi-archangel.jpg",
    relatedNodeId: "rustaveli",
    ka: {
      name: "ყინწვისის მონასტერი",
      location: "შიდა ქართლი, ძამის ხეობა",
      style: "აგურის ჯვარ-გუმბათოვანი ტაძარი",
      significance: "თამარ მეფის ეპოქის ფრესკული მხატვრობის მწვერვალი — ულტრამარინის (ლაპის-ლაზულის) ცისფერ ფონზე შესრულებული „ყინწვისის ანგელოზი“.",
      highlight: "ბიზანტიურ-ქართული ფრესკის უმაღლესი ლირიზმი და ფერთა სისუფთავე.",
    },
    en: {
      name: "Kintsvisi Monastery",
      location: "Shida Kartli, Dzama Valley",
      style: "Brick Cross-Dome Church",
      significance: "Pinnacle of Queen Tamar's Golden Age frescoes, famed for the lapis-lazuli 'Kintsvisi Archangel.'",
      highlight: "Celebrated worldwide for the lyrical grace and mineral blue pigments of its murals.",
    },
  },
  {
    id: "vardzia",
    scope: "georgia",
    century: "1185 წ.",
    image: "/plates/gelati-monastery.jpg",
    relatedNodeId: "rustaveli",
    ka: {
      name: "ვარძიის კლდეში ნაკვეთი მონასტერი",
      location: "სამცხე-ჯავახეთი, ერუშეთის მთა",
      style: "13-სართულიანი კლდის სამონასტრო ქალაქი",
      significance: "გიორგი III-ისა და თამარ მეფის მიერ კლდეში ნაკვეთი მონასტერი, ბიბლიოთეკა, წყალსადენი და 25 მარანი — თავშესაფარი და სულიერი ციტადელი.",
      highlight: "ღვთისმშობლის მიძინების ტაძრის უნიკალური ფრესკა თამარ მეფის პორტრეტით.",
    },
    en: {
      name: "Vardzia Cave Monastery",
      location: "Samtskhe-Javakheti",
      style: "13-Tier Rock-Hewn Monastic City",
      significance: "Carved into Erusheti cliff under King George III and Queen Tamar, housing churches, libraries, irrigation tunnels, and 25 wine cellars.",
      highlight: "Preserves one of the few contemporary portraits of Queen Tamar.",
    },
  },
  {
    id: "gergeti",
    scope: "georgia",
    century: "XIV საუკუნე",
    image: "/plates/svetitskhoveli.jpg",
    relatedNodeId: "palamas",
    ka: {
      name: "გერგეტის სამება",
      location: "ყაზბეგი (ზღვის დონიდან 2,170 მ)",
      style: "მაღალმთიანი ჯვარ-გუმბათოვანი ტაძარი",
      significance: "მყინვარწვერის ძირას აღმართული ტაძარი, სადაც შემოსევების დროს მცხეთის სვეტიცხოვლის განძი და წმინდა ნინოს ჯვარი ინახებოდა.",
      highlight: "კავკასიის მთებსა და ცას შორის სიჩუმისა და გამძლეობის სიმბოლო.",
    },
    en: {
      name: "Gergeti Trinity Church",
      location: "Stepantsminda (2,170 m elevation)",
      style: "Highland Cross-Dome Church",
      significance: "Standing beneath Mount Kazbek, it served as the safe refuge for Mtskheta's sacred treasures and St. Nino's Cross in times of danger.",
      highlight: "An enduring icon of stillness suspended between peaks and sky.",
    },
  },
  {
    id: "nikortsminda",
    scope: "georgia",
    century: "1010–1014 წწ.",
    image: "/plates/alaverdi-monastery.jpg",
    relatedNodeId: "john-damascus",
    ka: {
      name: "ნიკორწმინდის ტაძარი",
      location: "რაჭა",
      style: "ექვსაფსიდიანი გუმბათოვანი ტაძარი",
      significance: "ქვაზე კვეთის ქართული ხელოვნების ენციკლოპედია — ფასადებზე გამოკვეთილი ფერისცვალების, მეორედ მოსვლისა და წმინდანთა რელიეფებით.",
      highlight: "„ქვაში ნათარგმნი სახარება“ — გალაკტიონ ტაბიძის უკვდავი ლექსის შთაგონება.",
    },
    en: {
      name: "Nikortsminda Cathedral",
      location: "Racha",
      style: "Hexaconch Domed Church",
      significance: "A masterwork of Georgian stone relief sculpture depicting the Transfiguration, Second Coming, and floral cosmology across its facades.",
      highlight: "Celebrated in Georgian poetry as 'stone transformed into hymn.'",
    },
  },
  {
    id: "bagrati",
    scope: "georgia",
    century: "1003 წ.",
    image: "/plates/gelati-monastery.jpg",
    relatedNodeId: "giorgi-mtatsmindeli",
    ka: {
      name: "ბაგრატის საკათედრო ტაძარი",
      location: "ქუთაისი, უქიმერიონის გორა",
      style: "ტრიკონქის ტიპის საკათედრო ტაძარი",
      significance: "გაერთიანებული საქართველოს პირველი მეფის, ბაგრატ III-ის მიერ აგებული სიმბოლო ერთიანი ქართული სახელმწიფოს დაბადებისა.",
      highlight: "ჩრდილოეთის კედლის წარწერა — არაბული ციფრების ერთ-ერთი უძველესი გამოყენება რეგიონში.",
    },
    en: {
      name: "Bagrati Cathedral",
      location: "Kutaisi",
      style: "Triconch Cathedral",
      significance: "Built in 1003 by King Bagrat III to mark the political and cultural unification of Georgia.",
      highlight: "Crowns Ukimerioni Hill overlooking the Rioni River.",
    },
  },
  {
    id: "oshki",
    scope: "georgia",
    century: "963–973 წწ.",
    image: "/plates/bolnisi-sioni.jpg",
    relatedNodeId: "grigol-khandzteli",
    ka: {
      name: "ოშკის ლავრა (ტაო-კლარჯეთი)",
      location: "ისტორიული ტაო",
      style: "ტრიკონქის ტიპის დიდი ლავრა",
      significance: "ტაო-კლარჯეთის უდიდესი კულტურული და მწიგნობრული ცენტრი, სადაც 978 წელს გადაიწერა ცნობილი „ოშკის ბიბლია“ (დღეს ათონზე ინახება).",
      highlight: "უნიკალური რელიეფები და X საუკუნის ქართული კალიგრაფიის უმაღლესი სკოლა.",
    },
    en: {
      name: "Oshki Lavra (Tao-Klarjeti)",
      location: "Historical Tao",
      style: "Monumental Triconch Lavra",
      significance: "Major 10th-century scriptorium where the famed 978 AD 'Oshki Bible' was copied before traveling to Mount Athos.",
      highlight: "Testimony to the golden age of Tao-Klarjeti monastic scholarship.",
    },
  },
  {
    id: "samtavisi",
    scope: "georgia",
    century: "1030 წ.",
    image: "/plates/svetitskhoveli.jpg",
    relatedNodeId: "st-nino",
    ka: {
      name: "სამთავისის ტაძარი",
      location: "შიდა ქართლი, კასპი",
      style: "კლასიკური ჯვარ-გუმბათოვანი",
      significance: "წმ. ისიდორე სამთავნელის მონასტერზე ხუროთმოძღვარ ილარიონ სამთავნელის მიერ აგებული ტაძარი — აღმოსავლეთ ფასადის ცნობილი ორნამენტული ჯვრით.",
      highlight: "სამთავისის კომპოზიცია შემდგომი საუკუნეების ყველა ქართული ტაძრის ეტალონად იქცა.",
    },
    en: {
      name: "Samtavisi Cathedral",
      location: "Shida Kartli, Kaspi",
      style: "Classical Cross-Dome",
      significance: "Built in 1030 atop St. Isidore's foundation by architect Hilarion, introducing the carved eastern facade cross motif.",
      highlight: "Became the enduring template for classical Georgian church architecture.",
    },
  },
  {
    id: "iviron-athos",
    scope: "abroad",
    century: "980–983 წწ.",
    image: "/plates/gelati-gospels.jpg",
    relatedNodeId: "giorgi-mtatsmindeli",
    ka: {
      name: "ათონის ივერთა მონასტერი",
      location: "ათონის მთა, საბერძნეთი",
      style: "ბიზანტიურ-ქართული სამონასტრო აკადემია",
      significance: "იოანე, ექვთიმე და გიორგი მთაწმინდელების დაარსებული უდიდესი ქართული კულტურული ცენტრი ევროპაში, სადაც ბერძნულ-ქართული თარგმანის ოქროს სკოლა შეიქმნა.",
      highlight: "აქ შექმნილია ათონის ბიბლია და ქართულად ნათარგმნია წმინდა მამათა ასობით ტომი.",
    },
    en: {
      name: "Iviron Monastery (Mount Athos)",
      location: "Mount Athos, Greece",
      style: "Georgian-Byzantine Monastic Academy",
      significance: "Founded by St. John, St. Euthymius, and St. George the Athonite — the foremost Georgian intellectual bridge to Byzantium.",
      highlight: "Produced the classical Georgian Bible and hundreds of patristic translations.",
    },
  },
  {
    id: "jerusalem-cross",
    scope: "abroad",
    century: "XI საუკუნე",
    image: "/plates/jerusalem-cross.jpg",
    relatedNodeId: "rustaveli",
    ka: {
      name: "იერუსალიმის ჯვრის მონასტერი",
      location: "იერუსალიმი",
      style: "ციხე-მონასტერი",
      significance: "პროხორე ქართველის აგებული საუკუნოვანი ქართული კერა წმინდა მიწაზე, სადაც შოთა რუსთაველის ერთადერთი ისტორიული ფრესკაა შემორჩენილი.",
      highlight: "აქ ინახებოდა ასობით უნიკალური ქართული ხელნაწერი და პალიმფსესტი.",
    },
    en: {
      name: "Monastery of the Cross (Jerusalem)",
      location: "Jerusalem",
      style: "Fortified Monastery",
      significance: "Built by Prokhore the Georgian in the 11th century; preserves the only historical fresco portrait of poet Shota Rustaveli.",
      highlight: "Center of Georgian pilgrimage and manuscript preservation in the Holy Land.",
    },
  },
  {
    id: "sinai-georgian",
    scope: "abroad",
    century: "VI–XI საუკუნეები",
    image: "/plates/sinai-monastery.jpg",
    relatedNodeId: "ioane-zosime",
    ka: {
      name: "სინას მთის წმ. ეკატერინეს მონასტერი (ქართული კოლექცია)",
      location: "სინას ნახევარკუნძული, ეგვიპტე",
      style: "უდაბნოს მონასტერი და ბიბლიოთეკა",
      significance: "იოანე ზოსიმეს მოღვაწეობის ადგილი; 1975 წელს აქ აღმოჩენილმა ქართულმა ხელნაწერებმა და ხანმეტმა პალიმფსესტებმა მსოფლიო მეცნიერება შეძრა.",
      highlight: "აქ დაიწერა „ქებაი და დიდებაი ქართულისა ენისაი“.",
    },
    en: {
      name: "Mount Sinai Georgian Collection",
      location: "Sinai Peninsula, Egypt",
      style: "Desert Monastery & Library",
      significance: "Home to Ioane Zosime and the world's richest collection of early Georgian parchment manuscripts and Khanmeti palimpsests.",
      highlight: "Preserves 'Praise and Glorification of the Georgian Language.'",
    },
  },
  {
    id: "petritsoni",
    scope: "abroad",
    century: "1083 წ.",
    image: "/plates/gelati-monastery.jpg",
    relatedNodeId: "petritsi",
    ka: {
      name: "პეტრიწონის (ბაჩკოვოს) მონასტერი",
      location: "ბულგარეთი, როდოპის მთები",
      style: "ქართულ-ბიზანტიური მონასტერი და სემინარია",
      significance: "გრიგოლ ბაკურიანის ძის დაარსებული ქართული მონასტერი და სკოლა, სადაც იოანე პეტრიწი მოღვაწეობდა გელათში ჩამოსვლამდე.",
      highlight: "ქართული ფილოსოფიური ტრადიციის უშუალო ხიდი ბალკანეთსა და ევროპასთან.",
    },
    en: {
      name: "Petritsoni (Bachkovo) Monastery",
      location: "Rhodope Mountains, Bulgaria",
      style: "Georgian-Byzantine Seminary",
      significance: "Founded in 1083 by Georgian statesman Gregory Pakourianos; early philosophical home of Ioane Petritsi before Gelati.",
      highlight: "A living bridge linking Georgian scholarship with Southeastern Europe.",
    },
  },
];

/**
 * 2. 2,000-Year Synchronous World & Georgian Chronicle (14 Landmark Eras)
 */
export const SYNC_CHRONICLE: SyncChronicleRow[] = [
  {
    era: "I ს. (30–100 წწ.)",
    relatedNodeId: "john-1",
    ka: {
      georgia: "ანდრია პირველწოდებულის ქადაგება; მცხეთელი ელიოზის მიერ ქრისტეს კვართის ჩამობრძანება (გადმოცემა).",
      byzantium: "იერუსალიმის პირველი კრება (49 წ.); პავლე მოციქული ათენის არეოპაგში; ოთხი სახარების დაწერა.",
      west: "რომის იმპერია (ტიბერიუსი, ნერონი); სენეკა და სტოიკოსები; პომპეის ამოფრქვევა (79 წ.).",
      scienceArt: "ფილონ ალექსანდრიელი; იოსებ ფლავიუსი; რომის კატაკომბების პირველი სიმბოლოები.",
    },
    en: {
      georgia: "Apostolic preaching of St. Andrew; tradition of Christ's Robe brought to Mtskheta.",
      byzantium: "Council of Jerusalem (49 AD); St. Paul in Athens; composition of the Four Gospels.",
      west: "Roman Empire; Seneca and Stoic ethics; eruption of Vesuvius at Pompeii (79 AD).",
      scienceArt: "Philo of Alexandria; Josephus; earliest Christian catacomb symbols.",
    },
  },
  {
    era: "II–III სს. (100–300 წწ.)",
    relatedNodeId: "justin-martyr",
    ka: {
      georgia: "იბერიის სამეფო (ფარსმან II); არმაზის ბილინგვა — ბერძნულ-არამეული კულტურული დიალოგი.",
      byzantium: "ალექსანდრიის კატეხეტური სკოლა (კლიმენტი, ორიგენე); სირიული და კოპტური თარგმანები.",
      west: "იუსტინე ფილოსოფოსი რომში; ირინეოს ლიონელი გალიაში; ტერტულიანე კართაგენში.",
      scienceArt: "პტოლემეოსის ასტრონომია; პლოტინის ნეოპლატონიზმი; დურა-ევროპოსის უძველესი ეკლესია.",
    },
    en: {
      georgia: "Kingdom of Iberia (Pharasmanes II); Armazi bilingual stele reflecting cosmopolitan culture.",
      byzantium: "Catechetical School of Alexandria (Clement, Origen); Syriac and Coptic translations.",
      west: "Justin Martyr in Rome; Irenaeus in Gaul; Tertullian in Carthage.",
      scienceArt: "Ptolemy's astronomy; Plotinus's Neoplatonism; Dura-Europos house church.",
    },
  },
  {
    era: "IV ს. (301–400 წწ.)",
    relatedNodeId: "st-nino",
    ka: {
      georgia: "წმინდა ნინოს მისია და ქრისტიანობის სახელმწიფო რელიგიად გამოცხადება (326 წ.); ბიჭვინთის ეპისკოპოსი სტრატოფილე ნიკეაში.",
      byzantium: "ნიკეის I (325) და კონსტანტინოპოლის I (381) კრებები; კაპადოკიელი მამები; ბასილიადა (პირველი საავადმყოფო).",
      west: "მილანის ედიქტი (313 წ.); ნეტარი ავგუსტინეს „აღსარებანი“; წმ. იერონიმეს ვულგატა.",
      scienceArt: "ევაგრე პონტოელის ფსიქოლოგია; ევსების კანონები (პირველი Cross-Reference ცხრილი).",
    },
    en: {
      georgia: "St. Nino & Christianization of Iberia (326 AD); Bishop Stratophilus of Pityus at Nicaea.",
      byzantium: "Councils of Nicaea (325) & Constantinople (381); Cappadocian Fathers; St. Basil's hospital.",
      west: "Edict of Milan (313); St. Augustine's Confessions; St. Jerome's Latin Vulgate.",
      scienceArt: "Evagrius's cognitive psychology; Eusebian Canon tables (first cross-reference index).",
    },
  },
  {
    era: "V ს. (401–500 წწ.)",
    relatedNodeId: "peter-iberian",
    ka: {
      georgia: "იერუსალიმის ქართული წარწერა (430); „შუშანიკის წამება“ (476–483); ბოლნისის სიონი (493); პეტრე იბერი.",
      byzantium: "ეფესოს (431) და ქალკედონის (451) მსოფლიო კრებები; წმ. იოანე ოქროპირი.",
      west: "რომის დაცემა (476 წ.); ავგუსტინეს „ღვთის ქალაქი“; წმ. პატრიკი ირლანდიაში.",
      scienceArt: "პროკლე ათენში; ფსევდო-დიონისე არეოპაგელი; ქართული ხანმეტი პალიმფსესტები.",
    },
    en: {
      georgia: "Bir el-Qutt Georgian inscription (430); Passion of Shushanik; Bolnisi Sioni (493); Peter the Iberian.",
      byzantium: "Councils of Ephesus (431) & Chalcedon (451); St. John Chrysostom.",
      west: "Fall of Western Rome (476); Augustine's City of God; St. Patrick in Ireland.",
      scienceArt: "Proclus in Athens; Pseudo-Dionysius; oldest Georgian Khanmeti palimpsests.",
    },
  },
  {
    era: "VI–VII სს. (501–700 წწ.)",
    relatedNodeId: "maximus",
    ka: {
      georgia: "13 ასურელი მამა (ზედაზენი, დავით გარეჯი, ალავერდი); მცხეთის ჯვარი (586–605); წმ. მაქსიმე აღმსარებლის გადასახლება ლაზიკაში (ცაგერი).",
      byzantium: "იმპერატორი იუსტინიანე; აია-სოფიას აგება (537); V და VI მსოფლიო კრებები.",
      west: "წმ. ბენედიქტეს წესდება (Ora et Labora); პაპი გრიგოლ დიდი; ინგლისის გაქრისტიანება.",
      scienceArt: "იუსტინიანეს სამართლის კოდექსი; სიანის ქრისტიანული სტელა ჩინეთში (635 წ.).",
    },
    en: {
      georgia: "13 Assyrian Fathers; Jvari Monastery (586–605); St. Maximus the Confessor exiled to Lazica (Tsageri).",
      byzantium: "Emperor Justinian; Hagia Sophia (537); Fifth & Sixth Ecumenical Councils.",
      west: "Rule of St. Benedict (Ora et Labora); Pope Gregory the Great; monastic scriptoria.",
      scienceArt: "Justinian's Corpus Juris Civilis; Xi'an Christian Stele in Tang China (635).",
    },
  },
  {
    era: "VIII–X სს. (701–1000 წწ.)",
    relatedNodeId: "grigol-khandzteli",
    ka: {
      georgia: "აბო თბილელი; გრიგოლ ხანძთელი და ტაო-კლარჯეთის ლავრები; იოანე ზოსიმე სინაზე; ათონის ივერთა მონასტერი (980).",
      byzantium: "წმ. იოანე დამასკელი; ნიკეის VII კრება (787 წ.) — ხატთაყვანისცემის აღდგენა; კირილე და მეთოდე.",
      west: "კარლოს დიდის კაროლინგური რენესანსი; იოანე სკოტ ერიუგენა (თარგმნის დიონისესა და მაქსიმეს).",
      scienceArt: "ოშკის ბიბლია (978); ადიშის ოთხთავი (897); ქართული ნევმირებული საგალობლები.",
    },
    en: {
      georgia: "Abo of Tbilisi; Grigol Khandzteli in Tao-Klarjeti; Ioane Zosime at Sinai; Iviron on Athos (980).",
      byzantium: "St. John of Damascus; Seventh Ecumenical Council (787); Saints Cyril & Methodius.",
      west: "Carolingian Renaissance; John Scotus Eriugena translating Greek Fathers into Latin.",
      scienceArt: "Adishi Gospels (897); Oshki Bible (978); early Georgian neumatic chant notation.",
    },
  },
  {
    era: "XI–XII სს. (1001–1200 წწ.)",
    relatedNodeId: "petritsi",
    ka: {
      georgia: "სვეტიცხოველი, ალავერდი, ბაგრატი; გიორგი მთაწმინდელი, ეფრემ მცირე; დავით აღმაშენებელი და გელათის აკადემია (1106); იოანე პეტრიწი; შოთა რუსთაველი.",
      byzantium: "1054 წლის დიდი სქიზმა; მიქაელ ფსელოსი; კონსტანტინოპოლის მანგანის აკადემია.",
      west: "ბოლონიის (1088) და პარიზის უნივერსიტეტები; წმ. ჰილდეგარდ ბინგენელი; ნოტრ-დამის მშენებლობა.",
      scienceArt: "გელათის მოზაიკა; ყინწვისის ფრესკა; გვიდო არეცოელის სანოტო სისტემა.",
    },
    en: {
      georgia: "Svetitskhoveli & Alaverdi; Giorgi Mtatsmindeli; Gelati Academy (1106); Ioane Petritsi; Shota Rustaveli.",
      byzantium: "Great Schism of 1054; Michael Psellos; Byzantine philosophical revival.",
      west: "Universities of Bologna (1088) & Paris; St. Hildegard of Bingen; Notre-Dame begun.",
      scienceArt: "Gelati golden mosaic; Kintsvisi Archangel; Guido of Arezzo's musical staff.",
    },
  },
  {
    era: "XIII–XV სს. (1201–1500 წწ.)",
    relatedNodeId: "palamas",
    ka: {
      georgia: "თამარის ოქროს ხანის გაგრძელება; მონღოლთა შემოსევების მიუხედავად ხელნაწერთა და გერგეტის სამების შექმნა.",
      byzantium: "წმ. გრიგოლ პალამა და ისიქაზმის კრებები (1341–1351); კონსტანტინოპოლის დაცემა (1453).",
      west: "თომა აკვინელი; დანტე ალიგიერის „ღვთაებრივი კომედია“; გუტენბერგის სტამბა (1450).",
      scienceArt: "ანდრეი რუბლიოვის „სამება“; ფლორენციული რენესანსი; იულიანა ნორვიჩელი.",
    },
    en: {
      georgia: "Gergeti Trinity built; cultural resilience and preservation of manuscripts amid Mongol invasions.",
      byzantium: "St. Gregory Palamas & Hesychast Councils (1341–1351); Fall of Constantinople (1453).",
      west: "Thomas Aquinas; Dante's Divine Comedy; Gutenberg's printing press (1450).",
      scienceArt: "Andrei Rublev's Trinity icon; Early Renaissance; Julian of Norwich.",
    },
  },
  {
    era: "XVI–XVIII სს. (1501–1800 წწ.)",
    relatedNodeId: "sulkhan-saba",
    ka: {
      georgia: "წმ. ქეთევან დედოფალი (1624); სულხან-საბა ორბელიანის „სიტყვის კონა“ და ევროპული დიპლომატია; ვახტანგ VI-ის პირველი ქართული სტამბა (1709).",
      byzantium: "ოსმალეთის ეპოქაში ბერძნული და ათონური ფილოკალიის (1782) გამოცემა.",
      west: "რეფორმაცია; ბლეზ პასკალის „აზრები“; იოჰან სებასტიან ბახის მუსიკა.",
      scienceArt: "კეპლერის პლანეტარული კანონები; გალილეი; ნიუტონი; რემბრანდტი.",
    },
    en: {
      georgia: "St. Queen Ketevan (1624); Sulkhan-Saba Orbeliani's dictionary & European mission; first Tbilisi printing press (1709).",
      byzantium: "Publication of the Philokalia on Mount Athos/Venice (1782).",
      west: "Reformation; Blaise Pascal's Pensées; J.S. Bach's sacred polyphony.",
      scienceArt: "Kepler's planetary laws; Galileo; Newton; Rembrandt's biblical paintings.",
    },
  },
  {
    era: "XIX ს. (1801–1900 წწ.)",
    relatedNodeId: "ilia-chavchavadze",
    ka: {
      georgia: "ილია ჭავჭავაძე („მამული, ენა, სარწმუნოება“); წერა-კითხვის გამავრცელებელი საზოგადოება; გაბრიელ ეპისკოპოსი ქიქოძე.",
      byzantium: "ბალკანეთისა და კავკასიის ეროვნულ-კულტურული აღორძინება; ფილოკალიის გავრცელება.",
      west: "სიორენ კირკეგორი; ფიოდორ დოსტოევსკი; ფრიდრიხ ნიცშეს კრიტიკა.",
      scienceArt: "გრეგორ მენდელის გენეტიკა (1865); გეორგ კანტორის უსასრულობის მათემატიკა.",
    },
    en: {
      georgia: "Ilia Chavchavadze; Literacy Society; Bishop Gabriel Kikodze's pioneering psychology.",
      byzantium: "Cultural and patristic revival across Eastern Europe and the Caucasus.",
      west: "Søren Kierkegaard; Fyodor Dostoevsky; Friedrich Nietzsche's critique.",
      scienceArt: "Gregor Mendel's genetics (1865); Georg Cantor's mathematics of infinity.",
    },
  },
  {
    era: "XX–XXI სს. (1901–2026 წწ.)",
    relatedNodeId: "grigol-peradze",
    ka: {
      georgia: "1917 წ. ავტოკეფალიის აღდგენა; წმ. გრიგოლ ფერაძე; მერაბ მამარდაშვილი; 1975 წ. სინას ქართული ხელნაწერების აღმოჩენა; Logos Atlas (2026).",
      byzantium: "ნეოპატრისტიკული სინთეზი (ფლოროვსკი, ლოსკი, ზისიულასი, იანარასი).",
      west: "სიმონა ვეილი; ჰანა არენდტი; ემანუელ ლევინასი; პოლ რიკიორი.",
      scienceArt: "ჟორჟ ლემეტრის დიდი აფეთქება (1927); ალან ტურინგი; ანდრეი ტარკოვსკი; AI-ს ეპოქის ანთროპოლოგია.",
    },
    en: {
      georgia: "Restoration of Autocephaly (1917); St. Grigol Peradze; Merab Mamardashvili; 1975 Sinai Georgian discovery.",
      byzantium: "Neo-Patristic synthesis (Florovsky, Lossky, Zizioulas, Yannaras).",
      west: "Simone Weil; Hannah Arendt; Emmanuel Levinas; Paul Ricœur.",
      scienceArt: "Georges Lemaître's Big Bang (1927); Alan Turing; Andrei Tarkovsky; AI-era ethics.",
    },
  },
];

/**
 * 3. Women Thinkers, Mystics & Saints Gallery (10 Voices)
 */
export const WOMEN_SAINTS_THINKERS: WomanThinkerSaint[] = [
  {
    id: "st-nino-voice",
    century: "IV ს.",
    image: "/plates/st-nino-icon.jpg",
    relatedNodeId: "st-nino",
    ka: {
      name: "წმინდა ნინო",
      role: "მოციქულთა სწორი · ქართლის განმანათლებელი",
      story: "კაპადოკიიდან მარტო ჩამოსული ახალგაზრდა ქალი, რომელმაც მშვიდი სიტყვით, მკურნალობითა და ვაზის ჯვრით მთელი ქართლის კულტურული მიმართულება შეცვალა.",
      contribution: "საფუძველი ჩაუყარა 1700-წლიან ქართულ ქრისტიანულ მწიგნობრობასა და ხუროთმოძღვრებას.",
      quote: "ვაზის ჯვარი — სიმბოლო იმისა, რომ რწმენა და სიცოცხლე ერთი ფესვიდან იზრდება.",
    },
    en: {
      name: "St. Nino of Georgia",
      role: "Equal-to-the-Apostles · Enlightener of Iberia",
      story: "A young woman from Cappadocia who traveled alone to Mtskheta with a grapevine cross and transformed Georgian history through healing and persuasion.",
      contribution: "Launched 1,700 years of Georgian literacy, monastic scholarship, and sacred art.",
      quote: "The grapevine cross — faith woven directly into living Georgian soil.",
    },
  },
  {
    id: "st-macrina-voice",
    century: "327–379 წწ.",
    image: "/plates/basil-icon.jpg",
    relatedNodeId: "st-macrina",
    ka: {
      name: "წმინდა მაკრინე",
      role: "კაპადოკიელთა ფილოსოფიური მასწავლებელი",
      story: "წმინდა ბასილი დიდისა და წმინდა გრიგოლ ნოსელის უფროსი და, რომელსაც ძმები უწოდებდნენ „მასწავლებელს“ (Didaskalos). სწორედ მისი სიკვდილის სარეცელთან ჩაიწერა დიალოგი „სულისა და აღდგომის შესახებ“.",
      contribution: "ქრისტიანული ფილოსოფიის ისტორიაში ერთ-ერთი პირველი დიდი ქალი დიალექტიკოსი — პლატონის „ფედონის“ ქრისტიანული პასუხი.",
      quote: "„სულის სიცოცხლე სიყვარულია — რაც უფრო გასცემს, მით უფრო იზრდება.“",
    },
    en: {
      name: "St. Macrina the Younger",
      role: "Philosophical Teacher of the Cappadocians",
      story: "Elder sister of St. Basil and St. Gregory of Nyssa, honored by them as 'The Teacher.' Gregory's dialogue On the Soul and the Resurrection records her final conversation.",
      contribution: "Christian antiquity's foremost woman philosopher, answering Plato's Phaedo with hope.",
      quote: "'The life of the soul is love — it expands without end the more it gives.'",
    },
  },
  {
    id: "st-shushanik",
    century: "V ს. (475 წ.)",
    image: "/plates/bolnisi-sioni.jpg",
    relatedNodeId: "peter-iberian",
    ka: {
      name: "წმინდა შუშანიკ დედოფალი",
      role: "სინდისის თავისუფლების მოწამე",
      story: "ქართული ლიტერატურის პირველი შემორჩენილი ძეგლის („შუშანიკის წამება“, იაკობ ცურტაველი) გმირი. ექვსი წელი გაატარა დილეგში, მაგრამ არ დათმო საკუთარი სინდისი და პიროვნული ღირსება.",
      contribution: "V საუკუნის ქართულ პროზაში ქალის თავისუფალი ნებისა და მორალური შეუპოვრობის უდიდესი სახე.",
      quote: "„არც პატივი და არც ძალადობა არ მაიძულებს, ჩემს სინდისს ვუღალატო.“",
    },
    en: {
      name: "St. Queen Shushanik",
      role: "Martyr of Conscience · Heroine of Georgia's Oldest Book",
      story: "Central figure of Georgia's oldest surviving literary work (476–483 AD). Imprisoned for six years, she refused to surrender her conscience to political coercion.",
      contribution: "Enduring literary symbol of moral courage and personal dignity.",
      quote: "Neither privilege nor force can compel a free conscience.",
    },
  },
  {
    id: "st-ketevan",
    century: "1560–1624 წწ.",
    image: "/plates/kintsvisi-archangel.jpg",
    relatedNodeId: "sulkhan-saba",
    ka: {
      name: "წმინდა ქეთევან დედოფალი",
      role: "კახეთის დედოფალი და დიდმოწამე",
      story: "საკუთარი ხალხის გადასარჩენად ნებაყოფლობით ჩავიდა შაჰ-აბასთან მძევლად, 10 წელი გაატარა შირაზში ტყვეობაში და 1624 წელს მოწამეობრივად აღესრულა.",
      contribution: "მისი ამბავი ავგუსტინელმა ბერებმა ევროპაში ჩაიტანეს — გერმანელმა დრამატურგმა ანდრეას გრიფიუსმა მას 1657 წელს ცნობილი ტრაგედია მიუძღვნა.",
      quote: "თავგანწირვა ხალხისთვის — როგორც თავისუფლების უმაღლესი საზომი.",
    },
    en: {
      name: "St. Queen Ketevan of Kakheti",
      role: "Queen & Martyr of Georgia",
      story: "Voluntarily went as a hostage to Shah Abbas to spare Kakheti from devastation, endured ten years of captivity in Shiraz, and died a martyr in 1624.",
      contribution: "Her witness spread across Europe, inspiring Andreas Gryphius's 1657 German tragedy Catharina von Georgien.",
      quote: "Self-giving for one's people as the highest measure of royal freedom.",
    },
  },
  {
    id: "st-catherine-alexandria",
    century: "IV ს.",
    image: "/plates/sinai-monastery.jpg",
    relatedNodeId: "clement-alexandria",
    ka: {
      name: "წმინდა ეკატერინე ალექსანდრიელი",
      role: "ფილოსოფოსი და მოწამე",
      story: "ალექსანდრიელი მეცნიერი ქალი, რომელმაც იმპერატორ მაქსენციუსის წინაშე 50 ფილოსოფოსთან ღია ინტელექტუალურ დებატში დაიცვა ქრისტიანული ლოგოსი.",
      contribution: "მისი სახელობის სინას მთის მონასტერმა მსოფლიოს შემოუნახა ქართული და ბერძნული ხელნაწერების უდიდესი საგანძური.",
      quote: "რწმენა და უმაღლესი განათლება ერთმანეთს არ ემტერება.",
    },
    en: {
      name: "St. Catherine of Alexandria",
      role: "Scholar & Martyr",
      story: "Learned Alexandrian woman who debated fifty imperial philosophers in defense of the Christian Logos.",
      contribution: "Patroness of scholars; St. Catherine's Monastery at Sinai preserved priceless Georgian manuscripts.",
      quote: "Rigorous learning and living faith illuminate one another.",
    },
  },
  {
    id: "st-mary-egypt",
    century: "IV–V სს.",
    image: "/plates/sinai-monastery.jpg",
    relatedNodeId: "evagrius",
    ka: {
      name: "წმინდა მარიამ ეგვიპტელი",
      role: "სინანულისა და შინაგანი გარდაქმნის სიმბოლო",
      story: "ალექსანდრიაში 17-წლიანი მძიმე და გაფანტული ცხოვრების შემდეგ იერუსალიმში სულიერად გამოფხიზლდა და 47 წელი იორდანეს უდაბნოში სიჩუმეში გაატარა.",
      contribution: "მისი ცხოვრება დიდი მარხვის მეხუთე კვირას იკითხება — მტკიცებულება იმისა, რომ ადამიანს ყოველთვის შეუძლია ცხოვრების თავიდან დაწყება.",
      quote: "არც ერთი წარსული არ არის ადამიანის მომავალზე უფრო ძლიერი.",
    },
    en: {
      name: "St. Mary of Egypt",
      role: "Icon of Radical Transformation",
      story: "After 17 years of restless life in Alexandria, she experienced a profound awakening in Jerusalem and spent 47 years in contemplative stillness across the Jordan.",
      contribution: "Honored during Great Lent as living proof that no human story is ever beyond renewal.",
      quote: "No past failure has more power than grace and a fresh beginning.",
    },
  },
  {
    id: "st-olympia",
    century: "361–408 წწ.",
    image: "/plates/chrysostom-icon.jpg",
    relatedNodeId: "chrysostom",
    ka: {
      name: "წმინდა ოლიმპიადა დიაკონისა",
      role: "ქველმოქმედი და წმ. იოანე ოქროპირის თანამებრძოლი",
      story: "კონსტანტინოპოლის უმდიდრესი არისტოკრატი ქალი, რომელმაც მთელი ქონება საავადმყოფოებს, ობლებსა და ღარიბებს მოახმარა; ოქროპირის 17 ყველაზე ცნობილი წერილი სწორედ მას ეძღვნება.",
      contribution: "ადრეულ ეკლესიაში ქალთა სოციალური მსახურებისა და სულიერი მეგობრობის ბრწყინვალე მაგალითი.",
      quote: "სიმდიდრე მხოლოდ მაშინ ხდება თავისუფლება, როცა სხვების გადასარჩენად იხარჯება.",
    },
    en: {
      name: "St. Olympias the Deaconess",
      role: "Philanthropist & Confidante of St. John Chrysostom",
      story: "Wealthy Constantinople noblewoman who dedicated her estate to hospitals and the poor; recipient of 17 of St. John Chrysostom's most moving letters.",
      contribution: "Model of women's civic leadership and charitable organization in the early Church.",
      quote: "Wealth becomes freedom only when poured out to heal others.",
    },
  },
  {
    id: "hildegard-voice",
    century: "1098–1179 წწ.",
    image: "/plates/hildegard-miniature.jpg",
    relatedNodeId: "hildegard",
    ka: {
      name: "წმინდა ჰილდეგარდ ბინგენელი",
      role: "კომპოზიტორი, ბუნებისმეტყველი და მისტიკოსი",
      story: "შუა საუკუნეების უნივერსალური გენიოსი: წერდა საგალობლებს, სამედიცინო ტრაქტატებს მცენარეებზე, ხატავდა კოსმიურ მინიატურებს და უშიშრად აკრიტიკებდა იმპერატორებს.",
      contribution: "შემოიტანა ცნება „Viriditas“ („მწვანე სასიცოცხლო ძალა“) — ბუნებისა და სულიერების ერთიანობა.",
      quote: "„ყოველი ქმნილება ღვთაებრივი სიმფონიის ნოტია.“",
    },
    en: {
      name: "St. Hildegard of Bingen",
      role: "Composer, Naturalist & Visionary",
      story: "Medieval polymath who composed sacred music, authored medical books on botany, illuminated cosmic visions, and counselled kings.",
      contribution: "Coined 'Viriditas' (the greening vitality of creation), uniting ecology and spirituality.",
      quote: "'Every creature is a living note in the divine symphony.'",
    },
  },
  {
    id: "julian-norwich",
    century: "1343–1416 წწ.",
    image: "/plates/notre-dame.jpg",
    relatedNodeId: "dionysius",
    ka: {
      name: "იულიანა ნორვიჩელი",
      role: "ინგლისური პროზის პირველი ქალი ავტორი",
      story: "შავი ჭირისა და ომების ეპოქაში დაწერა „ღვთაებრივი სიყვარულის გამოცხადებანი“ — ღრმა, მშვიდი წიგნი იმედზე, რომელშიც ღმერთი ადამიანის მიმართ უსაზღვრო სინაზით არის წარმოჩენილი.",
      contribution: "მისი ფრაზა „ყველაფერი კარგად იქნება“ (All shall be well) XX საუკუნეში თ.ს. ელიოტმა უკვდავყო.",
      quote: "„ყველაფერი კარგად იქნება, და ყოველგვარი საქმე კარგად დასრულდება.“",
    },
    en: {
      name: "Julian of Norwich",
      role: "First Woman to Author a Book in English",
      story: "Writing amid plague and war, her Revelations of Divine Love radiated calm trust in God's tenderness toward fragile humanity.",
      contribution: "Her luminous assurance 'All shall be well' echoed into T.S. Eliot's Four Quartets.",
      quote: "'All shall be well, and all shall be well, and all manner of thing shall be well.'",
    },
  },
  {
    id: "simone-weil-voice",
    century: "1909–1943 წწ.",
    image: "/plates/simone-weil-portrait.jpg",
    relatedNodeId: "simone-weil",
    ka: {
      name: "სიმონა ვეილი",
      role: "ფილოსოფოსი · ყურადღების ეთიკის ავტორი",
      story: "ფრანგი ფილოსოფოსი, რომელმაც ქარხნის მუშების ცხოვრება საკუთარი გამოცდილებით გაიზიარა და შექმნა „წმინდა ყურადღების“ (Attention) ცნება — სწორედ იმ ყურადღებისა, რასაც უდაბნოს მამები ნეფსისს უწოდებდნენ.",
      contribution: "თანამედროვე ყურადღების ეკონომიკის ეპოქაში მისი სიტყვები ლოცვასა და თანაგრძნობაზე ყველაზე აქტუალურია.",
      quote: "„ყურადღება სულგრძელობის უიშვიათესი და უწმინდესი ფორმაა.“",
    },
    en: {
      name: "Simone Weil",
      role: "Philosopher of Attention & Compassion",
      story: "French philosopher who worked in factories to share workers' burdens and forged an ethics of radical, selfless attention.",
      contribution: "Directly bridges ancient Desert watchfulness (Nepsis) with the digital age's crisis of distraction.",
      quote: "'Attention is the rarest and purest form of generosity.'",
    },
  },
];

/**
 * 4. Live Monthly Liturgical Calendar Highlights (0 = Jan ... 11 = Dec)
 */
export const MONTHLY_CALENDAR_HIGHLIGHTS: MonthlyLiturgicalGuide[] = [
  {
    month: 0,
    relatedNodeId: "luke",
    ka: { monthName: "იანვარი", season: "შობისა და ნათლისღების სიხარული", feasts: "შობა (7 იანვარი), ნათლისღება (19 იანვარი), ნინოობა (27 იანვარი)", fastingNote: "შობის შემდეგ ხსნილი დღეები; ნათლისღების წინა დღე (18 იანვარი) — მარხვა.", readingPrompt: "წაიკითხე წმ. ნინოს ისტორია და ლუკას სახარების შობის თავი." },
    en: { monthName: "January", season: "Nativity & Theophany Season", feasts: "Nativity (Jan 7), Theophany (Jan 19), Feast of St. Nino (Jan 27)", fastingNote: "Festive post-Nativity days; strict fast on Theophany Eve (Jan 18).", readingPrompt: "Explore St. Nino's mission and Luke's Nativity narrative." },
  },
  {
    month: 1,
    relatedNodeId: "evagrius",
    ka: { monthName: "თებერვალი", season: "მირქმა და დიდი მარხვის მოსამზადებელი კვირები", feasts: "მირქმა უფლისა (15 თებერვალი), დავით აღმაშენებლის ხსენება (8 თებერვალი)", fastingNote: "მეზვერისა და ფარისევლის, უძღები შვილისა და მიტევების კვირები.", readingPrompt: "წაიკითხე უძღები შვილის იგავი და გელათის აკადემიის ამბავი." },
    en: { monthName: "February", season: "Presentation & Pre-Lenten Weeks", feasts: "King David the Builder (Feb 8), Presentation of Christ (Feb 15)", fastingNote: "Preparatory Sundays of the Publican, Prodigal Son, and Forgiveness.", readingPrompt: "Read the Prodigal Son parable and Gelati Academy's story." },
  },
  {
    month: 2,
    relatedNodeId: "palamas",
    ka: { monthName: "მარტი", season: "დიდი მარხვა — შინაგანი სიჩუმის გაზაფხული", feasts: "მართლმადიდებლობის ზეიმი, წმ. გრიგოლ პალამას კვირა, ჯვრის თაყვანისცემა", fastingNote: "დიდი მარხვა — წმ. ეფრემ ასურის ლოცვისა და სინანულის დრო.", readingPrompt: "გახსენი წმ. ეფრემ ასურის ლოცვა და გრიგოლ პალამას კვანძი." },
    en: { monthName: "March", season: "Great Lent — Springtime of Stillness", feasts: "Sunday of Orthodoxy, St. Gregory Palamas, Veneration of the Cross", fastingNote: "Great Lent — season of St. Ephraim's Prayer, fasting, and charity.", readingPrompt: "Open St. Ephraim's Prayer and St. Gregory Palamas." },
  },
  {
    month: 3,
    relatedNodeId: "corinthians-13",
    ka: { monthName: "აპრილი", season: "ხარება, ვნების შვიდეული და აღდგომა", feasts: "ხარება (7 აპრილი), ბზობა, წითელი პარასკევი, ბრწყინვალე აღდგომა", fastingNote: "ვნების შვიდეული — წლის ყველაზე ღრმა სიჩუმისა და სიყვარულის კვირა.", readingPrompt: "გაიარე ვნების შვიდეულის 7-დღიანი გზამკვლევი." },
    en: { monthName: "April", season: "Annunciation, Holy Week & Pascha", feasts: "Annunciation (Apr 7), Palm Sunday, Holy Friday, Pascha", fastingNote: "Holy Week leads into the 40-day Paschal joy.", readingPrompt: "Walk through the 7-day Holy Week Guide." },
  },
  {
    month: 4,
    relatedNodeId: "st-nino",
    ka: { monthName: "მაისი", season: "სააღდგომო 50 დღე · ამაღლება", feasts: "გიორგობა (6 მაისი), წმ. იოანე ზედაზნელი და 13 ასურელი მამა (20 მაისი), თამარობა (14 მაისი)", fastingNote: "აღდგომიდან ამაღლებამდე სიხარულის პერიოდი (40 დღე „ქრისტე აღსდგა!“).", readingPrompt: "გაეცანი 13 ასურელი მამის მონასტრებსა და ისტორიებს." },
    en: { monthName: "May", season: "Paschal Season & Ascension", feasts: "St. George (May 6), Queen Tamar (May 14), 13 Assyrian Fathers (May 20)", fastingNote: "Joyful 40-day Paschal season greeting 'Christ is risen!'", readingPrompt: "Explore the 13 Assyrian Fathers of Georgia." },
  },
  {
    month: 5,
    relatedNodeId: "gregory-nazianzus",
    ka: { monthName: "ივნისი", season: "სულთმოფენობა და მოციქულთა მარხვა", feasts: "ნინოობა (1 ივნისი), სულთმოფენობა (სამების დღესასწაული)", fastingNote: "სულთმოფენობის შემდეგ იწყება პეტრე-პავლობის მარხვა.", readingPrompt: "წაიკითხე „მეუფეო ზეცათაო“ და კაპადოკიელთა სწავლება სამებაზე." },
    en: { monthName: "June", season: "Pentecost & Apostles' Fast", feasts: "Arrival of St. Nino (Jun 1), Pentecost (Trinity Sunday)", fastingNote: "Apostles' Fast begins one week after Pentecost.", readingPrompt: "Read 'O Heavenly King' and the Cappadocian vision of the Trinity." },
  },
  {
    month: 6,
    relatedNodeId: "paul-athens",
    ka: { monthName: "ივლისი", season: "პეტრე-პავლობა და სვეტიცხოვლის მადლი", feasts: "პეტრე-პავლობა (12 ივლისი), სვეტიცხოვლის კრება (13 ივლისი)", fastingNote: "პეტრე-პავლობის მარხვა სრულდება 12 ივლისს; ჩვეულებრივი ოთხშაბათ-პარასკევის მარხვა.", readingPrompt: "წაიკითხე პავლე მოციქულის სიტყვა ათენის არეოპაგში." },
    en: { monthName: "July", season: "Saints Peter & Paul", feasts: "Saints Peter & Paul (Jul 12), Synaxis of the 12 Apostles (Jul 13)", fastingNote: "Apostles' Fast concludes on July 12; standard Wednesday/Friday rhythm.", readingPrompt: "Explore St. Paul's dialogue with Greek philosophers in Athens." },
  },
  {
    month: 7,
    relatedNodeId: "palamas",
    ka: { monthName: "აგვისტო", season: "ფერისცვალება და მარიამობის მარხვა", feasts: "ფერისცვალება (19 აგვისტო), მარიამობა — ღვთისმშობლის მიძინება (28 აგვისტო)", fastingNote: "მარიამობის მარხვა (14–27 აგვისტო) — ორკვირიანი მშვიდი მარხვა.", readingPrompt: "გაეცანი თაბორის ნათელის მნიშვნელობას ფერისცვალების დღესასწაულზე." },
    en: { monthName: "August", season: "Transfiguration & Dormition Fast", feasts: "Transfiguration (Aug 19), Dormition of the Theotokos (Aug 28)", fastingNote: "Two-week Dormition Fast (Aug 14–27).", readingPrompt: "Explore the Uncreated Light of Mount Tabor and St. Gregory Palamas." },
  },
  {
    month: 8,
    relatedNodeId: "john-damascus",
    ka: { monthName: "სექტემბერი", season: "ახალი საეკლესიო წელი და ჯვართამაღლება", feasts: "ღვთისმშობლის შობა (21 სექტემბერი), წმ. ქეთევან დედოფალი (26 სექტემბერი), ჯვართამაღლება (27 სექტემბერი)", fastingNote: "ჯვართამაღლების დღე (27 სექტემბერი) — მარხვის დღე.", readingPrompt: "გაეცანი წმ. ქეთევან დედოფლის ისტორიას და ჯვრის სიმბოლიკას." },
    en: { monthName: "September", season: "Ecclesiastical New Year & Elevation of the Cross", feasts: "Nativity of Mary (Sep 21), St. Queen Ketevan (Sep 26), Elevation of the Cross (Sep 27)", fastingNote: "Strict fast on the Elevation of the Cross (Sep 27).", readingPrompt: "Read St. Queen Ketevan's witness and the theology of the Cross." },
  },
  {
    month: 9,
    relatedNodeId: "grigol-khandzteli",
    ka: { monthName: "ოქტომბერი", season: "სვეტიცხოვლობა და ტაო-კლარჯეთის მემკვიდრეობა", feasts: "სვეტიცხოვლობა (14 ოქტომბერი), წმ. გრიგოლ ხანძთელი (18 ოქტომბერი)", fastingNote: "ჩვეულებრივი ოთხშაბათ-პარასკევის რიტმი.", readingPrompt: "გახსენი სვეტიცხოვლისა და გრიგოლ ხანძთელის კვანძები." },
    en: { monthName: "October", season: "Svetitskhovloba & Georgian Heritage", feasts: "Svetitskhovloba (Oct 14), St. Grigol Khandzteli (Oct 18)", fastingNote: "Standard Wednesday and Friday fasting rhythm.", readingPrompt: "Explore Svetitskhoveli Cathedral and Grigol Khandzteli." },
  },
  {
    month: 10,
    relatedNodeId: "chrysostom",
    ka: { monthName: "ნოემბერი", season: "გიორგობა და შობის მარხვის დასაწყისი", feasts: "მთავარანგელოზობა (21 ნოემბერი), გიორგობა (23 ნოემბერი), წმ. იოანე ოქროპირი (26 ნოემბერი)", fastingNote: "28 ნოემბრიდან იწყება 40-დღიანი შობის მარხვა.", readingPrompt: "წაიკითხე ყინწვისის მთავარანგელოზის ფრესკა და იოანე ოქროპირის ლიტურგია." },
    en: { monthName: "November", season: "Archangels, St. George & Nativity Fast", feasts: "Archangels (Nov 21), St. George (Nov 23), St. John Chrysostom (Nov 26)", fastingNote: "40-day Nativity Fast begins on November 28.", readingPrompt: "Inspect the Kintsvisi Archangel X-Ray and Chrysostom's Liturgy." },
  },
  {
    month: 11,
    relatedNodeId: "grigol-peradze",
    ka: { monthName: "დეკემბერი", season: "შობის მარხვა — მოლოდინისა და სინათლის თვე", feasts: "ტაძრად მიყვანება (4 დეკემბერი), წმ. გრიგოლ ფერაძე (6 დეკემბერი), ბარბარობა (17 დეკემბერი), ნიკოლოზობა (19 დეკემბერი)", fastingNote: "შობის მარხვა (28 ნოემბერი – 6 იანვარი) — სიკეთის, მოწყალებისა და სიმშვიდის თვე.", readingPrompt: "წაიკითხე წმ. გრიგოლ ფერაძის ისტორია და წინასწარმეტყველ ესაიას 53-ე თავი." },
    en: { monthName: "December", season: "Nativity Fast — Month of Light & Expectancy", feasts: "Entry of Mary (Dec 4), St. Grigol Peradze (Dec 6), St. Barbara (Dec 17), St. Nicholas (Dec 19)", fastingNote: "Nativity Fast (Nov 28 – Jan 6) — season of generosity and quiet anticipation.", readingPrompt: "Read St. Grigol Peradze's story and Isaiah's prophecies." },
  },
];

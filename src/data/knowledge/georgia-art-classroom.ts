export interface SacredMapPin {
  id: string;
  group: "georgia" | "assyrian" | "councils" | "abroad";
  x: number; // 0..100 normalized map x
  y: number; // 0..100 normalized map y
  coords: string;
  relatedNodeId: string;
  ka: { name: string; caption: string };
  en: { name: string; caption: string };
}

export interface GeorgianGospelManuscript {
  id: string;
  year: string;
  location: string;
  relatedNodeId: string;
  ka: { name: string; features: string; marginalia: string };
  en: { name: string; features: string; marginalia: string };
}

export interface AutocephalyMilestone {
  year: string;
  relatedNodeId: string;
  ka: { title: string; detail: string };
  en: { title: string; detail: string };
}

export interface HagiographyDrama {
  id: string;
  year: string;
  author: string;
  relatedNodeId: string;
  ka: { title: string; setting: string; drama: string; legacy: string };
  en: { title: string; setting: string; drama: string; legacy: string };
}

export interface ProphetVsEmpire {
  id: string;
  century: string;
  relatedNodeId: string;
  ka: { prophet: string; empire: string; clash: string; message: string };
  en: { prophet: string; empire: string; clash: string; message: string };
}

export interface MasterpieceHotspot {
  id: string;
  x: number; // percentage 0..100
  y: number;
  ka: { label: string; note: string };
  en: { label: string; note: string };
}

export interface MasterpieceXRay {
  id: string;
  year: string;
  image: string;
  relatedNodeId: string;
  ka: { title: string; artist: string; intro: string };
  en: { title: string; artist: string; intro: string };
  hotspots: MasterpieceHotspot[];
}

export interface TeacherLessonPlan {
  id: string;
  grade: string;
  duration: string;
  relatedNodeId: string;
  ka: {
    title: string;
    objective: string;
    steps: string[];
    discussionQuestions: string[];
  };
  en: {
    title: string;
    objective: string;
    steps: string[];
    discussionQuestions: string[];
  };
}

export interface FamilyEveningStory {
  id: string;
  ageGroup: string;
  relatedNodeId: string;
  ka: { title: string; story: string; bedtimeQuestion: string };
  en: { title: string; story: string; bedtimeQuestion: string };
}

export interface CompassQuestion {
  id: string;
  ka: { prompt: string; options: Array<{ label: string; archetype: "logos" | "mercy" | "stillness" | "courage" }> };
  en: { prompt: string; options: Array<{ label: string; archetype: "logos" | "mercy" | "stillness" | "courage" }> };
}

export interface CompassResult {
  archetype: "logos" | "mercy" | "stillness" | "courage";
  recommendedNodes: string[];
  ka: { title: string; summary: string; book: string };
  en: { title: string; summary: string; book: string };
}

/** #6 Interactive Sacred Map — 20 Real Geo Pins (Georgia, Assyrian Fathers, Councils, Abroad) */
export const SACRED_MAP_PINS: SacredMapPin[] = [
  { id: "pin-mtskheta", group: "georgia", x: 76, y: 31, coords: "41.84°N 44.72°E", relatedNodeId: "st-nino",
    ka: { name: "მცხეთა (სვეტიცხოველი და ჯვარი)", caption: "ქართლის სულიერი ცენტრი IV საუკუნიდან." },
    en: { name: "Mtskheta (Svetitskhoveli & Jvari)", caption: "Spiritual capital of Iberia since the 4th century." } },
  { id: "pin-gelati", group: "georgia", x: 71, y: 29, coords: "42.29°N 42.77°E", relatedNodeId: "petritsi",
    ka: { name: "გელათის აკადემია", caption: "1106 წ. · დავით აღმაშენებლის „მეორე ათენი“." },
    en: { name: "Gelati Academy", caption: "1106 AD · King David's 'Second Athens.'" } },
  { id: "pin-bolnisi", group: "georgia", x: 75, y: 36, coords: "41.45°N 44.54°E", relatedNodeId: "st-nino",
    ka: { name: "ბოლნისის სიონი", caption: "493 წ. · უძველესი დათარიღებული წარწერა საქართველოში." },
    en: { name: "Bolnisi Sioni", caption: "493 AD · Oldest dated Georgian inscription inside Georgia." } },
  { id: "pin-kintsvisi", group: "georgia", x: 73, y: 32, coords: "41.96°N 43.84°E", relatedNodeId: "rustaveli",
    ka: { name: "ყინწვისი", caption: "XIII ს. · ლაპის-ლაზულის მთავარანგელოზის ფრესკა." },
    en: { name: "Kintsvisi", caption: "13th c. · Lapis lazuli Archangel fresco." } },
  { id: "pin-vardzia", group: "georgia", x: 71, y: 37, coords: "41.38°N 43.28°E", relatedNodeId: "rustaveli",
    ka: { name: "ვარძია", caption: "1185 წ. · 13-სართულიანი კლდის სამონასტრო ქალაქი." },
    en: { name: "Vardzia", caption: "1185 AD · 13-tier rock-hewn monastic city." } },
  { id: "pin-gergeti", group: "georgia", x: 76, y: 24, coords: "42.66°N 44.62°E", relatedNodeId: "palamas",
    ka: { name: "გერგეტის სამება", caption: "2,170 მ · მყინვარწვერის ძირას." },
    en: { name: "Gergeti Trinity", caption: "2,170 m beneath Mount Kazbek." } },
  { id: "pin-zedazeni", group: "assyrian", x: 77, y: 30, coords: "41.87°N 44.76°E", relatedNodeId: "st-nino",
    ka: { name: "ზედაზენი (წმ. იოანე)", caption: "VI ს. · 13 ასურელი მამის სულიერი ცენტრი." },
    en: { name: "Zedazeni (St. John)", caption: "6th c. · Spiritual center of the 13 Assyrian Fathers." } },
  { id: "pin-gareja", group: "assyrian", x: 80, y: 36, coords: "41.45°N 45.38°E", relatedNodeId: "evagrius",
    ka: { name: "დავით გარეჯის ლავრა", caption: "VI ს. · კლდეში ნაკვეთი უდაბნოს ლავრა." },
    en: { name: "David Gareja Lavra", caption: "6th c. · Rock-hewn desert monastery." } },
  { id: "pin-alaverdi", group: "assyrian", x: 82, y: 30, coords: "42.03°N 45.38°E", relatedNodeId: "arsen-ikaltoeli",
    ka: { name: "ალავერდი და იყალთო", caption: "VI–XII სს. · წმ. იოსები, წმ. ზენონი და იყალთოს აკადემია." },
    en: { name: "Alaverdi & Ikalto", caption: "6th–12th c. · Monastic cathedral & medieval academy." } },
  { id: "pin-shiomgvime", group: "assyrian", x: 74, y: 30, coords: "41.86°N 44.64°E", relatedNodeId: "grigol-khandzteli",
    ka: { name: "შიომღვიმე", caption: "VI ს. · წმ. შიო მღვიმელის სავანე." },
    en: { name: "Shio-Mgvime", caption: "6th c. · Canyon monastery of St. Shio." } },
  { id: "pin-nicaea", group: "councils", x: 47, y: 40, coords: "40.43°N 29.72°E", relatedNodeId: "nicaea-325",
    ka: { name: "ნიკეა (I და VII კრებები)", caption: "325 და 787 წწ. · მრწამსი და ხატთაყვანისცემა." },
    en: { name: "Nicaea (Councils I & VII)", caption: "325 & 787 AD · The Creed & Sacred Icons." } },
  { id: "pin-constantinople", group: "councils", x: 44, y: 37, coords: "41.01°N 28.98°E", relatedNodeId: "chrysostom",
    ka: { name: "კონსტანტინოპოლი (II, V, VI კრებები)", caption: "აია-სოფია · 381, 553 და 681 წწ. კრებები." },
    en: { name: "Constantinople (Councils II, V, VI)", caption: "Hagia Sophia · Councils of 381, 553 & 681 AD." } },
  { id: "pin-ephesus", group: "councils", x: 43, y: 50, coords: "37.94°N 27.34°E", relatedNodeId: "john-1",
    ka: { name: "ეფესო (III კრება)", caption: "431 წ. · იოანე ღვთისმეტყველის ქალაქი." },
    en: { name: "Ephesus (Council III)", caption: "431 AD · City of St. John the Theologian." } },
  { id: "pin-chalcedon", group: "councils", x: 46, y: 38, coords: "40.99°N 29.03°E", relatedNodeId: "chalcedon-451",
    ka: { name: "ქალკედონი (IV კრება)", caption: "451 წ. · ორი ბუნება ერთ პიროვნებაში." },
    en: { name: "Chalcedon (Council IV)", caption: "451 AD · Two full natures in one Person." } },
  { id: "pin-athens", group: "councils", x: 34, y: 51, coords: "37.98°N 23.73°E", relatedNodeId: "paul-athens",
    ka: { name: "ათენი (არეოპაგი)", caption: "51 წ. · პავლე მოციქულის დიალოგი ფილოსოფოსებთან." },
    en: { name: "Athens (Areopagus)", caption: "51 AD · St. Paul's dialogue with Greek philosophers." } },
  { id: "pin-rome", group: "councils", x: 18, y: 38, coords: "41.90°N 12.50°E", relatedNodeId: "justin-martyr",
    ka: { name: "რომი", caption: "პეტრესა და პავლეს მოწამეობა · ადრეული კატაკომბები." },
    en: { name: "Rome", caption: "Apostles Peter & Paul · Early Christian catacombs." } },
  { id: "pin-athos", group: "abroad", x: 37, y: 42, coords: "40.25°N 24.28°E", relatedNodeId: "giorgi-mtatsmindeli",
    ka: { name: "ათონის ივერთა მონასტერი", caption: "980 წ. · ქართული მწიგნობრობის ოქროს სკოლა." },
    en: { name: "Iviron Monastery (Mount Athos)", caption: "980 AD · Golden school of Georgian translation." } },
  { id: "pin-jerusalem", group: "abroad", x: 60, y: 74, coords: "31.77°N 35.21°E", relatedNodeId: "rustaveli",
    ka: { name: "იერუსალიმის ჯვრის მონასტერი", caption: "XI ს. · რუსთაველის ფრესკა და ქართული კერა." },
    en: { name: "Monastery of the Cross (Jerusalem)", caption: "11th c. · Rustaveli fresco & Georgian library." } },
  { id: "pin-sinai", group: "abroad", x: 58, y: 86, coords: "28.56°N 33.98°E", relatedNodeId: "ioane-zosime",
    ka: { name: "სინას მთა (ქართული კოლექცია)", caption: "VI–XI სს. · ხანმეტი პალიმფსესტები და იოანე ზოსიმე." },
    en: { name: "Mount Sinai Georgian Library", caption: "6th–11th c. · Khanmeti palimpsests & Ioane Zosime." } },
  { id: "pin-petritsoni", group: "abroad", x: 38, y: 33, coords: "41.94°N 24.85°E", relatedNodeId: "petritsi",
    ka: { name: "პეტრიწონი (ბულგარეთი)", caption: "1083 წ. · იოანე პეტრიწის სემინარია." },
    en: { name: "Petritsoni (Bachkovo, Bulgaria)", caption: "1083 AD · Georgian seminary of Ioane Petritsi." } },
];

/** #7 Georgian Illuminated Gospels & Human Scribe Marginalia (5 Masterworks) */
export const GEORGIAN_GOSPELS_MARGINALIA: GeorgianGospelManuscript[] = [
  { id: "adishi", year: "897 წ.", location: "შატბერდი → სვანეთი (მესტიის მუზეუმი)", relatedNodeId: "grigol-khandzteli",
    ka: { name: "ადიშის ოთხთავი", features: "უძველესი დათარიღებული ქართული ოთხთავი, შესრულებული ასომთავრულით პერგამენტზე; შემოგვინახა ძველი ქართული თარგმანის უნიკალური რედაქცია.", marginalia: "„მე, მიქაელ ცოდვილმან დავწერე ესე წმინდა ოთხთავი... მომიხსენეთ ლოცვათა თქვენთა შინა.“" },
    en: { name: "Adishi Gospels (897 AD)", features: "Oldest dated Georgian Gospel book, written in Asomtavruli on parchment and preserved for centuries in Svaneti.", marginalia: "'I, humble Michael, copied this Gospel... remember me in your prayers.'" } },
  { id: "jruchi", year: "936–940 წწ.", location: "შატბერდი → ხელნაწერთა ეროვნული ცენტრი", relatedNodeId: "grigol-khandzteli",
    ka: { name: "ჯრუჭის I ოთხთავი", features: "ცნობილია მხატვარ თევდორეს ექსპრესიული მინიატურებით და ჯვარცმისა და განკურნების ცოცხალი სცენებით.", marginalia: "„ხელი ჩემი მიწად იქცევა, ხოლო ნაწერი ესე დარჩება უკუნისამდე.“" },
    en: { name: "Jruchi I Gospels (936 AD)", features: "Renowned for master illuminator Tevdore's expressive narrative miniatures.", marginalia: "'My hand will return to dust, yet these written words shall remain.'" } },
  { id: "alaverdi-gospel", year: "1054 წ.", location: "შავი მთა (ანტიოქია) → ალავერდი", relatedNodeId: "giorgi-mtatsmindeli",
    ka: { name: "ალავერდის ოთხთავი", features: "შეიცავს ედესის ხელთუქმნელი ხატისა და მეფე აბგარის წერილის უნიკალურ ქართულ ტექსტსა და ოქროთი შესრულებულ კანონებს.", marginalia: "„ზამთრის სიცივემ თითები გამიყინა, მაგრამ სიყვარულით დავასრულე ესე საქმე.“" },
    en: { name: "Alaverdi Gospels (1054 AD)", features: "Copied by Georgian monks on the Black Mountain near Antioch with golden Eusebian Canon tables.", marginalia: "'Winter cold stiffened my fingers, yet love carried this book to its final page.'" } },
  { id: "gelati-gospel", year: "XII ს.", location: "გელათის მონასტერი", relatedNodeId: "petritsi",
    ka: { name: "გელათის ოთხთავი", features: "240-ზე მეტი ოქროსფონიანი მინიატურა — ქართული წიგნის ხელოვნების ოქროს მწვერვალი.", marginalia: "სპეციალური სამეცნიერო სქოლიოები არშიებზე, სადაც ბერძნული და ქართული ტერმინები შედარებულია." },
    en: { name: "Gelati Gospels (12th c.)", features: "Over 240 luminous gold-ground miniatures marking the apex of Georgian manuscript art.", marginalia: "Rich philological margin notes comparing Greek and Georgian theological terms." } },
  { id: "vani-gospel", year: "XII–XIII სს.", location: "კონსტანტინოპოლი (თამარ მეფის დაკვეთით)", relatedNodeId: "rustaveli",
    ka: { name: "ვანის ოთხთავი", features: "თამარ მეფის დაკვეთით ბერძენი ოსტატის მიქაელ კორესელის მიერ მოხატული და იოანე უღირსის გადაწერილი შედევრი.", marginalia: "„დაიწერა წმინდა ოთხთავი ესე ბრძანებითა და საფასითა ღმრთისა მიერ გვირგვინოსანისა თამარ დედოფლისათა.“" },
    en: { name: "Vani Gospels (12th–13th c.)", features: "Commissioned by Queen Tamar in Constantinople — a jewel of Byzantine-Georgian artistic dialogue.", marginalia: "'Commissioned by Queen Tamar, crowned by God, for the illumination of readers.'" } },
];

/** #8 Autocephaly & Modern Georgian Church Chronicle (8 Milestones) */
export const AUTOCEPHALY_CHRONICLE: AutocephalyMilestone[] = [
  { year: "486 წ.", relatedNodeId: "st-nino",
    ka: { title: "პირველი ავტოკეფალია (ვახტანგ გორგასლის ეპოქა)", detail: "ანტიოქიის საპატრიარქოს თანხმობით მცხეთაში დადგინდა პირველი კათოლიკოსი პეტრე — საქართველოს ეკლესიამ თვითმმართველობა მოიპოვა." },
    en: { title: "Early Autocephaly (King Vakhtang Gorgasali)", detail: "With Antioch's blessing, Catholicos Peter was installed in Mtskheta, establishing Georgian ecclesiastical self-governance." } },
  { year: "1057 წ.", relatedNodeId: "giorgi-mtatsmindeli",
    ka: { title: "გიორგი მთაწმინდელი ანტიოქიის კრებაზე", detail: "ბრწყინვალე თეოლოგიური და ისტორიული არგუმენტაციით დაიცვა საქართველოს ეკლესიის სამოციქულო დამოუკიდებლობა." },
    en: { title: "St. Giorgi Mtatsmindeli at Antioch", detail: "Defended the apostolic autocephaly of the Georgian Church through brilliant historical scholarship." } },
  { year: "1104 წ.", relatedNodeId: "arsen-ikaltoeli",
    ka: { title: "რუის-ურბნისის საეკლესიო კრება", detail: "დავით აღმაშენებელმა და წმინდა მამებმა განაახლეს საეკლესიო და სახელმწიფო წესრიგი, რითაც საფუძველი ჩაეყარა ოქროს ხანას." },
    en: { title: "Council of Ruisi-Urbnisi", detail: "King David the Builder's reform council uniting moral integrity, education, and civic renewal." } },
  { year: "1811 წ.", relatedNodeId: "ilia-chavchavadze",
    ka: { title: "ავტოკეფალიის იძულებითი გაუქმება", detail: "რუსეთის იმპერიამ გააუქმა საქართველოს 1300-წლიანი ავტოკეფალია და შეზღუდა ქართული გალობა და ღვთისმსახურება." },
    en: { title: "Forced Abolition of Autocephaly", detail: "The Russian Empire abolished Georgia's 1,300-year autocephaly and suppressed Georgian liturgical chant." } },
  { year: "1917 წ. (12 მარტი)", relatedNodeId: "grigol-peradze",
    ka: { title: "ავტოკეფალიის აღდგენა სვეტიცხოველში", detail: "ქართველმა სასულიერო პირებმა და ინტელიგენციამ სვეტიცხოველში საზეიმოდ აღადგინეს საქართველოს ეკლესიის დამოუკიდებლობა." },
    en: { title: "Restoration of Autocephaly at Svetitskhoveli", detail: "Georgian clergy and scholars solemnly restored the Church's independence on March 12, 1917." } },
  { year: "1917–1927 წწ.", relatedNodeId: "grigol-peradze",
    ka: { title: "წმ. კირიონ II და წმ. ამბროსი ხელაია", detail: "პატრიარქმა ამბროსი ხელაიამ გენუის კონფერენციას (1922) მისწერა მემორანდუმი საქართველოს თავისუფლების დასაცავად: „ჩემი სული ღმერთს ეკუთვნის, ჩემი გული — სამშობლოს“." },
    en: { title: "Patriarchs Kirion II & Ambrosi Khelaia", detail: "Patriarch Ambrosi addressed the 1922 Genoa Conference defending Georgian freedom: 'My soul belongs to God, my heart to my homeland.'" } },
  { year: "1921–1945 წწ.", relatedNodeId: "grigol-peradze",
    ka: { title: "წმ. ექვთიმე თაყაიშვილი — „საქართველოს მეჭურჭლეთუხუცესი“", detail: "24 წელი საფრანგეთში შიმშილისა და ომის პირობებში უვნებლად შეინახა და სამშობლოში დააბრუნა საქართველოს საეკლესიო და ეროვნული განძი." },
    en: { title: "St. Ekvtime Takaishvili — Guardian of Georgia's Treasure", detail: "Protected Georgia's national and ecclesiastical treasures through 24 years of exile in France and returned every piece intact." } },
  { year: "1990 წ.", relatedNodeId: "st-nino",
    ka: { title: "მსოფლიო საპატრიარქოს მიერ ავტოკეფალიის ოფიციალური დადასტურება", detail: "კონსტანტინოპოლის მსოფლიო საპატრიარქომ სპეციალური ტომოსით დაადასტურა საქართველოს ეკლესიის უძველესი ავტოკეფალია და საპატრიარქო ღირსება." },
    en: { title: "Ecumenical Patriarchate Confirmation Tomos", detail: "Constantinople formally affirmed the ancient autocephaly and patriarchal dignity of the Georgian Orthodox Church." } },
];

/** #9 Georgian Hagiography Geo-Dramas (3 Masterpieces) */
export const HAGIOGRAPHY_GEO_DRAMAS: HagiographyDrama[] = [
  { id: "shushanik-drama", year: "476–483 წწ.", author: "იაკობ ცურტაველი", relatedNodeId: "peter-iberian",
    ka: { title: "„შუშანიკის წამება“", setting: "ცურტავი (ქვემო ქართლი) · სპარსეთის იმპერიის წნეხი", drama: "პიტიახში ვარსქენი პოლიტიკური კარიერისთვის უარყოფს რწმენას და ცოლსაც იმავეს აიძულებს. დედოფალი შუშანიკი უარს ამბობს სინდისის გაყიდვაზე.", legacy: "ქართული ლიტერატურის პირველი შემორჩენილი ძეგლი — ცოცხალი ფსიქოლოგიური დრამა თავისუფლებაზე." },
    en: { title: "The Passion of St. Shushanik", setting: "Tsurtavi (Kvemo Kartli) · Sasanian Pressure", drama: "Governor Varsken abandons his faith for imperial favor and tries to force his wife; Queen Shushanik refuses to trade her conscience.", legacy: "Oldest surviving work of Georgian literature — a psychological masterpiece on moral courage." } },
  { id: "abo-drama", year: "786–790 წწ.", author: "იოანე საბანისძე", relatedNodeId: "grigol-khandzteli",
    ka: { title: "„აბო თბილელის წამება“", setting: "თბილისი (არაბთა საამირო) · VIII საუკუნე", drama: "ბაღდადიდან ჩამოსული ახალგაზრდა არაბი მენელსაცხებლე აბო თბილისში სწავლობს ქართულ ენას, კითხულობს სახარებას და თავისუფალი არჩევანით ქრისტიანი ხდება.", legacy: "აჩვენებს, რომ ქრისტიანული და ქართული კულტურა ღიაა ნებისმიერი ადამიანისთვის, ვინც მას გულით აირჩევს." },
    en: { title: "The Martyrdom of Abo of Tbilisi", setting: "8th c. Tbilisi under Arab Rule", drama: "A young Arab perfumer from Baghdad learns Georgian in Tbilisi, studies Scripture, and freely embraces Christianity.", legacy: "Celebrates Georgian identity as a welcoming cultural and spiritual home." } },
  { id: "khandzteli-drama", year: "951 წ.", author: "გიორგი მერჩულე", relatedNodeId: "grigol-khandzteli",
    ka: { title: "„გრიგოლ ხანძთელის ცხოვრება“", setting: "ტაო-კლარჯეთი (ხანძთა, შატბერდი, ოპიზა)", drama: "როგორ აშენებს განათლებული მოძღვარი ველურ ხეობებში სკოლებს, ბიბლიოთეკებსა და მონასტრებს და უშიშრად ამხელს მეფეებსაც კი.", legacy: "აქ დაიწერა ქართული კულტურული ერთობის კლასიკური ფორმულა: „ქართლად ფრიადი ქვეყანა აღირაცხების, რომელსაცა შინა ქართულითა ენითა ჟამი შეიწირვის“." },
    en: { title: "Life of Grigol Khandzteli", setting: "Tao-Klarjeti Monastic Republic", drama: "A scholar-monk transforms rugged canyons into vibrant schools and scriptoria while speaking truth to kings.", legacy: "Defines Georgia through shared language, culture, and prayer." } },
];

/** #10 Prophets vs. Empires (5 Confrontations) */
export const PROPHETS_VS_EMPIRES: ProphetVsEmpire[] = [
  { id: "amos-samaria", century: "VIII ს. ძვ.წ.", relatedNodeId: "amos",
    ka: { prophet: "ამოსი (მწყემსი)", empire: "მდიდარი სამარიის ელიტა", clash: "სპილოს ძვლის სასახლეების წინააღმდეგ, სადაც ღარიბებს წყვილ სანდალზე ყიდდნენ.", message: "„მომაშორე შენი სიმღერების ხმაური — იდინოს სამართალმა წყალივით!“" },
    en: { prophet: "Amos (Shepherd)", empire: "Wealthy Elite of Samaria", clash: "Confronted ivory palaces built by exploiting the poor.", message: "'Let justice roll down like waters, and righteousness like an ever-flowing stream!'" } },
  { id: "isaiah-assyria", century: "VIII ს. ძვ.წ.", relatedNodeId: "isa-53",
    ka: { prophet: "ესაია", empire: "ასურეთის სამხედრო იმპერია", clash: "უძლიერესი სამხედრო მანქანის ალყის წინაშე სიმშვიდისა და იმედის დაცვა.", message: "იმპერიები ქრება, სამართლიანობა და მშვიდობა კი რჩება." },
    en: { prophet: "Isaiah", empire: "Neo-Assyrian Empire", clash: "Spoke calm faith when the Assyrian war machine besieged Jerusalem.", message: "Empires vanish; compassion and justice endure." } },
  { id: "jeremiah-babylon", century: "VI ს. ძვ.წ.", relatedNodeId: "jeremiah",
    ka: { prophet: "იერემია", empire: "ბაბილონი და კორუმპირებული სასამართლო", clash: "ციხეში ჩასვეს სიმართლის თქმის გამო, მაგრამ ტყვეებს ურჩია: „იზრუნეთ იმ ქალაქის მშვიდობაზე, სადაც ცხოვრობთ“.", message: "რწმენა კედლებზე კი არა, ადამიანის გულში იწერება." },
    en: { prophet: "Jeremiah", empire: "Babylon & Corrupt Rulers", clash: "Imprisoned for honesty, yet wrote exiles to 'seek the peace of the city where you live.'", message: "The New Covenant is written not on stone, but on the human heart." } },
  { id: "daniel-babylon", century: "VI ს. ძვ.წ.", relatedNodeId: "daniel",
    ka: { prophet: "დანიელი", empire: "ბაბილონისა და სპარსეთის კარი", clash: "იმპერიის ოქროს კერპის თაყვანისცემაზე მშვიდი უარი.", message: "ყველა ადამიანური იმპერია თიხის ფეხებზე დგას." },
    en: { prophet: "Daniel", empire: "Babylon & Persia", clash: "Calm refusal to bow to imperial idols.", message: "Every human empire stands on feet of clay." } },
  { id: "john-rome", century: "I ს. ახ.წ.", relatedNodeId: "revelation",
    ka: { prophet: "იოანე პატმოსზე", empire: "რომის იმპერია (დომიციანე)", clash: "გადასახლებიდან დაწერილი გამოცხადება — სიმბოლური წინააღმდეგობა იმპერატორის კულტისადმი.", message: "ისტორიის ცენტრში მტაცებელი მხეცი კი არა, თავმდაბალი კრავი დგას." },
    en: { prophet: "John on Patmos", empire: "Roman Empire (Domitian)", clash: "Written in exile as poetic resistance to emperor worship.", message: "At history's center stands not a conquering beast, but the self-giving Lamb." } },
];

/** #11 Interactive Masterpiece X-Ray (4 World Masterpieces with Hotspots) */
export const MASTERPIECE_XRAYS: MasterpieceXRay[] = [
  {
    id: "rublev-xray",
    year: "1425 წ.",
    image: "/plates/rublev-trinity.jpg",
    relatedNodeId: "palamas",
    ka: { title: "წმინდა სამება (სტუმართმოყვარეობა აბრაამისა)", artist: "ანდრეი რუბლიოვი", intro: "დააჭირე წერტილებს ხატზე: როგორ გადააქცია რუბლიოვმა აბრაამის სტუმრები სიყვარულისა და პერიქორესისის მდუმარე დიალოგად." },
    en: { title: "The Holy Trinity", artist: "Andrei Rublev", intro: "Tap the markers to see how Rublev turned Abraham's three guests into a silent visual symphony of love." },
    hotspots: [
      { id: "r1", x: 50, y: 24, ka: { label: "შუა ანგელოზი", note: "მუქი წითელი (განკაცება) და ლურჯი (ღვთაებრიობა) — ქრისტეს სიმბოლო, რომელიც მშვიდად იხრება მარცხნივ." }, en: { label: "Central Angel", note: "Deep crimson (humanity) and blue (divinity) — Christ inclining gently in dialogue." } },
      { id: "r2", x: 50, y: 61, ka: { label: "ევქარისტიის თასი", note: "კომპოზიციის გეომეტრიული ცენტრი — სამივე ანგელოზის მზერა და წრე ამ თასის გარშემო იკვრება." }, en: { label: "Eucharistic Chalice", note: "Geometric center of the circle formed by all three angels." } },
      { id: "r3", x: 50, y: 83, ka: { label: "თავისუფალი ადგილი მაგიდასთან", note: "მაგიდის წინა მხარე ღიაა — რუბლიოვი მაყურებელს (შენ!) მეოთხე სტუმრად იწვევს სიყვარულის წრეში." }, en: { label: "Open Seat for the Viewer", note: "The front of the table is intentionally open — inviting YOU into the circle of communion." } },
    ],
  },
  {
    id: "rembrandt-xray",
    year: "1669 წ.",
    image: "/plates/rembrandt-prodigal.jpg",
    relatedNodeId: "luke",
    ka: { title: "უძღები შვილის დაბრუნება", artist: "რემბრანდტი", intro: "მხატვრის ბოლო დიდი შედევრი — ლუკა 15-ის უპირობო მიტევების ფსიქოლოგიური სიღრმე." },
    en: { title: "Return of the Prodigal Son", artist: "Rembrandt van Rijn", intro: "Rembrandt's final masterwork illuminating Luke 15's unconditional forgiveness." },
    hotspots: [
      { id: "rem1", x: 34, y: 45, ka: { label: "მამის ორი განსხვავებული ხელი", note: "ერთი ხელი ძლიერი და მამაკაცურია (მხარდაჭერა), მეორე — ნაზი და დედობრივი (ალერსი). ღმერთის სიყვარული ორივეს აერთიანებს." }, en: { label: "Father's Two Different Hands", note: "One hand is strong and masculine, the other gentle and maternal — uniting protection and tenderness." } },
      { id: "rem2", x: 33, y: 66, ka: { label: "დაბრუნებული შვილის თავი", note: "გაპარსული თავი და დახეული ტანსაცმელი — მაგრამ მამის გულზე მიყრდნობილი სიმშვიდე." }, en: { label: "The Returning Son", note: "Tattered clothes and bare feet, yet resting completely safe against his father's heart." } },
      { id: "rem3", x: 75, y: 43, ka: { label: "უფროსი ძმა ჩრდილში", note: "ხელებგადაჯვარედინებული დგას მოშორებით — შეხსენება, რომ გულცივი მორალიზმი სიხარულის მიღმა გვტოვებს." }, en: { label: "Elder Brother in Shadow", note: "Arms folded in judgment — warning that rigid self-righteousness keeps us outside joy." } },
    ],
  },
  {
    id: "michelangelo-xray",
    year: "1512 წ.",
    image: "/plates/creation-of-adam.jpg",
    relatedNodeId: "gen-1",
    ka: { title: "ადამის შექმნა", artist: "მიქელანჯელო (სიქსტის კაპელა)", intro: "დაბადება 1:27-ის მსოფლიო სიმბოლო — სიცოცხლის ნაპერწკალი და ადამიანის თავისუფლება." },
    en: { title: "The Creation of Adam", artist: "Michelangelo", intro: "World icon of Genesis 1:27 — the spark of life and human freedom." },
    hotspots: [
      { id: "m1", x: 47, y: 44, ka: { label: "თითებს შორის პატარა მანძილი", note: "ღმერთის თითი სრულად გაწვდილია, ადამის თითი კი ოდნავ მოდუნებული — ღმერთი აძლევს თავისუფლებას, ადამმა თავად უნდა გაიწოდოს ხელი." }, en: { label: "The Millimeter Gap", note: "God stretches fully forward; Adam's finger rests gently — symbolizing free will." } },
      { id: "m2", x: 70, y: 38, ka: { label: "მოსასხამი (გონების ფორმა)", note: "მრავალი მკვლევარი ამჩნევს, რომ ღმერთის მოსასხამი ადამიანის ტვინის ანატომიურ კონტურს იმეორებს — გონებისა და ლოგოსის საჩუქარი." }, en: { label: "The Shroud Outline", note: "Echoes the contour of the human brain — the gift of reason and consciousness." } },
    ],
  },
  {
    id: "gelati-xray",
    year: "1106–1130 წწ.",
    image: "/plates/gelati-monastery.jpg",
    relatedNodeId: "petritsi",
    ka: { title: "გელათის ანსამბლი და აკადემია", artist: "დავით აღმაშენებლის ეპოქა", intro: "როგორ გააერთიანა XII საუკუნის საქართველომ ტაძარი, უნივერსიტეტი და მსოფლიო ფილოსოფია ერთ ეზოში." },
    en: { title: "Gelati Monastery & Academy", artist: "Era of King David the Builder", intro: "How 12th-century Georgia united cathedral, university, and world philosophy in one courtyard." },
    hotspots: [
      { id: "g1", x: 48, y: 36, ka: { label: "მთავარი ტაძრის გუმბათი", note: "შიგნით ინახება XII საუკუნის ბრწყინვალე ოქროს მოზაიკა — ყოვლადწმინდა ღვთისმშობელი მთავარანგელოზებით." }, en: { label: "Main Cathedral Dome", note: "Houses the radiant 12th-century golden apse mosaic." } },
      { id: "g2", x: 26, y: 66, ka: { label: "აკადემიის შენობა", note: "აქ იოანე პეტრიწი ასწავლიდა პლატონს, პროკლეს, ასტრონომიას, მუსიკასა და ფილოსოფიას." }, en: { label: "The Academy Hall", note: "Where Ioane Petritsi taught philosophy, astronomy, mathematics, and music." } },
    ],
  },
];

/** #16 Teacher & Classroom Hub — 6 Ready 45-Minute Lesson Plans */
export const TEACHER_LESSON_PLANS: TeacherLessonPlan[] = [
  { id: "lesson-parables", grade: "5–8 კლასი", duration: "45 წთ", relatedNodeId: "luke",
    ka: {
      title: "რა არის იგავი? (კეთილი სამარიელი და უძღები შვილი)",
      objective: "მოსწავლეებმა გაიაზრონ, რატომ გვასწავლის სახარება ამბებით და არა მშრალი წესებით.",
      steps: ["0–10 წთ: წავიკითხოთ კეთილი სამარიელის იგავი ატლასიდან.", "10–25 წთ: განვიხილოთ რემბრანდტის „უძღები შვილი“ რენტგენის რეჟიმში.", "25–45 წთ: ჯგუფური დავალება — როგორ მოხდებოდა ეს ამბავი დღევანდელ სკოლაში?"],
      discussionQuestions: ["ვინ არის „მოყვასი“ დღევანდელ სამყაროში?", "რატომ გაუჭირდა უფროს ძმას პატიება?"],
    },
    en: {
      title: "How Parables Work (Good Samaritan & Prodigal Son)",
      objective: "Students discover why Jesus taught through vivid stories rather than abstract rules.",
      steps: ["0–10m: Read the Good Samaritan together.", "10–25m: Explore Rembrandt's Prodigal Son X-Ray.", "25–45m: Rewrite the parable in a modern school setting."],
      discussionQuestions: ["Who is our 'neighbor' today?", "Why did the elder brother struggle to celebrate?"],
    } },
  { id: "lesson-gelati", grade: "8–12 კლასი", duration: "45 წთ", relatedNodeId: "petritsi",
    ka: {
      title: "გელათის აკადემია — XII საუკუნის „მეორე ათენი“",
      objective: "საქართველოს ოქროს ხანის გაცნობა როგორც ევროპული განათლებისა და ფილოსოფიის ცენტრისა.",
      steps: ["0–10 წთ: სინქრონული ქრონიკა — რა ხდებოდა 1106 წელს საქართველოში, ბოლონიასა და ბიზანტიაში.", "10–25 წთ: იოანე პეტრიწი და ქართული ფილოსოფიური ენის შექმნა.", "25–45 წთ: დისკუსია — რატომ გახსნა დავით აღმაშენებელმა ერთ ეზოში ტაძარი და აკადემია?"],
      discussionQuestions: ["როგორ ეხმარება რწმენა და მეცნიერება ერთმანეთს?", "რომელი ქართული სიტყვები შექმნა პეტრიწმა?"],
    },
    en: {
      title: "Gelati Academy — The 12th-Century 'Second Athens'",
      objective: "Explore Georgia's Golden Age as a bridge of philosophy, science, and theology.",
      steps: ["0–10m: Compare 1106 Georgia with Bologna and Constantinople.", "10–25m: Ioane Petritsi's philosophical translations.", "25–45m: Discussion on uniting faith and higher education."],
      discussionQuestions: ["Why did King David place a university inside a monastery?", "How does translation enrich a language?"],
    } },
  { id: "lesson-science", grade: "9–12 კლასი / სტუდენტები", duration: "45 წთ", relatedNodeId: "lemaitre",
    ka: {
      title: "რწმენა და მეცნიერება: კეპლერი, მენდელი, ლემეტრი",
      objective: "სტერეოტიპის დამსხვრევა, თითქოს მეცნიერება და ქრისტიანობა ერთმანეთს ეწინააღმდეგება.",
      steps: ["0–15 წთ: ლოგოსის იდეა — რატომ სჯეროდათ მეცნიერებს, რომ სამყაროს კანონზომიერება აქვს.", "15–30 წთ: 3 პორტრეტი — გრეგორ მენდელი (გენეტიკა), ჟორჟ ლემეტრი (დიდი აფეთქება), ბლეზ პასკალი.", "30–45 წთ: დებატი — რას პასუხობს მეცნიერება („როგორ“) და რას — ფილოსოფია/რწმენა („რატომ“)?"],
      discussionQuestions: ["რატომ დაარქვა კეპლერმა ასტრონომიას „ღვთის ფიქრების წაკითხვა“?", "რა განსხვავებაა „როგორ“-სა და „რატომ“-ს შორის?"],
    },
    en: {
      title: "Faith & Science: Kepler, Mendel, Lemaître",
      objective: "Examine how belief in an intelligible cosmos (Logos) inspired modern science.",
      steps: ["0–15m: From Heraclitus and John 1 to the idea of laws of nature.", "15–30m: Profiles of Mendel, Lemaître, and Pascal.", "30–45m: 'How' vs. 'Why' — complementary modes of knowing."],
      discussionQuestions: ["Why did Lemaître separate physics from apologetics while remaining a priest?", "How do wonder and scientific inquiry reinforce each other?"],
    } },
  { id: "lesson-basil", grade: "5–9 კლასი", duration: "45 წთ", relatedNodeId: "basil-great",
    ka: {
      title: "როგორ გაჩნდა მსოფლიოში პირველი საავადმყოფო (ბასილიადა)",
      objective: "ქრისტიანული თანაგრძნობის გავლენა მედიცინასა და ადამიანის უფლებებზე.",
      steps: ["0–15 წთ: IV საუკუნის კაპადოკია — ბასილი დიდი, გრიგოლ ნოსელი და წმ. მაკრინე.", "15–30 წთ: რა იყო „ბასილიადა“ და როგორ შეიცვალა დამოკიდებულება ავადმყოფებისადმი.", "30–45 წთ: პრაქტიკული პროექტი — რა სიკეთე შეგვიძლია გავაკეთოთ ჩვენს თემში?"],
      discussionQuestions: ["რატომ არის საჯარო საავადმყოფო ცივილიზაციური რევოლუცია?", "როგორ უკავშირდება ეს წმ. ნინოს სამშობლოს?"],
    },
    en: {
      title: "How the World's First Public Hospital Began",
      objective: "Connect early Christian compassion to the birth of public healthcare and human rights.",
      steps: ["0–15m: 4th-century Cappadocia (St. Basil, St. Macrina, St. Gregory).", "15–30m: Inside the Basiliad — free care for all.", "30–45m: Student community care brainstorming."],
      discussionQuestions: ["Why was caring for strangers revolutionary in antiquity?", "How does Imago Dei shape human rights?"],
    } },
  { id: "lesson-symbols", grade: "5–10 კლასი", duration: "45 წთ", relatedNodeId: "john-damascus",
    ka: {
      title: "როგორ წავიკითხოთ ქართული ტაძარი და ფრესკა",
      objective: "მოსწავლეებმა მუზეუმსა და ტაძარში ამოიცნონ ძირითადი სიმბოლოები და ფერების ენა.",
      steps: ["0–15 წთ: ბოლნური ჯვარი, ვაზის ჯვარი, IC XC NIKA და 4 მახარებლის სიმბოლოები.", "15–30 წთ: ყინწვისის ფრესკის რენტგენი — რატომ არის ფონი ცისფერი და ოქროსფერი?", "30–45 წთ: სიმბოლოების ამოცნობის თამაში კლასში."],
      discussionQuestions: ["რატომ უწოდებდნენ ხატს „ფერებში დაწერილ სახარებას“?", "რომელი სიმბოლო გაგაკვირვა ყველაზე მეტად?"],
    },
    en: {
      title: "How to Read a Georgian Cathedral & Fresco",
      objective: "Equip students to recognize core symbols, colors, and architecture during museum or church visits.",
      steps: ["0–15m: Bolnisi Cross, Grapevine Cross, IC XC, and Four Evangelists.", "15–30m: Kintsvisi Archangel X-Ray and gold/lapis symbolism.", "30–45m: Classroom symbol-spotting activity."],
      discussionQuestions: ["Why are icons called 'the Gospel written in color'?", "Which symbol surprised you most?"],
    } },
  { id: "lesson-ai", grade: "10–12 კლასი / უნივერსიტეტი", duration: "45 წთ", relatedNodeId: "mamardashvili",
    ka: {
      title: "ადამიანი AI-ს ეპოქაში: ყურადღება, სიმართლე და თავისუფლება",
      objective: "უძველესი სიბრძნის (ევაგრე, კაპადოკიელები, მამარდაშვილი) დაკავშირება თანამედროვე ტექნოლოგიურ გამოწვევებთან.",
      steps: ["0–15 წთ: რა არის „ნეფსისი“ (სიფხიზლე) და სიმონა ვეილის „ყურადღება“?", "15–30 წთ: დისკუსია — რისი გაკეთება შეუძლია AI-ს და რისი — მხოლოდ ადამიანს?", "30–45 წთ: „ციფრული ჰიგიენის“ 5 წესის შექმნა კლასთან ერთად."],
      discussionQuestions: ["როგორ შევინარჩუნოთ შინაგანი სიჩუმე სმარტფონების ეპოქაში?", "რა არის პიროვნება?"],
    },
    en: {
      title: "Being Human in the Age of AI",
      objective: "Bridge Desert watchfulness (Nepsis) and Mamardashvili with modern digital ethics.",
      steps: ["0–15m: Evagrius's Nepsis and Simone Weil on attention.", "15–30m: Personhood vs. Algorithm discussion.", "30–45m: Co-authoring 5 personal habits for digital focus."],
      discussionQuestions: ["What can only a living person do?", "How do we protect stillness in a noisy feed?"],
    } },
];

/** #17 Family & Kids Evening Stories (12 Warm Stories for Ages 8–14) */
export const FAMILY_EVENING_STORIES: FamilyEveningStory[] = [
  { id: "fam-nino", ageGroup: "8–12 წ.", relatedNodeId: "st-nino",
    ka: { title: "1. ვაზის ჯვრის ამბავი", story: "ახალგაზრდა ნინომ მთები გადაიარა მხოლოდ ორი ვაზის რტოთი, რომლებიც საკუთარი თმით შეკრა ჯვრად. მას არ ჰყავდა ჯარი — ჰქონდა მხოლოდ სიკეთე და სიმშვიდე, რომელმაც მთელი საქართველო შეცვალა.", bedtimeQuestion: "შენი აზრით, რატომ აღმოჩნდა კეთილი სიტყვა ძალაზე ძლიერი?" },
    en: { title: "1. The Grapevine Cross", story: "Young Nino walked across mountains carrying two grapevine branches tied into a cross. Without an army, her kindness and healing transformed Georgia.", bedtimeQuestion: "Why is gentleness often stronger than force?" } },
  { id: "fam-basil", ageGroup: "8–12 წ.", relatedNodeId: "basil-great",
    ka: { title: "2. ქალაქი, სადაც ყველას უფასოდ მკურნალობდნენ", story: "როცა ბასილი დიდმა დაინახა, რომ ღარიბებს ექიმი არ ჰყავდათ, მან ააშენა „ბასილიადა“ — პირველი საჯარო საავადმყოფო მსოფლიოში, სადაც ყველა სტუმარივით მიიღეს.", bedtimeQuestion: "ვის შეგიძლია ხვალ პატარა სიკეთე გაუკეთო?" },
    en: { title: "2. The City of Healers", story: "Seeing sick people with nowhere to go, St. Basil built the world's first public hospital where every patient was welcomed like an honored guest.", bedtimeQuestion: "Who is one person you can help tomorrow?" } },
  { id: "fam-mendel", ageGroup: "9–14 წ.", relatedNodeId: "mendel",
    ka: { title: "3. ბერი და 28,000 ბარდის მცენარე", story: "მონასტრის წყნარ ბაღში ბერი გრეგორ მენდელი წლების განმავლობაში ითვლიდა ბარდის ყვავილებს — და ასე აღმოაჩინა გენეტიკის კანონები, რომლებზეც დღევანდელი მედიცინა დგას.", bedtimeQuestion: "რაზე დაკვირვება გიყვარს ბუნებაში ყველაზე მეტად?" },
    en: { title: "3. The Friar and 28,000 Pea Plants", story: "In a quiet abbey garden, Gregor Mendel patiently counted pea blossoms for years — discovering the laws of modern genetics.", bedtimeQuestion: "What in nature makes you most curious?" } },
  { id: "fam-david", ageGroup: "8–12 წ.", relatedNodeId: "ps-110",
    ka: { title: "4. მწყემსი ბიჭი და ქნარი", story: "სანამ დავითი მეფე გახდებოდა, ღამით ვარსკვლავების ქვეშ ცხვრებს უვლიდა და ქნარზე სიმღერებს (ფსალმუნებს) წერდა. სწორედ ამ მშვიდმა მუსიკამ ასწავლა მას გამბედაობა.", bedtimeQuestion: "რომელი მუსიკა გამშვიდებს, როცა დაღლილი ხარ?" },
    en: { title: "4. The Shepherd Boy and His Harp", story: "Before becoming king, young David watched sheep under the stars and composed songs of courage and gratitude — the Psalms.", bedtimeQuestion: "What song brings you peace?" } },
  { id: "fam-samaritan", ageGroup: "8–12 წ.", relatedNodeId: "luke",
    ka: { title: "5. უცნობი, რომელიც გაჩერდა", story: "გზაზე დაშავებულ ადამიანს ორმა დაკავებულმა გამვლელმა გვერდი აუარა; მხოლოდ უცხოელმა სამარიელმა გააჩერა ცხენი და დაეხმარა. იესომ თქვა: სწორედ ეს არის ნამდვილი მეგობრობა.", bedtimeQuestion: "როდის გაჩერებულხარ სხვის დასახმარებლად?" },
    en: { title: "5. The Stranger Who Stopped", story: "Two busy travelers walked past an injured man; only an outsider stopped to care for him. Jesus said that is what being a neighbor truly means.", bedtimeQuestion: "When have you paused to help someone?" } },
  { id: "fam-petritsi", ageGroup: "10–14 წ.", relatedNodeId: "petritsi",
    ka: { title: "6. ადამიანი, რომელმაც ახალი ქართული სიტყვები გამოიგონა", story: "გელათის აკადემიაში იოანე პეტრიწს სურდა, ქართველ ბავშვებს ურთულესი ფილოსოფია მშობლიურ ენაზე ესწავლათ — ამიტომ ათეულობით ლამაზი ახალი სიტყვა შექმნა.", bedtimeQuestion: "რომელი ქართული სიტყვა მოგწონს ყველაზე მეტად?" },
    en: { title: "6. The Word-Maker of Gelati", story: "So Georgian students could study astronomy and philosophy in their own tongue, Ioane Petritsi crafted dozens of brand-new Georgian words.", bedtimeQuestion: "What is your favorite word in your language?" } },
  { id: "fam-palimpsest", ageGroup: "9–14 წ.", relatedNodeId: "ioane-zosime",
    ka: { title: "7. საიდუმლო წიგნები სინას მთაზე", story: "უძველეს დროში ქაღალდი იშვიათი იყო, ამიტომ ბერები ძველ პერგამენტს რეცხავდნენ და ზემოდან ახალს წერდნენ. დღეს სპეციალური შუქით ქვედა, 1500 წლის წინანდელი ქართული ასოებიც იკითხება!", bedtimeQuestion: "რა წერილს დაუტოვებდი 1000 წლის შემდგომ მკითხველს?" },
    en: { title: "7. Secret Books of Mount Sinai", story: "Centuries ago monks reused rare parchment; today special light reveals hidden 1,500-year-old Georgian letters glowing underneath!", bedtimeQuestion: "What message would you leave for readers 1,000 years from now?" } },
  { id: "fam-bach", ageGroup: "8–13 წ.", relatedNodeId: "bach",
    ka: { title: "8. ბახი და მუსიკის მათემატიკა", story: "იოჰან სებასტიან ბახი ყოველ ნოტს ბოლოს აწერდა ასოებს S.D.G. („მხოლოდ ღმერთს დიდება“) — მას სჯეროდა, რომ ლამაზი მუსიკა სამყაროს ჰარმონიას გვასმენინებს.", bedtimeQuestion: "რა ბგერა ან მელოდია განიჭებს სიხარულს?" },
    en: { title: "8. Bach and the Math of Harmony", story: "J.S. Bach signed his manuscripts 'S.D.G.' (Glory to God Alone), weaving multiple voices into one joyful harmony.", bedtimeQuestion: "What sound in the world makes you smile?" } },
  { id: "fam-shio", ageGroup: "8–12 წ.", relatedNodeId: "grigol-khandzteli",
    ka: { title: "9. მტრედი, რომელსაც პური მიჰქონდა", story: "გადმოცემით, როცა წმ. შიო მღვიმელი მშვიდ კლდეში განმარტოვდა, მას ყოველდღე თეთრი მტრედი უზიდავდა პურს — სიმბოლო იმისა, რომ სიკეთეს მთელი ბუნება ეხმარება.", bedtimeQuestion: "როგორ შეგვიძლია ბუნებაზე და ცხოველებზე ზრუნვა?" },
    en: { title: "9. The Dove of Shio-Mgvime", story: "Legend tells that a white dove brought bread daily to St. Shio in his quiet canyon cave — a gentle story of harmony between people and nature.", bedtimeQuestion: "How can we care for animals and nature?" } },
  { id: "fam-ruth", ageGroup: "8–13 წ.", relatedNodeId: "luke",
    ka: { title: "10. რუთის ერთგულება", story: "როცა მოხუცი ნაომი სრულიად მარტო დარჩა, მისმა რძალმა რუთმა არ მიატოვა და უთხრა: „სადაც შენ წახვალ, მეც იქ წავალ“. სწორედ ეს პატარა ერთგულება ისტორიაში სამუდამოდ დარჩა.", bedtimeQuestion: "რას ნიშნავს ნამდვილი მეგობრობა?" },
    en: { title: "10. Ruth's Promise", story: "When elderly Naomi was left alone, Ruth stayed by her side: 'Where you go, I will go.' Quiet loyalty echoed across generations.", bedtimeQuestion: "What makes someone a true friend?" } },
  { id: "fam-kepler", ageGroup: "10–14 წ.", relatedNodeId: "kepler",
    ka: { title: "11. ვარსკვლავების მუსიკა", story: "ასტრონომმა კეპლერმა აღმოაჩინა, რომ პლანეტები მზის გარშემო ზუსტი მათემატიკური ჰარმონიით მოძრაობენ — და სიხარულით დაწერა, რომ სამყარო დიდი სიმფონიაა.", bedtimeQuestion: "როდის უყურე ბოლოს ღამის ვარსკვლავებიან ცას?" },
    en: { title: "11. Music of the Planets", story: "Astronomer Johannes Kepler discovered planets orbit in precise mathematical beauty, calling the cosmos a grand symphony.", bedtimeQuestion: "When did you last gaze at the night sky?" } },
  { id: "fam-peradze", ageGroup: "11–14 წ.", relatedNodeId: "grigol-peradze",
    ka: { title: "12. პროფესორი, რომელმაც სხვისი სიცოცხლე იხსნა", story: "წმ. გრიგოლ ფერაძე მთელ ევროპაში ეძებდა დაკარგულ ქართულ წიგნებს, ბოლოს კი ომის დროს საკუთარი სიცოცხლე დათმო მრავალშვილიანი მამის გადასარჩენად.", bedtimeQuestion: "რა არის ყველაზე დიდი გამბედაობა?" },
    en: { title: "12. The Scholar Who Saved a Father", story: "St. Grigol Peradze spent his life rescuing ancient Georgian manuscripts across Europe, and ultimately gave his own life to save a father of several children.", bedtimeQuestion: "What does true courage look like?" } },
];

/** #18 Intellectual Compass — 5 Deep Dilemmas */
export const INTELLECTUAL_COMPASS_QUESTIONS: CompassQuestion[] = [
  { id: "q1",
    ka: { prompt: "1. როცა რთული ცხოვრებისეული კითხვა გიჩნდება, საიდან იწყებ ძიებას?", options: [
      { label: "ვეძებ სიღრმისეულ აზრს, წიგნებსა და ლოგიკურ კავშირებს", archetype: "logos" },
      { label: "ვფიქრობ, ვის სჭირდება ჩემი თანადგომა და პრაქტიკული სიკეთე", archetype: "mercy" },
      { label: "მჭირდება სიჩუმე, ბუნება და შინაგანი დაკვირვება", archetype: "stillness" },
      { label: "ვეძებ სიმართლეს და მზად ვარ უსამართლობას დავუპირისპირდე", archetype: "courage" },
    ] },
    en: { prompt: "1. When facing a deep life question, where do you begin?", options: [
      { label: "Searching for meaning, books, and logical connections", archetype: "logos" },
      { label: "Asking who needs practical kindness right now", archetype: "mercy" },
      { label: "Stepping into silence, nature, and inner stillness", archetype: "stillness" },
      { label: "Standing up for truth against injustice", archetype: "courage" },
    ] } },
  { id: "q2",
    ka: { prompt: "2. რომელი სივრცე გავსებს ყველაზე მეტად?", options: [
      { label: "ძველი ბიბლიოთეკა ან გელათის აკადემიის მსგავსი სკოლა", archetype: "logos" },
      { label: "თბილი სუფრა მეგობრებთან და ადამიანთა საზოგადოება", archetype: "mercy" },
      { label: "მაღალმთიანი ტაძარი ან უდაბნოს მდუმარება", archetype: "stillness" },
      { label: "ღია დებატების მოედანი, სადაც იდეები ერთმანეთს ხვდება", archetype: "courage" },
    ] },
    en: { prompt: "2. Which space restores you most?", options: [
      { label: "A quiet library or academy of ideas", archetype: "logos" },
      { label: "A shared table of hospitality and friendship", archetype: "mercy" },
      { label: "A mountain chapel or silent horizon", archetype: "stillness" },
      { label: "A lively arena of honest debate", archetype: "courage" },
    ] } },
  { id: "q3",
    ka: { prompt: "3. რომელი სიტყვა გეხმიანება ყველაზე ახლოს?", options: [
      { label: "„პირველითგან იყო სიტყვა (ლოგოსი)“", archetype: "logos" },
      { label: "„წყალობა მნებავს და არა მსხვერპლი“", archetype: "mercy" },
      { label: "„ნაზი სიოს სიჩუმეში იყო უფალი“", archetype: "stillness" },
      { label: "„ჭეშმარიტება გაგათავისუფლებთ“", archetype: "courage" },
    ] },
    en: { prompt: "3. Which line resonates most with you?", options: [
      { label: "'In the beginning was the Logos'", archetype: "logos" },
      { label: "'I desire mercy, not sacrifice'", archetype: "mercy" },
      { label: "'God was in the still small voice'", archetype: "stillness" },
      { label: "'The truth will set you free'", archetype: "courage" },
    ] } },
  { id: "q4",
    ka: { prompt: "4. რა არის შენთვის მთავარი გამოწვევა თანამედროვე სამყაროში?", options: [
      { label: "ზედაპირულობა და ღრმა აზროვნების დეფიციტი", archetype: "logos" },
      { label: "გულგრილობა და ადამიანური მარტოობა", archetype: "mercy" },
      { label: "მუდმივი ხმაური და შინაგანი შფოთვა", archetype: "stillness" },
      { label: "შიში და სინდისის კომპრომისები", archetype: "courage" },
    ] },
    en: { prompt: "4. What is our biggest modern challenge?", options: [
      { label: "Shallowness and loss of deep thinking", archetype: "logos" },
      { label: "Indifference and loneliness", archetype: "mercy" },
      { label: "Constant noise and inner restlessness", archetype: "stillness" },
      { label: "Fear and compromising conscience", archetype: "courage" },
    ] } },
  { id: "q5",
    ka: { prompt: "5. ვისთან ისაუბრებდი ერთი საათი სიამოვნებით?", options: [
      { label: "იოანე პეტრიწთან, ბლეზ პასკალთან ან ჟორჟ ლემეტრთან", archetype: "logos" },
      { label: "ბასილი დიდთან, ლუკა მახარებელთან ან შოთა რუსთაველთან", archetype: "mercy" },
      { label: "ევაგრე პონტოელთან, გრიგოლ პალამასთან ან სიმონა ვეილთან", archetype: "stillness" },
      { label: "იობთან, ამოსთან ან მერაბ მამარდაშვილთან", archetype: "courage" },
    ] },
    en: { prompt: "5. Who would you spend an hour conversing with?", options: [
      { label: "Ioane Petritsi, Blaise Pascal, or Georges Lemaître", archetype: "logos" },
      { label: "St. Basil, Luke the Physician, or Shota Rustaveli", archetype: "mercy" },
      { label: "Evagrius Ponticus, Gregory Palamas, or Simone Weil", archetype: "stillness" },
      { label: "Job, Prophet Amos, or Merab Mamardashvili", archetype: "courage" },
    ] } },
];

export const COMPASS_RESULTS: Record<CompassResult["archetype"], CompassResult> = {
  logos: {
    archetype: "logos",
    recommendedNodes: ["john-1", "petritsi", "pascal", "lemaitre"],
    ka: { title: "ლოგოსის მაძიებელი (ფილოსოფოსი და მეცნიერი)", summary: "შენთვის რწმენა და გონება ერთი ფრინველის ორი ფრთაა. გიზიდავს სამყაროს ჰარმონია, ღრმა კავშირები და გელათის აკადემიის სული.", book: "დაიწყე იოანეს სახარებით (თავი 1) და იოანე პეტრიწის კვანძით." },
    en: { title: "Seeker of the Logos (Philosopher & Scientist)", summary: "Faith and reason are two wings of the same flight for you — drawn to cosmic harmony and Gelati's spirit.", book: "Start with John 1 and Ioane Petritsi." },
  },
  mercy: {
    archetype: "mercy",
    recommendedNodes: ["luke", "basil-great", "chrysostom", "rustaveli"],
    ka: { title: "თანაგრძნობის მშენებელი (ჰუმანისტი)", summary: "შენთვის სიმართლე ცოცხალ სიყვარულში, მეგობრობასა და სხვაზე ზრუნვაში იზომება — ბასილი დიდისა და რუსთაველის ხაზით.", book: "დაიწყე ლუკას სახარებით (თავი 15) და ბასილი დიდის კვანძით." },
    en: { title: "Builder of Mercy (Humanist)", summary: "Truth comes alive for you in friendship, hospitality, and healing others — walking beside St. Basil and Rustaveli.", book: "Start with Luke 15 and St. Basil the Great." },
  },
  stillness: {
    archetype: "stillness",
    recommendedNodes: ["evagrius", "palamas", "dionysius", "simone-weil"],
    ka: { title: "სიჩუმის მჭვრეტელი (ისიქასტი)", summary: "შენ აფასებ შინაგან სიღრმეს, ყურადღებასა და მდუმარებას — უდაბნოს მამების, გრიგოლ პალამასა და სიმონა ვეილის გზას.", book: "დაიწყე ევაგრე პონტოელით და 50-ე ფსალმუნით." },
    en: { title: "Contemplative of Stillness", summary: "You treasure quiet depth, watchfulness, and presence — resonating with Evagrius, Palamas, and Simone Weil.", book: "Start with Evagrius Ponticus and Psalm 50." },
  },
  courage: {
    archetype: "courage",
    recommendedNodes: ["job", "amos", "maximus", "mamardashvili"],
    ka: { title: "სინდისის დამცველი (თავისუფალი მოაზროვნე)", summary: "შენ არ გეშინია მწვავე კითხვებისა და უსამართლობასთან დაპირისპირების — იობის, მაქსიმე აღმსარებლისა და მამარდაშვილის ტრადიციით.", book: "დაიწყე იობის წიგნით და წმ. მაქსიმე აღმსარებლით." },
    en: { title: "Guardian of Conscience", summary: "You value radical honesty and moral courage — walking alongside Job, St. Maximus, and Merab Mamardashvili.", book: "Start with the Book of Job and St. Maximus." },
  },
};

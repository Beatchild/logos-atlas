export interface VineEcologyCard {
  id: string;
  tag: "vine" | "ecology";
  century: string;
  relatedNodeId: string;
  ka: { title: string; location: string; story: string; insight: string };
  en: { title: string; location: string; story: string; insight: string };
}

export interface CivilizationPillar {
  id: string;
  domain: "law" | "medicine" | "university";
  relatedNodeId: string;
  ka: {
    title: string;
    chain: string[];
    georgianLink: string;
    legacy: string;
  };
  en: {
    title: string;
    chain: string[];
    georgianLink: string;
    legacy: string;
  };
}

export interface CuratedMasterpiece {
  id: string;
  medium: "music" | "film" | "literature";
  year: string;
  relatedNodeId: string;
  ka: { title: string; creator: string; whyExperience: string };
  en: { title: string; creator: string; whyExperience: string };
}

/** 1. Georgian Monastic Vine, Qvevri & Theology of Nature (6 Chapters) */
export const VINE_AND_ECOLOGY_CARDS: VineEcologyCard[] = [
  { id: "alaverdi-marani", tag: "vine", century: "1011 წლიდან", relatedNodeId: "arsen-ikaltoeli",
    ka: { title: "ალავერდის 1000-წლიანი სამონასტრო მარანი", location: "კახეთი, ალავერდი", story: "ალავერდის მონასტრის ეზოში 1011 წლიდან უწყვეტად მზადდება ქვევრის ღვინო — ვაზის ენდემური ქართული ჯიშების ცოცხალი გენეტიკური ბანკი.", insight: "საქართველოში ვაზი, პური და ლიტურგია ერთიანი ეკოსისტემაა: „შენ ხარ ვენახი“ (მეფე დემეტრე I, XII ს.)." },
    en: { title: "Alaverdi's 1,000-Year Monastic Wine Cellar", location: "Kakheti, Georgia", story: "Operating continuously since 1011 AD, Alaverdi's qvevri cellar preserved endemic Georgian grape varieties through centuries of invasions.", insight: "Unites 8,000 years of viticulture with the Eucharist and Georgia's beloved 12th-century hymn 'Thou Art a Vineyard.'" } },
  { id: "ikalto-qvevri", tag: "vine", century: "VI–XII სს.", relatedNodeId: "arsen-ikaltoeli",
    ka: { title: "იყალთოს მონასტერი და ქვევრის მეცნიერება", location: "თელავი, კახეთი", story: "წმ. ზენონ იყალთოელის მონასტერში დავით აღმაშენებელმა გააერთიანა საღვთისმეტყველო აკადემია და უძველესი საწნახელი/მარანი.", insight: "ქვევრში მიწის სიღრმეში დაყენებული ღვინო მინიმალური ჩარევით — ბუნების პატივისცემის უძველესი ეკოლოგიური ტექნოლოგია." },
    en: { title: "Ikalto Academy & Ancient Qvevri Craft", location: "Telavi, Georgia", story: "King David's academy stood right beside ancient stone wine presses and clay qvevris — uniting scholarship with stewardship of the land.", insight: "UNESCO-recognized qvevri winemaking embodies low-intervention harmony with soil and seasons." } },
  { id: "nino-vine", tag: "vine", century: "IV ს.", relatedNodeId: "st-nino",
    ka: { title: "ვაზის ჯვარი — ქართული ბუნების საკრალური ენა", location: "მცხეთა / თბილისი", story: "წმინდა ნინოს მიერ ვაზის ორი რტოსგან შეკრული ჯვარი ქართველებისთვის ერთდროულად რწმენისა და ცოცხალი ბუნების სიმბოლოდ იქცა.", insight: "ქრისტეს სიტყვა „მე ვარ ვაზი ჭეშმარიტი“ (იოან. 15:1) საქართველოში პირდაპირ მშობლიურ მიწაში დაინერგა." },
    en: { title: "St. Nino's Grapevine Cross", location: "Mtskheta & Tbilisi", story: "Two living grapevine branches bound into a cross fused Christ's 'I am the True Vine' (John 15:1) directly into Georgian soil.", insight: "Shows faith growing organically from local ecology rather than erasing it." } },
  { id: "cosmic-liturgy", tag: "ecology", century: "VII ს.", relatedNodeId: "maximus",
    ka: { title: "მაქსიმე აღმსარებლის „კოსმიური ლიტურგია“", location: "კონსტანტინოპოლი → ცაგერი (საქართველო)", story: "წმ. მაქსიმემ აჩვენა, რომ ადამიანი ბუნების მფლობელი კი არა, მისი მღვდელი და დამცველია, რომელმაც მთელი სამყარო მადლიერებაში უნდა შეკრიბოს.", insight: "თანამედროვე ქრისტიანული ეკოლოგიის უმთავრესი ფილოსოფიური საყრდენი." },
    en: { title: "St. Maximus's 'Cosmic Liturgy'", location: "Constantinople → Tsageri, Georgia", story: "Taught that humanity is not earth's exploiter, but creation's priest and caretaker uniting all living things in gratitude.", insight: "Cornerstone of contemporary Christian ecological ethics." } },
  { id: "hildegard-viriditas", tag: "ecology", century: "XII ს.", relatedNodeId: "hildegard",
    ka: { title: "ჰილდეგარდ ბინგენელის „Viriditas“ (მწვანე ძალა)", location: "რაინის ხეობა", story: "წმ. ჰილდეგარდმა შექმნა ცნება Viriditas — სამყაროს მწვანე, მაცოცხლებელი ენერგია, რომელიც მცენარეებში, წყალში და ადამიანის სულში ერთდროულად მოქმედებს.", insight: "ბუნების გაფრთხილება სულიერი ჯანმრთელობის ნაწილია." },
    en: { title: "Hildegard of Bingen's 'Viriditas'", location: "Rhineland", story: "Coined 'Viriditas' (the greening vitality of God) flowing through herbs, rivers, music, and human renewal.", insight: "Connects ecological care directly with human healing." } },
  { id: "sacred-groves", tag: "ecology", century: "უძველესი დროიდან", relatedNodeId: "gen-1",
    ka: { title: "ქართული წმინდა კორომები და ფსალმუნების ბუნება", location: "ხევსურეთი, თუშეთი, სვანეთი, რაჭა", story: "საქართველოს მთიანეთში სალოცავების გარშემო ტყის გაჩეხვა საუკუნეების განმავლობაში მკაცრად აკრძალული იყო — ასე გადარჩა ხელუხლებელი კორომები.", insight: "103-ე ფსალმუნი („რაოდენ განდიდნეს საქმენი შენნი, უფალო“) და ქართული მთის ეკოლოგიური სიბრძნე." },
    en: { title: "Georgia's Sacred Mountain Groves & Psalm 104", location: "Tusheti, Khevsureti, Svaneti", story: "For centuries, felling trees around highland Georgian sanctuaries was strictly forbidden, preserving ancient old-growth biodiversity.", insight: "Lives out Psalm 104's wonder before mountains, springs, and wild creatures." } },
];

/** 2. Three Civilizational Pillars: Law, Medicine & University (#68, #69) */
export const CIVILIZATION_PILLARS: CivilizationPillar[] = [
  { id: "pillar-medicine", domain: "medicine", relatedNodeId: "basil-great",
    ka: {
      title: "მედიცინა და საჯარო საავადმყოფოების რევოლუცია",
      chain: ["კეთილი სამარიელის იგავი (I ს.)", "წმ. ბასილი დიდის „ბასილიადა“ (372 წ. — პირველი უფასო საავადმყოფო)", "დავით აღმაშენებლის „ქსენონები“ (XII ს. — საქართველოს საავადმყოფოები და უსასყიდლო მკურნალობა)", "თანამედროვე საჯარო ჯანდაცვა და ჰუმანიტარული მედიცინა"],
      georgianLink: "დავით აღმაშენებლის მემატიანე აღწერს, როგორ აშენებდა მეფე საავადმყოფოებს („ქსენონებს“) და თავად ამოწმებდა პაციენტების პირობებს.",
      legacy: "ანტიკურ სამყაროში ავადმყოფებს ხშირად ტოვებდნენ; ქრისტიანობამ ზრუნვა საყოველთაო ინსტიტუტად აქცია.",
    },
    en: {
      title: "Public Healthcare & the Hospital Revolution",
      chain: ["Parable of the Good Samaritan (1st c.)", "St. Basil's 'Basiliad' (372 AD — first public hospital)", "King David's 'Xenons' in 12th-c. Georgia (free royal hospitals)", "Modern public healthcare & humanitarian medicine"],
      georgianLink: "Chronicles record King David the Builder personally inspecting beds and care inside Georgia's 12th-century charitable hospitals.",
      legacy: "Transformed compassion for the sick and stranger into permanent civic institutions.",
    } },
  { id: "pillar-law", domain: "law", relatedNodeId: "deuteronomy",
    ka: {
      title: "სამართლისა და ადამიანის უფლებების ფესვები",
      chain: ["დაბადება 1:27 (Imago Dei) და ათი მცნება", "წმ. გრიგოლ ნოსელის პროტესტი მონობის წინააღმდეგ (379 წ.)", "ბიზანტიური ნომოკანონი და მეფე გიორგი ბრწყინვალის / ვახტანგ VI-ის სამართლის წიგნები", "კანონის უზენაესობა და ადამიანის უფლებათა საყოველთაო დეკლარაცია"],
      georgianLink: "XII საუკუნეში თამარ მეფის ეპოქაში საქართველოში გაუქმდა სიკვდილით დასჯა და სხეულის დასახიჩრება — ევროპაზე საუკუნეებით ადრე!",
      legacy: "იდეა, რომ კანონი მეფეზე მაღლა დგას და ყოველი ადამიანი ხელშეუხებელი ღირსების მატარებელია.",
    },
    en: {
      title: "Roots of Rule of Law & Human Rights",
      chain: ["Genesis 1:27 (Imago Dei) & Ten Commandments", "St. Gregory of Nyssa condemning slavery (379 AD)", "Byzantine Nomocanon & Georgian legal codes (Queen Tamar, Vakhtang VI)", "Constitutional rule of law & Universal Human Rights"],
      georgianLink: "Under Queen Tamar (12th–13th c.), Georgia abolished the death penalty and mutilation centuries before modern Europe.",
      legacy: "Established that moral law stands above rulers and protects every person equally.",
    } },
  { id: "pillar-university", domain: "university", relatedNodeId: "petritsi",
    ka: {
      title: "უნივერსიტეტებისა და თავისუფალი განათლების დაბადება",
      chain: ["პლატონის აკადემია (387 ძვ.წ.) და ალექსანდრიის სკოლა", "სამონასტრო სკრიპტორიუმები (ტაო-კლარჯეთი, ათონი, მონტე-კასინო)", "ბოლონიის უნივერსიტეტი (1088) და გელათის აკადემია (1106 — „მეორე ათენი“)", "თანამედროვე უნივერსიტეტები და ღია მეცნიერება"],
      georgianLink: "გელათისა და იყალთოს აკადემიები XII საუკუნეში ასწავლიდნენ შვიდ თავისუფალ ხელოვნებას: ფილოსოფიას, ასტრონომიას, გეომეტრიას, მუსიკას, რიტორიკას.",
      legacy: "სამყაროს გონივრულობის (ლოგოსის) რწმენამ შვა უნივერსიტეტი — ადგილი, სადაც კითხვის დასმა თავისუფალია.",
    },
    en: {
      title: "Birth of the University & Liberal Education",
      chain: ["Plato's Academy (387 BC) & School of Alexandria", "Monastic scriptoria (Tao-Klarjeti, Mount Athos, Monte Cassino)", "University of Bologna (1088) & Gelati Academy (1106 — 'Second Athens')", "Modern research universities & open science"],
      georgianLink: "Gelati and Ikalto Academies taught the full seven liberal arts — astronomy, geometry, music, rhetoric, and philosophy — in 12th-century Georgia.",
      legacy: "Trust in an intelligible cosmos (Logos) birthed the university as a home for fearless inquiry.",
    } },
];

/** 3. Curated Watchlist & Listening Room — 12 World & Georgian Masterpieces */
export const CURATED_MASTERPIECES: CuratedMasterpiece[] = [
  { id: "mp-venakhi", medium: "music", year: "XII ს.", relatedNodeId: "petritsi",
    ka: { title: "„შენ ხარ ვენახი“", creator: "მეფე დემეტრე I (წმ. დამიანე)", whyExperience: "ქართული საეკლესიო პოლიფონიის სავიზიტო ბარათი — მეფის მიერ დაწერილი უთბილესი ჰიმნი ღვთისმშობელზე." },
    en: { title: "'Shen Khar Venakhi' (Thou Art a Vineyard)", creator: "King Demetre I of Georgia", whyExperience: "Crown jewel of Georgian polyphonic chant — luminous three-voice harmony written by a 12th-century Georgian king." } },
  { id: "mp-bach-matthew", medium: "music", year: "1727 წ.", relatedNodeId: "bach",
    ka: { title: "„მათეს პასიონი“ (BWV 244)", creator: "იოჰან სებასტიან ბახი", whyExperience: "მსოფლიო მუსიკის უმაღლესი მწვერვალი — მათეს სახარების ტექსტი ქცეული გენიალურ მუსიკალურ არქიტექტურად." },
    en: { title: "St. Matthew Passion (BWV 244)", creator: "Johann Sebastian Bach", whyExperience: "Pinnacle of Western sacred music turning Matthew's Gospel into breathtaking polyphonic drama." } },
  { id: "mp-part", medium: "music", year: "1978 წ.", relatedNodeId: "palamas",
    ka: { title: "Spiegel im Spiegel („სარკე სარკეში“)", creator: "არვო პიარტი", whyExperience: "თანამედროვე ესტონელი კომპოზიტორის „წმინდა მინიმალიზმი“, შთაგონებული ისიქაზმითა და მდუმარე ლოცვით." },
    en: { title: "Spiegel im Spiegel", creator: "Arvo Pärt", whyExperience: "Modern 'holy minimalism' directly inspired by Eastern Orthodox Hesychasm and sacred stillness." } },
  { id: "mp-hildegard-music", medium: "music", year: "XII ს.", relatedNodeId: "hildegard",
    ka: { title: "O Virtus Sapientiae („სიბრძნის ძალავ“)", creator: "წმ. ჰილდეგარდ ბინგენელი", whyExperience: "XII საუკუნის ქალი კომპოზიტორის საოცარი, კოსმიური სილამაზის მონოდიური საგალობელი." },
    en: { title: "O Virtus Sapientiae", creator: "St. Hildegard of Bingen", whyExperience: "Soaring 12th-century sacred melody celebrating Divine Wisdom enveloping the cosmos." } },

  { id: "mp-rublev-film", medium: "film", year: "1966 წ.", relatedNodeId: "tarkovsky",
    ka: { title: "„ანდრეი რუბლიოვი“", creator: "ანდრეი ტარკოვსკი", whyExperience: "კინოს ისტორიის ერთ-ერთი უდიდესი ფილმი ხელოვანზე, სიჩუმეზე, სინდისზე და იმაზე, თუ როგორ იბადება სილამაზე მძიმე დროში." },
    en: { title: "Andrei Rublev", creator: "Andrei Tarkovsky", whyExperience: "One of cinema's greatest meditations on conscience, artistic vocation, silence, and grace amid chaos." } },
  { id: "mp-bergman", medium: "film", year: "1957 წ.", relatedNodeId: "kierkegaard",
    ka: { title: "„მეშვიდე ბეჭედი“", creator: "ინგმარ ბერგმანი", whyExperience: "გულწრფელი ფილოსოფიური კითხვები სიცოცხლეზე, სიკვდილსა და ეჭვზე — კირკეგორისა და იობის სულისკვეთებით." },
    en: { title: "The Seventh Seal", creator: "Ingmar Bergman", whyExperience: "Unflinching cinematic dialogue with doubt, mortality, and quiet moments of shared joy." } },
  { id: "mp-stalker", medium: "film", year: "1979 წ.", relatedNodeId: "tarkovsky",
    ka: { title: "„სტალკერი“", creator: "ანდრეი ტარკოვსკი", whyExperience: "სამი ადამიანის მოგზაურობა საკუთარი სინდისისკენ — რწმენის, მეცნიერებისა და ხელოვნების შეხვედრა." },
    en: { title: "Stalker", creator: "Andrei Tarkovsky", whyExperience: "A poetic pilgrimage of a Writer, a Scientist, and a Guide confronting desire and conscience." } },
  { id: "mp-mission", medium: "film", year: "1986 წ.", relatedNodeId: "basil-great",
    ka: { title: "„მისია“ (The Mission)", creator: "როლანდ ჟოფე · მუსიკა: ენიო მორიკონე", whyExperience: "ძლიერი დრამა სინანულზე, ადამიანთა ღირსების დაცვასა და სიყვარულზე იმპერიული ძალმომრეობის წინაშე." },
    en: { title: "The Mission", creator: "Roland Joffé · Score: Ennio Morricone", whyExperience: "Moving portrait of repentance, human dignity, and courage before colonial injustice." } },

  { id: "mp-karamazov", medium: "literature", year: "1880 წ.", relatedNodeId: "dostoevsky",
    ka: { title: "„ძმები კარამაზოვები“", creator: "ფიოდორ დოსტოევსკი", whyExperience: "„დიდი ინკვიზიტორი“ და სტარეც ზოსიმა — მსოფლიო ლიტერატურის უღრმესი დიალოგი თავისუფლებაზე, ტანჯვასა და სიყვარულზე." },
    en: { title: "The Brothers Karamazov", creator: "Fyodor Dostoevsky", whyExperience: "The Grand Inquisitor and Elder Zosima — literature's deepest inquiry into freedom, suffering, and active love." } },
  { id: "mp-vepkhistkaosani", medium: "literature", year: "~1200 წ.", relatedNodeId: "rustaveli",
    ka: { title: "„ვეფხისტყაოსანი“", creator: "შოთა რუსთაველი", whyExperience: "გელათის აკადემიის ქრისტიანულ-ნეოპლატონური სიბრძნე, გარდაქმნილი მეგობრობისა და სიკეთის უკვდავ ეპოსად." },
    en: { title: "The Knight in the Panther's Skin", creator: "Shota Rustaveli", whyExperience: "Georgia's Golden Age epic weaving Gelati's philosophy into timeless friendship and courage." } },
  { id: "mp-dante", medium: "literature", year: "1320 წ.", relatedNodeId: "dante",
    ka: { title: "„ღვთაებრივი კომედია“", creator: "დანტე ალიგიერი", whyExperience: "მოგზაურობა სიბნელიდან იმ სიყვარულამდე, „რომელიც მზესა და სხვა ვარსკვლავებს ამოძრავებს“." },
    en: { title: "The Divine Comedy", creator: "Dante Alighieri", whyExperience: "Pilgrimage from confusion toward 'the Love that moves the sun and the other stars.'" } },
  { id: "mp-vazha-aluda", medium: "literature", year: "1888 წ.", relatedNodeId: "maximus",
    ka: { title: "„ალუდა ქეთელაური“", creator: "ვაჟა-ფშაველა", whyExperience: "ქართული ლიტერატურის სახარებისეული მწვერვალი: ადამიანი, რომელიც ტომობრივ სიძულვილზე მაღლა დგება და მტრის ღირსებას აღიარებს." },
    en: { title: "Aluda Ketelauri", creator: "Vazha-Pshavela", whyExperience: "Georgian literary masterpiece of a warrior who rises above tribal vengeance to honor an enemy's humanity." } },
];

export interface IiifCollectionEntry {
  id: string;
  institution: string;
  iiifStandard: string;
  url: string;
  plateImage: string;
  relatedNodeId: string;
  ka: { title: string; manuscriptNote: string; highlights: string };
  en: { title: string; manuscriptNote: string; highlights: string };
}

export interface MultilingualOverview {
  code: "ka" | "en" | "el" | "fr" | "uk" | "hy";
  nativeLabel: string;
  headline: string;
  intro: string;
  georgianBridge: string;
  highlights: string[];
}

export const IIIF_MANUSCRIPT_ARCHIVE: IiifCollectionEntry[] = [
  {
    id: "sinai-palimpsests",
    institution: "Sinai Palimpsests Project · UCLA / EMEL",
    iiifStandard: "IIIF & Multispectral Imaging",
    url: "https://sinaipalimpsests.org/",
    plateImage: "/plates/georgian-palimpsest.jpg",
    relatedNodeId: "ioane-zosime",
    ka: {
      title: "სინას მთის ქართული ხანმეტი პალიმფსესტები (V–X სს.)",
      manuscriptNote: "მულტისპექტრული ულტრაიისფერი გადაღებით აღდგენილი უძველესი ქართული ასომთავრული ფენები და იოანე ზოსიმეს ხელნაწერები.",
      highlights: "შემოგვინახა დაკარგული ბერძნული და სირიული ტექსტების უნიკალური ქართული თარგმანები.",
    },
    en: {
      title: "Mount Sinai Georgian Khanmeti Palimpsests (5th–10th c.)",
      manuscriptNote: "Multispectral ultraviolet imaging revealing erased 5th–7th century Georgian Asomtavruli undertexts and Ioane Zosime codices.",
      highlights: "Preserves ancient Christian works whose Greek or Syriac originals vanished.",
    },
  },
  {
    id: "codex-sinaiticus",
    institution: "British Library · Leipzig · Sinai · St. Petersburg",
    iiifStandard: "High-Res Digital Facsimile",
    url: "https://codexsinaiticus.org/",
    plateImage: "/plates/sinai-monastery.jpg",
    relatedNodeId: "septuagint",
    ka: {
      title: "სინას კოდექსი (Codex Sinaiticus, IV ს.)",
      manuscriptNote: "ახალი აღთქმის უძველესი სრული ბერძნული ხელნაწერი (დაახლ. 330–360 წწ.), რომელიც ევსების კანონების რიცხვებსაც შეიცავს.",
      highlights: "თავისუფალი მაღალი რეზოლუციის დათვალიერება თითოეული გვერდის ტრანსკრიპციით.",
    },
    en: {
      title: "Codex Sinaiticus (4th Century)",
      manuscriptNote: "The oldest complete surviving Greek New Testament manuscript (c. 330–360 AD), complete with Eusebian Canon apparatus.",
      highlights: "Open-access high-resolution zoomable pages with Greek transcription.",
    },
  },
  {
    id: "vatican-iiif",
    institution: "Biblioteca Apostolica Vaticana (DigiVatLib)",
    iiifStandard: "IIIF Presentation API 2.0 / 3.0",
    url: "https://digi.vatlib.it/",
    plateImage: "/plates/gelati-gospels.jpg",
    relatedNodeId: "giorgi-mtatsmindeli",
    ka: {
      title: "ვატიკანის აპოსტოლური ბიბლიოთეკის IIIF არქივი",
      manuscriptNote: "ბერძნული, სირიული, ლათინური და ქართული კოდექსების ღია IIIF კოლექცია (მათ შორის Codex Vaticanus, IV ს.).",
      highlights: "პირდაპირი წვდომა ათასობით გაციფრებულ შუა საუკუნეების ხელნაწერზე.",
    },
    en: {
      title: "Vatican Apostolic Library IIIF Archive (DigiVatLib)",
      manuscriptNote: "Open IIIF archive of Greek, Syriac, Latin, and Georgian manuscripts including 4th-century Codex Vaticanus.",
      highlights: "Direct zoomable access to thousands of digitized medieval codices.",
    },
  },
  {
    id: "bodleian-wardrop",
    institution: "Bodleian Library · University of Oxford",
    iiifStandard: "IIIF Digital Bodleian",
    url: "https://digital.bodleian.ox.ac.uk/",
    plateImage: "/plates/gelati-monastery.jpg",
    relatedNodeId: "rustaveli",
    ka: {
      title: "ოქსფორდის უორდროპების ქართული კოლექცია (Digital Bodleian)",
      manuscriptNote: "ოლივერ და მარჯორი უორდროპების შეგროვებული ქართული ხელნაწერები, ოთხთავები და „ვეფხისტყაოსნის“ ნუსხები IIIF ფორმატში.",
      highlights: "ქართული კულტურის ერთ-ერთი უმდიდრესი ღია ევროპული არქივი.",
    },
    en: {
      title: "Oxford Bodleian Wardrop Georgian Collection (IIIF)",
      manuscriptNote: "Digitized Georgian manuscripts, Gospels, and Rustaveli codices collected by Marjory and Oliver Wardrop.",
      highlights: "One of Europe's richest open-access IIIF Georgian manuscript collections.",
    },
  },
  {
    id: "ncm-georgia",
    institution: "კორნელი კეკელიძის სახელობის ხელნაწერთა ეროვნული ცენტრი",
    iiifStandard: "Georgian National Manuscript Archive",
    url: "http://manuscript.ge/",
    plateImage: "/plates/bolnisi-sioni.jpg",
    relatedNodeId: "petritsi",
    ka: {
      title: "საქართველოს ხელნაწერთა ეროვნული ცენტრი (თბილისი)",
      manuscriptNote: "10,000-ზე მეტი უნიკალური ქართული და უცხოენოვანი ხელნაწერი — ჯრუჭის, გელათის, ვანის, ალავერდის ოთხთავები და პეტრიწის ტექსტები.",
      highlights: "ქართული წერილობითი მემკვიდრეობის მთავარი საცავი.",
    },
    en: {
      title: "National Center of Manuscripts of Georgia (Tbilisi)",
      manuscriptNote: "Home to over 10,000 Georgian and multilingual codices including the Jruchi, Gelati, Vani, and Alaverdi Gospels.",
      highlights: "Primary global repository of Georgia's 1,600-year written heritage.",
    },
  },
];

export const GLOBAL_6_LANGUAGE_BRIDGE: MultilingualOverview[] = [
  {
    code: "ka",
    nativeLabel: "ქართული",
    headline: "Logos Atlas — 3500-წლიანი ცოცხალი რუკა",
    intro: "ბიბლიის 338,733 პარალელი, ანტიკური ფილოსოფია, წმინდა მამები, გელათის აკადემია და თანამედროვე აზროვნება ერთ ინტერაქტიულ სივრცეში.",
    georgianBridge: "საქართველო IV საუკუნიდან იყო აღმოსავლეთისა და დასავლეთის ინტელექტუალური ხიდი — სინას მთის პალიმფსესტებიდან ათონამდე, გელათამდე და რუსთაველამდე.",
    highlights: ["94 ისტორიული კვანძი და 3D კოსმოსი", "338,733 OpenBible პარალელი (31,102 მუხლი)", "77 წიგნის პასპორტი და 7 მსოფლიო კრება"],
  },
  {
    code: "en",
    nativeLabel: "English",
    headline: "Logos Atlas — 3,500 Years of Living Connections",
    intro: "An open interactive atlas uniting 338,733 biblical cross-references, Greek philosophy, the Church Fathers, Georgia's monastic academies, and modern science and art.",
    georgianBridge: "Since the 4th century, Georgia has bridged East and West — from St. Nino and Mount Sinai palimpsests to Mount Athos, Gelati Academy, and Shota Rustaveli.",
    highlights: ["94 curated nodes with 2D Circos & 3D Cosmos views", "All 338,733 OpenBible cross-references live on Edge CDN", "77 Bible Book Passports, 7 Councils & 13 Assyrian Fathers"],
  },
  {
    code: "el",
    nativeLabel: "Ελληνικά",
    headline: "Logos Atlas — 3.500 Χρόνια Λόγου και Φιλοσοφίας",
    intro: "Ένας διαδραστικός άτλαντας που συνδέει την Αγία Γραφή (338.733 παραπομπές), την αρχαία ελληνική φιλοσοφία, τους Πατέρες της Εκκλησίας και τη γεωργιανή-βυζαντινή παράδοση.",
    georgianBridge: "Από την Καππαδοκία και τη Μονή Ιβήρων στο Άγιον Όρος μέχρι την Ακαδημία του Γκελάτι («Δεύτερη Αθήνα»), η Ελλάδα και η Γεωργία μοιράζονται έναν ζωντανό πνευματικό διάλογο.",
    highlights: ["Ο Λόγος από τον Ηράκλειτο και τον Πλάτωνα στο Κατά Ιωάννην", "Οι 7 Οικουμενικές Σύνοδοι και οι Καππαδόκες Πατέρες", "Ιωάννης Πετρίτσης, Μονή Ιβήρων και Όρος Σινά"],
  },
  {
    code: "fr",
    nativeLabel: "Français",
    headline: "Logos Atlas — 3 500 ans de pensée, d'art et de foi",
    intro: "Un atlas interactif reliant 338 733 renvois bibliques, la philosophie grecque, les Pères de l'Église, l'Âge d'or géorgien (Guélati) et la pensée moderne de Pascal à Simone Weil.",
    georgianBridge: "De l'Académie de Guélati à Chota Roustavéli et Saint Grigol Péradzé, la Géorgie offre un pont intellectuel unique entre l'Orient chrétien et l'Europe.",
    highlights: ["94 figures clés en vue Circos 2D et Cosmos 3D", "Dialogue de Blaise Pascal, Simone Weil et Emmanuel Levinas", "Patrimoine géorgien : Sinaï, Athos, Guélati et polyphonie"],
  },
  {
    code: "uk",
    nativeLabel: "Українська",
    headline: "Logos Atlas — 3500 років живих зв'язків",
    intro: "Інтерактивний атлас, що поєднує 338 733 біблійні паралелі, античну філософію, Отців Церкви, грузинську академічну традицію та сучасну науку й культуру.",
    georgianBridge: "Спільна східнохристиянська спадщина свободи, іконопису, багатоголосного співу та університетської думки від Гелаті й Афону до сучасності.",
    highlights: ["94 вузли в 2D та 3D інтерактивній візуалізації", "7 Вселенських соборів і 77 книг Біблії", "Відкриті дані (JSON, Anki, Markdown) та Offline PWA"],
  },
  {
    code: "hy",
    nativeLabel: "Հայերեն",
    headline: "Logos Atlas — 3500 տարվա կենդանի ժառանգություն",
    intro: "Ինտերակտիվ ատլաս, որը միավորում է Աստվածաշնչի 338,733 զուգահեռները, հունական փիլիսոփայությունը, Եկեղեցու հայրերին և Կովկասի քրիստոնեական մշակույթը։",
    georgianBridge: "4-րդ դարից ի վեր Վրաստանն ու Հայաստանը կանգնած են քրիստոնեական գրականության, այբուբենների և վանական կրթության ակունքներում։",
    highlights: ["94 պատմական հանգույց 2D և 3D ձևաչափով", "Սինայի ձեռագրեր, 7 տիեզերական ժողով և 77 գիրք", "Բաց կրթական հարթակ հետազոտողների և ուսանողների համար"],
  },
];

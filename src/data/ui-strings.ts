import type { EraId, EdgeRelationType, LensId, Locale } from "@/domain/types";

export interface UIStrings {
  brand: string;
  searchShort: string;
  searchPlaceholder: string;
  canon77: string;
  canon66: string;
  guideBtn: string;
  compassBtn: string;
  themeDark: string;
  themeLight: string;
  lenses: Record<LensId, string>;
  arcFilters: Record<EdgeRelationType | "all", string>;
  eras: Record<EraId, string>;
  toolbar: {
    circos: string;
    cosmos: string;
    shortestPath: string;
    removePlato: string;
    restore: string;
    exportPoster: string;
    from: string;
    to: string;
    findPath: string;
    clearPath: string;
    knockoutLabel: string;
    affected: string;
    impactScore: string;
    pathDisconnected: string;
    hops: string;
    cosmosHint: string;
    centerHint: string;
  };
  drawer: {
    depth30: string;
    depth3m: string;
    depthSource: string;
    lensTradition: string;
    lensSecular: string;
    deskRead: string;
    deskInfluenced: string;
    citationsTitle: string;
    knockoutThis: string;
    restoreThis: string;
    openReading: string;
    connectionTitle: string;
    deuterocanonBadge: string;
    originalTerm: string;
  };
  daily: {
    label: string;
    title: string;
    desc: string;
    cta: string;
  };
  cmd: {
    hint: string;
    actionsTitle: string;
    nodesTitle: string;
    noResults: string;
  };
  guide: {
    eyebrow: string;
    title: string;
    lead: string;
    steps: Array<{ num: string; title: string; text: string }>;
    ctaTour: string;
    ctaCompass: string;
    ctaExplore: string;
  };
}

export const UI_STRINGS: Record<Locale, UIStrings> = {
  ka: {
    brand: "Logos Atlas",
    searchShort: "ძიება...",
    searchPlaceholder: "მოძებნე მუხლი, წმინდა მამა, ფილოსოფოსი ან ბრძანება...",
    canon77: "77 კანონი",
    canon66: "66 კანონი",
    guideBtn: "გაიდი",
    compassBtn: "კომპასი",
    themeDark: "ობსიდიანი",
    themeLight: "პერგამენტი",
    lenses: {
      atlas: "ატლასი",
      debates: "დებატები",
      reading: "კითხვა",
      artifacts: "არტეფაქტები",
      studio: "სტუდია",
    },
    arcFilters: {
      all: "ყველა კავშირი",
      prophecy: "წინასწარმეტყველება",
      typology: "სიმბოლო / ფესვი",
      philosophy: "ფილოსოფიური ხიდი",
      patristic: "მამათა სინთეზი",
      tension: "დაძაბულობა / დებატი",
    },
    eras: {
      ot: "ძველი აღთქმა",
      antiquity: "ანტიკურობა და ხიდი",
      nt: "ახალი აღთქმა",
      patristic: "წმინდა მამები და გელათი",
      modern: "ახალი ფილოსოფია",
    },
    toolbar: {
      circos: "Circos · ქორდა",
      cosmos: "Cosmograph",
      shortestPath: "უმოკლესი გზა",
      removePlato: "გამორთე პლატონი",
      restore: "აღდგენა",
      exportPoster: "SVG პოსტერი",
      from: "საიდან",
      to: "სად",
      findPath: "იპოვე გზა",
      clearPath: "გასუფთავება",
      knockoutLabel: "გამორთულია:",
      affected: "შესუსტებული კავშირი",
      impactScore: "სტრუქტურული წონა",
      pathDisconnected: "გზა შეწყვეტილია",
      hops: "ნაბიჯი",
      cosmosHint: "გადააადგილე კვანძები მაუსით · 60 FPS ფიზიკური გალაქტიკა",
      centerHint: "დააჭირე ნებისმიერ წერტილს",
    },
    drawer: {
      depth30: "30 წმ · არსი",
      depth3m: "3 წთ · კავშირები",
      depthSource: "წყაროები",
      lensTradition: "საეკლესიო ტრადიცია",
      lensSecular: "ისტორიულ-ფილოსოფიური",
      deskRead: "ვის კითხულობდა / ფესვები",
      deskInfluenced: "ვისზე მოახდინა გავლენა",
      citationsTitle: "ვერიფიცირებული პირველწყაროები",
      knockoutThis: "გამორთე გრაფიდან (სიმულაცია)",
      restoreThis: "დააბრუნე გრაფში",
      openReading: "გახსენი საკითხავ რეჟიმში",
      connectionTitle: "კავშირის არსი",
      deuterocanonBadge: "სეპტუაგინტა (77)",
      originalTerm: "ორიგინალი ტერმინი",
    },
    daily: {
      label: "დღის მოულოდნელი კავშირი",
      title: "იოანე 1:1 ↔ იოანე პეტრიწი",
      desc: "როგორ შეხვდა ძველი აღთქმის შემოქმედი სიტყვა პროკლეს ნეოპლატონიზმს XII საუკუნის გელათში.",
      cta: "გახსენი კავშირი",
    },
    cmd: {
      hint: "ESC დასახურად · აკრიფე სახელი, წელი ან ბრძანება",
      actionsTitle: "სწრაფი ბრძანებები",
      nodesTitle: "ცოდნის კვანძები (79)",
      noResults: "შედეგი ვერ მოიძებნა. სცადე „პლატონი“, „პეტრიწი“, „იობი“, „ნიკეა“ ან „Logos“.",
    },
    guide: {
      eyebrow: "კეთილი იყოს შენი მობრძანება · LOGOS ATLAS",
      title: "3,500 წელი ერთ ცოცხალ რუკაზე",
      lead: "ძველი აღთქმიდან ახალ აღთქმამდე, ანტიკურ ფილოსოფიამდე, წმინდა მამებამდე და XII საუკუნის გელათამდე. თითოეული წერტილი წიგნი ან მოაზროვნეა — თითოეული რკალი კი იდეის კავშირი საუკუნეებს შორის.",
      steps: [
        {
          num: "01",
          title: "წრე დროის საათია (5 ფენა)",
          text: "იწყება ზემოთ ძველი აღთქმით (ოქრო), საათის ისრით გადის ათენზე (ფირუზი), ახალ აღთქმაზე (სინგური), წმინდა მამებსა და გელათზე (ლაზურიტი) და ახალ ფილოსოფიაზე.",
        },
        {
          num: "02",
          title: "დააჭირე წერტილს ან რკალს",
          text: "მარჯვნივ გაიხსნება 3-დონიანი პანელი (30 წმ / 3 წთ / პირველწყაროები), გეოგრაფიული მინი-რუკა და ორმაგი ხედვა.",
        },
        {
          num: "03",
          title: "გამოსცადე ინტერაქცია",
          text: "ჩართე დროის სლაიდერი, აირჩიე „ადამიანური თემა“, გამორთე პლატონი ან გადართე Cosmograph 60 FPS გალაქტიკაზე.",
        },
      ],
      ctaTour: "დაიწყე 1-წუთიანი გიდიანი ტური",
      ctaCompass: "იპოვე შენი წერტილი (კომპასი)",
      ctaExplore: "თავად დავათვალიერებ",
    },
  },
  en: {
    brand: "Logos Atlas",
    searchShort: "Search...",
    searchPlaceholder: "Search verse, Church Father, philosopher, or command...",
    canon77: "77 Canon",
    canon66: "66 Canon",
    guideBtn: "Guide",
    compassBtn: "Compass",
    themeDark: "Obsidian",
    themeLight: "Parchment",
    lenses: {
      atlas: "Atlas",
      debates: "Debates",
      reading: "Reading",
      artifacts: "Artifacts",
      studio: "Studio",
    },
    arcFilters: {
      all: "All Connections",
      prophecy: "Prophecy & Fulfillment",
      typology: "Symbol & Root",
      philosophy: "Philosophical Bridge",
      patristic: "Patristic Synthesis",
      tension: "Tension & Debate",
    },
    eras: {
      ot: "Old Testament",
      antiquity: "Antiquity & Bridge",
      nt: "New Testament",
      patristic: "Church Fathers & Gelati",
      modern: "Modern Philosophy",
    },
    toolbar: {
      circos: "Circos",
      cosmos: "Cosmograph",
      shortestPath: "Shortest Path",
      removePlato: "Remove Plato",
      restore: "Restore",
      exportPoster: "SVG Poster",
      from: "From",
      to: "To",
      findPath: "Trace Path",
      clearPath: "Clear",
      knockoutLabel: "Removed:",
      affected: "dimmed links",
      impactScore: "Structural Weight",
      pathDisconnected: "Path disconnected",
      hops: "hops",
      cosmosHint: "Drag any node live · 60 FPS interactive physics galaxy",
      centerHint: "Click any node or chord",
    },
    drawer: {
      depth30: "30s · Essence",
      depth3m: "3m · Connections",
      depthSource: "Sources",
      lensTradition: "Ecclesial Tradition",
      lensSecular: "Historical-Philosophical",
      deskRead: "On Their Desk / Roots",
      deskInfluenced: "Shaped & Influenced",
      citationsTitle: "Verifiable Primary Archives",
      knockoutThis: "Remove from Graph (Simulate)",
      restoreThis: "Restore to Graph",
      openReading: "Open in Reading View",
      connectionTitle: "Why They Connect",
      deuterocanonBadge: "Septuagint (77)",
      originalTerm: "Original Term",
    },
    daily: {
      label: "Unexpected Link of the Day",
      title: "John 1:1 ↔ Ioane Petritsi",
      desc: "How the Old Testament creative Word met Proclus's Neoplatonism at 12th-century Gelati Academy.",
      cta: "Inspect Link",
    },
    cmd: {
      hint: "ESC close · type a name, year, or simulator command",
      actionsTitle: "Quick Actions",
      nodesTitle: "Knowledge Nodes (79)",
      noResults: "No matches found. Try 'Plato', 'Petritsi', 'Job', 'Nicaea', or 'Logos'.",
    },
    guide: {
      eyebrow: "WELCOME TO LOGOS ATLAS",
      title: "3,500 Years on One Living Map",
      lead: "From the Old Testament to the New Testament, Greek philosophy, the Church Fathers, and 12th-century Gelati Academy. Every dot is a text or thinker — every chord is an idea echoing across millennia.",
      steps: [
        {
          num: "01",
          title: "Read Clockwise (5 Eras)",
          text: "Starts top-right with the Old Testament (Gold), sweeps through Antiquity (Teal), New Testament (Cinnabar), Church Fathers & Gelati (Lapis), to Modernity.",
        },
        {
          num: "02",
          title: "Click Any Node or Chord",
          text: "Opens a side panel with 3 depth levels (30s / 3m / Primary Sources), an engraved Geographic Mini-Map, and a Tradition vs. Philosophical dual lens.",
        },
        {
          num: "03",
          title: "Run Live Experiments",
          text: "Scrub the chronological timeline, filter by Human Life Theme, click 'Remove Plato', or switch to Cosmograph 60 FPS to drag nodes live.",
        },
      ],
      ctaTour: "Start 1-Minute Guided Tour",
      ctaCompass: "Find Your Entry Point (Compass)",
      ctaExplore: "Explore Freely",
    },
  },
};

export const TOUR_STOPS = [
  {
    type: "node" as const,
    target: "gen-1",
    ka: {
      tag: "ნაბიჯი 1 / 4 · სათავე",
      title: "აქ იწყება წრე — დაბადება 1:1",
      text: "ძველი აღთქმის პირველი სიტყვები („დასაბამად...“). დააკვირდი ოქროს რკალებს, რომლებიც აქედან იოანეს სახარებისკენ და IV საუკუნის მამებისკენ მიდის.",
    },
    en: {
      tag: "STEP 1 / 4 · THE ORIGIN",
      title: "The Circle Begins — Genesis 1:1",
      text: "The opening words of the Old Testament ('In the beginning...'). Notice the golden chords arcing across centuries toward John's Gospel and the 4th-century Fathers.",
    },
  },
  {
    type: "node" as const,
    target: "john-1",
    ka: {
      tag: "ნაბიჯი 2 / 4 · შეხვედრის წერტილი",
      title: "იერუსალიმი ხვდება ათენს — იოანე 1:1",
      text: "ამ ერთ წერტილში იკვეთება დაბადების სიტყვა, ჰერაკლიტესა და ფილონის „ლოგოსი“ და ესაიას წინასწარმეტყველება.",
    },
    en: {
      tag: "STEP 2 / 4 · CONVERGENCE",
      title: "Jerusalem Meets Athens — John 1:1",
      text: "Genesis, Heraclitus's Logos, Philo, and Isaiah converge in one prologue — where abstract cosmic order becomes a living Person.",
    },
  },
  {
    type: "node" as const,
    target: "petritsi",
    ka: {
      tag: "ნაბიჯი 3 / 4 · ქართული ხიდი",
      title: "გელათის აკადემია — იოანე პეტრიწი",
      text: "XII საუკუნის საქართველოში პლატონის, პროკლეს, დიონისე არეოპაგელისა და იოანე 1:1-ის ხაზები ერთიანდება ქართულ ფილოსოფიურ ენად.",
    },
    en: {
      tag: "STEP 3 / 4 · THE GEORGIAN BRIDGE",
      title: "Gelati Academy — Ioane Petritsi",
      text: "In 12th-century Georgia, Plato, Proclus, Pseudo-Dionysius, and John 1:1 converge into a remarkable Christian Neoplatonic synthesis.",
    },
  },
  {
    type: "path" as const,
    from: "gen-1",
    to: "petritsi",
    ka: {
      tag: "ნაბიჯი 4 / 4 · მთლიანი ხაზი",
      title: "2,500-წლიანი უწყვეტი ბილიკი",
      text: "ეს არის უმოკლესი გზა დაბადება 1:1-დან იოანე პეტრიწამდე. ახლა გამოსცადე ქვედა Time-Scrubber, „გამორთე პლატონი“ ან Cosmograph 60 FPS!",
    },
    en: {
      tag: "STEP 4 / 4 · THE FULL THREAD",
      title: "A 2,500-Year Unbroken Thread",
      text: "The shortest path from Genesis 1:1 to Gelati's Ioane Petritsi. Now try the bottom Time-Scrubber, 'Remove Plato', or Cosmograph 60 FPS!",
    },
  },
];

export const COMPASS_QUESTIONS = [
  {
    ka: {
      q: "შენი აზრით, ყველაზე ღრმა ჭეშმარიტება სად იხსნება?",
      options: [
        { label: "მკაცრ ლოგიკასა და ფილოსოფიურ სტრუქტურაში", tag: "reason" as const },
        { label: "სიჩუმეში, მუსიკასა და სიტყვებს მიღმა გამოცდილებაში", tag: "mystic" as const },
        { label: "ადამიანურ დრამაში, ეჭვსა და თავისუფალ არჩევანში", tag: "existential" as const },
      ],
    },
    en: {
      q: "Where do you believe the deepest truth reveals itself?",
      options: [
        { label: "In rigorous logic, structure, and philosophical synthesis", tag: "reason" as const },
        { label: "In silence, beauty, and lived encounter beyond words", tag: "mystic" as const },
        { label: "In human drama, honest doubt, and radical freedom", tag: "existential" as const },
      ],
    },
  },
  {
    ka: {
      q: "ძველი ტექსტის კითხვისას რა გაინტერესებს ყველაზე მეტად?",
      options: [
        { label: "როგორ აკავშირებს ის ცივილიზაციებს (ათენი, იერუსალიმი, გელათი)", tag: "reason" as const },
        { label: "როგორ კურნავს ადამიანის შინაგან სამყაროსა და ფსიქიკას", tag: "mystic" as const },
        { label: "როგორ უპასუხებს უსამართლო ტანჯვას და თავისუფლების ფასს", tag: "existential" as const },
      ],
    },
    en: {
      q: "When reading an ancient text, what draws you most?",
      options: [
        { label: "How it bridges civilizations (Athens, Jerusalem, Gelati)", tag: "reason" as const },
        { label: "How it maps inner awareness and heals the restless mind", tag: "mystic" as const },
        { label: "How it confronts unjust suffering and human freedom", tag: "existential" as const },
      ],
    },
  },
  {
    ka: {
      q: "რომელი ფრაზა გეხმიანება ყველაზე ახლოს?",
      options: [
        { label: "„ყოველ ქმნილებას თავისი ღრმა აზრი და წესრიგი აქვს“", tag: "reason" as const },
        { label: "„რაც უფრო ღრმად შედიხარ საიდუმლოში, ენა მით უფრო დუმდება“", tag: "mystic" as const },
        { label: "„გულს თავისი მიზეზები აქვს, რომლებიც გონებამ არ იცის“", tag: "existential" as const },
      ],
    },
    en: {
      q: "Which sentence resonates most strongly right now?",
      options: [
        { label: "'Every creature bears an intelligible inner meaning and order.'", tag: "reason" as const },
        { label: "'The deeper you enter mystery, the quieter language becomes.'", tag: "mystic" as const },
        { label: "'The heart has its reasons of which reason knows nothing.'", tag: "existential" as const },
      ],
    },
  },
];

export interface CouncilChoice {
  id: string;
  isHistoricConsensus: boolean;
  ka: {
    label: string;
    argument: string;
    consequence: string;
  };
  en: {
    label: string;
    argument: string;
    consequence: string;
  };
}

export interface CouncilSimulation {
  id: string;
  year: string;
  city: string;
  relatedNodeId: string;
  ka: {
    title: string;
    crisis: string;
    choices: CouncilChoice[];
  };
  en: {
    title: string;
    crisis: string;
    choices: CouncilChoice[];
  };
}

export interface ManuscriptFragment {
  id: string;
  sourceRef: string;
  century: string;
  correctOptionIdx: number;
  relatedNodeId: string;
  ka: {
    manuscript: string;
    beforeBlank: string;
    afterBlank: string;
    clue: string;
    options: string[];
    explanation: string;
  };
  en: {
    manuscript: string;
    beforeBlank: string;
    afterBlank: string;
    clue: string;
    options: string[];
    explanation: string;
  };
}

export interface GlobalWorldChapter {
  id: string;
  region: string;
  era: string;
  kind: "forgotten-world" | "dialogue" | "innovation";
  relatedNodeId: string;
  ka: {
    title: string;
    story: string;
    whySurprising: string;
  };
  en: {
    title: string;
    story: string;
    whySurprising: string;
  };
}

/**
 * 1. Historical Ecumenical Council Simulator (3 Pivotal Turning Points)
 */
export const COUNCIL_SIMULATIONS: CouncilSimulation[] = [
  {
    id: "sim-nicaea-325",
    year: "325 ახ.წ.",
    city: "ნიკეა",
    relatedNodeId: "nicaea-325",
    ka: {
      title: "ნიკეის კრება (325 წ.) — „ვინ არის ქრისტე?“",
      crisis: "ალექსანდრიელი პრესვიტერი არიოზი ამტკიცებს, რომ ქრისტე უმაღლესი ქმნილებაა, მაგრამ არა მარადიული ღმერთი. ათანასე დიდი პასუხობს: თუ ქრისტე ღმერთი არ არის, ადამიანს ღმერთთან რეალური შეხვედრა არასდროს ჰქონია.",
      choices: [
        {
          id: "homoousios",
          isHistoricConsensus: true,
          ka: {
            label: "ათანასეს პოზიცია: ძე არის „ერთარსი მამისა“ (Homoousios)",
            argument: "მხოლოდ თავად ღმერთს შეუძლია ადამიანური ტკივილის შიგნიდან განკურნება და სიყვარულში გაერთიანება.",
            consequence: "ისტორიული შედეგი: დაიბადა ნიკეის მრწამსი, კაპადოკიელთა „პიროვნების“ ფილოსოფია და განღმრთობის (თეოსისის) ხედვა, სადაც ღმერთი ადამიანს თანასწორად ხვდება.",
          },
          en: {
            label: "Athanasius: The Son is 'of one essence' (Homoousios)",
            argument: "Only God Himself can heal humanity from within and unite creation with divine life.",
            consequence: "Historic outcome: Birthed the Nicene Creed, the Cappadocian philosophy of personhood, and the vision of Theosis.",
          },
        },
        {
          id: "arianism",
          isHistoricConsensus: false,
          ka: {
            label: "არიოზის პოზიცია: ძე უმაღლესი ქმნილებაა („იყო დრო, როცა არ იყო“)",
            argument: "ასე მარტივია მკაცრი ერთღმერთიანობის ლოგიკური დაცვა — ღმერთი მიუწვდომელ სიმაღლეზე რჩება.",
            consequence: "ალტერნატიული შედეგი: ღმერთი დარჩებოდა შორეულ, აბსტრაქტულ იმპერატორად, რომელიც თავად არ შეხებია ადამიანის ტანჯვას — არ შეიქმნებოდა არც სამების პიროვნული სიყვარულის ფილოსოფია.",
          },
          en: {
            label: "Arius: The Son is the highest creature",
            argument: "Preserves a strict philosophical hierarchy where God remains untouched by creation.",
            consequence: "Counterfactual outcome: God would remain a distant monarch who never personally entered human suffering; the relational philosophy of personhood would not have emerged.",
          },
        },
      ],
    },
    en: {
      title: "Council of Nicaea (325 AD) — 'Who Is Christ?'",
      crisis: "Arius argues that Christ is the highest created being rather than eternal God. Athanasius replies that unless God Himself entered human life, humanity remains unhealed.",
      choices: [
        {
          id: "homoousios",
          isHistoricConsensus: true,
          ka: {
            label: "ათანასეს პოზიცია: ერთარსი (Homoousios)",
            argument: "მხოლოდ თავად ღმერთს შეუძლია ადამიანის განკურნება.",
            consequence: "ისტორიული შედეგი: ნიკეის მრწამსი და პიროვნების ფილოსოფია.",
          },
          en: {
            label: "Athanasius: 'Of One Essence' (Homoousios)",
            argument: "Only God Himself can heal human mortality from within.",
            consequence: "Historic outcome: Gave rise to the Nicene Creed, Cappadocian personhood, and the vision of Theosis.",
          },
        },
        {
          id: "arianism",
          isHistoricConsensus: false,
          ka: {
            label: "არიოზის პოზიცია: უმაღლესი ქმნილება",
            argument: "მკაცრი იერარქიის დაცვა.",
            consequence: "ალტერნატიული შედეგი: შორეული ღმერთი, რომელიც თავად არ შეხებია ადამიანურ ტკივილს.",
          },
          en: {
            label: "Arius: Highest Created Being",
            argument: "Keeps God philosophically separate from physical vulnerability.",
            consequence: "Counterfactual outcome: God would remain an aloof monarch sending an intermediary, eliminating the relational theology of the Trinity.",
          },
        },
      ],
    },
  },
  {
    id: "sim-chalcedon-451",
    year: "451 ახ.წ.",
    city: "ქალკედონი",
    relatedNodeId: "chalcedon-451",
    ka: {
      title: "ქალკედონის კრება (451 წ.) — „როგორ ხვდება ღმერთი ადამიანს?“",
      crisis: "ერთნი ამბობენ, რომ ქრისტეს ადამიანობა წვეთივით გაქრა ღვთაებრიობის ოკეანეში; მეორენი კი მას ორ სხვადასხვა პიროვნებად ხლეჩენ.",
      choices: [
        {
          id: "chalcedon-balance",
          isHistoricConsensus: true,
          ka: {
            label: "ქალკედონის სასწორი: ორი სრული ბუნება ერთ პიროვნებაში — შეურევნელად და განუყოფელად",
            argument: "ღმერთთან შეხვედრა ადამიანს კი არ შლის, არამედ სრულყოფს და ათავისუფლებს.",
            consequence: "ისტორიული შედეგი: შეიქმნა პიროვნული თავისუფლების კლასიკური მოდელი (წმ. მაქსიმე აღმსარებელი) — სადაც მატერია, სხეული და ადამიანური ისტორია მარადიულ ღირებულებას ინარჩუნებს.",
          },
          en: {
            label: "Chalcedon Balance: Two Full Natures in One Person, Without Confusion or Division",
            argument: "Union with God never erases human uniqueness — it fulfills it.",
            consequence: "Historic outcome: Grounded St. Maximus's defense of human free will and the lasting dignity of embodied life.",
          },
        },
        {
          id: "dissolve-human",
          isHistoricConsensus: false,
          ka: {
            label: "ადამიანური ბუნება იშლება ღვთაებრივში (როგორც წყლის წვეთი ოკეანეში)",
            argument: "ღმერთის სიდიადე სრულად შთანთქავს ადამიანურ სისუსტეს.",
            consequence: "ალტერნატიული შედეგი: ადამიანური თავისუფალი ნება და სხეული მეორეხარისხოვან ილუზიად იქცეოდა, რაც შეასუსტებდა ქრისტიანულ ჰუმანიზმსა და მეცნიერულ ინტერესს მატერიალური სამყაროსადმი.",
          },
          en: {
            label: "Humanity Dissolves into Divinity (Drop in the Ocean)",
            argument: "Divine majesty absorbs human frailty completely.",
            consequence: "Counterfactual outcome: Human free will and physical creation would fade into secondary illusion, undermining Christian humanism.",
          },
        },
      ],
    },
    en: {
      title: "Council of Chalcedon (451 AD) — 'How Do Divinity and Humanity Meet?'",
      crisis: "One extreme absorbs Christ's humanity like a drop in the ocean; the other splits Him into two separate persons.",
      choices: [
        {
          id: "chalcedon-balance",
          isHistoricConsensus: true,
          ka: { label: "ქალკედონის სასწორი", argument: "ორი სრული ბუნება ერთ პიროვნებაში.", consequence: "ადამიანური თავისუფლებისა და ღირსების გამარჯვება." },
          en: {
            label: "Chalcedon Formula: Without Confusion, Without Division",
            argument: "Meeting God never erases human individuality — it heals and elevates it.",
            consequence: "Historic outcome: Preserved human free will, embodied dignity, and the harmony of faith and earthly culture.",
          },
        },
        {
          id: "dissolve-human",
          isHistoricConsensus: false,
          ka: { label: "ადამიანობის გაქრობა", argument: "ღვთაებრიობა შთანთქავს ადამიანურს.", consequence: "მატერიისა და თავისუფალი ნების დაკნინება." },
          en: {
            label: "Humanity Absorbed Like a Drop in the Ocean",
            argument: "Emphasizes divine transcendence over human limits.",
            consequence: "Counterfactual outcome: Embodied history and human free will would shrink into mere appearance.",
          },
        },
      ],
    },
  },
  {
    id: "sim-nicaea-787",
    year: "787 ახ.წ.",
    city: "ნიკეა (VII კრება)",
    relatedNodeId: "john-damascus",
    ka: {
      title: "ნიკეის VII კრება (787 წ.) — „უნდა არსებობდეს თუ არა ხელოვნება და ხატები?“",
      crisis: "ხატმებრძოლი იმპერატორები ანადგურებენ ფრესკებსა და მოზაიკებს და ამტკიცებენ, რომ ღმერთის გამოსახვა კერპთაყვანისმცემლობაა. წმ. იოანე დამასკელი იცავს ხელოვნებას.",
      choices: [
        {
          id: "defend-icons",
          isHistoricConsensus: true,
          ka: {
            label: "იოანე დამასკელის პოზიცია: მატერია კურთხეულია — ხატი ფანჯარაა და არა კერპი",
            argument: "რადგან უხილავი ღმერთი ადამიანად იშვა და ხილული გახდა, მისი გამოსახვა განკაცების მოწმობაა.",
            consequence: "ისტორიული შედეგი: გადარჩა და აყვავდა მსოფლიო საკრალური ხელოვნება — გელათის ოქროს მოზაიკა, ყინწვისის მთავარანგელოზი, ანდრეი რუბლიოვი და რენესანსი.",
          },
          en: {
            label: "John of Damascus: Matter Is Blessed — Icons Are Windows, Not Idols",
            argument: "Because the invisible God became visible in Christ, depicting Him testifies to the Incarnation.",
            consequence: "Historic outcome: Preserved Byzantine and Georgian sacred art — making Gelati's mosaic, Kintsvisi's Archangel, and Rublev possible.",
          },
        },
        {
          id: "iconoclasm",
          isHistoricConsensus: false,
          ka: {
            label: "ხატმებრძოლეობა: აიკრძალოს ყველა ფრესკა და გამოსახულება ტაძრებში",
            argument: "დავიცვათ წმინდა სივრცე მატერიალური სურათებისგან.",
            consequence: "ალტერნატიული შედეგი: არასდროს შეიქმნებოდა არც ყინწვისის ანგელოზი, არც გელათისა და ჯრუჭის ოთხთავის მინიატურები, არც რემბრანდტისა და მიქელანჯელოს ბიბლიური შედევრები.",
          },
          en: {
            label: "Iconoclasm: Ban All Sacred Images & Frescoes",
            argument: "Keep worship strictly non-visual to avoid any risk of idolatry.",
            consequence: "Counterfactual outcome: Neither Kintsvisi's Archangel, Gelati's illuminated Gospels, nor Rublev and Rembrandt's sacred art would exist.",
          },
        },
      ],
    },
    en: {
      title: "Second Council of Nicaea (787 AD) — 'Should Sacred Art Exist?'",
      crisis: "Iconoclast emperors whitewash frescoes claiming sacred images are idolatry. St. John of Damascus writes a philosophical defense of visual beauty and matter.",
      choices: [
        {
          id: "defend-icons",
          isHistoricConsensus: true,
          ka: { label: "იოანე დამასკელის დაცვა", argument: "ხატი განკაცების მოწმობაა.", consequence: "გადარჩა გელათი, ყინწვისი და საკრალური ხელოვნება." },
          en: {
            label: "John of Damascus: Defend Sacred Art as Incarnational Witness",
            argument: "Veneration passes from the painted image to the living person.",
            consequence: "Historic outcome: Unlocked a millennium of sacred art — Gelati, Kintsvisi, Rublev, and European painting.",
          },
        },
        {
          id: "iconoclasm",
          isHistoricConsensus: false,
          ka: { label: "ხატმებრძოლეობა", argument: "გამოსახულებების აკრძალვა.", consequence: "ფრესკებისა და მინიატურების გაქრობა." },
          en: {
            label: "Iconoclasm: Remove All Icons & Frescoes",
            argument: "Enforce an austere, imageless aesthetic.",
            consequence: "Counterfactual outcome: Would have erased Georgian fresco traditions, illuminated Gospels, and Renaissance biblical art.",
          },
        },
      ],
    },
  },
];

/**
 * 2. Interactive Manuscript Restorer (6 Damaged Parchment Fragments)
 */
export const MANUSCRIPT_FRAGMENTS: ManuscriptFragment[] = [
  {
    id: "frag-john",
    sourceRef: "იოანე 1:1 (გიორგი მთაწმინდელის რედაქცია)",
    century: "XI ს.",
    correctOptionIdx: 1,
    relatedNodeId: "john-1",
    ka: {
      manuscript: "ათონის ივერთა ოთხთავი",
      beforeBlank: "პირველითგან იყო ",
      afterBlank: ", და იგი იყო ღმრთისა თანა, და ღმერთი იყო იგი.",
      clue: "ბერძნული დედანი: Λόγος (აზრი, წესრიგი, მეტყველება)",
      options: ["კანონი", "სიტყვა", "დრო"],
      explanation: "„სიტყვა“ (ბერძ. Logos) — იოანეს სახარებისა და მთელი ატლასის ცენტრალური ტერმინი.",
    },
    en: {
      manuscript: "Iviron Athonite Gospel",
      beforeBlank: "In the beginning was the ",
      afterBlank: ", and it was with God, and it was God.",
      clue: "Greek original: Λόγος (meaning, reason, living speech)",
      options: ["Law", "Word (Logos)", "Time"],
      explanation: "'Word' (Logos) bridges Genesis 1:1 with Greek philosophy.",
    },
  },
  {
    id: "frag-cor",
    sourceRef: "1 კორინთელთა 13:4",
    century: "55 ახ.წ.",
    correctOptionIdx: 0,
    relatedNodeId: "corinthians-13",
    ka: {
      manuscript: "პაპირუსი P46 / მცხეთური ბიბლია",
      beforeBlank: "სიყვარული ",
      afterBlank: " არს და ტკბილ; სიყვარულსა არა შურს, არა მაღლოის.",
      clue: "ბერძნული: μακροθυμεῖ — „დიდსულოვნად და მშვიდად ითმენს“",
      options: ["სულგრძელ", "მკაცრ", "ჩქარ"],
      explanation: "„სულგრძელ“ (მომთმენი, დიდსულოვანი) — აგაპეს პირველივე თვისება პავლე მოციქულის ჰიმნში.",
    },
    en: {
      manuscript: "Papyrus P46 (c. 200 AD)",
      beforeBlank: "Love is ",
      afterBlank: " and kind; love does not envy or boast.",
      clue: "Greek: makrothumei — 'long-spirited, enduring gently'",
      options: ["patient", "strict", "hurried"],
      explanation: "'Patient' (long-spirited) is the very first quality St. Paul names in his Hymn of Love.",
    },
  },
  {
    id: "frag-psalm50",
    sourceRef: "ფსალმუნი 50:12 (51:10)",
    century: "~1000 ძვ.წ.",
    correctOptionIdx: 2,
    relatedNodeId: "ps-110",
    ka: {
      manuscript: "სინას მთის ქართული ფსალმუნნი",
      beforeBlank: "გული ",
      afterBlank: " დაბადე ჩემ თანა, ღმერთო, და სული წრფელი განაახლე გვამსა ჩემსა.",
      clue: "ებრაული ზმნა „ბარა“ (შექმნა) — იგივე სიტყვა, რაც დაბადება 1:1-ში!",
      options: ["ძლიერი", "მდიდარი", "წმიდა"],
      explanation: "„გული წმიდა დაბადე ჩემ თანა“ — დავითი ითხოვს არა გარეგან რიტუალს, არამედ სუფთა გულს.",
    },
    en: {
      manuscript: "Mount Sinai Georgian Psalter",
      beforeBlank: "Create in me a ",
      afterBlank: " heart, O God, and renew a steadfast spirit within me.",
      clue: "Uses the Hebrew verb 'bara' from Genesis 1:1 (brand-new creation).",
      options: ["mighty", "wealthy", "clean"],
      explanation: "'Clean heart' asks God for an inner new creation.",
    },
  },
  {
    id: "frag-khandzteli",
    sourceRef: "გიორგი მერჩულე · „გრიგოლ ხანძთელის ცხოვრება“",
    century: "951 წ.",
    correctOptionIdx: 1,
    relatedNodeId: "grigol-khandzteli",
    ka: {
      manuscript: "იერუსალიმის ხელნაწერი (XI ს.)",
      beforeBlank: "ქართლად ფრიადი ქვეყანა აღირაცხების, რომელსაცა შინა ქართულითა ",
      afterBlank: " ჟამი შეიწირვის და ლოცვა ყოველი აღესრულების.",
      clue: "ქართული კულტურული ერთობის უკვდავი ფორმულა.",
      options: ["ხმლითა", "ენითა", "ოქროთა"],
      explanation: "„ქართულითა ენითა“ — X საუკუნის გენიალური ფორმულა, რომელიც ერს ენითა და კულტურით განსაზღვრავს.",
    },
    en: {
      manuscript: "Jerusalem Georgian Codex (11th c.)",
      beforeBlank: "Georgia is reckoned to be every land in which the Liturgy is celebrated in the Georgian ",
      afterBlank: ".",
      clue: "Giorgi Merchule's famous 951 AD cultural definition of Georgia.",
      options: ["sword", "language", "gold"],
      explanation: "Defines national unity through shared language, literacy, and prayer rather than force.",
    },
  },
  {
    id: "frag-irenaeus",
    sourceRef: "წმ. ირინეოს ლიონელი · Adversus Haereses IV.20.7",
    century: "180 ახ.წ.",
    correctOptionIdx: 0,
    relatedNodeId: "irenaeus",
    ka: {
      manuscript: "ადრეული პატრისტიკული კოდექსი",
      beforeBlank: "ღვთის დიდება არის ",
      afterBlank: " ადამიანი, ხოლო ადამიანის სიცოცხლე — ღმერთის ხილვა.",
      clue: "ლათინური: Gloria Dei homo vivens.",
      options: ["ცოცხალი", "შეშინებული", "ჩუმი"],
      explanation: "„ცოცხალი ადამიანი“ (homo vivens) — ქრისტიანული სიხარულისა და სისავსის უდიდესი ფრაზა II საუკუნიდან.",
    },
    en: {
      manuscript: "Early Patristic Codex (180 AD)",
      beforeBlank: "The glory of God is a human being ",
      afterBlank: ".",
      clue: "Latin: Gloria Dei homo vivens.",
      options: ["fully alive", "afraid", "invisible"],
      explanation: "Irenaeus's radiant affirmation that God delights in human flourishing.",
    },
  },
  {
    id: "frag-rustaveli",
    sourceRef: "შოთა რუსთაველი · „ვეფხისტყაოსანი“",
    century: "~1200 წ.",
    correctOptionIdx: 2,
    relatedNodeId: "rustaveli",
    ka: {
      manuscript: "ქართული ხელნაწერი ტრადიცია",
      beforeBlank: "ბოროტსა სძლია ",
      afterBlank: ", არსება მისი გრძელია.",
      clue: "ფსევდო-დიონისე არეოპაგელის ფილოსოფია: ბოროტებას საკუთარი არსი არ გააჩნია.",
      options: ["დრომან", "ძალამან", "კეთილმან"],
      explanation: "„კეთილმან“ — ბოროტება წამიერია, სიკეთე კი მარადიული არსებობის მქონეა.",
    },
    en: {
      manuscript: "Georgian Manuscript Tradition",
      beforeBlank: "",
      afterBlank: " has conquered evil; its essence is enduring.",
      clue: "Echoes Pseudo-Dionysius: evil has no lasting substance of its own.",
      options: ["Force", "Time", "Good"],
      explanation: "'Good has conquered evil' — Rustaveli weaving Gelati philosophy into verse.",
    },
  },
];

/**
 * 3. Forgotten Global Christian Worlds, World Philosophy Dialogue & Monastic Innovation (6 Chapters)
 */
export const GLOBAL_WORLDS_AND_INNOVATION: GlobalWorldChapter[] = [
  {
    id: "xian-china",
    region: "ჩინეთი (სიანი)",
    era: "635–781 წწ.",
    kind: "forgotten-world",
    relatedNodeId: "chalcedon-451",
    ka: {
      title: "სიანის ქრისტიანული სტელა ტანგის დინასტიის ჩინეთში",
      story: "ჯერ კიდევ 635 წელს აბრეშუმის გზით ჩინეთის დედაქალაქ სიანში ჩავიდა ეპისკოპოსი ალოპენი. იმპერატორმა ტაიძონგმა ქრისტიანული ტექსტები ჩინურად ათარგმნინა და ქალაქში ტაძარი ააშენებინა.",
      whySurprising: "3-მეტრიან ქვის სტელაზე (781 წ.) ჩინური იეროგლიფებითა და სირიული ასოებით წერია „ნათელი რელიგიის“ (Jingjiao) ისტორია — საუკუნეებით ადრე, სანამ მარკო პოლო ჩინეთში ჩავიდოდა!",
    },
    en: {
      title: "The Xi'an Christian Stele in Tang China (635–781 AD)",
      story: "In 635 AD, Bishop Alopen arrived in China's capital Chang'an via the Silk Road. Emperor Taizong welcomed him, translated Scripture into Chinese, and authorized churches.",
      whySurprising: "The 9-foot limestone stele (781 AD) records Christianity in classical Chinese and Syriac — 500 years before Marco Polo!",
    },
  },
  {
    id: "nubia-faras",
    region: "ნუბია (თანამედროვე სუდანი)",
    era: "VI–XIV სს.",
    kind: "forgotten-world",
    relatedNodeId: "athanasius",
    ka: {
      title: "ნუბიის დავიწყებული ქრისტიანული სამეფოები და ფარასის ფრესკები",
      story: "ეგვიპტის სამხრეთით 800 წლის განმავლობაში ყვაოდა ნუბიის სამი ქრისტიანული სამეფო (ნობათია, მაკურია, ალოდია) ბრწყინვალე ტაძრებითა და ფრესკებით.",
      whySurprising: "1960-იან წლებში ასუანის კაშხლის წყლით დაფარვამდე არქეოლოგებმა ქვიშის ქვეშ გადაარჩინეს ფარასის ტაძრის 120-ზე მეტი საოცარი ფრესკა.",
    },
    en: {
      title: "Nubian Christian Kingdoms & Faras Cathedral Frescoes",
      story: "South of Egypt, three Nubian kingdoms flourished for 800 years with multilingual liturgy in Greek, Coptic, and Old Nubian.",
      whySurprising: "Before Lake Nasser flooded the valley in the 1960s, archaeologists rescued over 120 vibrant cathedral frescoes buried under desert sand.",
    },
  },
  {
    id: "ethiopia-lalibela",
    region: "ეთიოპია (ლალიბელა და აქსუმი)",
    era: "IV–XIII სს.",
    kind: "forgotten-world",
    relatedNodeId: "st-nino",
    ka: {
      title: "ეთიოპიის უძველესი ტრადიცია და ლალიბელას კლდის ტაძრები",
      story: "საქართველოსა და სომხეთის პარალელურად, IV საუკუნეშივე გაქრისტიანდა აქსუმის სამეფო (ეთიოპია). XII–XIII სს-ში მეფე ლალიბელამ ერთიან წითელ კლდეში ზემოდან ქვემოთ გამოკვეთა 11 ტაძარი.",
      whySurprising: "აჩვენებს, რომ ქრისტიანობა თავიდანვე გლობალური (აზიური, აფრიკული და კავკასიური) იყო და არა მხოლოდ ევროპული.",
    },
    en: {
      title: "Ethiopia's Aksumite Heritage & Lalibela Rock Churches",
      story: "Alongside Georgia and Armenia, Aksum embraced Christianity in the 4th century; later 11 monolithic churches were carved downward out of solid volcanic rock at Lalibela.",
      whySurprising: "Proves Christianity was deeply African, Asian, and Caucasian from its earliest centuries.",
    },
  },
  {
    id: "kerala-india",
    region: "ინდოეთი (კერალა)",
    era: "I საუკუნიდან დღემდე",
    kind: "forgotten-world",
    relatedNodeId: "john-1",
    ka: {
      title: "ინდოეთის წმინდა თომას ქრისტიანები",
      story: "გადმოცემით, 52 წელს ინდოეთის მალაბარის სანაპიროზე თომა მოციქულმა დააარსა 7 ეკლესია — ინდური კულტურისა და სირიული ლიტურგიის უნიკალური სინთეზი.",
      whySurprising: "როცა პორტუგალიელი მეზღვაურები XV საუკუნეში ინდოეთში ჩავიდნენ, გაოგნებულებმა აღმოაჩინეს უკვე 1400-წლიანი უწყვეტი ქრისტიანული თემი.",
    },
    en: {
      title: "St. Thomas Christians of Kerala, India",
      story: "Tracing their roots to Apostle Thomas's arrival on the Malabar Coast in 52 AD, blending Indian cultural life with ancient Syriac liturgy.",
      whySurprising: "European explorers in 1498 were astonished to find a vibrant 1,400-year-old Indian Christian community already thriving.",
    },
  },
  {
    id: "monastic-innovation",
    region: "გელათი · ალავერდი · ევროპა",
    era: "IV–XV სს.",
    kind: "innovation",
    relatedNodeId: "mendel",
    ka: {
      title: "მონასტერი როგორც შუა საუკუნეების ინოვაციური ჰაბი",
      story: "მონასტრები არ იყო მხოლოდ განმარტოების ადგილები — იქ იბადებოდა პირველი საჯარო საავადმყოფოები (ბასილიადა), მექანიკური საათები (ლოცვის დროის ზუსტი გაზომვისთვის), ჰიდროტექნიკა, წიგნის გადაწერის სკრიპტორიუმები და ქართული ქვევრის ენდემური ვაზის ბანკები (ალავერდი, იყალთო).",
      whySurprising: "სწორედ სამონასტრო განათლებისა და ბაღების ტრადიციიდან დაიბადა თანამედროვე უნივერსიტეტები და გრეგორ მენდელის გენეტიკა.",
    },
    en: {
      title: "The Monastery as Medieval Innovation Hub",
      story: "Monasteries pioneered public hospitals (St. Basil), mechanical clocks (for canonical hours), water engineering, manuscript libraries, and Georgian monastic qvevri viticulture (Alaverdi).",
      whySurprising: "Directly seeded both the medieval university system and Gregor Mendel's discovery of modern genetics.",
    },
  },
  {
    id: "apophatic-dialogue",
    region: "აღმოსავლეთი ↔ დასავლეთი",
    era: "V–XXI სს.",
    kind: "dialogue",
    relatedNodeId: "dionysius",
    ka: {
      title: "აპოფატიკა და მსოფლიო ფილოსოფიური დიალოგი",
      story: "ფსევდო-დიონისესა და ისიქაზმის „მდუმარე ცოდნა“ (რომ ღმერთი ყველა ადამიანურ ცნებაზე დიდია) საოცარ დიალოგში შედის ებრაულ მიდრაშთან, ისლამურ ფილოსოფიასთან (ავიცენა, ავეროესი) და აღმოსავლური სიჩუმის ტრადიციასთან.",
      whySurprising: "ქრისტიანული თავმდაბლობა — აღიარო, რომ სიმართლე შენს ფორმულაზე დიდია — მსოფლიო კულტურათა მშვიდობიანი შეხვედრის საუკეთესო ხიდია.",
    },
    en: {
      title: "Apophatic Theology & Global Philosophical Dialogue",
      story: "Pseudo-Dionysius and Eastern Hesychasm — acknowledging that Ultimate Reality exceeds every human formula — converse deeply with Jewish Midrash, Islamic philosophy (Avicenna), and Eastern contemplation.",
      whySurprising: "Intellectual humility opens the deepest bridge between world traditions without diluting identity.",
    },
  },
];

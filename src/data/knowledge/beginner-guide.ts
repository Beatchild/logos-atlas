export interface ReadingStep {
  step: string;
  nodeId: string;
  durationKa: string;
  durationEn: string;
  ka: {
    title: string;
    whereToStart: string;
    whyFirst: string;
  };
  en: {
    title: string;
    whereToStart: string;
    whyFirst: string;
  };
}

export interface TraditionSummary {
  id: "orthodox" | "catholic" | "protestant";
  ka: {
    name: string;
    anchor: string;
    coreEmphasis: string;
    worshipStyle: string;
    keyThinkers: string;
  };
  en: {
    name: string;
    anchor: string;
    coreEmphasis: string;
    worshipStyle: string;
    keyThinkers: string;
  };
}

export interface BeginnerFaq {
  id: string;
  relatedNodeId: string;
  ka: {
    question: string;
    shortAnswer: string;
    detail: string;
  };
  en: {
    question: string;
    shortAnswer: string;
    detail: string;
  };
}

export const BEGINNER_READING_ROADMAP: ReadingStep[] = [
  {
    step: "01",
    nodeId: "john-1",
    durationKa: "15 წთ",
    durationEn: "15 min",
    ka: {
      title: "იოანეს ან მარკოზის სახარება",
      whereToStart: "იოანე, თავი 1 · მარკოზი, თავები 1–4",
      whyFirst:
        "ბიბლიის კითხვა პირველი გვერდიდან (დაბადებიდან) არ არის აუცილებელი — ყველაზე ცხადი კარი სახარებაა, სადაც პირდაპირ ხედავ იესოს სიტყვებს, ჟესტებს და ცოცხალ დიალოგებს.",
    },
    en: {
      title: "Gospel of John or Mark",
      whereToStart: "John 1 · Mark 1–4",
      whyFirst:
        "You don't need to read the Bible from page one like a novel. The clearest entry door is a Gospel, where you immediately meet Jesus's voice, stories, and encounters.",
    },
  },
  {
    step: "02",
    nodeId: "ps-110",
    durationKa: "10 წთ",
    durationEn: "10 min",
    ka: {
      title: "ფსალმუნები — ადამიანური ემოციების წიგნი",
      whereToStart: "ფსალმუნი 22 (23), 50 (51), 138 (139)",
      whyFirst:
        "ფსალმუნები 3,000 წლის პოეზიაა, სადაც არის სიხარულიც, შიშიც, მარტოობაც და მადლიერებაც — აქ სწავლობ, რომ გულწრფელი საუბარი ყველაფერზე შეიძლება.",
    },
    en: {
      title: "Psalms — The Book of Human Emotion",
      whereToStart: "Psalms 23, 51, 139",
      whyFirst:
        "Three-thousand-year-old poetry holding joy, grief, doubt, and wonder — showing that honest conversation needs no artificial mask.",
    },
  },
  {
    step: "03",
    nodeId: "gen-1",
    durationKa: "20 წთ",
    durationEn: "20 min",
    ka: {
      title: "დაბადება 1–3 და გამოსვლა",
      whereToStart: "დაბადება 1–3 · გამოსვლა 3",
      whyFirst:
        "სწორედ აქ იბადება სამყაროს აზრიანობის, თავისუფლებისა და ღვთის ხატების (Imago Dei) ფესვები, რომლებზეც მთელი ახალი აღთქმა დგას.",
    },
    en: {
      title: "Genesis 1–3 & Exodus",
      whereToStart: "Genesis 1–3 · Exodus 3",
      whyFirst:
        "Here arise the core themes of a meaningful cosmos, human dignity (Imago Dei), and liberation from oppression that echo through the New Testament.",
    },
  },
  {
    step: "04",
    nodeId: "job",
    durationKa: "20 წთ",
    durationEn: "20 min",
    ka: {
      title: "იობის წიგნი და ეკლესიასტე",
      whereToStart: "იობი 38 · ეკლესიასტე 3",
      whyFirst:
        "ძველი აღთქმის ყველაზე ფილოსოფიური წიგნები: დროის წარმავლობა, ტანჯვის კითხვა და გულწრფელი ძიება მარტივი შაბლონების გარეშე.",
    },
    en: {
      title: "Job & Ecclesiastes",
      whereToStart: "Job 38 · Ecclesiastes 3",
      whyFirst:
        "Scripture's boldest philosophical books — confronting fleeting time, innocent suffering, and honest questioning without shallow slogans.",
    },
  },
  {
    step: "05",
    nodeId: "petritsi",
    durationKa: "25 წთ",
    durationEn: "25 min",
    ka: {
      title: "პავლეს წერილები, წმინდა მამები და გელათი",
      whereToStart: "1 კორინთელთა 13 · კაპადოკიელები · იოანე პეტრიწი",
      whyFirst:
        "აქ ხედავ, როგორ გადაიზარდა სახარების ტექსტი 2,000-წლიან ფილოსოფიაში, საავადმყოფოებში, ქართულ პოლიფონიასა და გელათის აკადემიაში.",
    },
    en: {
      title: "Paul's Letters, Church Fathers & Gelati",
      whereToStart: "1 Corinthians 13 · Cappadocians · Ioane Petritsi",
      whyFirst:
        "See how the Gospel blossomed into 2,000 years of philosophy, public hospitals, Georgian polyphony, and the Gelati Academy.",
    },
  },
];

export const CHRISTIAN_TRADITIONS: TraditionSummary[] = [
  {
    id: "orthodox",
    ka: {
      name: "მართლმადიდებლობა",
      anchor: "აღმოსავლეთის ეკლესია · საქართველო, საბერძნეთი, ანტიოქია",
      coreEmphasis:
        "განღმრთობა (Theosis) — ადამიანისა და სამყაროს გარდაქმნა მადლით; უწყვეტი წმინდა გადმოცემა და 7 მსოფლიო კრება.",
      worshipStyle: "ლიტურგია, ხატწერა (შებრუნებული პერსპექტივა), გალობა და ქართული პოლიფონია.",
      keyThinkers: "ბასილი დიდი, გრიგოლ ნოსელი, მაქსიმე აღმსარებელი, გიორგი მთაწმინდელი, იოანე პეტრიწი.",
    },
    en: {
      name: "Eastern Orthodoxy",
      anchor: "Eastern Church · Georgia, Greece, Antioch, Alexandria",
      coreEmphasis:
        "Theosis (transformation in divine life), mystical apophatic depth, and continuity with the 7 Ecumenical Councils.",
      worshipStyle: "Ancient liturgy, iconography (reverse perspective), chant, and Georgian polyphony.",
      keyThinkers: "Basil the Great, Gregory of Nyssa, Maximus the Confessor, Giorgi Mtatsmindeli, Ioane Petritsi.",
    },
  },
  {
    id: "catholic",
    ka: {
      name: "კათოლიციზმი",
      anchor: "დასავლეთის ეკლესია · რომი და გლობალური ეკლესია",
      coreEmphasis:
        "რწმენისა და გონების ჰარმონია, საყოველთაო (კათოლიკე) ერთობა, საიდუმლოებები და სოციალური სწავლება.",
      worshipStyle: "მესა, გრიგორიანული ქორალი, საკათედრო არქიტექტურა და მონასტრული ორდენები.",
      keyThinkers: "წმ. ავგუსტინე, თომა აქვინელი, ფრანცისკე ასიზელი, დანტე, ბლეზ პასკალი.",
    },
    en: {
      name: "Catholicism",
      anchor: "Western Church · Rome & Global Communion",
      coreEmphasis:
        "Harmony of faith and reason, universal communion, sacramental life, and Catholic social teaching.",
      worshipStyle: "The Mass, Gregorian chant, cathedral architecture, and contemplative orders.",
      keyThinkers: "St. Augustine, Thomas Aquinas, Francis of Assisi, Dante, Blaise Pascal.",
    },
  },
  {
    id: "protestant",
    ka: {
      name: "პროტესტანტიზმი",
      anchor: "XVI ს. რეფორმაცია · ლუთერანული, რეფორმირებული, ანგლიკანური",
      coreEmphasis:
        "წმინდა წერილის უპირატესობა (Sola Scriptura), მადლით ხსნა (Sola Gratia) და ბიბლიის ხელმისაწვდომობა ყველას მშობლიურ ენაზე.",
      worshipStyle: "ტექსტის განმარტება, საერთო გალობა (ბახის კანტატები) და მარტივი, სიტყვაზე ორიენტირებული სივრცე.",
      keyThinkers: "იოჰან სებასტიან ბახი, სიორენ კირკეგორი, კ.ს. ლუისი, პოლ რიკიორი.",
    },
    en: {
      name: "Protestantism",
      anchor: "16th c. Reformation · Lutheran, Reformed, Anglican",
      coreEmphasis:
        "Primacy of Scripture (Sola Scriptura), salvation by grace (Sola Gratia), and Scripture accessible in everyday languages.",
      worshipStyle: "Biblical preaching, congregational hymns (J.S. Bach), and word-centered simplicity.",
      keyThinkers: "J.S. Bach, Søren Kierkegaard, C.S. Lewis, Paul Ricoeur.",
    },
  },
];

export const BEGINNER_FAQS: BeginnerFaq[] = [
  {
    id: "doubt-and-questions",
    relatedNodeId: "job",
    ka: {
      question: "შეიძლება თუ არა გქონდეს კითხვები და ეჭვები?",
      shortAnswer: "დიახ — ეჭვი და კითხვა რწმენის მტერი კი არა, მისი გაზრდის ნაწილია.",
      detail:
        "ბიბლიაში თავად იობი, ფსალმუნების ავტორები და მოციქული თომა ღიად სვამენ მწვავე კითხვებს. ქრისტიანული აზროვნების საუკეთესო ტრადიცია (ავგუსტინე, კირკეგორი, მამარდაშვილი) ამბობს: ბრმა, დაუფიქრებელი თანხმობა სიყვარული არ არის; ცოცხალი რწმენა პატიოსან ფიქრს არ გაურბის.",
    },
    en: {
      question: "Is it okay to have doubts and hard questions?",
      shortAnswer: "Yes — honest questioning is not the enemy of faith, but part of growing deeper.",
      detail:
        "Job, the Psalmists, and Thomas all voice raw doubts directly inside Scripture. The finest thinkers in Christian history (Augustine, Kierkegaard, Pascal) insist that unthinking conformity is not real trust; living faith welcomes honest inquiry.",
    },
  },
  {
    id: "old-testament-hard",
    relatedNodeId: "gen-1",
    ka: {
      question: "რატომ არის ძველ აღთქმაში რთული და მძიმე ეპიზოდები?",
      shortAnswer: "ძველი აღთქმა არ მალავს ადამიანური ისტორიის სისასტიკეს და მას თანდათანობით გარდაქმნის.",
      detail:
        "წმინდა მამები (განსაკუთრებით გრიგოლ ნოსელი და ორიგენე) გვაფრთხილებენ, რომ ბიბლია ერთი ბრტყელი ჟანრით არ იკითხება: აქ არის პოეზია, უძველესი ისტორიული ქრონიკა, კანონი და სიმბოლო (Quadriga). ძველი აღთქმა აჩვენებს ადამიანთა რეალურ, დაუმალავ ისტორიას, რომელიც ნაბიჯ-ნაბიჯ მიდის სახარების საყოველთაო სიყვარულისკენ.",
    },
    en: {
      question: "Why does the Old Testament contain harsh or difficult passages?",
      shortAnswer: "Scripture refuses to sanitize ancient human history, tracing a long arc toward mercy.",
      detail:
        "Early Fathers like Gregory of Nyssa warned against flat, literalist reading: Scripture weaves poetry, ancient chronicle, law, and symbol together (the fourfold Quadriga). It records real, unvarnished human history gradually moving toward the universal love of the Gospel.",
    },
  },
  {
    id: "text-reliability",
    relatedNodeId: "giorgi-mtatsmindeli",
    ka: {
      question: "როგორ მოაღწია ბიბლიამ ჩვენამდე — ხომ არ გადაკეთდა გზაში?",
      shortAnswer: "ბიბლია ანტიკური სამყაროს ყველაზე მრავალრიცხოვანი ხელნაწერებით დადასტურებული ტექსტია.",
      detail:
        "ახალი აღთქმის 5,800-ზე მეტი ძველი ბერძნული ხელნაწერი და ათასობით ადრეული თარგმანი (მათ შორის V–VII სს. ქართული ხანმეტი პალიმფსესტები სინას მთიდან) მეცნიერებს საშუალებას აძლევს, სიტყვა-სიტყვით შეადარონ უძველესი ტექსტი. მცირე გადამწერთა შეცდომები არც ერთ მთავარ თეზისს არ ცვლის.",
    },
    en: {
      question: "How did the Bible survive to today — was it rewritten along the way?",
      shortAnswer: "It is the most richly attested text from the ancient world across thousands of manuscripts.",
      detail:
        "Over 5,800 ancient Greek New Testament manuscripts plus early translations (including 5th–7th century Georgian palimpsests from Mount Sinai) allow scholars to cross-check the text across continents. Minor scribal variants never alter a single core teaching.",
    },
  },
  {
    id: "why-many-churches",
    relatedNodeId: "basil-great",
    ka: {
      question: "თუ ერთი სახარებაა, რატომ არსებობს სხვადასხვა კონფესია?",
      shortAnswer: "ისტორიულმა გეოგრაფიამ, ენამ და პოლიტიკამ გამოყო ტრადიციები, მაგრამ მთავარი ბირთვი საერთოა.",
      detail:
        "პირველი 1,000 წელი აღმოსავლეთისა და დასავლეთის ეკლესია ერთიანი იყო. 1054 წლის სქიზმა და XVI საუკუნის რეფორმაცია გამოიწვია ენობრივმა, პოლიტიკურმა და საეკლესიო მმართველობის დავებმა. მიუხედავად განსხვავებებისა, ყველა ისტორიული ეკლესია იზიარებს ნიკეა-კონსტანტინოპოლის მრწამსის მთავარ ბირთვს.",
    },
    en: {
      question: "If there is one Gospel, why are there different denominations?",
      shortAnswer: "Geography, language, and history created distinct branches, yet the core Creed remains shared.",
      detail:
        "For the first 1,000 years, East and West were one Church. The 1054 Schism and 16th-century Reformation grew out of political, linguistic, and governance disputes. Despite real differences, all historic traditions share the foundational Nicene Creed.",
    },
  },
  {
    id: "georgian-role",
    relatedNodeId: "petritsi",
    ka: {
      question: "რატომ აქვს საქართველოს ასეთი დიდი ადგილი ამ ატლასში?",
      shortAnswer: "საქართველო IV საუკუნიდან მოყოლებული აღმოსავლეთისა და დასავლეთის უნიკალური ინტელექტუალური ხიდია.",
      detail:
        "სინას მთის ხანმეტი ხელნაწერები, ათონის ივერთა მონასტერი, გელათის აკადემია (იოანე პეტრიწი), ქართული პოლიფონია და „ვეფხისტყაოსანი“ მსოფლიო ქრისტიანული და ფილოსოფიური კულტურის ცოცხალი ნაწილია — რამდენიმე უძველესი ბერძნული და სირიული ტექსტი დღემდე მხოლოდ ქართულმა თარგმანმა შემოინახა.",
    },
    en: {
      question: "Why does Georgia hold such a prominent place in this Atlas?",
      shortAnswer: "Since the 4th century, Georgia has served as an extraordinary intellectual bridge between East and West.",
      detail:
        "From Sinai palimpsests and Mount Athos's Iviron Monastery to Gelati Academy (Ioane Petritsi) and polyphonic chant, Georgian culture preserved ancient texts lost in their original Greek or Syriac and forged a remarkable synthesis of faith and philosophy.",
    },
  },
  {
    id: "not-religious",
    relatedNodeId: "mamardashvili",
    ka: {
      question: "თუ მორწმუნე არ ვარ, მაინც საინტერესოა ჩემთვის ეს ატლასი?",
      shortAnswer: "რა თქმა უნდა — აქ ნახავ, საიდან მოვიდა თანამედროვე ფილოსოფია, ხელოვნება, სამართალი და ფსიქოლოგია.",
      detail:
        "Logos Atlas არ არის ქადაგება; ის არის ინტელექტუალური და კულტურული რუკა. სეკულარული მკითხველი აქ აღმოაჩენს, როგორ უკავშირდება ბიბლია და წმინდა მამები პლატონს, ბახს, დოსტოევსკის, ჰანა არენდტს, ტარკოვსკის, ბოდრიარსა და მერაბ მამარდაშვილს.",
    },
    en: {
      question: "If I'm not religious, is this Atlas still for me?",
      shortAnswer: "Absolutely — it maps the roots of modern philosophy, art, human rights, and psychology.",
      detail:
        "Logos Atlas is not a sermon; it is a transparent cultural and intellectual map. Secular readers discover how Scripture and the Fathers converse directly with Plato, Bach, Dostoevsky, Hannah Arendt, Tarkovsky, Baudrillard, and Merab Mamardashvili.",
    },
  },
];

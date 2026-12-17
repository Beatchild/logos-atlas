export interface LiturgyStep {
  number: string;
  relatedNodeId: string;
  ka: {
    name: string;
    whatWeSee: string;
    whatWeHear: string;
    meaning: string;
  };
  en: {
    name: string;
    whatWeSee: string;
    whatWeHear: string;
    meaning: string;
  };
}

export interface CreedArticle {
  number: string;
  year: string;
  relatedNodeId: string;
  ka: {
    line: string;
    meaning: string;
    whyWritten: string;
  };
  en: {
    line: string;
    meaning: string;
    whyWritten: string;
  };
}

export interface GreatFeastEntry {
  number: string;
  seasonKa: string;
  seasonEn: string;
  relatedNodeId: string;
  ka: {
    name: string;
    story: string;
    meaning: string;
    iconKey: string;
  };
  en: {
    name: string;
    story: string;
    meaning: string;
    iconKey: string;
  };
}

export interface BeatitudeEntry {
  number: string;
  greekTerm: string;
  relatedNodeId: string;
  ka: {
    verse: string;
    paradox: string;
    meaning: string;
    fatherEcho: string;
  };
  en: {
    verse: string;
    paradox: string;
    meaning: string;
    fatherEcho: string;
  };
}

export interface MysteryEntry {
  number: string;
  relatedNodeId: string;
  ka: {
    name: string;
    lifeStage: string;
    essence: string;
    root: string;
  };
  en: {
    name: string;
    lifeStage: string;
    essence: string;
    root: string;
  };
}

export interface DesertSayingEntry {
  id: string;
  century: string;
  relatedNodeId: string;
  ka: {
    elder: string;
    title: string;
    story: string;
    takeaway: string;
  };
  en: {
    elder: string;
    title: string;
    story: string;
    takeaway: string;
  };
}

export const LITURGY_STEPS: LiturgyStep[] = [
  {
    number: "01",
    relatedNodeId: "exodus",
    ka: {
      name: "პროსკომიდია (მომზადება)",
      whatWeSee: "მღვდელი საკურთხეველში სეფისკვერიდან (პურიდან) გამოჭრის ნაწილებს ცოცხალთა და გარდაცვლილთა მოსახსენიებლად.",
      whatWeHear: "ჩუმი ლოცვები ესაია წინასწარმეტყველის წიგნიდან.",
      meaning: "მთელი კაცობრიობა — ცოცხლებიც და წასულებიც — ერთად იკრიბება ერთ საერთო ტრაპეზთან.",
    },
    en: {
      name: "Proskomedia (Preparation)",
      whatWeSee: "At the side table in the sanctuary, bread and wine are prepared with tiny particles commemorating both the living and the departed.",
      whatWeHear: "Quiet verses from Isaiah 53.",
      meaning: "The whole human family — living and departed — is gathered together around one table.",
    },
  },
  {
    number: "02",
    relatedNodeId: "ps-110",
    ka: {
      name: "მშვიდობის კვერექსი და ანტიფონები",
      whatWeSee: "მრევლი ერთად დგება ტაძარში, ინთება სანთლები, იკმევა საკმეველი.",
      whatWeHear: "„მშვიდობით უფლისა მიმართ ვილოცოთ“ · „უფალო, შეგვიწყალენ“ · ნეტარებანი.",
      meaning: "ლიტურგია იწყება მთელი ქვეყნიერების მშვიდობაზე, მგზავრებზე, ავადმყოფებზე და ტყვეებზე ლოცვით.",
    },
    en: {
      name: "Great Litany & Antiphons",
      whatWeSee: "Candles are lit and incense rises through the nave as the community gathers.",
      whatWeHear: "'In peace let us pray to the Lord' · 'Kyrie eleison' · Psalms and the Beatitudes.",
      meaning: "Worship opens by praying for the peace of the whole world, travelers, the sick, and the suffering.",
    },
  },
  {
    number: "03",
    relatedNodeId: "john-1",
    ka: {
      name: "მცირე გამოსვლა და სახარების კითხვა",
      whatWeSee: "მღვდელი საკურთხევლიდან გამოასვენებს სახარებას სანთლების წინამძღოლობით და შუა ტაძარში აღამაღლებს.",
      whatWeHear: "„სიბრძნით! აღვემართენით!“ — იკითხება სამოციქულო და დღის სახარება.",
      meaning: "სიტყვა (ლოგოსი) შემოდის ადამიანთა შორის — ეს არის მომენტი, როცა ყურადღებით ვუსმენთ ცოცხალ ამბავს.",
    },
    en: {
      name: "Little Entrance & Gospel Reading",
      whatWeSee: "The Gospel book is carried in procession with candles and lifted high before the congregation.",
      whatWeHear: "'Wisdom! Let us attend!' — followed by the day's Epistle and Gospel.",
      meaning: "The living Word enters the midst of the community to speak directly to human hearts.",
    },
  },
  {
    number: "04",
    relatedNodeId: "evagrius",
    ka: {
      name: "ქერუბიმთა საგალობელი და დიდი გამოსვლა",
      whatWeSee: "მშვიდი, ნელი გალობის ფონზე მღვდელი პურსა და ღვინოს ტაძრის გავლით საკურთხეველში შეასვენებს.",
      whatWeHear: "„ყოველივე მსოფლიო დაუტეოთ ზრუნვა...“",
      meaning: "მოწოდება, ერთი წუთით გვერდით გადავდოთ ყოველდღიური შფოთვა და შინაგან სიჩუმეში შევიდეთ.",
    },
    en: {
      name: "Cherubic Hymn & Great Entrance",
      whatWeSee: "During a slow, luminous hymn, the bread and wine are carried in solemn procession to the altar.",
      whatWeHear: "'Let us now lay aside all earthly cares...'",
      meaning: "An invitation to release daily anxiety and step into wakeful stillness.",
    },
  },
  {
    number: "05",
    relatedNodeId: "nicaea-325",
    ka: {
      name: "მრწამსი (ერთიანი აღსარება)",
      whatWeSee: "მთელი ტაძარი ერთხმად კითხულობს ან გალობს ნიკეა-კონსტანტინოპოლის მრწამსს.",
      whatWeHear: "„ვიყვარებდეთ ურთიერთარს, რათა ერთობით აღვიარებდეთ...“",
      meaning: "რწმენას წინ უძღვის სიყვარული — მხოლოდ ერთმანეთის მიმართ პატიებით შეგვიძლია ერთიანი სიტყვის თქმა.",
    },
    en: {
      name: "The Nicene Creed",
      whatWeSee: "The entire congregation recites or sings the Creed together.",
      whatWeHear: "'Let us love one another, that with one mind we may confess...'",
      meaning: "Love comes before doctrine: only in reconciliation with neighbors can faith be spoken honestly.",
    },
  },
  {
    number: "06",
    relatedNodeId: "chrysostom",
    ka: {
      name: "ევქარისტიული კანონი („მადლიერება“)",
      whatWeSee: "ყველაზე წყნარი და საკრალური მომენტი წირვისა — მადლიერება შექმნისა და სიცოცხლისათვის.",
      whatWeHear: "„მაღლა აღვიპყრნეთ გულნი!“ — „გვაქუს უფლისა მიმართ!“ — „ვმადლობდეთ უფალსა!“",
      meaning: "სიტყვა „ევქარისტია“ ბერძნულად „მადლიერებას“ ნიშნავს — ადამიანი ბუნების მადლიერი მღვდელია.",
    },
    en: {
      name: "Anaphora (Great Thanksgiving)",
      whatWeSee: "The quiet, luminous climax of the Liturgy offering gratitude for all creation.",
      whatWeHear: "'Let us lift up our hearts!' — 'We lift them up to the Lord!' — 'Let us give thanks!'",
      meaning: "'Eucharist' literally means 'thanksgiving' — restoring gratitude as the center of human life.",
    },
  },
  {
    number: "07",
    relatedNodeId: "matthew-sermon",
    ka: {
      name: "„მამაო ჩვენო“ და ზიარება",
      whatWeSee: "მთელი ტაძარი ერთად ამბობს „მამაო ჩვენოს“, რის შემდეგაც მორწმუნეები საერთო ბარძიმთან მიდიან.",
      whatWeHear: "„შიშით ღვთისათა, სარწმუნოებით და სიყვარულით მოვედით“.",
      meaning: "საერთო პური და ღვინო ნიშნავს, რომ ტაძარში არავინ არის უცხო — ყველა ერთი ოჯახის წევრია.",
    },
    en: {
      name: "The Lord's Prayer & Holy Communion",
      whatWeSee: "Everyone prays the Lord's Prayer together and approaches the shared chalice.",
      whatWeHear: "'With the fear of God, with faith and love, draw near.'",
      meaning: "Sharing one loaf and one cup declares that no one at the table is an outsider.",
    },
  },
  {
    number: "08",
    relatedNodeId: "basil-great",
    ka: {
      name: "„მშვიდობით განვიდეთ“ — ლიტურგია ლიტურგიის შემდეგ",
      whatWeSee: "სეფისკვერის განაწილება და ტაძრიდან გამოსვლა ქალაქში, ოჯახსა და საქმეში.",
      whatWeHear: "„მშვიდობით განვიდეთ!“ — „სახელითა უფლისათა!“",
      meaning: "წმ. იოანე ოქროპირი ამბობდა, რომ ნამდვილი ლიტურგია ტაძრის კარის გარეთ — ადამიანების დახმარებაში გრძელდება.",
    },
    en: {
      name: "Dismissal — 'The Liturgy After the Liturgy'",
      whatWeSee: "Blessed bread is shared as people step back out into the street and daily life.",
      whatWeHear: "'Let us depart in peace!' — 'In the name of the Lord!'",
      meaning: "As John Chrysostom taught, the true liturgy continues outside the church doors in serving neighbors.",
    },
  },
];

export const NICENE_CREED_ARTICLES: CreedArticle[] = [
  {
    number: "01",
    year: "325 AD",
    relatedNodeId: "gen-1",
    ka: {
      line: "მრწამს ერთი ღმერთი, მამა ყოვლისა მპყრობელი, შემოქმედი ცათა და ქვეყანისა...",
      meaning: "სამყარო ბრმა შემთხვევითობა ან ბოროტი ძალის ნაყოფი არ არის — ის სიყვარულით შექმნილი, აზრიანი სახლია.",
      whyWritten: "პასუხობდა გნოსტიკოსებს, რომლებიც მატერიალურ სამყაროს ცუდად და უღირსად აცხადებდნენ.",
    },
    en: {
      line: "We believe in one God, the Father Almighty, Maker of heaven and earth...",
      meaning: "The universe is neither random accident nor a dark prison — it is a good, meaningful home.",
      whyWritten: "Answered ancient Gnostic groups who despised the physical world and human body.",
    },
  },
  {
    number: "02",
    year: "325 AD",
    relatedNodeId: "nicaea-325",
    ka: {
      line: "და ერთი უფალი იესო ქრისტე... ნათელი ნათლისაგან, ერთარსი მამისა",
      meaning: "ქრისტე უბრალოდ „ერთ-ერთი კარგი მასწავლებელი“ არ არის — მასში ადამიანს თვით ცოცხალი სინათლე ხვდება.",
      whyWritten: "ნიკეის კრების (325) მთავარი პასუხი: ღმერთი შორიდან კი არ გვიყურებს, თავად მოვიდა ჩვენთან.",
    },
    en: {
      line: "And in one Lord Jesus Christ... Light from Light, of one essence with the Father",
      meaning: "Jesus is not merely a distant messenger — in him, living divine Light meets humanity face to face.",
      whyWritten: "Nicaea's core affirmation in 325 AD that God truly draws near rather than sending an intermediary.",
    },
  },
  {
    number: "03",
    year: "325 AD",
    relatedNodeId: "john-1",
    ka: {
      line: "რომელი ჩვენთვის, კაცთათვის... გარდამოხდა ზეცით და განხორციელდა და განკაცდა",
      meaning: "ადამიანური სხეული, ბავშვობა, მეგობრობა და სიხარული იმდენად ძვირფასია, რომ თავად ღმერთმა გაიზიარა იგი.",
      whyWritten: "იცავდა ქრისტეს რეალურ ადამიანობას — რომ ის მოჩვენება არ ყოფილა.",
    },
    en: {
      line: "Who for us and for our salvation came down from heaven and became truly human",
      meaning: "Human life, childhood, friendship, and vulnerability are so precious that God entered them completely.",
      whyWritten: "Defended the real humanity of Jesus against claims that he only 'appeared' human.",
    },
  },
  {
    number: "04",
    year: "325 AD",
    relatedNodeId: "isa-53",
    ka: {
      line: "ჯვარს ეცვა ჩვენთვის პონტოელისა პილატეს ზე, ივნო და დაეფლა",
      meaning: "ქრისტიანობა მითი არ არის „ოდესღაც, ზღაპარში“ — ის კონკრეტულ ისტორიულ დროში, პილატეს მმართველობისას მოხდა.",
      whyWritten: "პილატეს სახელის ჩაწერა ხაზს უსვამს რეალურ ისტორიულობას და ტანჯვის სინამდვილეს.",
    },
    en: {
      line: "Was crucified for us under Pontius Pilate, suffered, and was buried",
      meaning: "Christianity is not a timeless fairy tale — it is anchored in real history, naming a real Roman governor.",
      whyWritten: "Naming Pontius Pilate rooted the Gospel in concrete historical reality.",
    },
  },
  {
    number: "05",
    year: "325 AD",
    relatedNodeId: "corinthians-13",
    ka: {
      line: "და აღდგა მესამესა დღესა მსგავსად წერილისა",
      meaning: "სიკვდილს, უსამართლობასა და სიბნელეს ბოლო სიტყვა არ ეკუთვნის — სიცოცხლე და სიყვარული უფრო ძლიერია.",
      whyWritten: "ქრისტიანული იმედის გული — აღდგომის გარეშე მთელი ამბავი მხოლოდ სევდიანი ტრაგედია იქნებოდა.",
    },
    en: {
      line: "And rose again on the third day according to the Scriptures",
      meaning: "Death, cruelty, and darkness do not get the final word — life and love outlast them.",
      whyWritten: "The beating heart of Christian hope from the very first Easter morning.",
    },
  },
  {
    number: "06",
    year: "381 AD",
    relatedNodeId: "basil-great",
    ka: {
      line: "და სული წმიდა, უფალი და ცხოველსმყოფელი...",
      meaning: "სულიწმიდა არის „სიცოცხლის მიმცემელი“ — სუნთქვა, შემოქმედებითობა, სინდისი და თანაგრძნობა, რომელიც დღესაც ცოცხლობს.",
      whyWritten: "381 წლის კონსტანტინოპოლის კრებამ (კაპადოკიელი მამების გავლენით) სრულად გახსნა სულიწმიდის როლი.",
    },
    en: {
      line: "And in the Holy Spirit, the Lord, the Giver of Life...",
      meaning: "The Spirit is the living breath of creativity, conscience, comfort, and renewal active right now.",
      whyWritten: "Expanded at Constantinople (381 AD) under the influence of Basil the Great and Gregory of Nazianzus.",
    },
  },
  {
    number: "07",
    year: "381 AD",
    relatedNodeId: "revelation",
    ka: {
      line: "მოველი აღდგომასა მკვდრეთით და ცხოვრებასა მერმისა მის საუკუნისასა",
      meaning: "არც ერთი ადამიანი და არც ერთი სიკეთე არ იკარგება უკვალოდ — ისტორია სიცარიელით კი არა, შეხვედრითა და სიხარულით მთავრდება.",
      whyWritten: "მრწამსის ფინალური აკორდი: მარადიული სიცოცხლისა და იმედის დასტური.",
    },
    en: {
      line: "We look for the resurrection of the dead and the life of the age to come",
      meaning: "No person and no act of love vanishes into nothingness — history ends in reunion and new life.",
      whyWritten: "Closes the Creed with unshakeable hope for the healing of all creation.",
    },
  },
];

export const GREAT_FEASTS: GreatFeastEntry[] = [
  {
    number: "01",
    seasonKa: "25 მარტი / 7 აპრილი",
    seasonEn: "March 25 / April 7",
    relatedNodeId: "luke",
    ka: {
      name: "ხარება",
      story: "მთავარანგელოზი გაბრიელი ნაზარეთში ახალგაზრდა მარიამს ახარებს და მის თავისუფალ თანხმობას ელოდება.",
      meaning: "ღმერთი ადამიანის თავისუფლებას არასოდეს არღვევს — ახალი ეპოქა მარიამის თავისუფალი „დიახ“-ით იწყება.",
      iconKey: "ხატზე მარიამს ხელში მეწამული ძაფი უჭირავს, ანგელოზი კი მოძრაობაშია — სიხარულის მაცნე.",
    },
    en: {
      name: "Annunciation",
      story: "Archangel Gabriel visits Mary in Nazareth and waits for her free consent.",
      meaning: "God never forces human freedom — a new chapter of history begins with Mary's uncoerced 'Yes'.",
      iconKey: "Icons show Mary holding scarlet thread while Gabriel steps forward in swift joy.",
    },
  },
  {
    number: "02",
    seasonKa: "25 დეკემბერი / 7 იანვარი",
    seasonEn: "December 25 / January 7",
    relatedNodeId: "luke",
    ka: {
      name: "შობა",
      story: "ბეთლემის უბრალო გამოქვაბულში იბადება ყრმა იესო — პირველი სტუმრები კი ღარიბი მწყემსები და აღმოსავლელი მოგვები (ასტრონომები) არიან.",
      meaning: "უდიდესი სინათლე სასახლეში კი არა, სიმდაბლესა და სიჩუმეში შემოდის — და ერთდროულად აერთიანებს უბრალო გულებსაც და მეცნიერებასაც.",
      iconKey: "ხატზე შავი გამოქვაბული და ნათელი ვარსკვლავი კონტრასტს ქმნის: ნათელი ბნელში ანათებს.",
    },
    en: {
      name: "Nativity (Christmas)",
      story: "Jesus is born in a humble cave in Bethlehem, welcomed first by poor shepherds and star-studying Magi.",
      meaning: "True greatness arrives in humility, uniting simple hearts and searching minds.",
      iconKey: "The dark cave behind the bright crib visualizes John 1:5: light shining in darkness.",
    },
  },
  {
    number: "03",
    seasonKa: "6 / 19 იანვარი",
    seasonEn: "January 6 / 19",
    relatedNodeId: "mark",
    ka: {
      name: "ნათლისღება (განცხადება)",
      story: "მდინარე იორდანეში იესო ნათელს იღებს იოანესგან — და სამყაროს წყალი და ბუნება განახლების ნიშნად იკურთხება.",
      meaning: "მთელი ბუნება — წყალი, ჰაერი და მიწა — კურთხეული და წმინდაა.",
      iconKey: "იორდანეს ტალღები, მტრედი ზეციდან და მთები, რომლებიც თითქოს წყლისკენ იხრებიან.",
    },
    en: {
      name: "Theophany (Baptism of Christ)",
      story: "Jesus enters the Jordan River, blessing the waters and revealing the Trinity.",
      meaning: "All physical creation — rivers, earth, and sky — is affirmed as sacred and worthy of care.",
      iconKey: "Icons depict rivers teeming with life and hills leaning reverently toward the water.",
    },
  },
  {
    number: "04",
    seasonKa: "6 / 19 აგვისტო",
    seasonEn: "August 6 / 19",
    relatedNodeId: "palamas",
    ka: {
      name: "ფერისცვალება",
      story: "თაბორის მთაზე სამი მოწაფის წინაშე იესოს სახე მზესავით განათდა — მოსესთან და ელიასთან ერთად.",
      meaning: "ადამიანისა და მთელი სამყაროს საბოლოო დანიშნულება ფერისცვალება და შინაგანი სინათლეა.",
      iconKey: "გეომეტრიული სინათლის სხივები (მანდორლა) — სწორედ ამ დღესასწაულს ეძღვნება გრიგოლ პალამას სწავლება.",
    },
    en: {
      name: "Transfiguration",
      story: "On Mount Tabor, Jesus shines with radiant light before Peter, James, and John alongside Moses and Elijah.",
      meaning: "Reveals that the destiny of humanity and nature is radiant transformation.",
      iconKey: "Crisp geometric rays of uncreated light — the heart of Gregory Palamas's theology.",
    },
  },
  {
    number: "05",
    seasonKa: "გაზაფხული (მოძრავი)",
    seasonEn: "Spring (Movable)",
    relatedNodeId: "john-1",
    ka: {
      name: "აღდგომა — დღესასწაულთა დღესასწაული",
      story: "მენელსაცხებლე ქალები ცარიელ საფლავთან მიდიან და პირველები იგებენ: „აღდგა, აქ არ არის!“",
      meaning: "ქრისტიანობის ცენტრი: სიყვარულმა და სიცოცხლემ საბოლოოდ დაამარცხა სიკვდილი და შიში.",
      iconKey: "ყინწვისის მთავარანგელოზი და „ჯოჯოხეთში შთასვლის“ ხატი — ქრისტე ხელს უწვდის ადამსა და ევას.",
    },
    en: {
      name: "Pascha (Easter) — Feast of Feasts",
      story: "At dawn, women discover the empty tomb and become the very first witnesses of the Resurrection.",
      meaning: "The center of Christian joy: love and life have permanently overcome fear and death.",
      iconKey: "Eastern icons show Christ grasping Adam and Eve by the wrist, lifting all humanity out of shadow.",
    },
  },
  {
    number: "06",
    seasonKa: "აღდგომიდან 50-ე დღე",
    seasonEn: "50 Days After Pascha",
    relatedNodeId: "paul-athens",
    ka: {
      name: "სულთმოფენობა",
      story: "იერუსალიმში მოციქულები სხვადასხვა ენაზე იწყებენ საუბარს და ყველა ერის ადამიანი საკუთარ ენაზე ისმენს სასიხარულო ამბავს.",
      meaning: "ბაბილონის გაყოფის შებრუნება: ყველა ენა და კულტურა (მათ შორის ქართული!) თანაბრად ძვირფასია.",
      iconKey: "12 მოციქული ნახევარწრეში ზის, მათ ზემოთ კი ცეცხლის ენები ეშვება.",
    },
    en: {
      name: "Pentecost",
      story: "In Jerusalem, the disciples speak so that travelers from every nation hear the message in their own mother tongue.",
      meaning: "Reverses Babel: every language and culture is honored as a vessel of truth.",
      iconKey: "The twelve apostles sit in a unified semicircle beneath tongues of radiant flame.",
    },
  },
];

export const BEATITUDES_LIST: BeatitudeEntry[] = [
  {
    number: "01",
    greekTerm: "Πτωχοὶ τῷ πνεύματι",
    relatedNodeId: "matthew-sermon",
    ka: {
      verse: "„ნეტარ არიან გლახაკნი სულითა...“",
      paradox: "რატომ არის „სულით ღარიბი“ ბედნიერი?",
      meaning: "ეს უვიცობას კი არა, თავმდაბლობას ნიშნავს — ადამიანს, რომელსაც არ ჰგონია, რომ ყველაფერი იცის, და ამიტომ მზადაა სწავლისა და სიყვარულისთვის.",
      fatherEcho: "იოანე ოქროპირი: „თავმდაბლობა ყველა სიბრძნის პირველი კარია.“",
    },
    en: {
      verse: "“Blessed are the poor in spirit...”",
      paradox: "Why would spiritual poverty bring joy?",
      meaning: "It means open-handed humility — knowing we don't have all the answers, leaving room to learn and love.",
      fatherEcho: "John Chrysostom: 'Humility is the mother and doorway of all wisdom.'",
    },
  },
  {
    number: "02",
    greekTerm: "Πραεῖς (Praeis)",
    relatedNodeId: "matthew-sermon",
    ka: {
      verse: "„ნეტარ არიან მშვიდნი, რამეთუ მათ დაიმკვიდრონ ქვეყანა“",
      paradox: "განა სამყაროს ძლიერები და აგრესიულები არ იგებენ?",
      meaning: "ბერძნულად „პრაეის“ სისუსტე კი არა, „მოთვინიერებული, მართული ძალაა“ — ადამიანი, რომელიც ბრაზს არ ემორჩილება და სიმშვიდით იმარჯვებს.",
      fatherEcho: "გრიგოლ ნოსელი: „სიმშვიდე არის ყველაზე მაღალი შინაგანი ძალა.“",
    },
    en: {
      verse: "“Blessed are the meek, for they shall inherit the earth”",
      paradox: "Don't the aggressive usually win?",
      meaning: "In Greek, 'praeis' never meant weakness — it meant great strength under gentle self-control.",
      fatherEcho: "Gregory of Nyssa: 'Gentleness is true mastery of one's own strength.'",
    },
  },
  {
    number: "03",
    greekTerm: "Ἐλεήμονες (Eleemones)",
    relatedNodeId: "luke",
    ka: {
      verse: "„ნეტარ არიან მოწყალენი, რამეთუ იგინი შეიწყალნენ“",
      paradox: "რა კავშირია სხვის დახმარებასა და ჩვენს სიხარულს შორის?",
      meaning: "მოწყალება მხოლოდ ფულის მიცემა არ არის — ეს არის თანაგრძნობა, პატიება და სხვის ტკივილზე არ-გავლა.",
      fatherEcho: "ისააკ ასური: „მოწყალე გული მთელი ქმნილებისთვის — ადამიანებისა და ცხოველებისთვისაც — იწვის სიყვარულით.“",
    },
    en: {
      verse: "“Blessed are the merciful, for they shall receive mercy”",
      paradox: "How does mercy reshape the one who gives it?",
      meaning: "Mercy is active empathy — forgiving debts, noticing the overlooked, and refusing cruelty.",
      fatherEcho: "Isaac the Syrian: 'A merciful heart burns with compassion for all creation.'",
    },
  },
  {
    number: "04",
    greekTerm: "Καθαροὶ τῇ καρδίᾳ",
    relatedNodeId: "evagrius",
    ka: {
      verse: "„ნეტარ არიან წმიდანი გულითა, რამეთუ მათ ღმერთი იხილონ“",
      paradox: "როგორ შეიძლება უხილავის დანახვა?",
      meaning: "სუფთა გული ნიშნავს ორპირობისა და შურისგან თავისუფალ, წრფელ ხედვას — ასეთი ადამიანი ყველგან სილამაზესა და აზრს ამჩნევს.",
      fatherEcho: "კირკეგორი: „გულის სიწმინდე არის ერთი რამის — სიკეთის — გულწრფელად ნდომა.“",
    },
    en: {
      verse: "“Blessed are the pure in heart, for they shall see God”",
      paradox: "How does clarity of heart change what we see?",
      meaning: "A single-minded, honest heart free of manipulation perceives beauty and truth clearly.",
      fatherEcho: "Kierkegaard: 'Purity of heart is to will one thing.'",
    },
  },
  {
    number: "05",
    greekTerm: "Εἰρηνοποιοί (Eirenopoioi)",
    relatedNodeId: "grigol-peradze",
    ka: {
      verse: "„ნეტარ არიან მშვიდობისმყოფელნი...“",
      paradox: "რა განსხვავებაა „მშვიდობის მოყვარულსა“ და „მშვიდობისმყოფელს“ შორის?",
      meaning: "მშვიდობისმყოფელი უბრალოდ ჩუმად კი არ ზის, არამედ გაბედულად აშენებს ხიდებს წაჩხუბებულ ადამიანებსა და ერებს შორის.",
      fatherEcho: "ბასილი დიდი: „არაფერი ისე არ ამსგავსებს ადამიანს შემოქმედს, როგორც მშვიდობის შექმნა.“",
    },
    en: {
      verse: "“Blessed are the peacemakers...”",
      paradox: "How is a peacemaker different from a passive bystander?",
      meaning: "Peacemakers actively build bridges and heal divisions with courage.",
      fatherEcho: "Basil the Great: 'Nothing makes a human being more like God than making peace.'",
    },
  },
];

export const SEVEN_MYSTERIES: MysteryEntry[] = [
  {
    number: "01",
    relatedNodeId: "mark",
    ka: {
      name: "ნათლობა",
      lifeStage: "ახალი დასაწყისი",
      essence: "წყალში შთაფვლა — ძველი შიშისგან განწმენდა და ახალ, თავისუფალ ოჯახში დაბადება.",
      root: "იოანე 3:5 · მდინარე იორდანე",
    },
    en: {
      name: "Baptism",
      lifeStage: "New Beginning",
      essence: "Stepping through water into a fresh start and belonging in a loving community.",
      root: "John 3:5 · Jordan River",
    },
  },
  {
    number: "02",
    relatedNodeId: "paul-athens",
    ka: {
      name: "მირონცხება",
      lifeStage: "პიროვნული ნიჭი და ზრდა",
      essence: "სურნელოვანი ზეთით ცხება — ნიშანი იმისა, რომ ყოველ ადამიანს საკუთარი უნიკალური ნიჭი და მოწოდება აქვს.",
      root: "სულთმოფენობა · 2 კორინთელთა 1:21",
    },
    en: {
      name: "Chrismation (Confirmation)",
      lifeStage: "Personal Calling",
      essence: "Anointing with fragrant oil — affirming that every person carries unique gifts.",
      root: "Pentecost · 2 Corinthians 1:21",
    },
  },
  {
    number: "03",
    relatedNodeId: "chrysostom",
    ka: {
      name: "ევქარისტია (ზიარება)",
      lifeStage: "ერთობა და მადლიერება",
      essence: "საერთო პური და ღვინო — საიდუმლოთა საიდუმლო, სადაც ადამიანი მადლიერებით ერთიანდება ღმერთთან და მოყვასთან.",
      root: "საიდუმლო სერობა · 1 კორინთელთა 11",
    },
    en: {
      name: "Eucharist (Communion)",
      lifeStage: "Unity & Gratitude",
      essence: "The shared table of bread and wine uniting believers in gratitude and love.",
      root: "Last Supper · 1 Corinthians 11",
    },
  },
  {
    number: "04",
    relatedNodeId: "luke",
    ka: {
      name: "სინანული (აღსარება)",
      lifeStage: "პატიება და განახლება",
      essence: "არა სასამართლო, არამედ „სულიერი საავადმყოფო“ — გულწრფელი გათავისუფლება შეცდომის ტვირთისგან (ბერძნ. Metanoia = აზროვნების შეცვლა).",
      root: "უძღები შვილის დაბრუნება · ლუკა 15",
    },
    en: {
      name: "Confession (Repentance)",
      lifeStage: "Healing & Forgiveness",
      essence: "Not a courtroom but a healing clinic — 'Metanoia' means turning the mind toward fresh light.",
      root: "Prodigal Son · Luke 15",
    },
  },
  {
    number: "05",
    relatedNodeId: "song-of-songs",
    ka: {
      name: "ქორწინება (ჯვრისწერა)",
      lifeStage: "სიყვარული და ერთგულება",
      essence: "ორი თავისუფალი პიროვნების კავშირი, რომელიც ოჯახს „პატარა ეკლესიად“ — სიყვარულისა და სტუმართმოყვარეობის სახლად აქცევს.",
      root: "კანას ქორწილი · იოანე 2",
    },
    en: {
      name: "Marriage",
      lifeStage: "Faithful Love",
      essence: "Two free persons building a home of hospitality, loyalty, and mutual care.",
      root: "Wedding at Cana · John 2",
    },
  },
  {
    number: "06",
    relatedNodeId: "philippians-2",
    ka: {
      name: "მღვდლობა",
      lifeStage: "მსახურება",
      essence: "უფროსობა კი არა, თემის მსახურება — როგორც ქრისტემ დაჰბანა ფეხები თავის მოწაფეებს.",
      root: "იოანე 13 · ფილიპელთა 2",
    },
    en: {
      name: "Ordination",
      lifeStage: "Servant Leadership",
      essence: "Never domination, but humble service to the community.",
      root: "John 13 · Philippians 2",
    },
  },
  {
    number: "07",
    relatedNodeId: "james",
    ka: {
      name: "ზეთის კურთხევა",
      lifeStage: "თანადგომა და განკურნება",
      essence: "ლოცვა და ზეთით ცხება ავადმყოფობისა და შინაგანი ტკივილის დროს — შეხსენება, რომ განსაცდელში მარტო არ ხარ.",
      root: "იაკობის ეპისტოლე 5:14",
    },
    en: {
      name: "Anointing of the Sick",
      lifeStage: "Comfort & Healing",
      essence: "Prayer and anointing in illness — reminding the suffering they are never alone.",
      root: "James 5:14",
    },
  },
];

export const DESERT_SAYINGS: DesertSayingEntry[] = [
  {
    id: "moses-sandbag",
    century: "IV ს.",
    relatedNodeId: "evagrius",
    ka: {
      elder: "ამბა მოსე შავი",
      title: "გახვრეტილი ტომარა ქვიშით",
      story: "როცა ბერებმა ერთი შეცდომილი ძმის გასასამართლებლად დაუძახეს, ამბა მოსემ ზურგზე გახვრეტილი ტომარა მოიკიდა, საიდანაც ქვიშა იყრებოდა, და თქვა: „ჩემი შეცდომები ჩემ უკან იყრება და ვერ ვხედავ — როგორ გავასამართლო დღეს სხვა?“ ბერებს შერცხვათ და ძმას აპატიეს.",
      takeaway: "სანამ სხვას გააკრიტიკებ, გაიხსენე, რომ შეცდომებს ყველანი ვუშვებთ.",
    },
    en: {
      elder: "Abba Moses the Black",
      title: "The Leaking Basket of Sand",
      story: "Summoned to judge a brother's mistake, Moses walked in carrying a leaking basket of sand on his back: 'My own faults run out behind me where I don't see them — how can I judge someone else today?' Everyone forgave the brother.",
      takeaway: "Remembering our own imperfections turns judgment into kindness.",
    },
  },
  {
    id: "antony-bow",
    century: "IV ს.",
    relatedNodeId: "athanasius",
    ka: {
      elder: "წმ. ანტონი დიდი",
      title: "მშვილდის არაკი",
      story: "მონადირე გაოცდა, როცა ანტონი დიდი მოწაფეებთან ერთად მშვიდად იცინოდა და ისვენებდა. ანტონიმ სთხოვა: „მოზიდე შენი მშვილდი... კიდევ უფრო მეტად!“ მონადირემ უპასუხა: „თუ მეტად მოვზიდავ, გატყდება!“ — „ასეა ადამიანიც: დასვენებისა და სიხარულის გარეშე სული ტყდება.“",
      takeaway: "ნამდვილ სიბრძნეს ზომიერება, დასვენება და კეთილი იუმორი უყვარს.",
    },
    en: {
      elder: "St. Antony the Great",
      title: "The Hunter's Bow",
      story: "A hunter was shocked to see Antony laughing and relaxing with his disciples. Antony asked him to pull his bowstring tighter and tighter until the hunter said, 'If I pull further, it will snap!' Antony smiled: 'So it is with the human soul — we need rest and joy.'",
      takeaway: "Healthy wisdom values balance, rest, and warm humor.",
    },
  },
  {
    id: "poemen-fire",
    century: "V ს.",
    relatedNodeId: "evagrius",
    ka: {
      elder: "ამბა პიმენი",
      title: "როგორ ჩავაქროთ ბრაზი",
      story: "ჰკითხეს ამბა პიმენს: „თუ ვიღაცამ ცუდი სიტყვა მითხრა, როგორ ვუპასუხო?“ მან უპასუხა: „ცეცხლს ცეცხლით ვერ ჩააქრობ — მხოლოდ წყლით. თუ სიკეთითა და სიმშვიდით უპასუხებ, კამათი თავისით ქრება.“",
      takeaway: "მშვიდი პასუხი უფრო ძლიერია, ვიდრე ხმამაღალი ჩხუბი.",
    },
    en: {
      elder: "Abba Poemen",
      title: "How to Put Out Fire",
      story: "Asked how to answer an insult, Poemen replied: 'You never put out fire with more fire, only with cool water. A calm, kind answer ends the quarrel.'",
      takeaway: "Calmness disarms hostility faster than shouting back.",
    },
  },
  {
    id: "isaac-mercy",
    century: "VII ს.",
    relatedNodeId: "dostoevsky",
    ka: {
      elder: "წმ. ისააკ ასური",
      title: "რა არის მოწყალე გული?",
      story: "ჰკითხეს ისააკ ასურს: „რა არის მოწყალე გული?“ მან უპასუხა: „გული, რომელიც სიყვარულით იწვის მთელი ქმნილებისათვის — ადამიანებისთვის, ფრინველებისთვის, ცხოველებისთვის — და არ შეუძლია უყუროს არც ერთი არსების ტკივილს.“",
      takeaway: "ნამდვილი სიკეთე მთელ სამყაროსა და ბუნებას მოიცავს.",
    },
    en: {
      elder: "St. Isaac the Syrian",
      title: "What Is a Merciful Heart?",
      story: "Asked what a merciful heart is, Isaac answered: 'A heart burning with love for the whole creation — for humans, birds, and every living creature — unable to bear the slightest harm done to any of them.'",
      takeaway: "True compassion embraces people, animals, and all of nature.",
    },
  },
  {
    id: "antony-neighbor",
    century: "IV ს.",
    relatedNodeId: "levinas",
    ka: {
      elder: "წმ. ანტონი დიდი",
      title: "ჩვენი სიცოცხლე მოყვასშია",
      story: "ანტონი დიდი ხშირად იმეორებდა ერთ მოკლე წინადადებას: „ჩვენი სიცოცხლეც და ჩვენი სიკვდილიც ჩვენს მოყვასზეა დამოკიდებული — თუ ძმა შევიძინეთ სიყვარულით, ღმერთი შეგვიძენია.“",
      takeaway: "სხვა ადამიანთან კეთილი ურთიერთობა ყველაზე დიდი საგანძურია.",
    },
    en: {
      elder: "St. Antony the Great",
      title: "Our Life Is With Our Neighbor",
      story: "Antony repeated one simple rule: 'Our life and our death are with our neighbor. If we win our neighbor in love, we have won God.'",
      takeaway: "How we treat the person right beside us is everything.",
    },
  },
];

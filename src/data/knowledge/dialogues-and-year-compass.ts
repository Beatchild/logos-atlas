export interface BiblicalDialogueTurn {
  speakerKa: string;
  speakerEn: string;
  lineKa: string;
  lineEn: string;
}

export interface BiblicalDialogueEntry {
  id: string;
  number: string;
  ref: string;
  relatedNodeId: string;
  ka: { title: string; setting: string; takeaway: string };
  en: { title: string; setting: string; takeaway: string };
  turns: BiblicalDialogueTurn[];
}

export interface LiturgicalCompassNode {
  id: string;
  monthIndex: number; // 0 = Jan ... 11 = Dec
  dateLabel: string;
  colorHex: string;
  relatedNodeId: string;
  ka: { name: string; season: string; meaning: string };
  en: { name: string; season: string; meaning: string };
}

/** 1. Ten Great Dialogues of Scripture — Turn-by-Turn Interactive Reader */
export const TEN_BIBLICAL_DIALOGUES: BiblicalDialogueEntry[] = [
  {
    id: "burning-bush",
    number: "01",
    ref: "გამ. 3:11–14",
    relatedNodeId: "exodus",
    ka: {
      title: "მოსე შეუწველ მაყვლოვანთან",
      setting: "სინას უდაბნო · მწყემსი, რომელსაც ეშინია დიდი მისიის",
      takeaway: "როცა ადამიანი ამბობს „მე არ შემიძლია“, პასუხი არ არის „შენ ძლიერი ხარ“, არამედ — „მე შენთან ვიქნები“.",
    },
    en: {
      title: "Moses at the Burning Bush",
      setting: "Sinai Desert · A shepherd terrified of an impossible mission",
      takeaway: "When someone says 'Who am I?', the answer is not 'You are strong,' but 'I will be with you.'",
    },
    turns: [
      {
        speakerKa: "მოსე",
        speakerEn: "Moses",
        lineKa: "„ვინ ვარ მე, რომ ფარაონთან მივიდე და გამოვიყვანო ხალხი?“",
        lineEn: "'Who am I that I should go to Pharaoh and bring the people out?'",
      },
      {
        speakerKa: "ხმა მაყვლოვანიდან",
        speakerEn: "Voice from the Bush",
        lineKa: "„მე ვიქნები შენთან... მე ვარ, რომელი ვარ.“",
        lineEn: "'I will be with you... I AM WHO I AM.'",
      },
    ],
  },
  {
    id: "elijah-whisper",
    number: "02",
    ref: "3 მეფ. 19:11–13",
    relatedNodeId: "palamas",
    ka: {
      title: "ილია და მშვიდი ნიავის ხმა",
      setting: "ხორების მთა · გადაღლილი წინასწარმეტყველი გამოქვაბულში",
      takeaway: "ღმერთი არ არის ყვირილში, ძალადობასა და ხმაურში — იგი მშვიდ, ჩუმ სიოში (დუმილში) მოდის.",
    },
    en: {
      title: "Elijah and the Gentle Whisper",
      setting: "Mount Horeb · An exhausted prophet hiding in a cave",
      takeaway: "God is not in the spectacle of violence or noise, but in the sound of sheer silence.",
    },
    turns: [
      {
        speakerKa: "მთხრობელი",
        speakerEn: "Narrator",
        lineKa: "„გაიარა გრიგალმა, მიწისძვრამ და ცეცხლმა — და არ იყო მათში უფალი.“",
        lineEn: "'Wind, earthquake, and fire passed by—and the Lord was not in them.'",
      },
      {
        speakerKa: "მშვიდი სიო",
        speakerEn: "Gentle Whisper",
        lineKa: "„და ცეცხლის შემდეგ — წვრილი, მშვიდი ნიავის ხმა... და გამოვიდა ილია.“",
        lineEn: "'And after the fire, the sound of a low whisper... and Elijah stepped out.'",
      },
    ],
  },
  {
    id: "job-whirlwind",
    number: "03",
    ref: "იობ. 38:4–7",
    relatedNodeId: "job",
    ka: {
      title: "იობი და სამყაროს პოემა",
      setting: "იობის ტანჯვისა და უსამართლობის კითხვის შემდეგ",
      takeaway: "იობი არ ისჯება კითხვების დასმისთვის — მას უხსნიან კოსმოსის სიდიადეს, სადაც ადამიანი მარტო არ არის.",
    },
    en: {
      title: "Job and the Voice from the Whirlwind",
      setting: "After Job's fierce, honest protest against innocent suffering",
      takeaway: "Job is never condemned for asking hard questions; he is invited into the vast mystery of creation.",
    },
    turns: [
      {
        speakerKa: "იობი",
        speakerEn: "Job",
        lineKa: "„მიპასუხე, რატომ მემართება ეს? მსურს პირისპირ გესაუბრო.“",
        lineEn: "'Answer me why this happens—I long to speak face to face.'",
      },
      {
        speakerKa: "ხმა ქარიშხლიდან",
        speakerEn: "Voice in the Whirlwind",
        lineKa: "„სად იყავი, როცა დედამიწას საფუძველს ვუყრიდი და ცისკრის ვარსკვლავები ერთად გალობდნენ?“",
        lineEn: "'Where were you when I laid the earth's foundation, while the morning stars sang together?'",
      },
    ],
  },
  {
    id: "nicodemus-night",
    number: "04",
    ref: "ინ. 3:2–8",
    relatedNodeId: "john-1",
    ka: {
      title: "ნიკოდიმოსი — ღამის საუბარი",
      setting: "იერუსალიმი · განათლებული მასწავლებელი ღამით მოდის კითხვებით",
      takeaway: "სულიერი ზრდა კონტროლს არ ექვემდებარება — იგი ქარივით თავისუფალია, რომლის ხმაც გესმის.",
    },
    en: {
      title: "Nicodemus by Night",
      setting: "Jerusalem · A respected scholar visits secretly under cover of night",
      takeaway: "Spiritual renewal cannot be micromanaged—it moves as freely as the wind.",
    },
    turns: [
      {
        speakerKa: "ნიკოდიმოსი",
        speakerEn: "Nicodemus",
        lineKa: "„როგორ შეიძლება უკვე ხნიერი კაცი ხელახლა დაიბადოს?“",
        lineEn: "'How can a person be born again when they are already old?'",
      },
      {
        speakerKa: "იესო",
        speakerEn: "Jesus",
        lineKa: "„ქარი საითაც უნდა, იქით ქრის; მისი ხმა გესმის, მაგრამ არ იცი საიდან მოდის და საით მიდის.“",
        lineEn: "'The wind blows where it wishes; you hear its sound, yet do not know where it comes from or where it goes.'",
      },
    ],
  },
  {
    id: "samaritan-woman",
    number: "05",
    ref: "ინ. 4:7–14",
    relatedNodeId: "luke",
    ka: {
      title: "საუბარი ჭასთან (სამარიელი ქალი)",
      setting: "იაკობის ჭა · შუადღე · ეთნიკური და სოციალური ბარიერების დანგრევა",
      takeaway: "სახარების ყველაზე გრძელი საღვთისმეტყველო დიალოგი იესომ არა პროფესორთან, არამედ საზოგადოებისგან გარიყულ ქალთან გამართა.",
    },
    en: {
      title: "The Woman at Jacob's Well",
      setting: "Samaria at Noon · Crossing ethnic, gender, and social walls",
      takeaway: "Jesus held his longest recorded theological conversation not with a scholar, but with a marginalized outsider.",
    },
    turns: [
      {
        speakerKa: "სამარიელი ქალი",
        speakerEn: "Samaritan Woman",
        lineKa: "„შენ, იუდეველი, როგორ მთხოვ წყალს მე, სამარიელ ქალს?“",
        lineEn: "'How is it that you, a Jew, ask for a drink from me, a Samaritan woman?'",
      },
      {
        speakerKa: "იესო",
        speakerEn: "Jesus",
        lineKa: "„ვინც ჩემს მოცემულ წყალს დალევს, აღარასოდეს მოსწყურდება — იგი მასში სიცოცხლის წყაროდ იქცევა.“",
        lineEn: "'Whoever drinks of the water I give will never thirst again—it becomes a spring welling up to eternal life.'",
      },
    ],
  },
  {
    id: "zacchaeus-tree",
    number: "06",
    ref: "ლკ. 19:5–8",
    relatedNodeId: "luke",
    ka: {
      title: "ზაქე ლეღვის ხეზე",
      setting: "იერიქონი · ყველასგან მოძულებული მებაჟე ხეზე ადის, რომ იესო დაინახოს",
      takeaway: "ადამიანს კრიტიკა კი არ ცვლის, არამედ მოულოდნელი პატივისცემა და მეგობრული სტუმრობა.",
    },
    en: {
      title: "Zacchaeus in the Sycamore Tree",
      setting: "Jericho · A despised tax collector climbs a tree just to see",
      takeaway: "Dignity and unexpected hospitality transform people far more deeply than shaming ever could.",
    },
    turns: [
      {
        speakerKa: "იესო",
        speakerEn: "Jesus",
        lineKa: "„ზაქე, ჩქარა ჩამოდი — დღეს შენს სახლში უნდა დავრჩე!“",
        lineEn: "'Zacchaeus, hurry and come down, for I must stay at your house today!'",
      },
      {
        speakerKa: "ზაქე",
        speakerEn: "Zacchaeus",
        lineKa: "„ჩემი ქონების ნახევარს ღარიბებს მივცემ, ხოლო ვისაც რამე წავართვი — ოთხმაგად დავუბრუნებ.“",
        lineEn: "'Half of my goods I give to the poor, and if I defrauded anyone, I restore it fourfold.'",
      },
    ],
  },
  {
    id: "man-born-blind",
    number: "07",
    ref: "ინ. 9:24–25",
    relatedNodeId: "john-1",
    ka: {
      title: "ბრმადშობილის გამბედაობა",
      setting: "იერუსალიმი · დაკითხვა ავტორიტეტების წინაშე",
      takeaway: "ცოცხალი პირადი გამოცდილება უფრო ძლიერია, ვიდრე ნებისმიერი თეორიული კამათი.",
    },
    en: {
      title: "The Man Born Blind",
      setting: "Jerusalem · Cross-examined by skeptical authorities",
      takeaway: "Honest lived experience stands taller than intimidating theoretical arguments.",
    },
    turns: [
      {
        speakerKa: "გამომძიებლები",
        speakerEn: "Interrogators",
        lineKa: "„ჩვენ ვიცით, რომ ის კაცი წესებს არღვევს — შენ რას იტყვი?“",
        lineEn: "'We know this man breaks our rules—what do you say?'",
      },
      {
        speakerKa: "განკურნებული",
        speakerEn: "Healed Man",
        lineKa: "„ერთი რამ ვიცი: ბრმა ვიყავი და ახლა ვხედავ!“",
        lineEn: "'One thing I do know: though I was blind, now I see!'",
      },
    ],
  },
  {
    id: "jesus-pilate",
    number: "08",
    ref: "ინ. 18:36–38",
    relatedNodeId: "dostoevsky",
    ka: {
      title: "იესო და პილატე — რა არის ჭეშმარიტება?",
      setting: "რომაელი მმართველის სასახლე · იმპერიული ძალა vs. შინაგანი თავისუფლება",
      takeaway: "პილატემ იკითხა „რა არის ჭეშმარიტება?“ და პასუხს არ დაელოდა — რადგან ჭეშმარიტება მხოლოდ მათ ესმით, ვინც მოსასმენად მზადაა.",
    },
    en: {
      title: "Jesus and Pilate: What Is Truth?",
      setting: "Roman Governor's Palace · Imperial power meets unarmed truth",
      takeaway: "Pilate asked 'What is truth?' and walked out—cynicism asks questions without waiting to listen.",
    },
    turns: [
      {
        speakerKa: "იესო",
        speakerEn: "Jesus",
        lineKa: "„ჩემი სამეფო არ არის ამქვეყნიური... იმისთვის მოვედი, რომ ჭეშმარიტებას დავემოწმო.“",
        lineEn: "'My kingdom is not of this world... I came to bear witness to the truth.'",
      },
      {
        speakerKa: "პილატე",
        speakerEn: "Pilate",
        lineKa: "„რა არის ჭეშმარიტება?“ (და არ დაელოდა პასუხს, გარეთ გავიდა.)",
        lineEn: "'What is truth?' (And without waiting for an answer, he went back outside.)",
      },
    ],
  },
  {
    id: "emmaus-road",
    number: "09",
    ref: "ლკ. 24:17–32",
    relatedNodeId: "luke",
    ka: {
      title: "ემაუსის გზა — იმედგაცრუებიდან სიხარულამდე",
      setting: "აღდგომის საღამო · ორი დამწუხრებული მოწაფე გზაში",
      takeaway: "ხშირად ყველაზე რთულ გზაზე ადამიანი მაშინ აღმოაჩენს სინათლეს, როცა უცხოს სუფრასთან მიიწვევს.",
    },
    en: {
      title: "The Road to Emmaus",
      setting: "Easter Evening · Two heartbroken disciples walking away",
      takeaway: "Often we recognize presence most clearly in the simple act of welcoming a stranger to the table.",
    },
    turns: [
      {
        speakerKa: "მოწაფეები",
        speakerEn: "Disciples",
        lineKa: "„ჩვენ კი ვიმედოვნებდით... დარჩი ჩვენთან, რადგან უკვე საღამოვდება.“",
        lineEn: "'We had hoped... Stay with us, for it is toward evening.'",
      },
      {
        speakerKa: "პურის განტეხის შემდეგ",
        speakerEn: "After Breaking Bread",
        lineKa: "„განა არ გვენთო გული, როცა გზაში გველაპარაკებოდა?“",
        lineEn: "'Did not our hearts burn within us while he talked to us on the road?'",
      },
    ],
  },
  {
    id: "paul-areopagus",
    number: "10",
    ref: "საქ. 17:22–28",
    relatedNodeId: "paul-athens",
    ka: {
      title: "პავლე ათენის არეოპაგზე",
      setting: "ათენი · დიალოგი ბერძენ სტოიკოს და ეპიკურელ ფილოსოფოსებთან",
      takeaway: "ქრისტიანობა ათენში პატივისცემით შევიდა — პავლემ ბერძენი პოეტები მოიშველია: „მასში ვცოცხლობთ, ვმოძრაობთ და ვარსებობთ“.",
    },
    en: {
      title: "Paul at the Areopagus in Athens",
      setting: "Athens · Dialogue with Stoic and Epicurean philosophers",
      takeaway: "Christianity entered Greek philosophy with respect, quoting Greek poets to build a bridge of understanding.",
    },
    turns: [
      {
        speakerKa: "ათენელი ფილოსოფოსები",
        speakerEn: "Athenian Philosophers",
        lineKa: "„შეიძლება გავიგოთ, რა არის ეს ახალი მოძღვრება, რომელზეც საუბრობ?“",
        lineEn: "'May we know what this new teaching is that you are presenting?'",
      },
      {
        speakerKa: "პავლე მოციქული",
        speakerEn: "Apostle Paul",
        lineKa: "„თქვენს სამსხვერპლოზე წავიკითხე: ‚უცნობ ღმერთს‘ — მასში ვცოცხლობთ, ვმოძრაობთ და ვარსებობთ.“",
        lineEn: "'I found an altar inscribed To the Unknown God—in Him we live and move and have our being.'",
      },
    ],
  },
];

/** 2. Liturgical Year Compass — 12 Monthly Anchors Around the 365-Day Circle */
export const LITURGICAL_YEAR_COMPASS: LiturgicalCompassNode[] = [
  {
    id: "jan-nativity",
    monthIndex: 0,
    dateLabel: "7 / 19 იან",
    colorHex: "#F3EFE6",
    relatedNodeId: "luke",
    ka: { name: "შობა და ნათლისღება", season: "ზამთარი", meaning: "სინათლის მოსვლა სამყაროში და წყალკურთხევა — ზამთრის სიცივეში გაჩენილი იმედი." },
    en: { name: "Nativity & Theophany", season: "Winter", meaning: "Light entering winter darkness and the blessing of waters." },
  },
  {
    id: "feb-presentation",
    monthIndex: 1,
    dateLabel: "15 თებ",
    colorHex: "#C8A464",
    relatedNodeId: "luke",
    ka: { name: "მირქმა (შეხვედრა)", season: "ზამთარი", meaning: "ძველი და ახალი აღთქმის შეხვედრა ტაძარში — სიმეონ მართლის სიმშვიდე." },
    en: { name: "Presentation in the Temple", season: "Winter", meaning: "Old and New Covenants meeting in Simeon's peaceful embrace." },
  },
  {
    id: "mar-lent",
    monthIndex: 2,
    dateLabel: "მარტი",
    colorHex: "#4B3B5C",
    relatedNodeId: "evagrius",
    ka: { name: "დიდი მარხვის გაზაფხული", season: "გაზაფხული", meaning: "შინაგანი სიჩუმის, შერიგებისა და გაზაფხულის განახლების 40-დღიანი გზა." },
    en: { name: "Springtime of Great Lent", season: "Spring", meaning: "40 days of stillness, forgiveness, and inner renewal." },
  },
  {
    id: "apr-pascha",
    monthIndex: 3,
    dateLabel: "აპრილი",
    colorHex: "#8B2635",
    relatedNodeId: "john-1",
    ka: { name: "ბრწყინვალე აღდგომა", season: "გაზაფხული", meaning: "დღესასწაულთა დღესასწაული — სიცოცხლისა და სიყვარულის გამარჯვება სიკვდილზე." },
    en: { name: "Pascha (Resurrection)", season: "Spring", meaning: "Feast of Feasts—life and love overcoming death." },
  },
  {
    id: "may-ascension",
    monthIndex: 4,
    dateLabel: "მაისი",
    colorHex: "#2F6B4F",
    relatedNodeId: "gregory-nazianzus",
    ka: { name: "ამაღლება და სულთმოფენობა", season: "გაზაფხული", meaning: "ეკლესიის დაბადების დღე — ყველა ენისა და კულტურის ერთობა დიალოგში." },
    en: { name: "Ascension & Pentecost", season: "Spring", meaning: "Birthday of the Church—unity of all languages and cultures." },
  },
  {
    id: "jun-saints",
    monthIndex: 5,
    dateLabel: "ივნისი",
    colorHex: "#2F6B4F",
    relatedNodeId: "st-nino",
    ka: { name: "წმ. ნინოს შემოსვლა და ყოველთა წმიდათა", season: "ზაფხული", meaning: "საქართველოს განმანათლებლისა და წმინდანთა ცოცხალი მემკვიდრეობის გახსენება." },
    en: { name: "St. Nino & All Saints", season: "Summer", meaning: "Honoring Georgia's Enlightener and the cloud of witnesses." },
  },
  {
    id: "jul-apostles",
    monthIndex: 6,
    dateLabel: "12 ივლ",
    colorHex: "#C8A464",
    relatedNodeId: "paul-athens",
    ka: { name: "პეტრე-პავლობა", season: "ზაფხული", meaning: "ორი განსხვავებული ხასიათის მოციქულის — პეტრესა და პავლეს — ერთიანი მსახურება." },
    en: { name: "Feast of Sts. Peter & Paul", season: "Summer", meaning: "Two distinct temperaments united in shared mission." },
  },
  {
    id: "aug-transfiguration",
    monthIndex: 7,
    dateLabel: "19 / 28 აგვ",
    colorHex: "#2E5A88",
    relatedNodeId: "palamas",
    ka: { name: "ფერისცვალება და მარიამობა", season: "ზაფხული", meaning: "თაბორის ნათელი, ნაყოფთა კურთხევა და ღვთისმშობლის მიძინების მშვიდი სიხარული." },
    en: { name: "Transfiguration & Dormition", season: "Summer", meaning: "Light of Mount Tabor, blessing of harvest, and serene peace." },
  },
  {
    id: "sep-cross",
    monthIndex: 8,
    dateLabel: "14 / 27 სექ",
    colorHex: "#8B2635",
    relatedNodeId: "chrysostom",
    ka: { name: "საეკლესიო ახალი წელი და ჯვართამაღლება", season: "შემოდგომა", meaning: "ბიზანტიურ-ქართული ლიტურგიკული წლის დასაწყისი და მსხვერპლით გამარჯვების სიმბოლო." },
    en: { name: "Liturgical New Year & Exaltation of the Cross", season: "Autumn", meaning: "Start of the Church calendar year and the victory of self-giving love." },
  },
  {
    id: "oct-svetitskhovloba",
    monthIndex: 9,
    dateLabel: "14 ოქტ",
    colorHex: "#C8A464",
    relatedNodeId: "st-nino",
    ka: { name: "სვეტიცხოვლობა (მცხეთობა)", season: "შემოდგომა", meaning: "ქართული ქრისტიანული ისტორიისა და მცხეთის სულიერი ერთობის მთავარი დღესასწაული." },
    en: { name: "Svetitskhovloba (Mtskheta)", season: "Autumn", meaning: "Georgia's flagship celebration of spiritual unity and heritage." },
  },
  {
    id: "nov-giorgoba",
    monthIndex: 10,
    dateLabel: "23 ნოე",
    colorHex: "#8B2635",
    relatedNodeId: "justin-martyr",
    ka: { name: "გიორგობა", season: "შემოდგომა", meaning: "სიმამაცე, სიმართლის დაცვა და სუსტის მხარეს დგომა — საქართველოს მფარველი წმინდანი." },
    en: { name: "Giorgoba (St. George)", season: "Autumn", meaning: "Courage, standing up for truth, and defending the vulnerable." },
  },
  {
    id: "dec-nikolozoba",
    monthIndex: 11,
    dateLabel: "19 დეკ",
    colorHex: "#2E5A88",
    relatedNodeId: "basil-great",
    ka: { name: "ნიკოლოზობა და შობის მოლოდინი", season: "ზამთარი", meaning: "ფარული ქველმოქმედება და სითბო წლის ყველაზე გრძელ ღამეებში." },
    en: { name: "St. Nicholas & Advent", season: "Winter", meaning: "Quiet generosity and warmth during the longest nights of the year." },
  },
];

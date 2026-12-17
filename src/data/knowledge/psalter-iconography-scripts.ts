export interface LivingPsalterEntry {
  id: string;
  lxxRef: string;
  mtRef: string;
  relatedNodeId: string;
  ka: {
    state: string;
    verse: string;
    patristicNote: string;
    dailyPractice: string;
  };
  en: {
    state: string;
    verse: string;
    patristicNote: string;
    dailyPractice: string;
  };
}

export interface IconographyCodeEntry {
  number: string;
  symbol: string;
  relatedNodeId: string;
  ka: {
    title: string;
    whatYouSee: string;
    hiddenMeaning: string;
    georgianExample: string;
  };
  en: {
    title: string;
    whatYouSee: string;
    hiddenMeaning: string;
    georgianExample: string;
  };
}

export interface GeorgianScriptSpecimen {
  id: string;
  date: string;
  place: string;
  text: string;
  relatedNodeId: string;
  ka: { title: string; context: string };
  en: { title: string; context: string };
}

export interface GeorgianLetterMeta {
  mkhedruli: string;
  nameKa: string;
  nameEn: string;
  numericValue: number;
}

/** 1. The Living Psalter — 12 Psalms for 12 Human States (after St. Athanasius's Letter to Marcellinus) */
export const LIVING_PSALTER: LivingPsalterEntry[] = [
  {
    id: "fear",
    lxxRef: "ფს. 22 (LXX)",
    mtRef: "Ps. 23 (MT)",
    relatedNodeId: "ps-110",
    ka: {
      state: "შიში და გაურკვევლობა",
      verse: "„უფალი მწყსიდეს მე და მე არაჲ მაკლდეს... დაღაცათუ ვიდოდი შორის აჩრდილთა სიკუდილისათა, არა შემეშინოს მე ბოროტისაგან, რამეთუ შენ ჩემ თანა ხარ.“",
      patristicNote: "წმ. ათანასე დიდი წერს: ფსალმუნი შიშს არ უარყოფს — ის გვასწავლის, რომ ბნელ ხეობაში მარტო არ მივდივართ.",
      dailyPractice: "როცა მომავალი გაშინებს, ხმამაღლა წაიკითხე მე-4 მუხლი და დაასახელე ერთი კონკრეტული საყრდენი, რომელიც დღეს უკვე გაქვს.",
    },
    en: {
      state: "Fear & Uncertainty",
      verse: "'The Lord is my shepherd; I shall not want... Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me.'",
      patristicNote: "St. Athanasius notes: the Psalm does not deny the dark valley—it reminds us we do not walk through it alone.",
      dailyPractice: "When anxiety spikes, read verse 4 aloud and name one concrete anchor of care already present today.",
    },
  },
  {
    id: "grief",
    lxxRef: "ფს. 33 (LXX)",
    mtRef: "Ps. 34 (MT)",
    relatedNodeId: "athanasius",
    ka: {
      state: "გულისტკივილი და დანაკარგი",
      verse: "„მახლობელ არს უფალი შემუსრვილთა გულითა და მდაბალნი სულითა აცხოვნნეს.“",
      patristicNote: "ქრისტიანულ ტრადიციაში გატეხილი გული სისუსტე არ არის — სწორედ იქ იწყება გულწრფელი შეხვედრა.",
      dailyPractice: "ნუ დააძალებ თავს ყალბ ღიმილს; მიეცი ტკივილს სიტყვა და დაუკავშირდი ადამიანს, ვისაც ენდობი.",
    },
    en: {
      state: "Grief & Heartbreak",
      verse: "'The Lord is near to the brokenhearted and saves the crushed in spirit.'",
      patristicNote: "In Christian wisdom, a broken heart is not a defect—it is where honest presence begins.",
      dailyPractice: "Skip forced positivity today; name what hurts honestly and reach out to one trusted friend.",
    },
  },
  {
    id: "gratitude",
    lxxRef: "ფს. 102 (LXX)",
    mtRef: "Ps. 103 (MT)",
    relatedNodeId: "chrysostom",
    ka: {
      state: "მადლიერება",
      verse: "„აკურთხევს სული ჩემი უფალსა და ყოველი გუამი ჩემი სახელსა წმიდასა მისსა... ნუ დაივიწყებ ყოველსა მოცემულსა მისსა.“",
      patristicNote: "წმ. იოანე ოქროპირი ამბობს, რომ მადლიერება მეხსიერების განკურნებაა — იგი გვახსენებს იმას, რასაც ყოველდღიურობაში ვერ ვამჩნევთ.",
      dailyPractice: "საღამოს ჩამოწერე 3 პატარა სიკეთე, რომელიც დღეს უსასყიდლოდ მიიღე.",
    },
    en: {
      state: "Gratitude",
      verse: "'Bless the Lord, O my soul, and all that is within me... and forget not all his benefits.'",
      patristicNote: "St. John Chrysostom calls gratitude the healing of memory—it restores sight to daily gifts we overlook.",
      dailyPractice: "Tonight, write down 3 small, unearned kindnesses you received today.",
    },
  },
  {
    id: "doubt",
    lxxRef: "ფს. 72 (LXX)",
    mtRef: "Ps. 73 (MT)",
    relatedNodeId: "job",
    ka: {
      state: "ეჭვი და უსამართლობის განცდა",
      verse: "„ხოლო ჩემნი კნინღა შემიძრნეს ფერჴნი... რამეთუ მეშურნა უსჯულოთა ზედა, მშჳდობასა რაჲ ცოდვილთასა ვხედევდ.“",
      patristicNote: "ბიბლია არ კრძალავს რთულ კითხვებს — ფსალმუნმთქმელი პირდაპირ ეკამათება ღმერთს, რატომ ხარობენ უსამართლოები.",
      dailyPractice: "დასვი შენი ყველაზე გულწრფელი კითხვა შელამაზების გარეშე — პატიოსანი ძიება რწმენის ნაწილია.",
    },
    en: {
      state: "Doubt & Injustice",
      verse: "'As for me, my feet had almost stumbled... for I was envious of the arrogant when I saw the prosperity of the wicked.'",
      patristicNote: "Scripture never bans honest protest—the psalmist asks bluntly why the unjust seem to thrive.",
      dailyPractice: "Write down your hardest question without sugarcoating it; honest wrestling belongs inside faith.",
    },
  },
  {
    id: "repentance",
    lxxRef: "ფს. 50 (LXX)",
    mtRef: "Ps. 51 (MT)",
    relatedNodeId: "evagrius",
    ka: {
      state: "სინანული და ახალი დასაწყისი",
      verse: "„გული წმიდაჲ დაჰბადე ჩემ თანა, ღმერთო, და სული წრფელი განაახლე გუამსა ჩემსა.“",
      patristicNote: "ქართული მონასტრების ყველაზე ხშირად წაკითხული ფსალმუნი: სინანული (მეტანოია) თვითგვემა არაა — ეს გონებისა და გულის განახლებაა.",
      dailyPractice: "თუ ვინმეს აწყენინე, გადადგი ერთი პატარა, კონკრეტული ნაბიჯი შერიგებისკენ.",
    },
    en: {
      state: "Repentance & Fresh Start",
      verse: "'Create in me a clean heart, O God, and renew a right spirit within me.'",
      patristicNote: "The most prayed Psalm in Georgian monasteries: metanoia is not self-hatred, but a total renewal of mind and heart.",
      dailyPractice: "If you wronged someone, take one small, concrete step toward repair today.",
    },
  },
  {
    id: "loneliness",
    lxxRef: "ფს. 138 (LXX)",
    mtRef: "Ps. 139 (MT)",
    relatedNodeId: "augustine",
    ka: {
      state: "მარტოობა და უხილავობის განცდა",
      verse: "„უფალო, გამომცადე მე და მიცან მე; შენ სცან დაჯდომაჲ ჩემი და აღდგომაჲ ჩემი... ბნელი არა დაბნელდეს შენ წინაშე.“",
      patristicNote: "წმ. ავგუსტინე წერს: ღმერთი ჩვენზე უფრო ახლოსაა ჩვენთან, ვიდრე ჩვენ საკუთარ თავთან.",
      dailyPractice: "გაიხსენე, რომ შენი ფიქრები და შრომა უჩინარი არ არის — მერე კი თავად შეამჩნიე ვინმე, ვინც დღეს მარტოა.",
    },
    en: {
      state: "Loneliness & Feeling Unseen",
      verse: "'O Lord, you have searched me and known me! You know when I sit down and when I rise up... even the darkness is not dark to you.'",
      patristicNote: "St. Augustine writes: God is closer to us than we are to ourselves.",
      dailyPractice: "Remember that you are fully known—and then notice someone else today who feels invisible.",
    },
  },
  {
    id: "peace",
    lxxRef: "ფს. 130 (LXX)",
    mtRef: "Ps. 131 (MT)",
    relatedNodeId: "palamas",
    ka: {
      state: "შინაგანი სიმშვიდე და სიჩუმე",
      verse: "„უფალო, არა ამაღლდა გული ჩემი... არამედ დავიმდაბლე და დავამშჳდე სული ჩემი, ვითარცა ყრმაჲ განყენებული სძისაგან დედისა თჳსისა.“",
      patristicNote: "სამი მოკლე მუხლი — ისიქაზმის (შინაგანი სიჩუმის) უძველესი პორტრეტი: უარის თქმა ყველაფრის კონტროლზე.",
      dailyPractice: "გათიშე ეკრანი 5 წუთით, ისუნთქე მშვიდად და გაუშვი ის საზრუნავი, რაც დღეს შენზე არ არის დამოკიდებული.",
    },
    en: {
      state: "Inner Peace & Stillness",
      verse: "'O Lord, my heart is not lifted up... I have calmed and quieted my soul, like a weaned child with its mother.'",
      patristicNote: "Three brief verses form an ancient portrait of hesychia—releasing the illusion of total control.",
      dailyPractice: "Step away from screens for 5 minutes and release one worry outside your control.",
    },
  },
  {
    id: "courage",
    lxxRef: "ფს. 26 (LXX)",
    mtRef: "Ps. 27 (MT)",
    relatedNodeId: "justin-martyr",
    ka: {
      state: "გამბედაობა",
      verse: "„უფალი ნათელ ჩემდა და მაცხოვარ ჩემდა; ვისა მეშინოდის? უფალი შესავედრებელ არს ცხორებისა ჩემისა; ვისგან შევძრწუნდე?“",
      patristicNote: "ნამდვილი სიმამაცე შიშის არარსებობა არაა — ეს იმის ცოდნაა, რომ სიმართლე შიშზე ძლიერია.",
      dailyPractice: "გააკეთე დღეს ერთი სწორი საქმე, რომელსაც უხერხულობის ან შიშის გამო აყოვნებდი.",
    },
    en: {
      state: "Courage",
      verse: "'The Lord is my light and my salvation; whom shall I fear? The Lord is the stronghold of my life; of whom shall I be afraid?'",
      patristicNote: "True courage is not the absence of fear—it is knowing truth outlasts fear.",
      dailyPractice: "Do one right thing today you have been postponing out of hesitation.",
    },
  },
  {
    id: "insomnia",
    lxxRef: "ფს. 4 (LXX)",
    mtRef: "Ps. 4 (MT)",
    relatedNodeId: "basil-great",
    ka: {
      state: "ღამის ფიქრები და უძილობა",
      verse: "„მშჳდობით მასვე ზედა დავწვე და დავიძინო, რამეთუ შენ, უფალო, მხოლომან სასოებით დამამკჳდრე მე.“",
      patristicNote: "ადრეული ქრისტიანები მე-4 ფსალმუნს სწორედ ძილის წინ კითხულობდნენ, რომ დღის ბრაზი ღამეში არ წაეღოთ.",
      dailyPractice: "ძილის წინ ხმამაღლა თქვი: „დღევანდელი დღე დასრულდა“ და გადადე გადაუწყვეტელი ფიქრები ხვალისთვის.",
    },
    en: {
      state: "Restless Nights & Insomnia",
      verse: "'In peace I will both lie down and sleep; for you alone, O Lord, make me dwell in safety.'",
      patristicNote: "Early Christians prayed Psalm 4 at bedtime so the day's anger would not follow them into sleep.",
      dailyPractice: "Before sleep, set down tomorrow's unfinished tasks and leave the day in peace.",
    },
  },
  {
    id: "wonder",
    lxxRef: "ფს. 18 (LXX)",
    mtRef: "Ps. 19 (MT)",
    relatedNodeId: "kepler",
    ka: {
      state: "გაოცება სამყაროს წინაშე",
      verse: "„ცანი უთხრობენ დიდებასა ღმრთისასა და ქმნულსა ჴელთა მისთასა მიუთხრობს სამყაროჲ.“",
      patristicNote: "იოჰანეს კეპლერი და კაპადოკიელი მამები სამყაროს „პირველ წიგნად“ მიიჩნევდნენ — მეცნიერული კვლევა აქ ქებას ერწყმის.",
      dailyPractice: "გაიხედე ცისკენ ან ბუნების ერთ დეტალს დააკვირდი 2 წუთით — ტელეფონით ფოტოს გადაღების გარეშე.",
    },
    en: {
      state: "Wonder & Awe",
      verse: "'The heavens declare the glory of God, and the sky above proclaims his handiwork.'",
      patristicNote: "Kepler and the Cappadocian Fathers read the cosmos as God's 'first book'—science and wonder belong together.",
      dailyPractice: "Watch the sky or one natural detail for 2 full minutes without photographing it.",
    },
  },
  {
    id: "joy",
    lxxRef: "ფს. 148 (LXX)",
    mtRef: "Ps. 148 (MT)",
    relatedNodeId: "hildegard",
    ka: {
      state: "სიხარული და დღესასწაული",
      verse: "„აქებდით მას მზე და მთოვარე, აქებდით მას ყოველნი ვარსკულავნი და ნათელი... ყოველი სული აქებდინ უფალსა.“",
      patristicNote: "ფსალმუნთა წიგნი სრულდება კოსმოსური გუნდით — ადამიანი, ვარსკვლავები, ზღვა და ცხოველები ერთ სიხარულში ერთიანდებიან.",
      dailyPractice: "გაუზიარე შენი დღევანდელი სიხარული სხვას — გაზიარებული სიხარული ორმაგდება.",
    },
    en: {
      state: "Joy & Celebration",
      verse: "'Praise him, sun and moon, praise him, all you shining stars... Let everything that has breath praise the Lord!'",
      patristicNote: "The Psalter culminates in a cosmic choir where humanity, stars, oceans, and creatures rejoice together.",
      dailyPractice: "Share one moment of joy with someone else today—shared joy doubles.",
    },
  },
  {
    id: "hope",
    lxxRef: "ფს. 120 (LXX)",
    mtRef: "Ps. 121 (MT)",
    relatedNodeId: "giorgi-mtatsmindeli",
    ka: {
      state: "იმედი გზაზე",
      verse: "„აღვიხილენ თუალნი ჩემნი მთათა, ვინაჲ მოვიდეს შეწევნაჲ ჩემი. შეწევნაჲ ჩემი უფლისა მიერ, რომელმან ქმნა ცაჲ და ქუეყანაჲ.“",
      patristicNote: "იერუსალიმისკენ მიმავალი მომლოცველების გალობა — შეხსენება, რომ გზაში მყოფი ადამიანი დაცულია.",
      dailyPractice: "როცა გრძელი გზა ან რთული პროექტი გაქვს წინ, გადადგი მხოლოდ დღევანდელი ნაბიჯი იმედით.",
    },
    en: {
      state: "Hope on the Journey",
      verse: "'I lift up my eyes to the hills. From where does my help come? My help comes from the Lord, who made heaven and earth.'",
      patristicNote: "A Song of Ascents sung by pilgrims climbing toward Jerusalem—a reminder that travelers are kept along the way.",
      dailyPractice: "Facing a long road ahead, focus calmly on today's single faithful step.",
    },
  },
];

/** 2. Iconography Decoder — 8 Visual Codes Inside Every Orthodox Icon */
export const ICONOGRAPHY_CODES: IconographyCodeEntry[] = [
  {
    number: "01",
    symbol: "IC XC · Ο ΩΝ",
    relatedNodeId: "john-damascus",
    ka: {
      title: "წარწერები და შარავანდედის ჯვარი",
      whatYouSee: "ქრისტეს შარავანდედში ჯვარია და სამი ბერძნული ასო — Ο ΩΝ; გვერდით კი IC XC (იესო ქრისტე) ან ღვთისმშობელთან MP ΘY.",
      hiddenMeaning: "Ο ΩΝ ნიშნავს „მე ვარ, რომელი ვარ“ (გამოსვლა 3:14) — ანუ ხატი პირდაპირ აკავშირებს იესოს სინას შეუწველ მაყვლოვანთან. წარწერა ხატს „სახელს“ აძლევს.",
      georgianExample: "ანჩისხატი (VI ს.) და გელათის საკურთხევლის მოზაიკა (XII ს.).",
    },
    en: {
      title: "Monograms & Crossed Halo (Ο ΩΝ)",
      whatYouSee: "Inside Christ's halo sits a cross inscribed with three Greek letters—Ο ΩΝ—flanked by IC XC (Jesus Christ) or MP ΘY (Mother of God).",
      hiddenMeaning: "Ο ΩΝ means 'I AM WHO I AM' (Exodus 3:14), directly identifying Christ with the Burning Bush at Sinai. The inscription anchors the icon to a real person.",
      georgianExample: "Anchiskhati (6th c.) and the Gelati apse mosaic (12th c.).",
    },
  },
  {
    number: "02",
    symbol: "ასისტი · Gold",
    relatedNodeId: "palamas",
    ka: {
      title: "ოქროს ფონი — არა სიმდიდრე, არამედ სინათლე",
      whatYouSee: "ცის ან ოთახის ნაცვლად წმინდანების უკან ხშირად ოქროსფერი ფონია, ტანსაცმელზე კი თხელი ოქროს ხაზები (ასისტი).",
      hiddenMeaning: "ოქრო სიმდიდრის საჩვენებლად არ არის — იგი აღნიშნავს თაბორის შეუქმნელ ნათელს და მარადისობას, სადაც ღამე და ჩრდილი აღარ არსებობს.",
      georgianExample: "ხახულის ღვთისმშობლის კარედი და მარტვილის მინანქრები.",
    },
    en: {
      title: "Gold Ground — Uncreated Light, Not Wealth",
      whatYouSee: "Instead of a blue sky or room interior, icons glow with gold leaf behind the figure and fine gold lines (assiste) on garments.",
      hiddenMeaning: "Gold never signifies luxury; it depicts the uncreated light of Mount Tabor and eternity, where night and shadow cease.",
      georgianExample: "Khakhuli Triptych and medieval Georgian cloisonné enamels.",
    },
  },
  {
    number: "03",
    symbol: "თვალი · ბაგე",
    relatedNodeId: "evagrius",
    ka: {
      title: "დიდი თვალები და მცირე ბაგე",
      whatYouSee: "წმინდანს ხატზე ყოველთვის დიდი, მშვიდი თვალები, წვრილი ცხვირი და პატარა, მოკუმული ბაგე აქვს.",
      hiddenMeaning: "ეს არ არის „არაზუსტი ანატომია“ — ეს სულიერი ენაა: წმინდანი უფრო მეტს ხედავს და ისმენს, ვიდრე ლაპარაკობს; მისი გრძნობები ფერისცვალებულია.",
      georgianExample: "ყინწვისის მთავარანგელოზი (XIII ს.) და უბისის ფრესკები (XIV ს.).",
    },
    en: {
      title: "Large Eyes & Small Mouth",
      whatYouSee: "Saints are painted with wide, calm eyes, a slender nose, and a small, still mouth.",
      hiddenMeaning: "This is intentional theology, not poor anatomy: the saint sees and listens far more than they speak, with senses transfigured by stillness.",
      georgianExample: "Kintsvisi Archangel (13th c.) and Ubisi frescoes (14th c.).",
    },
  },
  {
    number: "04",
    symbol: "კურთხევა · IC XC",
    relatedNodeId: "chrysostom",
    ka: {
      title: "თითებით გამოსახული სახელი",
      whatYouSee: "ქრისტეს მარჯვენა ხელი კურთხევის ნიშნად ისეა მოხრილი, რომ თითები განსაკუთრებულ ფორმას ქმნის.",
      hiddenMeaning: "საჩვენებელი თითი (I), ოდნავ მოხრილი შუა თითი (C), გადაჯვარედინებული ცერი და არათითი (X) და მოხრილი ნეკი (C) ერთად წერს ქრისტეს მონოგრამას: IC XC.",
      georgianExample: "სინას პანტოკრატორი (VI ს.) და სვეტიცხოვლის ფრესკები.",
    },
    en: {
      title: "The Blessing Hand Spells IC XC",
      whatYouSee: "Christ's raised right hand forms a distinctive finger posture in nearly every Pantocrator icon.",
      hiddenMeaning: "Index finger (I), curved middle finger (C), crossed thumb and ring finger (X), and curved pinky (C) literally spell the Greek monogram IC XC.",
      georgianExample: "Sinai Pantocrator (6th c.) and Svetitskhoveli frescoes.",
    },
  },
  {
    number: "05",
    symbol: "წითელი + ლურჯი",
    relatedNodeId: "chalcedon-451",
    ka: {
      title: "სამოსის ფერების საიდუმლო",
      whatYouSee: "ქრისტეს შიდა სამოსი წითელია (მეწამული), ხოლო ზედა მოსასხამი — ლურჯი; ღვთისმშობელთან კი პირიქით: შიგნით ლურჯი, ზემოდან მეწამული.",
      hiddenMeaning: "ქრისტე ღმერთი იყო (წითელი — სამეფო/ღვთაებრივი), რომელმაც ადამიანობა შეიმოსა (ლურჯი). ღვთისმშობელი კი ადამიანია (ლურჯი), რომელიც ღვთაებრივი მადლით შეიმოსა (მეწამული).",
      georgianExample: "გელათისა და ბეთანიის XII–XIII საუკუნის კედლის მხატვრობა.",
    },
    en: {
      title: "The Secret of Red & Blue Garments",
      whatYouSee: "Christ wears a crimson inner tunic under a blue cloak; the Theotokos reverses the order—blue inside, crimson outer mantle.",
      hiddenMeaning: "Christ is divine (crimson) who clothed himself in humanity (blue). Mary is human (blue) clothed in divine grace (crimson)—Chalcedonian theology in pigment.",
      georgianExample: "12th–13th c. frescoes at Gelati and Betania.",
    },
  },
  {
    number: "06",
    symbol: "მთა · კოსმოსი",
    relatedNodeId: "maximus",
    ka: {
      title: "მთები, რომლებიც იხრებიან",
      whatYouSee: "ხატზე მთები საფეხურებივითაა აჭრილი და თითქოს ცენტრალური მოვლენისკენ იხრება.",
      hiddenMeaning: "წმ. მაქსიმე აღმსარებლის იდეის ვიზუალური გამოხატულება: მთელი მატერიალური ბუნება ცოცხალია და ადამიანთან ერთად მონაწილეობს დღესასწაულში.",
      georgianExample: "დავით გარეჯის უდაბნოს მონასტრის ფერისცვალების ფრესკა.",
    },
    en: {
      title: "Mountains That Bow Toward the Center",
      whatYouSee: "Stylized, stepped mountains tilt inward toward the saint or Gospel scene.",
      hiddenMeaning: "St. Maximus the Confessor's cosmic vision in paint: nature is not dead scenery—creation itself leans in and participates in redemption.",
      georgianExample: "Transfiguration frescoes at Davit Gareja desert monastery.",
    },
  },
  {
    number: "07",
    symbol: "უჩრდილო სივრცე",
    relatedNodeId: "dionysius",
    ka: {
      title: "რატომ არ აქვს ხატს ჩრდილი?",
      whatYouSee: "თუ დააკვირდები, ხატზე მზე ან სანთელი ერთი მხრიდან არ ანათებს — არც ერთ ფიგურას ჩრდილი არ ეცემა.",
      hiddenMeaning: "ჩრდილი მიწიერი, გარეგანი სინათლის ნიშანია. ხატში კი სინათლე თავად წმინდანის შიგნიდან მოდის — ეს „ღვთაებრივი წყვდიადისა და შინაგანი ნათლის“ ფილოსოფიაა.",
      georgianExample: "ატენის სიონისა და ვარძიის XI–XII საუკუნის ფრესკები.",
    },
    en: {
      title: "Why Icons Cast No Shadows",
      whatYouSee: "Notice there is no external light source from the left or right—no figure casts a shadow on the ground.",
      hiddenMeaning: "Shadows belong to external, directional sunlight. In an icon, light radiates from within the transfigured person.",
      georgianExample: "11th–12th c. frescoes of Ateni Sioni and Vardzia.",
    },
  },
  {
    number: "08",
    symbol: "ოპიზა · ჭედურობა",
    relatedNodeId: "giorgi-mtatsmindeli",
    ka: {
      title: "ქართული ჭედური ხატი (ოპიზრების სკოლა)",
      whatYouSee: "საქართველოში ხატებს არა მხოლოდ ფერებით ხატავდნენ, არამედ ოქროსა და ვერცხლის ფურცლებზე ჭედავდნენ და მინანქრით ამკობდნენ.",
      hiddenMeaning: "ბექა და ბეშქენ ოპიზრებმა (XII ს.) შექმნეს უნიკალური ქართული სტილი, სადაც ვაზის ორნამენტი, ასომთავრული წარწერა და სინათლის ანარეკლი ერთ ლოცვად იქცევა.",
      georgianExample: "ანჩისხატის მოჭედილობა (ბექა ოპიზარი) და წყაროსთავის სახარების ყდა.",
    },
    en: {
      title: "Georgian Chased Metal Icons (Opiza School)",
      whatYouSee: "Beyond tempera on wood, Georgia perfected repoussé icons hammered in gold and silver with cloisonné enamel.",
      hiddenMeaning: "12th-century masters Beka and Beshken Opizari fused vine scrollwork, Asomtavruli calligraphy, and living metallic reflection into a uniquely Georgian art form.",
      georgianExample: "Anchiskhati silver revetment (Beka Opizari) and Tskarostavi Gospel cover.",
    },
  },
];

/** 3. Classical Georgian Alphabet with Isopsephy (ასო-ციფრები) */
export const GEORGIAN_ALPHABET_META: GeorgianLetterMeta[] = [
  { mkhedruli: "ა", nameKa: "ანი", nameEn: "An", numericValue: 1 },
  { mkhedruli: "ბ", nameKa: "ბანი", nameEn: "Ban", numericValue: 2 },
  { mkhedruli: "გ", nameKa: "განი", nameEn: "Gan", numericValue: 3 },
  { mkhedruli: "დ", nameKa: "დონი", nameEn: "Don", numericValue: 4 },
  { mkhedruli: "ე", nameKa: "ენი", nameEn: "En", numericValue: 5 },
  { mkhedruli: "ვ", nameKa: "ვინი", nameEn: "Vin", numericValue: 6 },
  { mkhedruli: "ზ", nameKa: "ზენი", nameEn: "Zen", numericValue: 7 },
  { mkhedruli: "ჱ", nameKa: "ჰე", nameEn: "He", numericValue: 8 },
  { mkhedruli: "თ", nameKa: "თანი", nameEn: "Tan", numericValue: 9 },
  { mkhedruli: "ი", nameKa: "ინი", nameEn: "In", numericValue: 10 },
  { mkhedruli: "კ", nameKa: "კანი", nameEn: "Kan", numericValue: 20 },
  { mkhedruli: "ლ", nameKa: "ლასი", nameEn: "Las", numericValue: 30 },
  { mkhedruli: "მ", nameKa: "მანი", nameEn: "Man", numericValue: 40 },
  { mkhedruli: "ნ", nameKa: "ნარი", nameEn: "Nar", numericValue: 50 },
  { mkhedruli: "ჲ", nameKa: "ჲე", nameEn: "Hie", numericValue: 60 },
  { mkhedruli: "ო", nameKa: "ონი", nameEn: "On", numericValue: 70 },
  { mkhedruli: "პ", nameKa: "პარი", nameEn: "Par", numericValue: 80 },
  { mkhedruli: "ჟ", nameKa: "ჟანი", nameEn: "Zhan", numericValue: 90 },
  { mkhedruli: "რ", nameKa: "რაე", nameEn: "Rae", numericValue: 100 },
  { mkhedruli: "ს", nameKa: "სანი", nameEn: "San", numericValue: 200 },
  { mkhedruli: "ტ", nameKa: "ტარი", nameEn: "Tar", numericValue: 300 },
  { mkhedruli: "ჳ", nameKa: "ვიე", nameEn: "We", numericValue: 400 },
  { mkhedruli: "უ", nameKa: "უნი", nameEn: "Un", numericValue: 400 },
  { mkhedruli: "ფ", nameKa: "ფარი", nameEn: "Phar", numericValue: 500 },
  { mkhedruli: "ქ", nameKa: "ქანი", nameEn: "Khar", numericValue: 600 },
  { mkhedruli: "ღ", nameKa: "ღანი", nameEn: "Ghan", numericValue: 700 },
  { mkhedruli: "ყ", nameKa: "ყარი", nameEn: "Qar", numericValue: 800 },
  { mkhedruli: "შ", nameKa: "შინი", nameEn: "Shin", numericValue: 900 },
  { mkhedruli: "ჩ", nameKa: "ჩინი", nameEn: "Chin", numericValue: 1000 },
  { mkhedruli: "ც", nameKa: "ცანი", nameEn: "Can", numericValue: 2000 },
  { mkhedruli: "ძ", nameKa: "ძილი", nameEn: "Jil", numericValue: 3000 },
  { mkhedruli: "წ", nameKa: "წილი", nameEn: "Cil", numericValue: 4000 },
  { mkhedruli: "ჭ", nameKa: "ჭარი", nameEn: "Char", numericValue: 5000 },
  { mkhedruli: "ხ", nameKa: "ხანი", nameEn: "Xan", numericValue: 6000 },
  { mkhedruli: "ჴ", nameKa: "ჴარი", nameEn: "Har", numericValue: 7000 },
  { mkhedruli: "ჯ", nameKa: "ჯანი", nameEn: "Jhan", numericValue: 8000 },
  { mkhedruli: "ჰ", nameKa: "ჰაე", nameEn: "Hae", numericValue: 9000 },
  { mkhedruli: "ჵ", nameKa: "ჰოე", nameEn: "Hoe", numericValue: 10000 },
];

export const GEORGIAN_META_BY_CHAR: Record<string, GeorgianLetterMeta> = Object.fromEntries(
  GEORGIAN_ALPHABET_META.map((item) => [item.mkhedruli, item])
);

/** Convert Mkhedruli (U+10D0–U+10F5) to Asomtavruli (U+10A0–U+10C5) */
export function toAsomtavruli(input: string): string {
  return Array.from(input)
    .map((ch) => {
      const code = ch.codePointAt(0) ?? 0;
      if (code >= 0x10d0 && code <= 0x10f5) {
        return String.fromCodePoint(code - 0x30);
      }
      return ch;
    })
    .join("");
}

/** Convert Mkhedruli (U+10D0–U+10F5) to Nuskhuri (U+2D00–U+2D25) */
export function toNuskhuri(input: string): string {
  return Array.from(input)
    .map((ch) => {
      const code = ch.codePointAt(0) ?? 0;
      if (code >= 0x10d0 && code <= 0x10f5) {
        return String.fromCodePoint(code - 0x10d0 + 0x2d00);
      }
      return ch;
    })
    .join("");
}

/** Historical Georgian Specimen Phrases for the 3-Script Paleography Lab */
export const GEORGIAN_SCRIPT_SPECIMENS: GeorgianScriptSpecimen[] = [
  {
    id: "bir-el-qutt",
    date: "430 წ.",
    place: "იერუსალიმი (ბირ ელ-ყუტი)",
    text: "შეწევნითა ქრისტესითა და მეოხებითა წმიდისა თეოდორესითა",
    relatedNodeId: "peter-iberian",
    ka: {
      title: "ბირ ელ-ყუტის მოზაიკა (430 წ.)",
      context: "უძველესი დათარიღებული ქართული წარწერა მსოფლიოში — აღმოჩენილია იერუსალიმთან, პეტრე იბერის მონასტერში.",
    },
    en: {
      title: "Bir el-Qutt Mosaic (430 AD)",
      context: "Oldest dated Georgian inscription in the world—unearthed near Jerusalem at Peter the Iberian's monastery.",
    },
  },
  {
    id: "john-prologue",
    date: "V ს.",
    place: "ხანმეტი სახარება",
    text: "პირველითგან იყო სიტყუაჲ",
    relatedNodeId: "john-1",
    ka: {
      title: "იოანეს სახარების პროლოგი",
      context: "„პირველითგან იყო სიტყუაჲ“ — V საუკუნის ხანმეტი და ჰაემეტი ხელნაწერების კლასიკური ორთოგრაფია.",
    },
    en: {
      title: "Prologue of John (1:1)",
      context: "'In the beginning was the Word'—classical 5th-century Old Georgian orthography.",
    },
  },
  {
    id: "bolnisi",
    date: "494 წ.",
    place: "ბოლნისის სიონი",
    text: "შეწევნითა წმიდისა სამებისაჲთა",
    relatedNodeId: "st-nino",
    ka: {
      title: "ბოლნისის სიონის ქვის წარწერა (494 წ.)",
      context: "საქართველოში შემორჩენილი უძველესი მონუმენტური ქვის წარწერა — კლასიკური მრგვლოვანი ასომთავრულით.",
    },
    en: {
      title: "Bolnisi Sioni Stone Inscription (494 AD)",
      context: "Oldest surviving monumental stone inscription inside Georgia, carved in classical rounded Asomtavruli.",
    },
  },
  {
    id: "sinai-864",
    date: "864 წ.",
    place: "სინას მთა",
    text: "ქებაჲ და დიდებაჲ ქართულისა ენისაჲ",
    relatedNodeId: "ioane-zosime",
    ka: {
      title: "სინას მთის სკოლა (IX–X სს.)",
      context: "იოანე-ზოსიმესა და სინელი ბერების ნუსხური ხელნაწერები — საქართველოს უწყვეტი წიგნიერი კულტურა.",
    },
    en: {
      title: "Mount Sinai Georgian School (9th–10th c.)",
      context: "Ioane-Zosime's Nuskhuri manuscripts—preserving unbroken Georgian literary culture in the desert.",
    },
  },
  {
    id: "lords-prayer",
    date: "X ს.",
    place: "ათონის ივერთა მონასტერი",
    text: "მამაო ჩუენო რომელი ხარ ცათა შინა",
    relatedNodeId: "giorgi-mtatsmindeli",
    ka: {
      title: "მამაო ჩუენო — ათონური რედაქცია",
      context: "გიორგი მთაწმინდელის მიერ ბერძნულ დედანთან შეჯერებული ქართული ლიტურგიკული ტექსტი.",
    },
    en: {
      title: "The Lord's Prayer — Athonite Recension",
      context: "Giorgi Mtatsmindeli's 11th-century Georgian liturgical translation collated with Greek manuscripts.",
    },
  },
  {
    id: "rustaveli",
    date: "XII ს.",
    place: "გელათი / იერუსალიმი",
    text: "რომელმან შექმნა სამყარო ძალითა მით ძლიერითა",
    relatedNodeId: "rustaveli",
    ka: {
      title: "ვეფხისტყაოსნის პროლოგი (XII ს.)",
      context: "მხედრული დამწერლობის ოქროს ხანა — შოთა რუსთაველის კოსმოლოგიური გახსნა.",
    },
    en: {
      title: "Knight in the Panther's Skin (12th c.)",
      context: "Golden Age of Mkhedruli script—Shota Rustaveli's cosmological opening stanza.",
    },
  },
];

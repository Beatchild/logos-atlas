export type PrayerCategory = "daily" | "georgian" | "patristic" | "scripture";

export interface PrayerTreasuryEntry {
  id: string;
  category: PrayerCategory;
  titleKa: string;
  titleEn: string;
  originKa: string;
  originEn: string;
  textKa: string;
  textEn: string;
  noteKa: string;
  noteEn: string;
  nodeId: string;
}

export const PRAYER_HYMN_TREASURY: PrayerTreasuryEntry[] = [
  {
    id: "lords-prayer",
    category: "scripture",
    titleKa: "მამაო ჩუენო",
    titleEn: "The Lord's Prayer",
    originKa: "მათე 6:9–13 · I ს.",
    originEn: "Matthew 6:9–13 · 1st c.",
    textKa:
      "მამაო ჩუენო, რომელი ხარ ცათა შინა, წმიდა იყავნ სახელი შენი, მოვედინ სუფევაჲ შენი, იყავნ ნებაჲ შენი, ვითარცა ცათა შინა, ეგრეცა ქუეყანასა ზედა. პური ჩუენი არსობისაჲ მომეც ჩუენ დღეს, და მომიტევენ ჩუენ თანანადებნი ჩუენნი, ვითარცა ჩუენ მიუტევებთ თანამდებთა მათ ჩუენთა, და ნუ შემიყუანებ ჩუენ განსაცდელსა, არამედ მიჴსნენ ჩუენ ბოროტისაგან.",
    textEn:
      "Our Father in heaven, hallowed be Your name, Your kingdom come, Your will be done on earth as in heaven. Give us today our daily bread, and forgive us our debts as we forgive our debtors; lead us not into temptation, but deliver us from evil.",
    noteKa: "ქრისტიანული ლოცვის სრული სტრუქტურა: 7 თხოვნა, რომელშიც ღმერთთან ურთიერთობა და მოყვასის პატიება განუყოფელია.",
    noteEn: "The blueprint of Christian prayer: seven petitions uniting communion with God and forgiveness of neighbor.",
    nodeId: "matthew-sermon",
  },
  {
    id: "shen-khar-venakhi",
    category: "georgian",
    titleKa: "შენ ხარ ვენახი",
    titleEn: "Thou Art a Vineyard (Shen Khar Venakhi)",
    originKa: "მეფე წმ. დემეტრე I (დამიანე) · XII ს.",
    originEn: "King St. Demetre I · 12th c.",
    textKa:
      "შენ ხარ ვენახი, ახლად აყვავებული, ნორჩი კეთილი, ედემს შინა ნერგული, ალვა სუნელი, სამოთხეს ამოსული, ღმერთმან შეგამკო, ვერავინ გჯობს ქებული, და თავით თვისით მზე ხარ და გაბრწყინვებული.",
    textEn:
      "Thou art a vineyard newly blossomed, tender and fair, planted in Eden, fragrant aloe rising in Paradise; God adorned thee, none surpasses thy praise, and of thyself thou art the radiant Sun.",
    noteKa: "ქართული ჰიმნოგრაფიისა და 3-ხმიანი გალობის უმწვერვალესი ძეგლი, შექმნილი დავით აღმაშენებლის ძის მიერ.",
    noteEn: "The crown jewel of Georgian hymnography and polyphonic chant, composed by the son of King David IV.",
    nodeId: "david-builder",
  },
  {
    id: "ephrem-lenten-prayer",
    category: "patristic",
    titleKa: "წმ. ეფრემ ასურის ლოცვა",
    titleEn: "Lenten Prayer of St. Ephrem the Syrian",
    originKa: "წმ. ეფრემ ასური · IV ს.",
    originEn: "St. Ephrem the Syrian · 4th c.",
    textKa:
      "უფალო და მეუფეო ცხოვრებისა ჩემისაო, სულსა უქმობისასა და მიმომწვლილველობისასა, მთავრობისმოყუარებისასა და უქმად მეტყუელებისასა ნუ მიმცემ მე. ხოლო სული სიწმიდისა, სიმდაბლისა, მოთმინებისა და სიყუარულისა მომმადლე მე, მონასა შენსა. ჰე, უფალო მეუფეო, მომანიჭე მე განცდაჲ თჳსთა ცოდვათა და არა განკითხვად ძმისა ჩემისა.",
    textEn:
      "O Lord and Master of my life, take from me the spirit of sloth, despair, lust of power, and idle talk. Give rather the spirit of chastity, humility, patience, and love to Thy servant. Yea, O Lord and King, grant me to see my own faults and not to judge my brother.",
    noteKa: "დიდმარხვის მთავარი ფსიქოლოგიური დიაგნოსტიკა: „განცდა თვისთა ცოდვათა და არა განკითხვად ძმისა“.",
    noteEn: "Great Lent's spiritual compass: honest self-awareness paired with complete refusal to condemn others.",
    nodeId: "ephrem-syrian",
  },
  {
    id: "jesus-prayer",
    category: "patristic",
    titleKa: "იესოს ლოცვა",
    titleEn: "The Jesus Prayer",
    originKa: "უდაბნოს მამები · IV–XIV სს.",
    originEn: "Desert Fathers & Hesychast Tradition",
    textKa: "უფალო იესუ ქრისტე, ძეო ღმრთისაო, შემიწყალე მე ცოდვილი.",
    textEn: "Lord Jesus Christ, Son of God, have mercy on me, a sinner.",
    noteKa: "მთელი სახარების შინაარსი ერთ ამოსუნთქვაში — ისიქაზმისა და გულისმიერი ლოცვის გული.",
    noteEn: "The entire Gospel distilled into a single breath—the heartbeat of hesychast prayer.",
    nodeId: "palamas",
  },
  {
    id: "heavenly-king",
    category: "daily",
    titleKa: "მეუფეო ზეცათაო",
    titleEn: "O Heavenly King",
    originKa: "სულთმოფენობის საგალობელი · VI–VIII სს.",
    originEn: "Pentecostal Invocation · 6th–8th c.",
    textKa:
      "მეუფეო ზეცათაო, ნუგეშინისმცემელო, სულო ჭეშმარიტებისაო, რომელი ყოველგან ხარ და ყოველსავე აღავსებ მადლითა შენითა, საუნჯეო კეთილთაო, მომნიჭებელო ცხოვრებისაო, მოვედ და დაემკჳდრე ჩუენ შორის და წმიდა-მყვენ ჩუენ ყოვლისაგან ბიწისა.",
    textEn:
      "O Heavenly King, Comforter, Spirit of Truth, who art everywhere present and fillest all things, Treasury of good things and Giver of life: come and abide in us, and cleanse us from every stain.",
    noteKa: "ლოცვა, რომლითაც იწყება ყოველი ქრისტიანული მსახურება და კეთილი საქმე.",
    noteEn: "The opening invocation of nearly every Orthodox service and daily undertaking.",
    nodeId: "basil-great",
  },
  {
    id: "trisagion-prayer",
    category: "daily",
    titleKa: "სამწმიდაობა (წმიდაო ღმერთო)",
    titleEn: "The Trisagion Hymn",
    originKa: "კონსტანტინოპოლი · V ს. (ქალკედონი 451)",
    originEn: "Constantinople · 5th c. (Chalcedon 451)",
    textKa: "წმიდაო ღმერთო, წმიდაო ძლიერო, წმიდაო უკუდავო, შეგჳწყალენ ჩუენ.",
    textEn: "Holy God, Holy Mighty, Holy Immortal, have mercy on us.",
    noteKa: "სამებისადმი მიმართული უძველესი საგალობელი, რომელიც ესაია 6:3-ის ანგელოზთა გალობას ეხმიანება.",
    noteEn: "Ancient Trinitarian hymn echoing the Seraphim's song in Isaiah 6:3.",
    nodeId: "chalcedon-451",
  },
  {
    id: "phōs-hilaron",
    category: "daily",
    titleKa: "ნათელი მხიარული",
    titleEn: "O Gladsome Light (Phos Hilaron)",
    originKa: "III საუკუნე · უძველესი ქრისტიანული ჰიმნი",
    originEn: "3rd Century · Oldest Non-Biblical Christian Hymn",
    textKa:
      "ნათელი მხიარული წმიდისა დიდებისა უკუდავისა მამისა ზეცათასა, წმიდისა ნეტარისა, იესუ ქრისტე. მოსრულნი დასვლასა მზისასა, მხილველნი ნათლისა სამწუხროჲსა, უგალობთ მამასა და ძესა და წმიდასა სულსა ღმერთსა.",
    textEn:
      "O Gladsome Light of the holy glory of the Immortal Father, heavenly, holy, blessed Jesus Christ! Now that we have come to the setting of the sun and behold the light of evening, we praise God: Father, Son, and Holy Spirit.",
    noteKa: "წმ. ბასილი დიდი IV საუკუნეშივე წერდა, რომ ეს ჰიმნი უკვე „უხსოვარი დროიდან“ იგალობებოდა მწუხრზე.",
    noteEn: "Already in the 4th century, St. Basil noted this sunset hymn was of immemorial antiquity.",
    nodeId: "basil-great",
  },
  {
    id: "psalm-50",
    category: "scripture",
    titleKa: "50-ე ფსალმუნი (მიწყალე მე, ღმერთო)",
    titleEn: "Psalm 50 (51) · Miserere",
    originKa: "მეფე დავითი · ~ძვ.წ. 1000",
    originEn: "King David · c. 1000 BC",
    textKa:
      "მიწყალე მე, ღმერთო, დიდითა წყალობითა შენითა და მრავლითა მოწყალებითა შენითა აჴოცე უსჯულოებაჲ ჩემი... გული წმიდაჲ დაჰბადე ჩემ თანა, ღმერთო, და სული წრფელი განაახლე გუამსა ჩემსა.",
    textEn:
      "Have mercy on me, O God, according to Thy great mercy... Create in me a clean heart, O God, and renew a steadfast spirit within me.",
    noteKa: "სინანულისა და შინაგანი განახლების უნივერსალური ფსალმუნი — დავით აღმაშენებლის „გალობანი სინანულისანის“ შთაგონება.",
    noteEn: "The universal psalm of renewal—direct inspiration for King David IV's Hymns of Repentance.",
    nodeId: "ps-110",
  },
  {
    id: "psalm-22",
    category: "scripture",
    titleKa: "22-ე ფსალმუნი (უფალმან მმწყსოს მე)",
    titleEn: "Psalm 22 (23) · The Good Shepherd",
    originKa: "მეფე დავითი · ფსალმუნნი",
    originEn: "King David · Book of Psalms",
    textKa:
      "უფალმან მმწყსოს მე და მე არაჲ მაკლდეს. ადგილსა მწუანვილსა მუნ დამამკჳდრა მე; წყალთა ზედა განსასუენებელთასა გამომზარდა მე... დაღათუ ვიდოდი შორის აჩრდილთა სიკუდილისათა, არა შემეშინოს მე ბოროტისაგან, რამეთუ შენ ჩემ თანა ხარ.",
    textEn:
      "The Lord shepherds me and I shall lack nothing... Even though I walk through the valley of the shadow of death, I will fear no evil, for You are with me.",
    noteKa: "სიმშვიდისა და ნდობის უძველესი ლექსი, რომელსაც კრიზისისა და შიშის დროს კითხულობენ.",
    noteEn: "The timeless poem of fearless trust spoken across three millennia in seasons of grief and trial.",
    nodeId: "ps-110",
  },
  {
    id: "beatitudes-prayer",
    category: "scripture",
    titleKa: "ცხრა ნეტარება",
    titleEn: "The Nine Beatitudes",
    originKa: "მათე 5:3–12 · მთაზე ქადაგება",
    originEn: "Matthew 5:3–12 · Sermon on the Mount",
    textKa:
      "ნეტარ იყვნენ გლახაკნი სულითა... ნეტარ იყვნენ მშჳდნი... ნეტარ იყვნენ მოწყალენი... ნეტარ იყვნენ წმიდანი გულითა, რამეთუ მათ ღმერთი იხილონ. ნეტარ იყვნენ მშჳდობისმყოფელნი, რამეთუ იგინი ძედ ღმრთისა იწოდნენ.",
    textEn:
      "Blessed are the poor in spirit... Blessed are the meek... Blessed are the merciful... Blessed are the pure in heart, for they shall see God. Blessed are the peacemakers, for they shall be called children of God.",
    noteKa: "ყოველ საღმრთო ლიტურგიაზე გალობილი ქრისტიანული ეთიკის მაგნა კარტა.",
    noteEn: "Sung at every Divine Liturgy as the Magna Carta of Christian beatitude and mercy.",
    nodeId: "matthew-sermon",
  },
  {
    id: "magnificat",
    category: "scripture",
    titleKa: "ადიდებს სული ჩემი უფალსა",
    titleEn: "The Magnificat (Song of Mary)",
    originKa: "ლუკა 1:46–55 · I ს.",
    originEn: "Luke 1:46–55 · 1st c.",
    textKa:
      "ადიდებს სული ჩემი უფალსა, და განიხარა სულმან ჩემმან ღმრთისა მიმართ მაცხოვრისა ჩემისა... გარდამოჴსნნა ძლიერნი საყდართაგან და აღამაღლნა დამდაბლებულნი; მშიერნი აღავსნა კეთილითა.",
    textEn:
      "My soul magnifies the Lord, and my spirit rejoices in God my Savior... He has brought down the mighty from their thrones and lifted up the humble; He has filled the hungry with good things.",
    noteKa: "ღვთისმშობლის სიმღერა, რომელიც სამართლიანობისა და თავმდაბლობის რევოლუციურ სიხარულს გამოხატავს.",
    noteEn: "Mary's canticle proclaiming the joyous reversal of worldly pride and the lifting of the humble.",
    nodeId: "luke",
  },
  {
    id: "paschal-troparion",
    category: "daily",
    titleKa: "ქრისტე აღსდგა",
    titleEn: "Paschal Troparion (Christ is Risen)",
    originKa: "აღდგომის საგალობელი · ადრეული ეკლესია",
    originEn: "Paschal Hymn · Early Church",
    textKa: "ქრისტე აღსდგა მკუდრეთით, სიკუდილითა სიკუდილისა დამთრგუნველი, და საფლავების შინათა ცხოვრების მიმნიჭებელი.",
    textEn: "Christ is risen from the dead, trampling down death by death, and upon those in the tombs bestowing life!",
    noteKa: "მთელი საეკლესიო წლის კულმინაცია — სიცოცხლის გამარჯვება სიკვდილზე და შიშზე.",
    noteEn: "The radiant climax of the liturgical year—life triumphing over death and fear.",
    nodeId: "chrysostom",
  },
  {
    id: "chrysostom-paschal-homily",
    category: "patristic",
    titleKa: "ოქროპირის აღდგომის სიტყვა",
    titleEn: "St. John Chrysostom's Paschal Homily",
    originKa: "წმ. იოანე ოქროპირი · ~400 წ.",
    originEn: "St. John Chrysostom · c. 400 AD",
    textKa:
      "ვინცა ვინ არს კეთილმსახური და ღმრთისმოყუარე, იშუებდინ კეთილითა ამით და ბრწყინვალითა დღესასწაულითა... მდიდარნი და გლახაკნი ერთად იხარებდით! არავინ ტიროდეს ცოდვათათჳს, რამეთუ შენდობაჲ საფლავით გამოგჳბრწყინდა.",
    textEn:
      "Whoever is devout and a lover of God, enjoy this radiant feast... Rich and poor, rejoice together! Let no one weep for his transgressions, for forgiveness has dawned from the tomb.",
    noteKa: "1,600 წელია ყოველ აღდგომის ღამეს იკითხება — უპირობო მიღებისა და სიხარულის მანიფესტი.",
    noteEn: "Read every Pascha night for 1,600 years—an unforgettable manifesto of universal welcome and joy.",
    nodeId: "chrysostom",
  },
  {
    id: "georgian-dideba",
    category: "georgian",
    titleKa: "მრავალჟამიერ და სვეტიცხოვლის ლოცვა",
    titleEn: "Georgian Liturgical Blessing (Mravalzhamier)",
    originKa: "ქართული საეკლესიო ტრადიცია",
    originEn: "Georgian Ecclesiastical Tradition",
    textKa:
      "დიდება მაღალთა შინა ღმერთსა, ქუეყანასა ზედა მშჳდობაჲ და კაცთა შორის სათნოებაჲ. მრავალჟამიერ ყოველთა კეთილისმყოფელთა და მშჳდობისმყოფელთა.",
    textEn:
      "Glory to God in the highest, on earth peace, and goodwill among humanity. Many blessed years to all makers of mercy and peace.",
    noteKa: "ქართულ სუფრაზეც და ტაძარშიც „მრავალჟამიერი“ თავდაპირველად საეკლესიო კურთხევის საგალობელი იყო.",
    noteEn: "Both in church and at the Georgian table, Mravalzhamier originated as a liturgical polyphonic blessing.",
    nodeId: "giorgi-mtatsmindeli",
  },
  {
    id: "augustine-late-loved",
    category: "patristic",
    titleKa: "გვიან შეგიყვარე (ავგუსტინე)",
    titleEn: "Late Have I Loved You (St. Augustine)",
    originKa: "წმ. ავგუსტინე · „აღსარებანი“ X.27 · 397 წ.",
    originEn: "St. Augustine · Confessions X.27 · 397 AD",
    textKa:
      "გვიან შეგიყვარე, მშვენიერებავ ესრეთ ძველო და ესრეთ ახალო! შენ ჩემს შიგნით იყავი, მე კი გარეთ გეძებდი. შემეხე — და შენი მშვიდობისკენ ავინთე.",
    textEn:
      "Late have I loved You, Beauty so ancient and so new! You were within me, and I was outside searching for You. You touched me, and I burned for Your peace.",
    noteKa: "მსოფლიო ლიტერატურის ერთ-ერთი უძლიერესი ლოცვითი აღსარება შინაგანი ძიების შესახებ.",
    noteEn: "One of world literature's most celebrated lyrical prayers on inward search and awakening.",
    nodeId: "augustine",
  },
  {
    id: "francis-peace-prayer",
    category: "patristic",
    titleKa: "ლოცვა მშვიდობის იარაღად ქცევაზე",
    titleEn: "Prayer for Making Us Instruments of Peace",
    originKa: "ქრისტიანული მშვიდობის ტრადიცია",
    originEn: "Christian Peace Tradition",
    textKa:
      "უფალო, მაქციე შენი მშვიდობის იარაღად: სადაც სიძულვილია — სიყვარული დავთესო, სადაც წყენაა — პატიება, სადაც წყვდიადია — ნათელი, სადაც სასოწარკვეთაა — იმედი.",
    textEn:
      "Lord, make me an instrument of Your peace: where there is hatred, let me sow love; where there is injury, pardon; where there is darkness, light; where there is despair, hope.",
    noteKa: "აქტიური ქრისტიანული მოწყალების ყოველდღიური ეთიკური პროგრამა.",
    noteEn: "A daily ethical prayer turning contemplation into concrete peacemaking.",
    nodeId: "mlk",
  },
];

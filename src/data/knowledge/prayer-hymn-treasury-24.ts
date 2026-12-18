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
  ...([
    ["axion-estin", "daily", "ღირს არს (აქსიონ ესტინ)", "It Is Truly Meet (Axion Estin)", "ათონის მთა · X ს.", "Mount Athos · 10th c.", "ღირს არს ჭეშმარიტად, რაჲთა გადიდებდეთ შენ, ღვთისმშობელო, რომელი მარადის სანატრელ იქმენ, ყოვლადუბიწოდ და დედად ღმრთისა ჩუენისა.", "It is truly meet to bless thee, O Theotokos, ever-blessed and most pure, and the Mother of our God.", "ლიტურგიისა და ყოველდღიური ლოცვანის ერთ-ერთი უსაყვარლესი საგალობელი, რომელიც ათონის მთასთან არის დაკავშირებული.", "Beloved Marian hymn sung at the heart of the Divine Liturgy and daily prayers.", "ekvtime-mtatsmindeli"],
    ["christ-is-risen-troparion", "daily", "ქრისტე აღდგა მკუდრეთით", "Christ Is Risen (Paschal Troparion)", "საპასექო ჰიმნი · IV–V სს.", "Paschal Anthem · 4th–5th c.", "ქრისტე აღდგა მკუდრეთით, სიკუდილითა სიკუდილისა დამთრგუნველი, და საფლავების შინათა ცხოვრების მიმნიჭებელი.", "Christ is risen from the dead, trampling down death by death, and upon those in the tombs bestowing life!", "აღდგომის გამარჯვების უმოკლესი და უძლიერესი ჰიმნი — ორმოცი დღის განმავლობაში იგალობება.", "The triumphant anthem of Easter sung across all 40 days of Pascha.", "athanasius"],
    ["morning-first-prayer", "daily", "დილის პირველი ლოცვა (მაკარი დიდი)", "First Morning Prayer (St. Macarius)", "წმ. მაკარი დიდი · IV ს.", "St. Macarius the Great · 4th c.", "ღმერთო, განმწმიდე მე ცოდვილი, რამეთუ არასადა მიქმნიეს კეთილი წინაშე შენსა, არამედ მიჴსენ მე ბოროტისაგან და იყავნ ჩემ ზედა ნებაჲ შენი.", "O God, cleanse me a sinner, for I have never done anything good in Thy sight; deliver me from the evil one, and let Thy will be in me.", "დღის დაწყება თავმდაბლობით, შინაგანი სიფხიზლითა და სიმშვიდით.", "Opens the morning with humility, inner clarity, and quiet trust.", "anthony-great"],
    ["evening-prayer-macarius", "daily", "ძილის წინა ლოცვა მშვიდობისა", "Evening Prayer Before Sleep", "წმ. მაკარი და წმ. იოანე ოქროპირი", "St. Macarius & St. John Chrysostom", "უფალო, ნუ მომაკლებ მე ზეციურსა და მარადიულსა სიკეთესა შენსა; მომეც მშვიდი ძილი და განმაახლე ძალაჲ ჩემი ხვალინდელისა სიკეთისათჳს.", "O Lord, grant me peaceful rest this night, forgive every word spoken in haste today, and renew my strength for tomorrow's kindness.", "დღის დასრულება მადლიერებითა და პატიებით, რათა გული მშვიდად დაისვენოს.", "Closes the day in gratitude and forgiveness so the heart rests in peace.", "chrysostom"],
    ["angel-guardian-prayer", "daily", "ლოცვა მფარველი ანგელოზისადმი", "Prayer to the Guardian Angel", "ყოველდღიური ლოცვანი", "Daily Orthodox Prayer Book", "ანგელოზო ქრისტესო, მცველო ჩემო წმიდაო და მფარველო სულისა და ჴორცთა ჩემთაო, მიჴსენ მე ყოვლისაგან ბოროტისა და წარმიმართე გზასა მშჳდობისასა.", "O Angel of Christ, my holy guardian and protector of my soul and body, guide my steps today along the path of peace.", "ბავშვობიდან ნაცნობი თბილი ლოცვა დაცულობისა და სწორი გზის არჩევისთვის.", "Warm daily prayer for protection, discernment, and steady conscience.", "st-nino"],
    ["before-study-prayer", "daily", "ლოცვა სწავლისა და კვლევის წინ", "Prayer Before Study & Inquiry", "სამონასტრო და აკადემიური ტრადიცია", "Monastic & Academic Tradition", "შემოქმედო ყოვლისა სიბრძნისაო, განანათლე გონებაჲ ჩემი სწავლად კეთილისა და ჭეშმარიტისა, რაჲთა ცოდნაჲ ჩემი იყოს სარგებელ მოყუასისა ჩემისა.", "Creator of all wisdom, illumine my mind to discern what is true and good, that my learning may serve the wellbeing of my neighbor.", "ლოცვა სტუდენტებისთვის, მასწავლებლებისა და მკვლევარებისთვის.", "Classic prayer for students, teachers, and seekers of truth.", "petritsi"],
    ["before-work-prayer", "daily", "ლოცვა ყოველი კეთილი საქმის დაწყების წინ", "Prayer Before Beginning Work", "ქართული ლოცვანი", "Georgian Prayer Book", "უფალო იესუ ქრისტე, აკურთხე დასაბამი ამისა საქმისა ჩემისა და მომეც სიბრძნე, მოთმინებაჲ და სიყუარული აღსრულებად მისა.", "Lord Jesus Christ, bless the beginning of this work and grant me wisdom, patience, and integrity to complete it well.", "ყოველდღიური შრომის გააზრება როგორც პასუხისმგებლიანი მსახურება.", "Frames ordinary daily craft as dignified service.", "basil-great"],
    ["traveler-prayer", "daily", "მგზავრობისა და გზაზე დალოცვის ლოცვა", "Traveler's Prayer on the Road", "ლიტურგიკული ტრადიცია · ლუკა 24", "Liturgical Tradition · Luke 24", "რომელმან ლუკასა და კლეოპას თანა ჰმგზავრე ემაუსს, თანა-ჰმგზავრე მონათა შენთა გზასა ამას და მშჳდობით დააბრუნე სახლსა თჳსსა.", "O You who walked with Luke and Cleopas on the road to Emmaus, walk beside us on this journey and bring us safely home.", "ემაუსის გზის მოგონება ყოველი მგზავრობის წინ.", "Recalls Christ walking beside travelers on the road to Emmaus.", "luke"],
    ["family-peace-prayer", "daily", "ლოცვა ოჯახისა და მეგობრების მშვიდობისთვის", "Prayer for Family & Friends", "ქრისტიანული ოჯახური ლოცვანი", "Christian Family Devotions", "უფალო, დაიცევ სახლი ესე შფოთისა და მწუხარებისაგან; განამრავლე ჩუენ შორის სულგრძელებაჲ, ურთიერთპატივისცემაჲ და სიხარული.", "Lord, guard this home from discord and anxiety; multiply among us patience, mutual respect, and enduring joy.", "ყოველდღიური ვედრება სახლის სითბოსა და ურთიერთგაგებისთვის.", "Daily prayer for tenderness, patience, and harmony at home.", "corinthians-13"],
    ["sick-healing-prayer", "daily", "ლოცვა სნეულთა და მწუხარეთა ნუგეშისთვის", "Prayer for the Sick & Suffering", "წმ. ბასილი დიდის ტრადიცია", "Tradition of St. Basil the Great", "მკურნალო სულთა და ჴორცთა ჩუენთაო, მოჰხედე სნეულთა და დატანჯულთა, განამტკიცე მკურნალთა ჴელნი და მიანიჭე ნუგეში ყოველსა მწუხარე გულსა.", "Physician of souls and bodies, comfort the sick and lonely, steady the hands of healers, and bring quiet hope to every aching heart.", "სამედიცინო თანაგრძნობისა და სნეულზე ზრუნვის ლოცვა.", "Combines spiritual comfort with gratitude for physicians and caregivers.", "basil-great"],
    ["st-nino-troparion", "georgian", "წმინდა ნინოს ტროპარი", "Troparion of St. Nino of Georgia", "ქართული საეკლესიო ჰიმნოგრაფია", "Georgian Liturgical Hymnography", "სიტყჳსა ღმრთისა მსახურთა თანა-მოსაგრეო და ანდრიას ქადაგებისა წარმართებელო, ქართველთა განმანათლებელო და სულისა წმიდისა ქნარო, ნინო, ევედრე ქრისტესა ღმერთსა შეწყალებად სულთა ჩუენთათჳს.", "Companion of the servants of the Word and continuer of Andrew's preaching, Enlightener of the Georgians and harp of the Holy Spirit, St. Nino, intercede for our souls.", "საქართველოს განმანათლებლის უძველესი სადღესასწაულო საგალობელი („სულისა წმიდისა ქნარი“).", "Celebrates St. Nino as 'Harp of the Holy Spirit' and Enlightener of Georgia.", "st-nino"],
    ["st-george-georgia-hymn", "georgian", "წმინდა გიორგის ტროპარი (გიორგობა)", "Troparion of St. George", "საქართველოს მფარველის საგალობელი", "Patron Saint of Georgia Hymn", "ტყუეთა განმათავისუფლებელო და გლახაკთა ჴელის აღმპყრობელო, სნეულთა მკურნალო და მეფეთა უძლეველო წინამბრძოლო, ღვაწლით შემოსილო დიდო მოწამეო გიორგი, ევედრე ქრისტესა ღმერთსა.", "Liberator of captives, defender of the poor, physician of the sick, champion of freedom, Great Martyr George, intercede for us.", "გიორგობის (6 მაისი / 23 ნოემბერი) საზეიმო საგალობელი — დაუცველთა დაცვის სიმბოლო.", "Sung on Giorgoba across Georgia—honoring courage and defense of the vulnerable.", "st-nino"],
    ["grigol-khandzteli-hymn", "georgian", "წმ. გრიგოლ ხანძთელის საგალობელი", "Hymn of St. Grigol of Khandzta", "ტაო-კლარჯეთის ჰიმნოგრაფია · X ს.", "Tao-Klarjeti Hymnography · 10th c.", "უდაბნოთა ქალაქმყოფელო და სწავლულთა მნათობო, გრიგოლ ნეტარო, რომელმან კლარჯეთისა მთანი სიბრძნისა ლამპრითა განანათლე.", "Builder of cities in the wilderness and lamp of scholars, blessed Grigol, who illuminated the mountains of Klarjeti with wisdom.", "ტაო-კლარჯეთის 12 მონასტრის აღმშენებლის პოეტური ქება.", "Honors the builder of Tao-Klarjeti's monastic academies.", "giorgi-mtatsmindeli"],
    ["ioane-minchkhi-iambic", "georgian", "იოანე მინჩხის სინანულის იამბიკო", "Penitential Iambic of Ioane Minchkhi", "იოანე მინჩხი · X ს. (სინას ხელნაწერი)", "Ioane Minchkhi · 10th c. (Sinai MS)", "განმიხუენ კარნი მოწყალებისანი, ქრისტე, რამეთუ ზღუასა შინა ცხორებისასა მშჳდობისა ნავთსაყუდელსა ვეძიებ.", "Open to me the gates of mercy, O Christ, for amid the sea of life I seek the quiet harbor of Your peace.", "X საუკუნის ქართველი ჰიმნოგრაფის პოეტური მარგალიტი სინას მთის კოლექციიდან.", "10th-century Georgian poetic pearl preserved in Mount Sinai's library.", "ioane-zosime"],
    ["ioane-mtbevari-hymn", "georgian", "იოანე მტბევარის სინათლის ჰიმნი", "Hymn of Light by Ioane Mtbevari", "ტბეთი · X ს.", "Tbeti · 10th c.", "ნათელო დაუღამებელო და სიბრძნეო შემოქმედო, განაცისკროვნე გულნი ჩუენნი სიყუარულითა და სიმართლითა.", "Unfading Light and creative Wisdom, dawn within our hearts with love and truth.", "შავშეთისა და ტბეთის სკოლის ჰიმნოგრაფიული მემკვიდრეობა.", "Liturgical poetry from the historic Tbeti cathedral school.", "ioane-zosime"],
    ["david-builder-galobani-excerpt", "georgian", "დავით აღმაშენებლის სინანულის საგალობელი", "Hymn of Repentance (King David IV)", "წმ. დავით IV აღმაშენებელი · 1125 წ.", "King St. David IV · 1125 AD", "რომელმან ცანი გარდაართხენ და ქუეყანაჲ დააფუძნე, ნუ განმაგდებ მე პირისაგან შენისა — რამეთუ მეფობაჲ წარმავალ არს, ხოლო წყალობაჲ შენი უკუნისამდე.", "You who stretched out the heavens and founded the earth, cast me not away—for earthly crowns pass, while Your mercy endures forever.", "მეფის სიკვდილის წინ დაწერილი გენიალური აღსარება ძალაუფლების წარმავლობაზე.", "King David's haunting final confession on the humility of power.", "david-builder"],
    ["gelati-trinity-hymn", "georgian", "გელათის სკოლის წმიდა სამების საგალობელი", "Gelati School Hymn to the Holy Trinity", "გელათის აკადემია · XII ს.", "Gelati Academy · 12th c.", "წმიდაო სამებაო, ერთარსებაო და განუყოფელო, მომანიჭე ჩუენ სიყუარული ერთობისაჲ და მშჳდობაჲ ქუეყანისაჲ.", "Holy Trinity, undivided in love, grant us the harmony of unity and peace across the earth.", "გელათის სამხმიანი საგალობელი — ჰარმონიისა და თანხმობის სიმბოლო.", "Chanted in Gelati's three-voice polyphony as an emblem of harmony.", "petritsi"],
    ["chrysostom-24-short", "patristic", "წმ. იოანე ოქროპირის 24 მოკლე ლოცვის შეჯამება", "St. John Chrysostom's Hourly Prayers", "წმ. იოანე ოქროპირი · IV ს.", "St. John Chrysostom · 4th c.", "უფალო, ნუ მომაკლებ მე ზეციურსა სიკეთესა შენსა; უფალო, მიჴსენ მე ცოდვათაგან გონებისათა და სიტყჳსათა; უფალო, მასწავე მე აღსრულებად ნებისა შენისა.", "Lord, deprive me not of Your heavenly good; guard my thoughts and words; teach me to live Your truth each hour of the day.", "დღე-ღამის 24 საათისთვის დაწერილი მოკლე, ღრმა ფსიქოლოგიური ვედრებები.", "Twenty-four concise prayers anchoring every waking and sleeping hour.", "chrysostom"],
    ["isaac-syrian-merciful-heart", "patristic", "წმ. ისააკ ასურის ლოცვა მოწყალე გულისთვის", "St. Isaac the Syrian: The Merciful Heart", "წმ. ისააკ ასური · VII ს.", "St. Isaac the Syrian · 7th c.", "რაჲ არს გული მოწყალე? გულისა აალებაჲ ყოვლისა ქმნილებისათჳს — კაცთა, ფრინველთა, ცხოველთა და ყოველთა ქმნილთა მიმართ თანაგრძნობითა.", "What is a merciful heart? A heart burning with compassion for the whole creation—for humanity, for birds, for animals, and for every living creature.", "ქრისტიანული ეკოლოგიისა და უნივერსალური თანაგრძნობის ერთ-ერთი უმწვერვალესი ტექსტი.", "One of Christian spirituality's supreme meditations on universal compassion.", "isaac-syrian"],
    ["gregory-nazianzus-evening", "patristic", "წმ. გრიგოლ ღვთისმეტყველის საღამოს საგალობელი", "Evening Hymn of St. Gregory the Theologian", "წმ. გრიგოლ ნაზიანზელი · IV ს.", "St. Gregory of Nazianzus · 4th c.", "გაკურთხევ შენ, ქრისტე ჩემო, დღისა ამისთჳს და ღამისა მყუდროებისათჳს; თუ რამე შევცოდე სიტყჳთა ანუ საქმითა, შემინდევ მოწყალებითა შენითა.", "I bless You, O Christ, for this day and for the stillness of night; whatever I have failed in word or deed, heal with Your mercy.", "პოეტი-თეოლოგის ნაზი, ფილოსოფიური მწუხრის ლექსი.", "Poetic twilight prayer from the greatest poet among the Church Fathers.", "gregory-nazianzus"],
    ["magnificat-scripture", "scripture", "ღვთისმშობლის საგალობელი (მაგნიფიკატი)", "Song of Mary (The Magnificat)", "ლუკა 1:46–55 · I ს.", "Luke 1:46–55 · 1st c.", "ადიდებს სული ჩემი უფალსა, და განიხარა სულმან ჩემმან ღმრთისა მიმართ მაცხოვრისა ჩემისა... დაამჴუნა ძლიერნი საყდართაგან და აღამაღლნა დამდაბლებულნი.", "My soul magnifies the Lord, and my spirit rejoices in God my Savior... He has brought down the proud from their thrones and lifted up the humble.", "ყოველ ცისკარზე გალობილი ჰიმნი სიმდაბლისა და სოციალური სამართლიანობის გამარჯვებაზე.", "Sung at Matins daily: a radiant song of humility and justice.", "luke"],
    ["nunc-dimittis", "scripture", "წმ. სიმეონ მიმრქმელის ლოცვა („აწ განუტევე“)", "Song of Simeon (Nunc Dimittis)", "ლუკა 2:29–32 · I ს.", "Luke 2:29–32 · 1st c.", "აწ განუტევე მონაჲ შენი, მეუფეო, სიტყჳსაებრ შენისა მშჳდობით, რამეთუ იხილეს თუალთა ჩემთა მაცხოვარებაჲ შენი — ნათელი გამოსაცხადებელად წარმართთა.", "Lord, now let Your servant depart in peace according to Your word, for my eyes have seen Your salvation—a light for revelation to all nations.", "მწუხრის ლოცვის დამაგვირგვინებელი ტექსტი სიმშვიდესა და სისავსეზე.", "Evening canticle celebrating peaceful fulfillment and universal light.", "luke"],
    ["aaron-blessing", "scripture", "აარონის კურთხევა („გაკურთხოს შენ უფალმან“)", "The Priestly Blessing (Numbers 6:24–26)", "რიცხვნი 6:24–26 · ძვ. აღთქმა", "Numbers 6:24–26 · Old Testament", "გაკურთხოს შენ უფალმან და დაგიცვას შენ; გამოგიჩინოს უფალმან პირი თჳსი შენ ზედა და შეგიწყალოს შენ; მოაქციოს უფალმან პირი თჳსი შენ ზედა და მოგცეს შენ მშჳდობაჲ.", "The Lord bless you and keep you; the Lord make His face shine upon you and be gracious to you; the Lord lift up His countenance upon you and give you peace.", "კაცობრიობის უძველესი შემორჩენილი წერილობითი ბიბლიური ლოცვა (ძვ.წ. VII ს. ვერცხლის გრაგნილები).", "Oldest surviving biblical text on earth (7th-century BC Ketef Hinnom silver scrolls).", "exodus"],
    ["psalm-22-shepherd-prayer", "scripture", "22-ე (23) ფსალმუნი — მწყემსის ლოცვა", "Psalm 22 (23) — The Shepherd's Prayer", "დავითის ფსალმუნი · ძვ. აღთქმა", "Psalm of David · Old Testament", "უფალმან მმწყსოს მე და მე არაჲ მაკლდეს; ადგილსა მწუანვილსა მუნ დამამკჳდრა მე... ვიდოდი ღათუ შორის აჩრდილთა სიკუდილისათა, არა შემეშინოს მე ბოროტისაგან, რამეთუ შენ ჩემ თანა ხარ.", "The Lord is my shepherd; I shall not want. Though I walk through the valley of the shadow of death, I will fear no evil, for You are with me.", "უშიშარი ნდობისა და შინაგანი სიმშვიდის უკვდავი ლოცვა.", "Timeless prayer of calm trust in every valley of life.", "ps-110"],
  ] as const).map(([id, category, titleKa, titleEn, originKa, originEn, textKa, textEn, noteKa, noteEn, nodeId]) => ({
    id,
    category,
    titleKa,
    titleEn,
    originKa,
    originEn,
    textKa,
    textEn,
    noteKa,
    noteEn,
    nodeId,
  })),
];

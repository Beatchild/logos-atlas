export interface BiblicalCovenant {
  number: string;
  ref: string;
  sign: string;
  relatedNodeId: string;
  ka: { name: string; partner: string; promise: string; fulfillment: string };
  en: { name: string; partner: string; promise: string; fulfillment: string };
}

export interface VirtueHealingPair {
  number: string;
  greek: string;
  relatedNodeId: string;
  ka: { passion: string; healingVirtue: string; dailyPractice: string };
  en: { passion: string; healingVirtue: string; dailyPractice: string };
}

export interface PilgrimageRoute {
  id: string;
  duration: string;
  region: string;
  relatedNodeId: string;
  ka: { title: string; stops: string[]; story: string; highlight: string };
  en: { title: string; stops: string[]; story: string; highlight: string };
}

/** 1. The 7 Great Covenants of Scripture (Genesis -> Revelation) */
export const SEVEN_COVENANTS: BiblicalCovenant[] = [
  { number: "01", ref: "დაბ. 1–2", sign: "სიცოცხლის ხე", relatedNodeId: "gen-1",
    ka: { name: "შესაქმის აღთქმა", partner: "ადამი და ევა (მთელი კაცობრიობა)", promise: "სამყარო როგორც კეთილი სახლი და ადამიანი როგორც ღვთის ხატი და ბუნების მცველი.", fulfillment: "გამოცხადება 22 — სიცოცხლის ხის განახლება." },
    en: { name: "Covenant of Creation", partner: "Adam & Eve (All Humanity)", promise: "Creation as a good home and humanity as Imago Dei and earth's caretaker.", fulfillment: "Revelation 22 — the Tree of Life restored." } },
  { number: "02", ref: "დაბ. 9:8–17", sign: "ცისარტყელა", relatedNodeId: "gen-1",
    ka: { name: "ნოეს აღთქმა", partner: "ნოე და ყოველი ცოცხალი არსება", promise: "სიცოცხლისა და ბუნების წესრიგის შენარჩუნება მთელ დედამიწაზე.", fulfillment: "უნივერსალური ზრუნვა ყველა ხალხზე და ქმნილებაზე." },
    en: { name: "Noahic Covenant", partner: "Noah & Every Living Creature", promise: "Preservation of life and the rhythm of seasons across the whole earth.", fulfillment: "Universal mercy embracing every nation and creature." } },
  { number: "03", ref: "დაბ. 12:1–3", sign: "ვარსკვლავებიანი ცა", relatedNodeId: "gen-1",
    ka: { name: "აბრაამის აღთქმა", partner: "აბრაამი და სარა", promise: "„შენში იკურთხება დედამიწის ყველა ტომი“ — რწმენისა და სტუმართმოყვარეობის ოჯახი.", fulfillment: "გალატელთა 3:28 — ყველა ერი ერთ ოჯახში." },
    en: { name: "Abrahamic Covenant", partner: "Abraham & Sarah", promise: "'In you all families of the earth shall be blessed.'", fulfillment: "Galatians 3:28 — every nation welcomed into one family." } },
  { number: "04", ref: "გამ. 19–24", sign: "ათი მცნება და შაბათი", relatedNodeId: "exodus",
    ka: { name: "სინას აღთქმა", partner: "მოსე და ისრაელი", promise: "თავისუფალი ხალხის ზნეობრივი კონსტიტუცია: სამართალი, ღარიბის დაცვა და დასვენების დღე.", fulfillment: "მათე 5 — მთაზე ქადაგებაში გულის კანონად ქცეული." },
    en: { name: "Sinai Covenant", partner: "Moses & Israel", promise: "Moral constitution for a freed people: justice, protection of the vulnerable, and Sabbath rest.", fulfillment: "Matthew 5 — internalized as the law of love." } },
  { number: "05", ref: "2 მეფ. 7:12–16", sign: "მარადიული ტახტი", relatedNodeId: "ps-110",
    ka: { name: "დავითის აღთქმა", partner: "მეფე დავითი", promise: "მშვიდობისა და სამართლიანობის სამეფო, რომელსაც დასასრული არ ექნება.", fulfillment: "ლუკა 1:32–33 — ქრისტეს თავმდაბალი მეფობა." },
    en: { name: "Davidic Covenant", partner: "King David", promise: "A kingdom of justice and peace without end.", fulfillment: "Luke 1:32–33 — Christ's kingdom of humility." } },
  { number: "06", ref: "იერ. 31:31 · ლუკ. 22:20", sign: "ევქარისტიის ბარძიმი", relatedNodeId: "jeremiah",
    ka: { name: "ახალი აღთქმა გულში", partner: "იესო ქრისტე და მთელი კაცობრიობა", promise: "„ჩემს რჯულს მათ გულებში ჩავწერ“ — პატიება, სულიწმინდა და შვილობა.", fulfillment: "საიდუმლო სერობა, ჯვარი და სულთმოფენობა." },
    en: { name: "The New Covenant", partner: "Jesus Christ & All Humanity", promise: "'I will write My law upon their hearts' — forgiveness, renewal, and the Holy Spirit.", fulfillment: "Last Supper, Cross, Resurrection, and Pentecost." } },
  { number: "07", ref: "გამოცხ. 21:1–5", sign: "ახალი იერუსალიმი", relatedNodeId: "revelation",
    ka: { name: "ახალი ქმნილების აღთქმა", partner: "განახლებული ცა და დედამიწა", promise: "„აჰა, ღვთის კარავი ადამიანებთან“ — ცრემლის, ომისა და სიკვდილის დასასრული.", fulfillment: "მარადიული სიხარული და მთელი სამყაროს ფერისცვალება." },
    en: { name: "Covenant of New Creation", partner: "Renewed Heaven & Earth", promise: "'Behold, the dwelling of God is with humanity' — end of tears, war, and death.", fulfillment: "Eternal joy and cosmic transfiguration." } },
];

/** 2. Map of the Soul — 8 Logismoi vs. 8 Healing Virtues (Evagrius & St. John Climacus) */
export const VIRTUES_HEALING_MAP: VirtueHealingPair[] = [
  { number: "01", greek: "Ἀκηδία ↔ Ὑπομονή", relatedNodeId: "evagrius",
    ka: { passion: "აკედია (გამოფიტვა, უაზრობა)", healingVirtue: "მოთმინება და მცირე ნაბიჯის ერთგულება", dailyPractice: "ნუ გაექცევი დღევანდელ საქმეს უსასრულო სქროლით — დაიწყე ერთი მშვიდი 10-წუთიანი ნაბიჯით." },
    en: { passion: "Acedia (Burnout & Restlessness)", healingVirtue: "Steadfastness & Quiet Presence", dailyPractice: "Instead of escaping into endless scrolling, stay present with one small meaningful task for 10 minutes." } },
  { number: "02", greek: "Ὀργή ↔ Πραότης", relatedNodeId: "matthew-sermon",
    ka: { passion: "რისხვა და ბრაზი", healingVirtue: "თვინიერება (შინაგანი ძალა კონტროლით)", dailyPractice: "მწვავე პასუხამდე 10 წამი დაიცადე — თვინიერება სისუსტე კი არა, საკუთარი თავის ფლობაა." },
    en: { passion: "Anger & Resentment", healingVirtue: "Meekness (Strength Under Control)", dailyPractice: "Pause ten seconds before replying in heat — gentleness is mastery over impulse." } },
  { number: "03", greek: "Ὑπερηφανία ↔ Ταπείνωσις", relatedNodeId: "philippians-2",
    ka: { passion: "ამპარტავნება (ყველაფრის ცოდნის ილუზია)", healingVirtue: "თავმდაბლობა (სიმართლის ხედვა)", dailyPractice: "აღიარე, როცა რაღაც არ იცი, და გულწრფელად მოუსმინე განსხვავებულ ადამიანს." },
    en: { passion: "Pride (Illusion of Self-Sufficiency)", healingVirtue: "Humility (Grounded Truthfulness)", dailyPractice: "Say 'I don't know' honestly and listen deeply to someone you usually overlook." } },
  { number: "04", greek: "Φιλαργυρία ↔ Ἐλεημοσύνη", relatedNodeId: "basil-great",
    ka: { passion: "მომხვეჭელობა და დაგროვების შიში", healingVirtue: "გულუხვობა და გაზიარება", dailyPractice: "გასცემ და თავისუფლდები შიშისგან — გაუზიარე დრო, ყურადღება ან რესურსი სხვას." },
    en: { passion: "Greed & Fear of Scarcity", healingVirtue: "Generosity & Open Hands", dailyPractice: "Give time, attention, or resources quietly to loosen fear's grip." } },
  { number: "05", greek: "Λύπη ↔ Χαρά", relatedNodeId: "ps-110",
    ka: { passion: "დამანგრეველი მწუხარება და სასოწარკვეთა", healingVirtue: "მადლიერება და იმედი", dailyPractice: "ყოველ საღამოს ჩამოთვალე 3 მცირე რამ, რისთვისაც დღეს მადლიერი ხარ." },
    en: { passion: "Despair & Heavy Sadness", healingVirtue: "Gratitude & Resilient Joy", dailyPractice: "Name three concrete small gifts at the end of each day." } },
  { number: "06", greek: "Κενοδοξία ↔ Ἀλήθεια", relatedNodeId: "simone-weil",
    ka: { passion: "პატივმოყვარეობა (მუდმივი მოწონების დევნა)", healingVirtue: "სიწრფელე და ფარული სიკეთე", dailyPractice: "გააკეთე ერთი კარგი საქმე ისე, რომ ამის შესახებ არავინ გაიგოს." },
    en: { passion: "Vainglory (Chasing Applause)", healingVirtue: "Sincerity & Hidden Goodness", dailyPractice: "Do one quiet act of kindness that nobody else hears about." } },
  { number: "07", greek: "Γαστριμαργία ↔ Ἐγκράτεια", relatedNodeId: "evagrius",
    ka: { passion: "ზომიერების დაკარგვა (გადაჭარბებული მოხმარება)", healingVirtue: "თავშეკავება და ზომიერება", dailyPractice: "ზომიერება სხეულის სიძულვილი კი არა, თავისუფლებაა — რომ ჩვევები კი არ გმართავდეს, შენ მართავდე მათ." },
    en: { passion: "Excess & Compulsive Consumption", healingVirtue: "Temperance & Inner Freedom", dailyPractice: "Practice gentle restraint so habits serve you rather than rule you." } },
  { number: "08", greek: "Φθόνος ↔ Ἀγάπη", relatedNodeId: "corinthians-13",
    ka: { passion: "შური და შედარება", healingVirtue: "აგაპე — სხვისი სიხარულით გახარება", dailyPractice: "როცა ვინმე წარმატებას მიაღწევს, გულით მიულოცე — შური მაშინვე კარგავს ძალას." },
    en: { passion: "Envy & Comparison", healingVirtue: "Agape — Rejoicing in Another's Good", dailyPractice: "Sincerely celebrate someone else's success today; envy dissolves in gratitude." } },
];

/** 3. Five Historic Pilgrimage & Heritage Routes (Georgia & Abroad) */
export const PILGRIMAGE_ROUTES: PilgrimageRoute[] = [
  { id: "route-kartli", duration: "1–2 დღე", region: "ქართლი და მცხეთა", relatedNodeId: "st-nino",
    ka: { title: "1. ქართლის ფესვების გზა (IV–VI სს.)", stops: ["მცხეთის ჯვარი", "სვეტიცხოველი", "ზედაზენი", "შიომღვიმე", "ბოლნისის სიონი"], story: "სწორედ ამ ხეობებში დაიწყო საქართველოს გაქრისტიანება (წმ. ნინო), უძველესი წარწერა (ბოლნისი, 493 წ.) და ასურელი მამების ბერმონაზვნობა.", highlight: "ერთ მოგზაურობაში ნახულობ IV, V, VI და XI საუკუნეების ცოცხალ ქრონიკას." },
    en: { title: "1. Roots of Kartli Trail (4th–6th c.)", stops: ["Jvari Monastery", "Svetitskhoveli", "Zedazeni", "Shio-Mgvime", "Bolnisi Sioni"], story: "Traces St. Nino's mission, Georgia's oldest dated inscription (493 AD), and the first monasteries of the Assyrian Fathers.", highlight: "Walk through 700 years of living architecture in two days." } },
  { id: "route-kakheti", duration: "2 დღე", region: "კახეთი და გარეჯის უდაბნო", relatedNodeId: "arsen-ikaltoeli",
    ka: { title: "2. ასურელი მამების, უდაბნოსა და ვაზის გზა", stops: ["დავით გარეჯის ლავრა", "ალავერდის საკათედრო ტაძარი", "იყალთოს აკადემია", "ნეკრესი", "ხირსა"], story: "გარეჯის კლდოვანი სიჩუმიდან ალაზნის ველის 1000-წლიან სამონასტრო მარნამდე და იყალთოს აკადემიამდე.", highlight: "უდაბნოს სულიერება, აკადემია და 8000-წლიანი ვაზის კულტურა ერთ მარშრუტზე." },
    en: { title: "2. Desert, Academy & Vine Trail (Kakheti)", stops: ["David Gareja Lavra", "Alaverdi Cathedral", "Ikalto Academy", "Nekresi", "Khirsa"], story: "Connects Gareja's rock-hewn desert stillness with Alaverdi's 1,000-year wine cellar and Ikalto's medieval university.", highlight: "Unites desert contemplation, scholarship, and Georgian viticulture." } },
  { id: "route-golden-age", duration: "2–3 დღე", region: "იმერეთი, რაჭა, სამცხე", relatedNodeId: "petritsi",
    ka: { title: "3. ოქროს ხანის აკადემიებისა და ფრესკების გზა", stops: ["ყინწვისი", "გელათის აკადემია", "ბაგრატი", "ნიკორწმინდა", "ვარძია"], story: "დავით აღმაშენებლისა და თამარ მეფის ეპოქის მწვერვალები — ყინწვისის ცისფერი ფრესკიდან გელათის მოზაიკამდე და ვარძიის კლდის ქალაქამდე.", highlight: "ქართული რენესანსის ფილოსოფია, ფრესკა და ქვაზე კვეთა." },
    en: { title: "3. Golden Age Academies & Frescoes Trail", stops: ["Kintsvisi", "Gelati Academy", "Bagrati", "Nikortsminda", "Vardzia"], story: "Follows King David and Queen Tamar's renaissance from Kintsvisi's ultramarine angel to Gelati's mosaic and Vardzia.", highlight: "Pinnacle of medieval Georgian philosophy, stonework, and murals." } },
  { id: "route-tao", duration: "3 დღე", region: "ისტორიული ტაო-კლარჯეთი", relatedNodeId: "grigol-khandzteli",
    ka: { title: "4. გრიგოლ ხანძთელის ტაო-კლარჯეთის ლავრები", stops: ["ხანძთა", "ოშკი", "იშხანი", "ხახული", "შატბერდი"], story: "IX–X საუკუნეების „ქართული სინა“ — სადაც გადაიწერა ადიშის, ჯრუჭისა და ოშკის ოთხთავები და დაიბადა ქართული ჰიმნოგრაფიის ოქროს ხანა.", highlight: "მთის ხეობებში აშენებული გრანდიოზული ტაძრები და სკრიპტორიუმები." },
    en: { title: "4. Grigol Khandzteli's Tao-Klarjeti Trail", stops: ["Khandzta", "Oshki", "Ishkhani", "Khakhuli", "Shatberdi"], story: "The 9th–10th century monastic renaissance where Georgia's oldest dated Gospels and hymnbooks were created.", highlight: "Monumental mountain cathedrals and scriptoria." } },
  { id: "route-global-georgian", duration: "საერთაშორისო", region: "ათონი · იერუსალიმი · სინა · ბულგარეთი", relatedNodeId: "giorgi-mtatsmindeli",
    ka: { title: "5. ქართული ქრისტიანობის გლობალური ხიდი საზღვარგარეთ", stops: ["ათონის ივერთა მონასტერი (საბერძნეთი)", "პეტრიწონი (ბულგარეთი)", "იერუსალიმის ჯვრის მონასტერი", "სინას მთა (ეგვიპტე)"], story: "ათასი წლის განმავლობაში ქართველი ბერები და ფილოსოფოსები ევროპისა და წმინდა მიწის მთავარ ინტელექტუალურ კერებში ქმნიდნენ მსოფლიო კულტურას.", highlight: "საქართველო როგორც ბიზანტიის, წმინდა მიწისა და ევროპის ცოცხალი ხიდი." },
    en: { title: "5. Global Georgian Monastic Bridge Abroad", stops: ["Iviron (Mount Athos)", "Petritsoni (Bulgaria)", "Monastery of the Cross (Jerusalem)", "Mount Sinai (Egypt)"], story: "For a millennium, Georgian scholars and monks bridged Byzantium, the Holy Land, and Europe.", highlight: "Home of Rustaveli's fresco, the Athonite Bible, and Sinai Khanmeti palimpsests." } },
];

export interface GreatDebateEntry {
  id: string;
  era: string;
  titleKa: string;
  titleEn: string;
  questionKa: string;
  questionEn: string;
  sideAKa: string;
  sideAEn: string;
  argAKa: string;
  argAEn: string;
  nodeAId: string;
  sideBKa: string;
  sideBEn: string;
  argBKa: string;
  argBEn: string;
  nodeBId: string;
  synthesisKa: string;
  synthesisEn: string;
}

export interface ExistentialQuestionEntry {
  id: string;
  num: string;
  questionKa: string;
  questionEn: string;
  bibleRefKa: string;
  bibleRefEn: string;
  bibleVoiceKa: string;
  bibleVoiceEn: string;
  fatherKa: string;
  fatherEn: string;
  fatherVoiceKa: string;
  fatherVoiceEn: string;
  fatherNodeId: string;
  philosopherKa: string;
  philosopherEn: string;
  philosopherVoiceKa: string;
  philosopherVoiceEn: string;
  philosopherNodeId: string;
  georgianKa: string;
  georgianEn: string;
  georgianVoiceKa: string;
  georgianVoiceEn: string;
  georgianNodeId: string;
}

export const GREAT_DEBATES_12: GreatDebateEntry[] = [
  {
    id: "athens-vs-jerusalem",
    era: "I–III სს.",
    titleKa: "ათენი vs იერუსალიმი",
    titleEn: "Athens vs. Jerusalem",
    questionKa: "რა საერთო აქვს ფილოსოფიასა და გამოცხადებას?",
    questionEn: "What does philosophy have to do with revelation?",
    sideAKa: "ტერტულიანე (გამიჯვნა)",
    sideAEn: "Tertullian (Distinction)",
    argAKa: "რწმენა არ საჭიროებს აკადემიურ სისტემებს — გამოცხადება ადამიანურ სპეკულაციებზე მაღლა დგას.",
    argAEn: "Faith does not depend on academic systems; revelation transcends human speculation.",
    nodeAId: "tertullian",
    sideBKa: "კლიმენტი ალექსანდრიელი (ხიდი)",
    sideBEn: "Clement of Alexandria (Bridge)",
    argBKa: "სადაც ჭეშმარიტებაა, იქ ლოგოსია — ბერძნული ფილოსოფია სახარებისთვის მოსამზადებელი სკოლაა.",
    argBEn: "Wherever truth shines, the Logos is present; philosophy prepares the mind for grace.",
    nodeBId: "clement-alexandria",
    synthesisKa: "ქართულმა ტრადიციამ (პეტრიწი, გელათის აკადემია) კლიმენტისა და პავლეს არეოპაგის ხიდი აირჩია: რწმენა და აზროვნება ერთმანეთს აძლიერებს.",
    synthesisEn: "Georgian tradition (Gelati Academy, Petritsi) embraced the bridge: faith and critical reason strengthen one another.",
  },
  {
    id: "plato-vs-aristotle",
    era: "ძვ.წ. IV ს.",
    titleKa: "პლატონი vs არისტოტელე",
    titleEn: "Plato vs. Aristotle",
    questionKa: "სად იწყება ჭეშმარიტების შემეცნება — იდეებში თუ ხილულ სამყაროში?",
    questionEn: "Does knowledge begin with eternal forms or empirical observation?",
    sideAKa: "პლატონი (მზერა ზევით)",
    sideAEn: "Plato (Looking Upward)",
    argAKa: "ხილული ნივთები წარმავალია; ჭეშმარიტი სილამაზე, სამართლიანობა და სიკეთე მარადიულ იდეებშია.",
    argAEn: "Visible things shift and fade; true beauty and justice abide in eternal intelligible forms.",
    nodeAId: "plato",
    sideBKa: "არისტოტელე (მზერა მიწაზე)",
    sideBEn: "Aristotle (Looking Earthward)",
    argBKa: "არსი თავად საგნებშია — შემეცნება დაკვირვებით, გამოცდილებითა და ზუსტი ლოგიკით იწყება.",
    argBEn: "Essence dwells inside concrete reality; knowledge begins with observation and disciplined logic.",
    nodeBId: "aristotle",
    synthesisKa: "რაფაელის „ათენის სკოლაში“ ორივე გვერდიგვერდ მიდის: იდეალის გარეშე მეცნიერება ბრმაა, რეალობის გარეშე კი ფილოსოფია — ცარიელი.",
    synthesisEn: "In Raphael's School of Athens both walk side by side: science needs transcendent ideals, and ideals need grounded reality.",
  },
  {
    id: "faith-vs-reason",
    era: "IV–XIII სს.",
    titleKa: "რწმენა და გონება",
    titleEn: "Faith & Reason",
    questionKa: "ეწინააღმდეგება თუ არა რაციონალური კვლევა რწმენას?",
    questionEn: "Does rational inquiry conflict with spiritual trust?",
    sideAKa: "წმ. ავგუსტინე („მწამს, რათა გავიგო“)",
    sideAEn: "St. Augustine (Believe to Understand)",
    argAKa: "ჯერ ნდობა და გულის გახსნაა საჭირო, რათა გონებამ სიღრმე დაინახოს.",
    argAEn: "Open trust illuminates the horizon so intellect can perceive deeper meaning.",
    nodeAId: "augustine",
    sideBKa: "თომა აქვინელი (ორი წიგნის ჰარმონია)",
    sideBEn: "Thomas Aquinas (Harmony of Two Books)",
    argBKa: "ბუნების კანონებსა და გამოცხადებას ერთი ავტორი ჰყავს — ჭეშმარიტება ჭეშმარიტებას ვერ დაუპირისპირდება.",
    argBEn: "Nature and Scripture share one Author; truth can never contradict truth.",
    nodeBId: "aquinas",
    synthesisKa: "ნდობა აძლევს გონებას მიმართულებას, გონება კი რწმენას ფანატიზმისა და ცრურწმენისგან იცავს.",
    synthesisEn: "Trust gives reason horizon; reason protects faith from superstition.",
  },
  {
    id: "freedom-vs-fate",
    era: "I–VII სს.",
    titleKa: "თავისუფალი ნება vs ბედისწერა",
    titleEn: "Free Will vs. Fate",
    questionKa: "მართავს თუ არა ჩვენს ცხოვრებას გარდაუვალი ბედი?",
    questionEn: "Are human beings bound by cosmic fate or genuinely free?",
    sideAKa: "ანტიკური სტოიციზმი (კოსმოსური აუცილებლობა)",
    sideAEn: "Stoicism (Cosmic Necessity)",
    argAKa: "სამყარო მკაცრ კანონზომიერებას მიჰყვება; ბრძენი მშვიდად იღებს იმას, რისი შეცვლაც არ შეუძლია.",
    argAEn: "The cosmos follows strict necessity; the sage achieves peace by accepting fate.",
    nodeAId: "stoics",
    sideBKa: "მაქსიმე აღმსარებელი (პიროვნული თავისუფლება)",
    sideBEn: "Maximus the Confessor (Personal Freedom)",
    argBKa: "ადამიანი ღვთის ხატია — იძულებული სიყვარული სიყვარული არ არის; ჩვენი არჩევანი რეალურად ცვლის ისტორიას.",
    argBEn: "Coerced love is a contradiction; human freedom is sacred and genuinely shapes history.",
    nodeBId: "maximus",
    synthesisKa: "სტოიკოსთა შინაგანი სიმშვიდე და მაქსიმეს თავისუფლება ერთად ქმნის მწიფე ადამიანს: ვცვლით რასაც შეგვიძლია და არ ვტყდებით რთულ გარემოებებში.",
    synthesisEn: "Combining Stoic steadiness with Maximus's radical freedom creates courageous, uncoerced agency.",
  },
  {
    id: "petritsi-vs-scholasticism",
    era: "XI–XIII სს.",
    titleKa: "გელათის სკოლა vs დასავლური სქოლასტიკა",
    titleEn: "Gelati School vs. Western Scholasticism",
    questionKa: "როგორ ითარგმნება ფილოსოფია მშობლიურ ენაზე?",
    questionEn: "How does philosophy root itself in a living national language?",
    sideAKa: "იოანე პეტრიწი (გელათი)",
    sideAEn: "Ioane Petritsi (Gelati)",
    argAKa: "ნეოპლატონური სიღრმისა და ქართული ფილოსოფიური ტერმინოლოგიის შექმნა („ზეაღსვლა ერთისკენ“).",
    argAEn: "Forged an original Georgian philosophical vocabulary blending Proclus with Christian theology.",
    nodeAId: "petritsi",
    sideBKa: "თომა აქვინელი (პარიზი)",
    sideBEn: "Thomas Aquinas (Paris)",
    argBKa: "არისტოტელეს ლოგიკაზე აგებული სისტემური კითხვა-პასუხის მეთოდი (Summa Theologiae).",
    argBEn: "Built systematic Aristotelian disputation into the medieval university curriculum.",
    nodeBId: "aquinas",
    synthesisKa: "ორივე სკოლა ამტკიცებს, რომ XI–XIII საუკუნეებში საქართველო და ევროპა ერთსა და იმავე მაღალ ინტელექტუალურ სიმაღლეზე ფიქრობდნენ.",
    synthesisEn: "Both academies show Georgia and Western Europe thinking at the same intellectual summit in the 12th–13th centuries.",
  },
  {
    id: "pascal-vs-descartes",
    era: "XVII ს.",
    titleKa: "პასკალის „გულის ლოგიკა“ vs ცივი რაციონალიზმი",
    titleEn: "Pascal's Logic of the Heart vs. Cold Rationalism",
    questionKa: "საკმარისია თუ არა მხოლოდ მათემატიკური გონება ადამიანის გასაგებად?",
    questionEn: "Can pure mathematical calculation capture human existence?",
    sideAKa: "გეომეტრიული რაციონალიზმი",
    sideAEn: "Geometric Rationalism",
    argAKa: "ყველაფერი უნდა დაიყოს მექანიკურ კანონებამდე და უეჭველ მათემატიკურ ფორმულებამდე.",
    argAEn: "All reality should be reduced to clear, mechanical, mathematical certainty.",
    nodeAId: "kant",
    sideBKa: "ბლეზ პასკალი („აზრები“)",
    sideBEn: "Blaise Pascal (Pensées)",
    argBKa: "„გულს აქვს თავისი არგუმენტები, რომლებსაც გონება არ იცნობს“ — სიყვარული, სინდისი და მშვენიერება ფორმულაზე ღრმაა.",
    argBEn: "'The heart has its reasons which reason knows nothing of'—love and conscience exceed formulas.",
    nodeBId: "pascal",
    synthesisKa: "პასკალი თავად იყო გენიალური მათემატიკოსი და გამომთვლელი მანქანის შემქმნელი — მან გვასწავლა, სად მთავრდება კალკულაცია და სად იწყება სიბრძნე.",
    synthesisEn: "As a mathematical genius himself, Pascal showed where calculation ends and wisdom begins.",
  },
  {
    id: "dostoevsky-vs-nietzsche",
    era: "XIX ს.",
    titleKa: "დოსტოევსკი vs ნიცშე",
    titleEn: "Dostoevsky vs. Nietzsche",
    questionKa: "რა არის ნამდვილი ძალა — ძალაუფლების ნება თუ თანაგრძნობა?",
    questionEn: "What is true strength—will to power or self-giving compassion?",
    sideAKa: "ფრიდრიხ ნიცშე (ძალაუფლების ნება)",
    sideAEn: "Friedrich Nietzsche (Will to Power)",
    argAKa: "სიბრალული ასუსტებს ადამიანს; ძლიერმა თავად უნდა შექმნას საკუთარი ღირებულებები.",
    argAEn: "Pity weakens vitality; the strong must forge their own values beyond inherited morals.",
    nodeAId: "nietzsche",
    sideBKa: "თედორე დოსტოევსკი (თანაგრძნობის ძალა)",
    sideBEn: "Fyodor Dostoevsky (Strength of Compassion)",
    argBKa: "თუ ყველაფერი ნებადართულია, ძლიერი ანადგურებს საკუთარ სულს; „სილამაზე და სიყვარული გადაარჩენს სამყაროს“.",
    argBEn: "Without love, self-deification devours the soul; active compassion alone heals humanity.",
    nodeBId: "dostoevsky",
    synthesisKa: "XX საუკუნის ტოტალიტარიზმებმა ნიცშეს გაფრთხილებაც გამოაჩინა და დოსტოევსკის წინასწარმეტყველებაც დაადასტურა: სიყვარულის გარეშე ძალა ნგრევად იქცევა.",
    synthesisEn: "The 20th century confirmed Dostoevsky's insight: power severed from compassion turns destructive.",
  },
  {
    id: "palamas-vs-rationalism",
    era: "XIV ს.",
    titleKa: "ისიქაზმი (გამოცდილება) vs წმინდა სილოგიზმი",
    titleEn: "Hesychasm (Lived Experience) vs. Pure Syllogism",
    questionKa: "შეიძლება თუ არა სიმართლის გამოცდა შინაგანი სიჩუმით?",
    questionEn: "Can ultimate reality be encountered directly in inner stillness?",
    sideAKa: "მშრალი სილოგიზმი",
    sideAEn: "Abstract Rationalism",
    argAKa: "ღმერთზე საუბარი მხოლოდ ლოგიკური დასკვნებითა და აბსტრაქტული მსჯელობითაა შესაძლებელი.",
    argAEn: "Knowledge of God can only be inferred indirectly through abstract syllogisms.",
    nodeAId: "aristotle",
    sideBKa: "წმ. გრიგოლ პალამა (თაბორის ნათელი)",
    sideBEn: "St. Gregory Palamas (Tabor Light)",
    argBKa: "ადამიანს შეუძლია არა მხოლოდ იფიქროს ღმერთზე, არამედ მთელი არსებით განიცადოს მისი მადლი და სინათლე.",
    argBEn: "Humanity can directly experience divine grace and light in stillness of heart.",
    nodeBId: "palamas",
    synthesisKa: "ლოგიკა სასარგებლოა, მაგრამ მუსიკის ახსნა ვერ ცვლის მის მოსმენას — სულიერი გამოცდილება რეალურია.",
    synthesisEn: "Analysis explains the sheet music, but lived stillness lets the heart hear the symphony.",
  },
  {
    id: "science-vs-materialism",
    era: "XVII–XX სს.",
    titleKa: "მეცნიერება vs მატერიალიზმი",
    titleEn: "Science vs. Reductionist Materialism",
    questionKa: "გამორიცხავს თუ არა ფიზიკა და ასტრონომია სამყაროს საზრისს?",
    questionEn: "Does modern physics exclude cosmic meaning?",
    sideAKa: "რედუქციონისტული მატერიალიზმი",
    sideAEn: "Reductionist Materialism",
    argAKa: "არსებობს მხოლოდ მატერია და შემთხვევითი პროცესები; აზრი მხოლოდ ილუზიაა.",
    argAEn: "Only blind matter and chance exist; meaning is merely an evolutionary illusion.",
    nodeAId: "nietzsche",
    sideBKa: "კეპლერი, ფარადეი და ჟორჟ ლემეტრი",
    sideBEn: "Kepler, Faraday & Georges Lemaître",
    argBKa: "სამყაროს მათემატიკური სილამაზე და დიდი აფეთქების თეორია გვაოცებს იმით, რომ კოსმოსი გონებისთვის გასაგებია.",
    argBEn: "The universe's mathematical elegance and intelligibility evoke wonder rather than nihilism.",
    nodeBId: "kepler",
    synthesisKa: "მეცნიერება პასუხობს კითხვას „როგორ მუშაობს სამყარო?“, ხოლო ფილოსოფია და რწმენა — „რატომ არსებობს და როგორ ვიცხოვროთ?“",
    synthesisEn: "Science explains how the cosmos works; philosophy and faith ask why it exists and how we ought to live.",
  },
  {
    id: "custom-vs-hospitality",
    era: "XIX ს. · საქართველო",
    titleKa: "შურისძიების ადათი vs სტუმართმოყვარეობა",
    titleEn: "Blood-Feud Custom vs. Gospel Hospitality",
    questionKa: "რა დგას უფრო მაღლა — თემის ბრაზი თუ ადამიანის ღირსება?",
    questionEn: "What stands higher—tribal vengeance or human dignity?",
    sideAKa: "შურისძიების წრე",
    sideAEn: "Cycle of Vengeance",
    argAKa: "ტომობრივი პრინციპი: მტერი მუდამ მტერია და წყენას წყენით უნდა უპასუხო.",
    argAEn: "Tribal rule: an enemy remains an enemy, and every wound demands retaliation.",
    nodeAId: "vazha-pshavela",
    sideBKa: "ვაჟა-ფშაველა („სტუმარ-მასპინძელი“)",
    sideBEn: "Vazha-Pshavela (Host and Guest)",
    argBKa: "„დღეს სტუმარია ეგ ჩემი“ — მტერშიც კი ადამიანის დანახვა და პატივისცემა შლის სიძულვილის ჯაჭვს.",
    argBEn: "Honoring the humanity of even an enemy breaks the endless chain of hatred.",
    nodeBId: "matthew-sermon",
    synthesisKa: "ვაჟამ მთის ქართულ კულტურაში და სახარებაში ერთი და იგივე მწვერვალი დაინახა: სინდისი ბრბოს აგრესიაზე მაღლა დგას.",
    synthesisEn: "Vazha united Georgian mountain honor with the Sermon on the Mount: conscience stands above mob hatred.",
  },
  {
    id: "tyranny-vs-conscience",
    era: "XX ს.",
    titleKa: "ტოტალიტარული ძალაუფლება vs თავისუფალი სინდისი",
    titleEn: "Totalitarian Power vs. Free Conscience",
    questionKa: "როდის არის დაუმორჩილებლობა უმაღლესი ზნეობრივი მოვალეობა?",
    questionEn: "When does moral courage require saying 'No' to tyranny?",
    sideAKa: "ბრმა მორჩილება („ბოროტების ბანალურობა“)",
    sideAEn: "Blind Conformity (Banality of Evil)",
    argAKa: "ჰანა არენდტმა აჩვენა, რომ უდიდეს ბოროტებას ხშირად „უბრალო შემსრულებლები“ ჩადიან, რომლებმაც ფიქრი შეწყვიტეს.",
    argAEn: "Hannah Arendt showed that atrocities are often committed by ordinary conformists who stop thinking.",
    nodeAId: "arendt",
    sideBKa: "დიტრიხ ბონჰოფერი და წმ. გრიგოლ ფერაძე",
    sideBEn: "Dietrich Bonhoeffer & St. Grigol Peradze",
    argBKa: "როცა უსამართლობა ადამიანებს ანადგურებს, დუმილი თანამონაწილეობაა — სინდისი მოქმედებას მოითხოვს.",
    argBEn: "When tyranny crushes the innocent, silence is complicity; conscience demands courageous love.",
    nodeBId: "bonhoeffer",
    synthesisKa: "თავისუფალი საზოგადოება დგას ადამიანებზე, რომლებსაც ჰყოფნით გამბედაობა, სიმართლე მაშინაც თქვან, როცა ეს ძვირი უჯდებათ.",
    synthesisEn: "Free societies endure because courageous people speak and live the truth even at personal cost.",
  },
  {
    id: "algorithm-vs-person",
    era: "XXI ს. · AI ეპოქა",
    titleKa: "ალგორითმი vs ცოცხალი პიროვნება",
    titleEn: "Algorithm vs. Living Personhood",
    questionKa: "შეუძლია თუ არა მანქანას შეცვალოს ადამიანური სინდისი და პასუხისმგებლობა?",
    questionEn: "Can computation replace human conscience and moral presence?",
    sideAKa: "ალან ტურინგი (გამოთვლითი ინტელექტი)",
    sideAEn: "Alan Turing (Computational Intelligence)",
    argAKa: "მანქანებს შეუძლიათ ამოცანების გადაჭრა, ენის გენერაცია და ადამიანური შესაძლებლობების უზარმაზარი გაფართოება.",
    argAEn: "Machines can solve problems, process language, and amplify human capability enormously.",
    nodeAId: "turing",
    sideBKa: "მერაბ მამარდაშვილი და ემანუელ ლევინასი",
    sideBEn: "Merab Mamardashvili & Emmanuel Levinas",
    argBKa: "ცნობიერება „მზა პროდუქტი“ არ არის — იგი ყოველწამიერი პიროვნული ძალისხმევა და სხვა ადამიანის სახის წინაშე პასუხისმგებლობაა.",
    argBEn: "Consciousness is never mechanical output—it is living moral effort and responsibility before another's face.",
    nodeBId: "mamardashvili",
    synthesisKa: "AI ბრწყინვალე ინსტრუმენტია, მაგრამ სიყვარული, პატიება, სინდისი და თავისუფალი არჩევანი მხოლოდ ცოცხალ პიროვნებას შეუძლია.",
    synthesisEn: "AI is an extraordinary tool, yet love, forgiveness, conscience, and moral presence belong uniquely to living persons.",
  },
];

type CompactQuestionRow = [
  string, // id
  string, // num
  string, // questionKa
  string, // questionEn
  string, // bibleRefKa
  string, // bibleRefEn
  string, // bibleVoiceKa
  string, // bibleVoiceEn
  string, // fatherKa
  string, // fatherEn
  string, // fatherVoiceKa
  string, // fatherVoiceEn
  string, // fatherNodeId
  string, // philosopherKa
  string, // philosopherEn
  string, // philosopherVoiceKa
  string, // philosopherVoiceEn
  string, // philosopherNodeId
  string, // georgianKa
  string, // georgianEn
  string, // georgianVoiceKa
  string, // georgianVoiceEn
  string // georgianNodeId
];

const RAW_QUESTIONS_20: CompactQuestionRow[] = [
  ["q-suffering", "01", "რატომ არსებობს ტანჯვა და უსამართლობა?", "Why does suffering exist?", "იობი 38 · იოანე 11:35", "Job 38 · John 11:35", "ბიბლია არ იძლევა ცივ ფორმულას — „იესო ატირდა“: ღმერთი ადამიანის ტკივილს თავად იზიარებს.", "Scripture offers solidarity rather than cold theory: 'Jesus wept' beside human grief.", "წმ. ბასილი დიდი", "St. Basil the Great", "ბოროტება არსება არ არის, არამედ სიკეთის ნაკლებობაა; პასუხი მასზე — მოწყალება და საავადმყოფოს აშენებაა.", "Evil is not a substance but the absence of good; our answer is active mercy.", "basil-great", "თედორე დოსტოევსკი", "Fyodor Dostoevsky", "თავისუფლების გარეშე სიყვარული შეუძლებელია; ტკივილის დაძლევა კი სხვაზე ზრუნვით იწყება.", "Love requires real freedom; healing begins with concrete care for others.", "dostoevsky", "შოთა რუსთაველი", "Shota Rustaveli", "„ბოროტსა სძლია კეთილმან, არსება მისი გრძელია“ — ბოროტება წარმავალია.", "'Good has conquered evil; its essence is enduring.'", "rustaveli"],
  ["q-conscience", "02", "რა არის სინდისი?", "What is conscience?", "რომ. 2:15", "Romans 2:15", "ადამიანის გულში ჩაწერილი შინაგანი კანონი, რომელიც მარტოობაშიც სიმართლეს გვეუბნება.", "The inner moral compass inscribed on the human heart.", "წმ. იოანე ოქროპირი", "St. John Chrysostom", "სინდისი უსასყიდლო და მოუსყიდავი მსაჯულია, რომელსაც ვერ მოატყუებ.", "Conscience is an incorruptible inner witness no flattery can silence.", "chrysostom", "იმანუელ კანტი", "Immanuel Kant", "ვარსკვლავებიანი ცა ჩემ ზემოთ და მორალური კანონი ჩემ შიგნით.", "The starry heavens above me and the moral law within me.", "kant", "მერაბ მამარდაშვილი", "Merab Mamardashvili", "სინდისი არის უნარი, გაბედო და საკუთარი თვალით დაინახო სიმართლე, თუნდაც მარტო დარჩე.", "The courage to see truth with your own eyes even when standing alone.", "mamardashvili"],
  ["q-freedom", "03", "რა არის ნამდვილი თავისუფლება?", "What is true freedom?", "იოანე 8:32 · გალ. 5:13", "John 8:32 · Gal 5:13", "„ჭეშმარიტებამან განგათავისუფლნეს“ — თავისუფლება სიყვარულით მსახურებისთვის.", "Truth frees us from illusion so we can love freely.", "მაქსიმე აღმსარებელი", "Maximus the Confessor", "უმაღლესი თავისუფლება არჩევანის ჭოჭმანი კი არა, სიკეთის სიხარულით ქმნაა.", "Highest freedom is not anxious hesitation, but effortless joy in doing good.", "maximus", "სორენ კირკეგორი", "Søren Kierkegaard", "თავისუფლება იწყება მაშინ, როცა საკუთარ არჩევანზე სრულ პასუხისმგებლობას იღებ.", "Freedom begins when you take full personal responsibility for your choices.", "kierkegaard", "წმ. ილია მართალი", "St. Ilia Chavchavadze", "„ჩვენი თავი ჩვენადვე გვეყუდნეს“ — თავისუფლება საკუთარ პასუხისმგებლობაზე დგას.", "Self-determination stands on civic and moral responsibility.", "ilia-chavchavadze"],
  ["q-love", "04", "როგორ გავარჩიოთ ნამდვილი სიყვარული ეგოიზმისგან?", "How do we distinguish real love from ego?", "1 კორ. 13:4–7", "1 Cor 13:4–7", "სიყვარული სულგრძელია, კეთილია, არ შურს და „არა ეძიებს თავისასა“.", "Love is patient, kind, does not envy, and does not insist on its own way.", "წმ. ავგუსტინე", "St. Augustine", "სიყვარული არის სურვილი, რომ სხვა ადამიანი არსებობდეს და ბედნიერი იყოს.", "Love is willing that the other person flourish for their own sake.", "augustine", "სიმონა ვეილი", "Simone Weil", "სიყვარული იწყება წმინდა, უანგარო ყურადღებით სხვა ადამიანისადმი.", "Pure, unselfish attention is the rarest and purest form of generosity.", "simone-weil", "შოთა რუსთაველი", "Shota Rustaveli", "„სიყვარული აღგვამაღლებს“ — ნამდვილი მიჯნურობა ადამიანს აკეთილშობილებს.", "'Love elevates us'—true love ennobles character and courage.", "rustaveli"],
  ["q-science-faith", "05", "შეიძლება თუ არა ერთდროულად იყო მეცნიერი და მორწმუნე?", "Can science and faith live in harmony?", "ფსალმ. 18:1 · რომ. 1:20", "Ps 19:1 · Rom 1:20", "„ცანი უთხრობენ დიდებასა ღმრთისასა“ — ბუნების შესწავლა გაოცებას შობს.", "The heavens declare order and beauty—inviting joyful inquiry.", "წმ. გრიგოლ ნოსელი", "St. Gregory of Nyssa", "ბუნების კანონებისა და მედიცინის კვლევა ღვთის სიბრძნის ამოკითხვაა.", "Studying nature and anatomy reads the wisdom woven into creation.", "gregory-nyssa", "იოჰანეს კეპლერი", "Johannes Kepler", "მეცნიერება არის „შემოქმედის აზრების შემდეგ ფიქრი“ მათემატიკური სიზუსტით.", "Science is 'thinking God's thoughts after Him' with mathematical precision.", "kepler", "წმ. გაბრიელ ქიქოძე", "St. Gabriel Kikodze", "ჭეშმარიტი მეცნიერება და ჭეშმარიტი რწმენა ერთი სიმართლის ორი მხარეა.", "True science and true faith never contradict; both spring from one truth.", "ilia-chavchavadze"],
  ["q-beauty", "06", "რა როლი აქვს სილამაზესა და ხელოვნებას?", "Why do beauty and art matter?", "ფსალმ. 103 · გამ. 31", "Ps 104 · Exod 31", "სამყარო არა მხოლოდ „სასარგებლო“, არამედ „ფრიად კეთილ“ (მშვენიერ) არის შექმნილი.", "Creation is declared not merely useful, but 'very good'—radiant with beauty.", "წმ. იოანე დამასკელი", "St. John of Damascus", "მატერია და ხელოვნება წმინდაა — სილამაზე უხილავისკენ გაღებული ფანჯარაა.", "Matter and art are honored—beauty is a window opening toward eternity.", "john-damascus", "იოჰან სებასტიან ბახი", "J. S. Bach", "ყოველი ნოტი და პოლიფონია მადლიერებაა („Soli Deo Gloria“).", "Every fugue and harmony is crafted in gratitude (Soli Deo Gloria).", "bach", "ანდრეი ტარკოვსკი / ქართული გალობა", "Tarkovsky & Georgian Polyphony", "ხელოვნება სულს სიმშვიდისა და სიმართლის მისაღებად ამზადებს.", "Great art prepares the human soul to recognize truth and grace.", "tarkovsky"],
  ["q-loneliness", "07", "როგორ დავძლიოთ მარტოობა?", "How do we overcome loneliness?", "დაბ. 2:18 · ეკლ. 4:9", "Gen 2:18 · Eccl 4:9", "„არა კეთილ არს ყოფად კაცისა მარტოსა“ — ორი ერთზე უმჯობესია.", "'It is not good for a human to be alone'—we are made for fellowship.", "წმ. ბასილი დიდი", "St. Basil the Great", "თუ მარტო ხარ, ვის დაბან ფეხებს? სიყვარული ურთიერთობაში იბადება.", "If you live alone, whose feet will you wash? Love lives in community.", "basil-great", "ემანუელ ლევინასი", "Emmanuel Levinas", "მე ვიწყები მაშინ, როცა სხვა ადამიანის სახესა და საჭიროებას ვამჩნევ.", "My true self awakens when I respond to the face of another person.", "levinas", "შოთა რუსთაველი", "Shota Rustaveli", "„ვინ მოყვარესა არ ეძებს, იგი თავისა მტერია“ — მეგობრობა სიცოცხლის ღერძია.", "'Who does not seek a friend is his own enemy.'", "rustaveli"],
  ["q-death-hope", "08", "როგორ შევხედოთ სიკვდილს შიშის გარეშე?", "How can we face mortality without fear?", "1 კორ. 15 · ფსალმ. 22", "1 Cor 15 · Ps 23", "„სადა არს, სიკუდილო, წერტელი შენი?“ — სიყვარული სიკვდილზე ძლიერია.", "Love and resurrection speak a stronger word than the grave.", "წმ. ათანასე ალექსანდრიელი", "St. Athanasius", "აღდგომის შემდეგ სიკვდილი დამარცხებული ტირანია, რომელსაც ძალა წართმეული აქვს.", "After Pascha, death is a defeated tyrant stripped of its terror.", "athanasius", "სოკრატე", "Socrates", "ფილოსოფია გვასწავლის სიმართლის ერთგულებას, რის წინაშეც სიკვდილის შიში პატარავდება.", "Steadfast devotion to truth frees the soul from the fear of death.", "socrates", "დავით გურამიშვილი / ვაჟა", "Georgian Poetic Tradition", "სახელი, სიკეთე და სიყვარული სიკვდილზე მაღლა დგას.", "Goodness, truth, and love outlast every mortal boundary.", "vazha-pshavela"],
  ["q-forgiveness", "09", "რატომ არის პატიება ასე რთული — და აუცილებელი?", "Why is forgiveness so hard yet essential?", "მათე 18:22 · ლუკა 15", "Matt 18:22 · Luke 15", "„სამოცდაათჯერ შვიდჯერ“ — პატიება წყვეტს შურისძიების დაუსრულებელ ჯაჭვს.", "Forgiveness breaks the endless chain of retaliation.", "წმ. ისააკ ასური", "St. Isaac the Syrian", "გული, რომელიც ბოღმას ინახავს, პირველ რიგში საკუთარ თავს წვავს.", "A heart clinging to resentment wounds itself first.", "isaac-syrian", "ჰანა არენდტი", "Hannah Arendt", "პატიება პოლიტიკური და ადამიანური სასწაულია — ის გვათავისუფლებს წარსულის შეუქცევადობისგან.", "Forgiveness is the only power that frees us from the irreversibility of the past.", "arendt", "წმ. გრიგოლ ფერაძე", "St. Grigol Peradze", "შერიგება და მსხვერპლი სიყვარულის უმაღლესი გამარჯვებაა სიძულვილზე.", "Reconciliation and sacrifice conquer hatred at its root.", "grigol-peradze"],
  ["q-truth-noise", "10", "როგორ ვიპოვოთ სიმართლე პროპაგანდისა და ხმაურის ეპოქაში?", "How do we find truth amid propaganda and noise?", "იგავ. 18:17 · 1 თეს. 5:21", "Prov 18:17 · 1 Thess 5:21", "„ყოველივე გამოიცადეთ და კეთილი შეიწყნარეთ“ — მოუსმინე ორივე მხარეს.", "'Test everything; hold fast to what is good'—hear both sides before judging.", "წმ. ეფრემ მცირე", "St. Ephrem Mtsire", "ზუსტი წყარო, გადამოწმება და ინტელექტუალური პატიოსნება ჭეშმარიტების გარანტიაა.", "Careful source verification and intellectual honesty guard truth.", "ephrem-mtsire", "ჟან ბოდრიარი", "Jean Baudrillard", "სიმულაკრების ეპოქაში გამოსახულება რეალობას ანაცვლებს — იყავი კრიტიკულად ფხიზელი.", "In an age of simulacra, stay alert to the gap between spectacle and reality.", "baudrillard", "მერაბ მამარდაშვილი", "Merab Mamardashvili", "აზროვნება იწყება მაშინ, როცა მზა კლიშეებს უარს ეუბნები და თავად ფიქრობ.", "Thinking begins the instant you reject prefabricated slogans.", "mamardashvili"],
  ["q-work-vocation", "11", "რა აზრი აქვს ყოველდღიურ შრომას?", "What gives everyday work meaning?", "კოლ. 3:23 · დაბ. 2:15", "Col 3:23 · Gen 2:15", "„ყოველსავე, რასაც იქმოდეთ, სულით და გულით ჰქმენით“ — შრომა მზრუნველობაა.", "Do every ordinary craft wholeheartedly as care for the world.", "წმ. ბენედიქტე / ბასილი", "Monastic Ora et Labora", "ლოცვა და შრომა ერთი მთლიანია — ხელობა სულს აწონასწორებს.", "Prayer and craft belong together—honest work grounds the soul.", "basil-great", "მაქს ვებერი / ტოლკინი", "J. R. R. Tolkien", "ადამიანი „თანაშემოქმედია“ — ყოველი პატიოსანი ქმნილება სამყაროს ამდიდრებს.", "Human beings are 'sub-creators'—every honest craft enriches the world.", "tolkien", "სულხან-საბა ორბელიანი", "Sulkhan-Saba Orbeliani", "უქმობა სულს ასუსტებს; ცოდნით გამდიდრებული შრომა კი ქვეყანას აშენებს.", "Informed, disciplined labor builds both character and nation.", "sulkhan-saba"],
  ["q-time-hurry", "12", "როგორ ვიცხოვროთ სიჩქარისა და გადაწვის გარეშე?", "How do we live without burnout and hurry?", "ეკლ. 3:1 · ფსალმ. 45:10", "Eccl 3:1 · Ps 46:10", "„ყოველსავე აქუს ჟამი თჳსი“ — შეჩერება (შაბათი) თავისუფლების ნაწილია.", "Rest and sabbath rhythm belong to human dignity.", "წმ. იოანე კიბისაღმწერელი", "St. John Climacus", "სულიერი ზრდა ნაბიჯ-ნაბიჯ, მოთმინებით ხდება და არა შფოთიანი აჩქარებით.", "Growth unfolds step by step in patience, never in frantic haste.", "john-climacus", "მარტინ ჰაიდეგერი", "Martin Heidegger", "ტექნიკური აჩქარების მიღმა საჭიროა „მშვიდი მიღება“ (Gelassenheit) და აწმყოში ყოფნა.", "Beyond technological hurry, we need meditative composure (Gelassenheit).", "heidegger", "წმ. გრიგოლ ხანძთელი", "Georgian Monastic Rhythm", "სიმშვიდე და შრომის რიტმი საუკუნეების განმავლობაში ინახავდა ქართულ კულტურას.", "Balanced rhythm of stillness and craft sustained Georgia for centuries.", "giorgi-mtatsmindeli"],
  ["q-wealth", "13", "როგორია ჯანსაღი დამოკიდებულება სიმდიდრისადმი?", "What is a healthy relationship with wealth?", "ლუკა 12:15 · 1 ტიმ. 6:10", "Luke 12:15 · 1 Tim 6:10", "ადამიანის სიცოცხლე ქონების სიჭარბეზე არ არის დამოკიდებული — რესურსი მსახურებისთვისაა.", "Life does not consist in abundance of possessions; wealth is for generosity.", "კლიმენტი ალექსანდრიელი", "Clement of Alexandria", "პრობლემა თავად ფული კი არა, მასზე მონური მიჯაჭვულობაა; გაეცი სიხარულით.", "The issue is not wealth itself, but enslavement to it; share generously.", "clement-alexandria", "არისტოტელე", "Aristotle", "სიმდიდრე მიზანი კი არა, მხოლოდ საშუალებაა კეთილი და ღირსეული ცხოვრებისთვის.", "Wealth is never the ultimate goal—only a tool for a noble life.", "aristotle", "წმ. ექვთიმე თაყაიშვილი", "St. Ekvtime Takaishvili", "მილიონების მცველი თავად უბრალოდ ცხოვრობდა, რადგან ქვეყნის განძი პირადზე მაღლა დააყენა.", "Guarded priceless national treasures while living in voluntary simplicity.", "ekvtime-takaishvili"],
  ["q-power-service", "14", "რა განასხვავებს ლიდერს ტირანისგან?", "What distinguishes a true leader from a tyrant?", "მარკ. 10:43–45 · ფილ. 2:7", "Mark 10:43–45 · Phil 2:7", "„ვისაც სურს პირველი იყოს, ყველას მსახური გახდეს“.", "'Whoever wishes to be first must become servant of all.'", "წმ. გრიგოლ ღვთისმეტყველი", "St. Gregory of Nazianzus", "ძალაუფლება გამოცდაა — იგი აჩენს, რამდენად თავმდაბალია ადამიანის გული.", "Authority tests the heart—revealing humility or hidden pride.", "gregory-nazianzus", "მარკუს ავრელიუსი", "Marcus Aurelius", "იმპერატორი, რომელიც ყოველ ღამე საკუთარ თავს სინდისის ანგარიშს სთხოვდა.", "An emperor who examined his own conscience every night in humility.", "marcus-aurelius", "წმ. დავით აღმაშენებელი", "King St. David IV", "უძლიერესმა მეფემ „გალობანი სინანულისანი“ დაწერა და გელათის კარიბჭეში დაიმარხა.", "Georgia's greatest king wrote penitential hymns and asked to be buried at Gelati's threshold.", "david-builder"],
  ["q-doubt", "15", "არის თუ არა ეჭვი და კითხვები სირცხვილი?", "Are honest doubt and questions shameful?", "იოანე 20:27 · ფსალმ. 72", "John 20:27 · Ps 73", "იესო ეჭვიან თომას კი არ სჯის, არამედ ნაზად უწვდის ხელებს; იობი და დავითი ღიად სვამენ კითხვებს.", "Jesus meets Thomas's honest doubt with open hands, never shame.", "წმ. ავგუსტინე", "St. Augustine", "ეჭვი, რომელიც სიმართლეს ეძებს, გულგრილობაზე ბევრად ახლოსაა ღმერთთან.", "Doubt that sincerely seeks truth is far closer to God than apathy.", "augustine", "ბლეზ პასკალი", "Blaise Pascal", "არსებობს ორი ტიპის ბრძენი: ისინი, ვინც იპოვეს და ისინი, ვინც მთელი გულით ეძებენ.", "Only two kinds of people are reasonable: those who have found and those who seek with all their heart.", "pascal", "იოანე პეტრიწი", "Ioane Petritsi", "სწორი კითხვის დასმა უკვე სიბრძნის ნახევარია.", "Asking a precise, honest question is already halfway to wisdom.", "petritsi"],
  ["q-silence", "16", "რატომ გვჭირდება სიჩუმე ციფრულ ეპოქაში?", "Why do we need silence in the digital age?", "3 მეფ. 19:12 · მათე 6:6", "1 Kgs 19:12 · Matt 6:6", "ღმერთი ქარიშხალში კი არა, „ნაზ ნიავში“ მოდის.", "God speaks not in the loud hurricane, but in the gentle whisper.", "წმ. გრიგოლ პალამა", "St. Gregory Palamas", "ისიქია — გულის სიჩუმე — ადამიანს გაფანტული ყურადღების შეკრებას ასწავლის.", "Hesychia gathers scattered attention back into peaceful presence.", "palamas", "არვო პიარტი", "Arvo Pärt", "სიჩუმე სიცარიელე არ არის — სწორედ სიჩუმიდან იბადება ყველაზე სუფთა მუსიკა.", "Silence is not emptiness—it is the cradle from which pure music is born.", "arvo-part", "წმ. ანტონი / დავითგარეჯი", "Gareji Desert Tradition", "ქართული უდაბნოს მონასტრები საუკუნეების განმავლობაში იყვნენ სიჩუმისა და შემოქმედების სკოლა.", "Georgia's desert lavras were sanctuaries of stillness and illuminated art.", "ephrem-syrian"],
  ["q-ecology", "17", "რა არის ჩვენი პასუხისმგებლობა ბუნების წინაშე?", "What is our responsibility toward nature?", "დაბ. 2:15 · ფსალმ. 103", "Gen 2:15 · Ps 104", "ადამიანი ედემის „დასამუშავებლად და დასაცავად“ დადგინდა — მებაღედ და არა დამანგრევლად.", "Humanity is placed in creation to tend and guard it—as stewards, not exploiters.", "წმ. ისააკ ასური", "St. Isaac the Syrian", "მოწყალე გული თანაუგრძნობს ფრინველებს, ცხოველებსა და ყოველ ქმნილებას.", "A merciful heart burns with tenderness for birds, animals, and all creation.", "isaac-syrian", "ჰილდეგარდ ბინგენელი", "Hildegard of Bingen", "„ვირიდიტას“ — სამყაროს მწვანე სასიცოცხლო ძალა ღვთის მადლის ანარეკლია.", "'Viriditas'—the greening vitality of nature mirrors divine grace.", "hildegard", "ვაჟა-ფშაველა", "Vazha-Pshavela", "მთები, ტყეები, ხმელი წიფელი და ია ცოცხალი სამყაროს მოძმეები არიან.", "Mountains, forests, and wildflowers are living kin deserving reverence.", "vazha-pshavela"],
  ["q-hospitality", "18", "რატომ არის უცხოს მიღება წმინდა სათნოება?", "Why is hospitality to the stranger sacred?", "ებრ. 13:2 · მათე 25:35", "Heb 13:2 · Matt 25:35", "„სტუმართმოყუარეობასა ნუ დაივიწყებთ“ — უცხოს მიღებით ზოგმა ანგელოზებს უმასპინძლა.", "'Do not neglect hospitality to strangers'—welcoming the outsider welcomes grace.", "წმ. იოანე ოქროპირი", "St. John Chrysostom", "სადაც ღარიბისა და სტუმრისთვის გაშლილია სუფრა, იქ ქრისტეა სტუმარი.", "Wherever a table welcomes the stranger and poor, Christ Himself is guest.", "chrysostom", "პოლ რიკერი", "Paul Ricœur", "„ლინგვისტური და კულტურული სტუმართმოყვარეობა“ სხვისი სამყაროს პატივისცემით გაგებაა.", "True hospitality welcomes the other's language and story with respect.", "ricoeur", "ქართული ტრადიცია („სტუმარი ღვთისაა“)", "Georgian Proverb ('A Guest Is From God')", "ქართული სუფრა და „სტუმარი ღვთისაა“ სახარებისეული ფილოქსენიის ცოცხალი ხორცშესხმაა.", "Georgia's 'A guest is from God' embodies Gospel philoxenia in daily life.", "vazha-pshavela"],
  ["q-hope-crisis", "19", "საიდან მოდის იმედი ყველაზე მძიმე კრიზისში?", "Where does hope come from in deep crisis?", "რომ. 5:3–5 · აბაკ. 3:17", "Rom 5:3–5 · Hab 3:17", "„სასოებამან არა არცხჳნის“ — იმედი ოპტიმიზმზე ღრმაა, რადგან სიმართლეზე დგას.", "Hope is deeper than optimism—it stands firm even in dark winters.", "წმ. ეფრემ ასური", "St. Ephrem the Syrian", "ქარიშხალშიაც კი, ვინც ნდობას ინარჩუნებს, სხვებისთვის შუქურად იქცევა.", "One who holds steady in storms becomes a lighthouse for others.", "ephrem-syrian", "მარტინ ლუთერ კინგი", "Martin Luther King Jr.", "„მორალური სამყაროს რკალი გრძელია, მაგრამ იგი სამართლიანობისკენ იხრება“.", "'The arc of the moral universe is long, but it bends toward justice.'", "mlk", "წმ. ამბროსი ხელაია", "St. Ambrosi Khelaia", "ტოტალიტარულ წყვდიადშიც კი სულის თავისუფლება და სამშობლოს იმედი შეურყეველია.", "Even under totalitarian darkness, spiritual freedom keeps hope alive.", "grigol-peradze"],
  ["q-human-ai", "20", "რა გვხდის შეუცვლელ ადამიანად AI-ის ეპოქაში?", "What makes humans irreplaceable in the AI era?", "დაბ. 1:27 · ფსალმ. 8:5", "Gen 1:27 · Ps 8:5", "ადამიანი „ხატება და მსგავსებაა“ — მისი ღირსება პროდუქტიულობით არ იზომება.", "Human dignity is intrinsic—never reducible to productivity or data.", "წმ. გრიგოლ ნოსელი", "St. Gregory of Nyssa", "ადამიანის უნიკალურობა მისი უსასრულო თავისუფლება, თანაგრძნობა და სიყვარულის უნარია.", "Human uniqueness lies in limitless freedom, empathy, and capacity to love.", "gregory-nyssa", "ალან ტურინგი და ჰანა არენდტი", "Turing & Arendt", "ალგორითმი ითვლის წარსულ მონაცემებს; ადამიანი კი სინდისითა და სიყვარულით ქმნის სრულიად ახალ დასაწყისს.", "Algorithms extrapolate past data; humans initiate genuinely new moral beginnings.", "arendt", "მერაბ მამარდაშვილი", "Merab Mamardashvili", "ადამიანი იბადება მეორედ — ყოველ ჯერზე, როცა თავისუფალ, პასუხისმგებლიან აზრსა და საქმეს სჩადის.", "A human being is born anew each time they perform a free act of conscience.", "mamardashvili"],
];

export const EXISTENTIAL_QUESTIONS_20: ExistentialQuestionEntry[] = RAW_QUESTIONS_20.map(
  ([
    id,
    num,
    questionKa,
    questionEn,
    bibleRefKa,
    bibleRefEn,
    bibleVoiceKa,
    bibleVoiceEn,
    fatherKa,
    fatherEn,
    fatherVoiceKa,
    fatherVoiceEn,
    fatherNodeId,
    philosopherKa,
    philosopherEn,
    philosopherVoiceKa,
    philosopherVoiceEn,
    philosopherNodeId,
    georgianKa,
    georgianEn,
    georgianVoiceKa,
    georgianVoiceEn,
    georgianNodeId,
  ]) => ({
    id,
    num,
    questionKa,
    questionEn,
    bibleRefKa,
    bibleRefEn,
    bibleVoiceKa,
    bibleVoiceEn,
    fatherKa,
    fatherEn,
    fatherVoiceKa,
    fatherVoiceEn,
    fatherNodeId,
    philosopherKa,
    philosopherEn,
    philosopherVoiceKa,
    philosopherVoiceEn,
    philosopherNodeId,
    georgianKa,
    georgianEn,
    georgianVoiceKa,
    georgianVoiceEn,
    georgianNodeId,
  })
);

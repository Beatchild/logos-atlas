export type RustaveliTheme = "cosmology" | "love" | "friendship" | "courage";

export interface RustaveliAtlasEntry {
  id: string;
  theme: RustaveliTheme;
  stanzaRef: string;
  quoteKa: string;
  quoteEn: string;
  echoSourceKa: string;
  echoSourceEn: string;
  insightKa: string;
  insightEn: string;
  nodeId: string;
}

type CompactRustaveli = [
  string,
  RustaveliTheme,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string
];

const RAW_RUSTAVELI_40: CompactRustaveli[] = [
  // 1–10: Cosmology & Wisdom
  ["rus-01", "cosmology", "სტრ. 1", "რომელმან შექმნა სამყარო ძალითა მით ძლიერითა...", "He who created the universe by His mighty power...", "დაბადება 1:1 · იოანე პეტრიწი", "Genesis 1:1 · Ioane Petritsi", "პოემა იწყება ბიბლიურ-ნეოპლატონური შემოქმედების ჰიმნით: სამყარო სიყვარულით და გონივრული წესრიგითაა შექმნილი.", "Opens with a biblical-Neoplatonic hymn: the cosmos rests on purposeful divine wisdom.", "rustaveli"],
  ["rus-02", "cosmology", "სტრ. 2", "ჰე, ღმერთო ერთო, შენ შექმენ სახე ყოვლისა ტანისა...", "O One God, Thou didst create the form of every body...", "დიონისე არეოპაგელი · პროკლე", "Dionysius the Areopagite · Proclus", "„ერთი“ და „სახე“ (ეიდოსი) პირდაპირ ეხმიანება გელათის აკადემიის ქართულ ფილოსოფიურ ტერმინოლოგიას.", "Uses Gelati Academy’s exact philosophical vocabulary of the ‘One’ and ‘Form’ (Eidos).", "petritsi"],
  ["rus-03", "cosmology", "სტრ. 1492", "ამ საქმესა დაფარულსა ბრძენი დივნოს გააცხადებს...", "This hidden mystery the wise Dionysius reveals...", "ფსევდო-დიონისე არეოპაგელი (V ს.)", "Pseudo-Dionysius the Areopagite", "რუსთაველი პირდაპირ ასახელებს დიონისე არეოპაგელს: ღმერთი ქმნის მხოლოდ სიკეთეს, ბოროტებას არ აქვს არსი.", "Explicitly names Dionysius: God creates only good; evil has no independent essence.", "dionysius"],
  ["rus-04", "cosmology", "სტრ. 789", "წაგიკითხავს, სიყვარულსა მოციქულნი რაგვარ წერენ?", "Have you read how the Apostles write of love?", "1 კორინთ. 13 · პავლე მოციქული", "1 Corinthians 13 · St. Paul", "ავთანდილის ანდერძი პირდაპირ იმოწმებს პავლე მოციქულს და ადასტურებს სიყვარულს, როგორც ყოფიერების უმაღლეს კანონს.", "Avtandil’s Testament directly cites St. Paul’s Hymn of Love as life’s supreme law.", "romans"],
  ["rus-05", "cosmology", "სტრ. 792", "სიცრუე და ორპირობა ავნებს ხორცსა, მერმე სულსა.", "Falsehood and duplicity harm the body, and then the soul.", "პლატონი · იგავნი სოლომონისა", "Plato · Book of Proverbs", "ავთანდილი პლატონს იმოწმებს: ტყუილი ადამიანის შინაგან მთლიანობას შლის.", "Cites Plato to show deception fractures both ethical and spiritual integrity.", "plato"],
  ["rus-06", "cosmology", "სტრ. 12", "შაირობა პირველადვე სიბრძნისაა ერთი დარგი...", "Poetry is first of all a branch of wisdom...", "არისტოტელე (პოეტიკა) · ფსალმუნნი", "Aristotle (Poetics) · Psalms", "პოეზია გართობა კი არა, ღვთაებრივი და ფილოსოფიური შემეცნების ინსტრუმენტია.", "Defines poetry not as entertainment, but as a sacred branch of philosophy.", "aristotle"],
  ["rus-07", "cosmology", "სტრ. 836", "მზე უშენოდ ვერ იქნების, რადგან შენ ხარ მისი წილი...", "The sun cannot be without you, for you are part of it...", "მალაქია 4:2 · ნეოპლატონიზმი", "Malachi 4:2 · Solar Metaphysics", "მზე რუსთაველთან არის სამყაროს ჰარმონიის, სინათლისა და ღვთაებრივი წესრიგის ცენტრალური სიმბოლო.", "The Sun serves as Rustaveli’s signature emblem of cosmic harmony and divine light.", "rustaveli"],
  ["rus-08", "cosmology", "სტრ. 1356", "ბოროტსა სძლია კეთილმან, არსება მისი გრძელია!", "Good has conquered evil; its essence is enduring!", "იოანე 1:5 · წმ. გრიგოლ ნოსელი", "John 1:5 · St. Gregory of Nyssa", "ბოროტება დროებითი და წამიერია, ხოლო სიკეთე — მარადიული; ქართული ჰუმანიზმის მთავარი ფორმულა.", "Evil is transient and parasitic; goodness alone endures—Georgia’s creed of hope.", "john-1"],
  ["rus-09", "cosmology", "სტრ. 958", "მთვარე მზისა შუქსა იღებს, თვით ბნელია, არა ნათობს...", "The moon borrows light from the sun...", "ბასილი დიდი (ექუსთა დღეთა)", "Basil the Great (Hexaemeron)", "ზუსტი XII საუკუნის ასტრონომიული დაკვირვება, რომელიც გელათის აკადემიაში ისწავლებოდა.", "Reflects 12th-century astronomical science taught at Gelati Academy.", "basil-great"],
  ["rus-10", "cosmology", "სტრ. 50", "რასაცა გასცემ, შენია; რას არა — დაკარგულია!", "What you give away is yours; what you keep is lost!", "მათე 10:8 · 2 კორ. 9:6", "Matthew 10:8 · 2 Cor 9:6", "სახარებისეული უანგარობის უკვდავი ქართული აფორიზმი: ნამდვილი სიმდიდრე გაცემაშია.", "Immortal Georgian distillation of Gospel generosity: giving is the only lasting wealth.", "matthew-sermon"],

  // 11–20: Love & Mijnuoba
  ["rus-11", "love", "სტრ. 20", "მას ერთსა მიჯნურობასა ჭკვიანნი ვერ მიხვდებიან...", "That supreme love the merely clever cannot fathom...", "ქებათა ქება · დიონისე არეოპაგელი", "Song of Songs · Dionysius", "რუსთაველი განასხვავებს ზეციურ, ამამაღლებელ სიყვარულს („მიჯნურობა“) წამიერი ვნებისგან.", "Distinguishes transcendent, ennobling love (mijnuroba) from fleeting impulse.", "song-of-songs"],
  ["rus-12", "love", "სტრ. 21", "მიჯნურობა არის ტურფა, საცოდნელად ძნელი გვარი...", "Love is wondrous, hard to master in its essence...", "პლატონი (ნადიმი)", "Plato (Symposium)", "სიყვარული ადამიანის ხასიათის უმაღლესი სკოლაა, რომელიც მოითხოვს სიბრძნეს, მოთმინებასა და ერთგულებას.", "Love is the highest school of character, demanding wisdom, patience, and fidelity.", "plato"],
  ["rus-13", "love", "სტრ. 22", "ხამს მიჯნური ხანიერი, არ მეძავი, ბილწი, მრუში...", "A true lover must be steadfast, pure, never deceitful...", "1 კორინთ. 13:4–7", "1 Corinthians 13:4–7", "სიყვარულის ეთიკური პორტრეტი — ღირსება, ერთგულება და სიწმინდე.", "An ethical portrait of love grounded in dignity, constancy, and purity.", "romans"],
  ["rus-14", "love", "სტრ. 23", "მიჯნურსა თვალად სიტურფე მართებს, მართ ვითა მზეობა...", "A lover needs inner radiance, wisdom, generosity, and courage...", "არისტოტელეს ეთიკა", "Aristotle’s Virtue Ethics", "სიყვარული ადამიანში აერთიანებს სიბრძნეს, უხვობას, გამბედაობასა და თავმდაბლობას.", "Unites wisdom, generosity, courage, and self-command into one harmonious character.", "aristotle"],
  ["rus-15", "love", "სტრ. 791", "სიყვარული აღგვამაღლებს, ვით ეჟვანნი ამას ჟღერენ!", "Love elevates us, as bells ring out this truth!", "1 იოანე 4:8 · გრიგოლ ნოსელი", "1 John 4:8 · Gregory of Nyssa", "რუსთაველის კრედო: ნამდვილი სიყვარული ადამიანს არ ამცირებს, არამედ სულიერად ამაღლებს.", "Rustaveli’s signature maxim: genuine love always elevates human nature.", "gregory-nyssa"],
  ["rus-16", "love", "სტრ. 129", "ვინ არ ყოფილა მიჯნური, ვის არ სახმილი სდებია...", "Who has not felt the fire of longing and love...", "ქებათა ქება 8:6", "Song of Songs 8:6", "სიყვარულის ცეცხლი ადამიანური არსებობის უნივერსალური გამოცდილებაა.", "The flame of love is the universal pulse of human life.", "song-of-songs"],
  ["rus-17", "love", "სტრ. 1310", "ოდეს ტურფა გაიაფდეს, აღარა ღირს არცა ჩირად.", "When what is precious grows cheap, it loses all worth.", "მათე 7:6 · იგავნი", "Matthew 7:6 · Proverbs", "სიწმინდესა და სიყვარულს სიფრთხილე და ღირსების დაცვა სჭირდება.", "What is sacred requires reverence and careful stewardship.", "proverbs"],
  ["rus-18", "love", "სტრ. 911", "არა ვიცი, რას მოვკვდები, რას მიქადის ბედი ჩემი...", "Even facing death, love remains unshaken...", "რომაელთა 8:38–39", "Romans 8:38–39", "ნესტანისა და ტარიელის ერთგულება დროსა და განსაცდელზე ძლიერია.", "Nestan and Tariel’s fidelity endures beyond exile and peril.", "rustaveli"],
  ["rus-19", "love", "სტრ. 39", "ლეკვი ლომისა სწორია, ძუ იყოს, თუნდა ხვადია!", "A lion’s cub is equal, whether female or male!", "გალატელთა 3:28 · დაბადება 1:27", "Galatians 3:28 · Genesis 1:27", "XII საუკუნის მსოფლიო ლიტერატურაში ქალისა და მამაკაცის თანასწორობის უდიდესი ჰუმანისტური მანიფესტი.", "One of medieval world literature’s boldest declarations of gender equality.", "rustaveli"],
  ["rus-20", "love", "სტრ. 1300", "თუცა ქალია, ხელმწიფედ მართ ღმრთისა დანაბადია!", "Though a woman, she is born by God to be sovereign!", "წმ. თამარ მეფე · დებორა", "Queen Tamar · Judge Deborah", "პოეტური დადასტურება თამარ მეფის ეპოქის ქართული კულტურული პროგრესულობისა.", "Reflects the humanist pinnacle of Queen Tamar’s Georgian Golden Age.", "david-builder"],

  // 21–30: Friendship & Solidarity
  ["rus-21", "friendship", "სტრ. 302", "ვინ მოყვარესა არ ეძებს, იგი თავისა მტერია.", "Whoever does not seek a friend is his own enemy.", "ეკლესიასტე 4:9–10 · არისტოტელე", "Ecclesiastes 4:9–10 · Aristotle", "ადამიანი მარტოობისთვის არ არის შექმნილი — მეგობრობა სიცოცხლის საყრდენია.", "Humanity is made for fellowship; isolation wounds the soul.", "ecclesiastes"],
  ["rus-22", "friendship", "სტრ. 694", "ხამს მოყვარე მოყვრისათვის თავი ჭირსა არ დამრიდად...", "A friend must not spare himself in a friend’s distress...", "იოანე 15:13", "John 15:13", "სახარებისეული თავგანწირული მეგობრობის („დადვას სული თჳსი მეგობართათჳს“) პირდაპირი ქართული ხორცშესხმა.", "Direct poetic echo of John 15:13: laying down one’s life for one’s friends.", "john-1"],
  ["rus-23", "friendship", "სტრ. 694b", "გული მისცეს გულისათვის, სიყვარული გზად და ხიდად.", "Give heart for heart, making love a road and a bridge.", "იოანე ოქროპირი · 1 იოანე 3", "St. John Chrysostom · 1 John 3", "სიყვარული და მეგობრობა ადამიანებს შორის აშენებს ხიდს, რომელიც ყველა განსხვავებას სძლევს.", "Love builds a living bridge across every human boundary.", "chrysostom"],
  ["rus-24", "friendship", "სტრ. 785", "არა ვიქმ, ცოდნა რას მარგებს ფილოსოფოსთა ბრძნობისა!", "If I do not act, what use is all the wisdom of philosophers?", "იაკობი 2:17 · სტოიკოსები", "James 2:17 · Stoicism", "თეორიული განათლება უფასურია, თუ ის მეგობრის დასახმარებლად მოქმედებაში არ გადადის.", "Knowledge without compassionate action is hollow—echoing James 2.", "james"],
  ["rus-25", "friendship", "სტრ. 299", "ოდეს კაცსა დაეჭიროს, მაშინ უნდა ძმა და თვისი.", "When a person is in distress, that is when a brother is needed.", "იგავნი 17:17", "Proverbs 17:17", "ნამდვილი მეგობრობა სიხარულზე მეტად გაჭირვების ჟამს გამოიცდება.", "True brotherhood proves itself in adversity.", "proverbs"],
  ["rus-26", "friendship", "სტრ. 850", "გველსა ხვრელით ამოიყვანს ენა ტკბილად მოუბარი.", "Gentle speech draws even a serpent from its den.", "იგავნი 15:1 · იაკობი 3", "Proverbs 15:1 · James 3", "დიპლომატიის, სიმშვიდისა და კეთილი სიტყვის ძალა აგრესიის წინააღმდეგ.", "Kind, measured words disarm hostility more effectively than force.", "proverbs"],
  ["rus-27", "friendship", "სტრ. 1390", "ძმამან ძმისათვის გაწირა თავი, დადვა სული თვისი...", "Brother risked all for brother across cultures and realms...", "დავითი და იონათანი (1 მეფ. 18)", "David & Jonathan (1 Sam 18)", "ტარიელის (ინდოელი), ავთანდილის (არაბი) და ფრიდონის (მულღაზანზარელი) ძმობა — უნივერსალური კოსმოპოლიტური ძმობის ხატი.", "Tariel, Avtandil, and Pridon embody cross-cultural solidarity beyond ethnicity.", "rustaveli"],
  ["rus-28", "friendship", "სტრ. 720", "კარგი მოყვარე კაცისა, ჭირსა შინა გამოჩნდების.", "A true friend is revealed in times of trial.", "ზირაქი 6:14", "Sirach 6:14", "ერთგული მეგობარი უძვირფასესი საუნჯეა.", "A faithful friend is a sturdy shelter and priceless treasure.", "sirach"],
  ["rus-29", "friendship", "სტრ. 790", "რაცა ღმერთსა არა სწადდეს, არა საქმე არ იქმნების.", "Nothing endures apart from divine providence.", "ფსალმუნი 126:1 · რომაელთა 8:28", "Psalm 127:1 · Romans 8:28", "ადამიანის გამბედავი მოქმედება და ღვთის განგებისადმი ნდობა ერთმანეთს აძლიერებს.", "Pairs bold human responsibility with deep trust in providence.", "romans"],
  ["rus-30", "friendship", "სტრ. 1420", "მათ სამთა ძმათა ერთობა სძლევს ქაჯეთისა ციხესა.", "The unity of the three brothers conquers Kajeti Fortress.", "ეკლესიასტე 4:12", "Ecclesiastes 4:12", "„სამმაგი თოკი მალე არ წყდება“ — ერთობა ამარცხებს ყველაზე მიუვალ ბოროტებას.", "A threefold cord is not quickly broken—unity overcomes tyranny.", "ecclesiastes"],

  // 31–40: Courage, Freedom & Truth
  ["rus-31", "courage", "სტრ. 799", "სჯობს სიცოცხლესა ნაზრახსა სიკვდილი სახელოვანი!", "Better a noble death than a life of dishonor!", "სოკრატე (აპოლოგია) · მაკაბელნი", "Socrates (Apology) · 1 Maccabees", "ღირსებისა და თავისუფლების კლასიკური ფორმულა, რომელიც საუკუნეების განმავლობაში ქართულ სულს ასაზრდოებდა.", "Classical motto of moral dignity echoing Socrates and Georgian freedom fighters.", "socrates"],
  ["rus-32", "courage", "სტრ. 800", "ვერ დაიჭირავს სიკვდილსა გზა ვიწრო, ვერცა კლდოვანი...", "Neither narrow path nor rocky cliff can hold back death...", "ფსალმუნი 89 · მარკუს ავრელიუსი", "Psalm 90 · Marcus Aurelius", "დროის წარმავლობის სტოიკური და ბიბლიური გააზრება შიშისგან გვათავისუფლებს.", "Clear-eyed awareness of mortality frees us from cowardice.", "marcus-aurelius"],
  ["rus-33", "courage", "სტრ. 801", "ბოლოდ შეყრის მიწა ერთგან მოყმესა და მხცოვანსა...", "In the end the earth gathers young and old alike...", "ეკლესიასტე 3:20", "Ecclesiastes 3:20", "ყველა ადამიანი თანასწორია მარადისობის წინაშე — ამპარტავნებას აზრი არ აქვს.", "All stand equal before eternity—dissolving arrogance.", "ecclesiastes"],
  ["rus-34", "courage", "სტრ. 872", "ჭირსა შიგან გამაგრება ასრე უნდა, ვით ქვითკირსა!", "In adversity one must stand firm like mortared stone!", "იობი · იაკობი 1:2–4", "Job · James 1:2–4", "სულიერი სიმტკიცე კრიზისის დროს — ქართული მოთმინების სკოლა.", "Resilience under pressure is the forge of character.", "job"],
  ["rus-35", "courage", "სტრ. 873", "თავისისა ცნობისაგან ჩავარდების კაცი ჭირსა...", "Through wise reflection a person masters misfortune...", "ეპიქტეტე · იგავნი", "Epictetus · Proverbs", "გონიერება და თვითფლობა განსაცდელის დროს გადარჩენის მთავარი გასაღებია.", "Clarity of mind turns crisis into disciplined action.", "epictetus"],
  ["rus-36", "courage", "სტრ. 166", "ზოგჯერ თქმა სჯობს არა-თქმასა, ზოგჯერ თქმითაც დაშავდების.", "Sometimes speaking excels silence; sometimes speech itself harms.", "ეკლესიასტე 3:7 · იგავნი 17:28", "Ecclesiastes 3:7 · Proverbs 17:28", "სიტყვისა და დუმილის ზომიერება — სიბრძნის უმაღლესი ნიშანი.", "Knowing when to speak and when to keep silence is true wisdom.", "proverbs"],
  ["rus-37", "courage", "სტრ. 775", "ვა, სოფელო, რაშიგან ხარ, რას გვაბრუნვებ, რა ზნე გჭირსა?", "O world, why do you spin us so, what is your nature?", "იობი 7 · დავით გურამიშვილი", "Job 7 · Davit Guramishvili", "ეგზისტენციალური კითხვა წუთისოფლის ცვალებადობაზე — ღრმა ადამიანური გულწრფელობა.", "Candid existential lament over the instability of fortune.", "guramishvili"],
  ["rus-38", "courage", "სტრ. 1192", "კოკასა შიგან რაცა სდგას, იგივე წარმოდინდების!", "Whatever fills the vessel is what flows out of it!", "ლუკა 6:45 („სავსებისაგან გულისა“)", "Luke 6:45 (Out of the heart’s abundance)", "სახარების სიტყვების გენიალური ქართული ხატოვანი გადმოცემა: შინაგანი ბუნება ყოველთვის ვლინდება საქმეში.", "Vivid Georgian rendering of Luke 6:45: our inner character always overflows into speech and deeds.", "luke"],
  ["rus-39", "courage", "სტრ. 729", "ასი ათასსა აჯობებს, თუ გამორჩევით მქმნელია.", "A hundred can overcome a hundred thousand if acting with wisdom.", "მსაჯულნი 7 (გედეონი) · დავით აღმაშენებელი", "Judges 7 (Gideon) · David the Builder", "ხარისხი, სტრატეგია და სულიერი სიმტკიცე რიცხობრივ სიმრავლეზე ძლიერია.", "Wisdom, discipline, and courage outweigh sheer numbers.", "david-builder"],
  ["rus-40", "courage", "სტრ. 1669", "მოეწყინა ქვეყანასა, ჟამნი ქმნეს და წამნი წყნარნი...", "Mercy, justice, and peace crown the realm at the close.", "ესაია 11 · ილია ჭავჭავაძე", "Isaiah 11 · Ilia Chavchavadze", "პოემა სრულდება თავისუფლების, სამართლიანობისა და კეთილშობილების საყოველთაო გამარჯვებით.", "Closes with the triumph of justice, mercy, and universal friendship.", "ilia-chavchavadze"],
];

export const RUSTAVELI_40_STANZAS: RustaveliAtlasEntry[] = RAW_RUSTAVELI_40.map(
  ([id, theme, stanzaRef, quoteKa, quoteEn, echoSourceKa, echoSourceEn, insightKa, insightEn, nodeId]) => ({
    id,
    theme,
    stanzaRef,
    quoteKa,
    quoteEn,
    echoSourceKa,
    echoSourceEn,
    insightKa,
    insightEn,
    nodeId,
  })
);

export interface CourseDayLesson {
  day: number;
  titleKa: string;
  titleEn: string;
  summaryKa: string;
  summaryEn: string;
  actionType: "atlas" | "bible";
  targetId: string; // Atlas nodeId or "BOOK.CHAP"
  actionLabelKa: string;
  actionLabelEn: string;
}

export interface MiniCourse7Day {
  id: string;
  titleKa: string;
  titleEn: string;
  subtitleKa: string;
  subtitleEn: string;
  image: string;
  days: CourseDayLesson[];
}

export const MINI_COURSES_7DAY: MiniCourse7Day[] = [
  {
    id: "bible-7-days",
    titleKa: "ბიბლია დამწყებთათვის 7 დღეში",
    titleEn: "The Bible for Beginners in 7 Days",
    subtitleKa: "შვიდი მთავარი თავი, რომელიც მთელი წმინდა წერილის სურათს 10 წუთში გიხსნის",
    subtitleEn: "Seven landmark chapters that unlock the entire arc of Scripture",
    image: "/plates/gelati-gospels.jpg",
    days: [
      { day: 1, titleKa: "დღე 1 · დასაბამი და წესრიგი", titleEn: "Day 1 · Creation & Order", summaryKa: "დაბადება 1: სამყარო არ არის ქაოსი — იგი სიყვარულით შექმნილი კეთილი სახლია.", summaryEn: "Genesis 1: creation is intentional, ordered, and declared deeply good.", actionType: "bible", targetId: "GEN.1", actionLabelKa: "წაიკითხე დაბადება 1 →", actionLabelEn: "Read Genesis 1 →" },
      { day: 2, titleKa: "დღე 2 · თავისუფლება და მაყვლოვანი", titleEn: "Day 2 · Freedom & Burning Bush", summaryKa: "გამოსვლა 3: ღმერთი ათავისუფლებს დაჩაგრულს და ეცხადება როგორც „მე ვარ“.", summaryEn: "Exodus 3: God hears the cry of the oppressed and reveals 'I AM'.", actionType: "bible", targetId: "EXO.3", actionLabelKa: "წაიკითხე გამოსვლა 3 →", actionLabelEn: "Read Exodus 3 →" },
      { day: 3, titleKa: "დღე 3 · ადამიანის გულის ლოცვა", titleEn: "Day 3 · Prayer of the Heart", summaryKa: "ფსალმუნი 22 (23): სიმშვიდე და ნდობა ყველაზე ბნელ ხეობაშიც კი.", summaryEn: "Psalm 23 (LXX 22): calm trust even in the valley of shadow.", actionType: "bible", targetId: "PSA.22", actionLabelKa: "წაიკითხე ფსალმუნი 22 →", actionLabelEn: "Read Psalm 22 →" },
      { day: 4, titleKa: "დღე 4 · წინასწარმეტყველის იმედი", titleEn: "Day 4 · The Prophet's Hope", summaryKa: "ესაია 53: ძალა ძალადობაში კი არა, სხვისთვის თავგანწირვაშია.", summaryEn: "Isaiah 53: divine strength revealed through healing others' wounds.", actionType: "bible", targetId: "ISA.53", actionLabelKa: "წაიკითხე ესაია 53 →", actionLabelEn: "Read Isaiah 53 →" },
      { day: 5, titleKa: "დღე 5 · მთაზე ქადაგება", titleEn: "Day 5 · Sermon on the Mount", summaryKa: "მათე 5: ცხრა ნეტარება და ახალი ეთიკა, რომელიც გულიდან იწყება.", summaryEn: "Matthew 5: Beatitudes turning pride and retaliation upside down.", actionType: "bible", targetId: "MAT.5", actionLabelKa: "წაიკითხე მათე 5 →", actionLabelEn: "Read Matthew 5 →" },
      { day: 6, titleKa: "დღე 6 · ლოგოსი ხორციელ იქმნა", titleEn: "Day 6 · The Logos Became Flesh", summaryKa: "იოანე 1: სამყაროს მარადიული აზრი ადამიანთა შორის დაემკვიდრა.", summaryEn: "John 1: the eternal Word steps directly into human life.", actionType: "bible", targetId: "JHN.1", actionLabelKa: "წაიკითხე იოანე 1 →", actionLabelEn: "Read John 1 →" },
      { day: 7, titleKa: "დღე 7 · სიყვარულის ჰიმნი", titleEn: "Day 7 · The Hymn of Love", summaryKa: "1 კორინთელთა 13: ცოდნისა და ნიჭის საბოლოო საზომი სიყვარულია.", summaryEn: "1 Corinthians 13: love as the highest measure of all wisdom.", actionType: "bible", targetId: "1CO.13", actionLabelKa: "წაიკითხე 1 კორ. 13 →", actionLabelEn: "Read 1 Cor 13 →" },
    ],
  },
  {
    id: "georgia-golden-age-7",
    titleKa: "ქართული ოქროს ხანა: მცხეთიდან გელათამდე",
    titleEn: "Georgia's Golden Age: Mtskheta to Gelati",
    subtitleKa: "7 საეტაპო ნაბიჯი, რომელმაც ქართული ენა, მწერლობა და კულტურა შექმნა",
    subtitleEn: "7 pivotal milestones that forged Georgian language, faith, and scholarship",
    image: "/plates/gelati-monastery.jpg",
    days: [
      { day: 1, titleKa: "დღე 1 · წმ. ნინო და მცხეთა (IV ს.)", titleEn: "Day 1 · St. Nino & Mtskheta", summaryKa: "ქართლის გაქრისტიანება, სვეტიცხოველი და ქართული ასომთავრული წარწერები.", summaryEn: "Conversion of Kartli and the rise of monumental Georgian script.", actionType: "atlas", targetId: "st-nino", actionLabelKa: "გახსენი ატლასზე →", actionLabelEn: "Open in Atlas →" },
      { day: 2, titleKa: "დღე 2 · იოანე ზოსიმე და სინას მთა", titleEn: "Day 2 · Ioane Zosime at Sinai", summaryKa: "„ქებაჲ და დიდებაჲ ქართულისა ენისაჲ“ — ენის მისტიკა სინას უდაბნოში.", summaryEn: "Mystical hymn praising the Georgian language at Mount Sinai.", actionType: "atlas", targetId: "ioane-zosime", actionLabelKa: "გახსენი ატლასზე →", actionLabelEn: "Open in Atlas →" },
      { day: 3, titleKa: "დღე 3 · ათონის ივერონი და ექვთიმე", titleEn: "Day 3 · Iviron & St. Ekvtime", summaryKa: "980 წელს დაარსებული ქართული ევროპული ცენტრი და 160+ თარგმანი.", summaryEn: "Georgian European academy on Mount Athos translating 160+ works.", actionType: "atlas", targetId: "ekvtime-mtatsmindeli", actionLabelKa: "გახსენი ატლასზე →", actionLabelEn: "Open in Atlas →" },
      { day: 4, titleKa: "დღე 4 · გიორგი მთაწმინდელი", titleEn: "Day 4 · Giorgi Mtatsmindeli", summaryKa: "ქართული სახარებისა და დავითნის კლასიკური რედაქცია და ეკლესიის დამოუკიდებლობის დაცვა.", summaryEn: "Authoritative Georgian biblical recension and defense of autocephaly.", actionType: "atlas", targetId: "giorgi-mtatsmindeli", actionLabelKa: "გახსენი ატლასზე →", actionLabelEn: "Open in Atlas →" },
      { day: 5, titleKa: "დღე 5 · დავით აღმაშენებელი და გელათი", titleEn: "Day 5 · King David IV & Gelati", summaryKa: "რუის-ურბნისის რეფორმა, გელათის აკადემია და „გალობანი სინანულისანი“.", summaryEn: "Reform, Gelati Academy, and the royal Hymns of Repentance.", actionType: "atlas", targetId: "david-builder", actionLabelKa: "გახსენი ატლასზე →", actionLabelEn: "Open in Atlas →" },
      { day: 6, titleKa: "დღე 6 · იოანე პეტრიწი", titleEn: "Day 6 · Ioane Petritsi", summaryKa: "გელათის ფილოსოფიური სკოლა: ბერძნული ნეოპლატონიზმისა და ქრისტიანობის ქართული სინთეზი.", summaryEn: "Uniting Greek Neoplatonism and Georgian theology at Gelati.", actionType: "atlas", targetId: "petritsi", actionLabelKa: "გახსენი ატლასზე →", actionLabelEn: "Open in Atlas →" },
      { day: 7, titleKa: "დღე 7 · ილია, ვაჟა და გრიგოლ ფერაძე", titleEn: "Day 7 · Modern Georgian Conscience", summaryKa: "ოქროს ხანის ეთიკის გაგრძელება XIX–XX საუკუნეების საქართველოში.", summaryEn: "Golden Age ethics carried into modern Georgian civic courage.", actionType: "atlas", targetId: "grigol-peradze", actionLabelKa: "გახსენი ატლასზე →", actionLabelEn: "Open in Atlas →" },
    ],
  },
  {
    id: "athens-jerusalem-7",
    titleKa: "ათენი ↔ იერუსალიმი: რწმენა და ფილოსოფია",
    titleEn: "Athens ↔ Jerusalem: Faith & Philosophy",
    subtitleKa: "როგორ ესაუბრებოდნენ ერთმანეთს სოკრატე, პავლე, ავგუსტინე, პასკალი და მამარდაშვილი",
    subtitleEn: "Seven encounters between fearless reason and living faith across 2,400 years",
    image: "/plates/school-of-athens.jpg",
    days: [
      { day: 1, titleKa: "დღე 1 · სოკრატე: იფიქრე შენი თავით", titleEn: "Day 1 · Socrates: Think Fearlessly", summaryKa: "დაუკვირვებელი ცხოვრება არ ღირს — დიალოგისა და სინდისის დაბადება.", summaryEn: "The birth of Socratic questioning and inner moral integrity.", actionType: "atlas", targetId: "socrates", actionLabelKa: "გახსენი ატლასზე →", actionLabelEn: "Open in Atlas →" },
      { day: 2, titleKa: "დღე 2 · არისტოტელე: სათნოება და მიზანი", titleEn: "Day 2 · Aristotle: Virtue & Purpose", summaryKa: "ევდემონია და პრაქტიკული სიბრძნე (ფრონესისი).", summaryEn: "Eudaimonia and practical wisdom (phronesis).", actionType: "atlas", targetId: "aristotle", actionLabelKa: "გახსენი ატლასზე →", actionLabelEn: "Open in Atlas →" },
      { day: 3, titleKa: "დღე 3 · პავლე ათენის არეოპაგზე", titleEn: "Day 3 · Paul at the Areopagus", summaryKa: "საქმე 17: ბერძნული პოეზიისა და სახარების პირველი პატივისცემითი დიალოგი.", summaryEn: "Acts 17: Gospel proclamation engaging Greek poets respectfully.", actionType: "atlas", targetId: "paul-athens", actionLabelKa: "გახსენი ატლასზე →", actionLabelEn: "Open in Atlas →" },
      { day: 4, titleKa: "დღე 4 · ავგუსტინეს „აღსარებანი“", titleEn: "Day 4 · Augustine's Confessions", summaryKa: "დროის ფილოსოფია და ადამიანის მოუსვენარი გულის ძიება.", summaryEn: "Philosophy of time and the restless human heart.", actionType: "atlas", targetId: "augustine", actionLabelKa: "გახსენი ატლასზე →", actionLabelEn: "Open in Atlas →" },
      { day: 5, titleKa: "დღე 5 · თომა აკვინელი: რწმენა და გონება", titleEn: "Day 5 · Aquinas: Faith & Reason", summaryKa: "რატომ არ ეწინააღმდეგება ჭეშმარიტი მეცნიერება და ჭეშმარიტი რწმენა ერთმანეთს.", summaryEn: "Why authentic reason and revelation illuminate one another.", actionType: "atlas", targetId: "aquinas", actionLabelKa: "გახსენი ატლასზე →", actionLabelEn: "Open in Atlas →" },
      { day: 6, titleKa: "დღე 6 · პასკალი: გულის ლოგიკა", titleEn: "Day 6 · Pascal: Logic of the Heart", summaryKa: "ალბათობის თეორიის ავტორი ადამიანური არსებობის სიღრმეზე.", summaryEn: "Mathematician exploring intuition, doubt, and existential trust.", actionType: "atlas", targetId: "pascal", actionLabelKa: "გახსენი ატლასზე →", actionLabelEn: "Open in Atlas →" },
      { day: 7, titleKa: "დღე 7 · მამარდაშვილი: აზრის ძალისხმევა", titleEn: "Day 7 · Mamardashvili: Conscious Effort", summaryKa: "თავისუფალი პიროვნების დაბადება XX საუკუნის თბილისში.", summaryEn: "Awakening free personal consciousness in modern Tbilisi.", actionType: "atlas", targetId: "mamardashvili", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
    ],
  },
  {
    id: "psalms-school-7",
    titleKa: "ფსალმუნთა ცოცხალი სკოლა (7 დღე)",
    titleEn: "Living School of the Psalms (7 Days)",
    subtitleKa: "შვიდი უდიდესი ფსალმუნი სიმშვიდის, გამბედაობის, მადლიერებისა და სიხარულისთვის",
    subtitleEn: "Seven landmark Psalms for courage, honesty, wonder, and gratitude",
    image: "/plates/sinai-monastery.jpg",
    days: [
      { day: 1, titleKa: "დღე 1 · ფსალმუნი 1 — ორი გზა", titleEn: "Day 1 · Psalm 1 — Two Ways", summaryKa: "ხე წყლის ნაკადებთან: რატომ განსაზღვრავს ჩვენი გარემო და ჩვევები ხასიათს.", summaryEn: "A tree planted by living streams: how daily soil shapes character.", actionType: "bible", targetId: "PSA.1", actionLabelKa: "წაიკითხე ფსალმუნი 1", actionLabelEn: "Read Psalm 1" },
      { day: 2, titleKa: "დღე 2 · ფსალმუნი 8 — ვარსკვლავებიანი ცა", titleEn: "Day 2 · Psalm 8 — Starry Skies", summaryKa: "კოსმოსის სიდიადე და ადამიანის უნიკალური პასუხისმგებლობა.", summaryEn: "Cosmic grandeur paired with human dignity and stewardship.", actionType: "bible", targetId: "PSA.8", actionLabelKa: "წაიკითხე ფსალმუნი 8", actionLabelEn: "Read Psalm 8" },
      { day: 3, titleKa: "დღე 3 · ფსალმუნი 18 (19) — ორი წიგნი", titleEn: "Day 3 · Psalm 19 — Two Books", summaryKa: "ბუნების მუსიკა და სინდისის სინათლე ერთ ჰარმონიაში.", summaryEn: "The silent song of the skies and the clarity of moral wisdom.", actionType: "bible", targetId: "PSA.18", actionLabelKa: "წაიკითხე ფსალმუნი 18", actionLabelEn: "Read Psalm 18" },
      { day: 4, titleKa: "დღე 4 · ფსალმუნი 45 (46) — სიჩუმე ქარიშხალში", titleEn: "Day 4 · Psalm 46 — Be Still", summaryKa: "„მოიცალეთ და გულისჴმა-ყავთ“ — სიმშვიდე ქაოსის შუაგულში.", summaryEn: "Finding a quiet river of peace even when mountains shake.", actionType: "bible", targetId: "PSA.45", actionLabelKa: "წაიკითხე ფსალმუნი 45", actionLabelEn: "Read Psalm 45" },
      { day: 5, titleKa: "დღე 5 · ფსალმუნი 50 (51) — სუფთა გული", titleEn: "Day 5 · Psalm 51 — Clean Heart", summaryKa: "სინანული როგორც ახალი დაბადება და შინაგანი თავისუფლება.", summaryEn: "Repentance as inner renewal and honest new beginning.", actionType: "bible", targetId: "PSA.50", actionLabelKa: "წაიკითხე ფსალმუნი 50", actionLabelEn: "Read Psalm 50" },
      { day: 6, titleKa: "დღე 6 · ფსალმუნი 103 (104) — სამყაროს პოემა", titleEn: "Day 6 · Psalm 104 — Creation Hymn", summaryKa: "ბიბლიის უდიდესი ეკოლოგიური ჰიმნი მთებზე, ზღვებსა და ვაზზე.", summaryEn: "Scripture's grandest ecological poem celebrating living nature.", actionType: "bible", targetId: "PSA.103", actionLabelKa: "წაიკითხე ფსალმუნი 103", actionLabelEn: "Read Psalm 103" },
      { day: 7, titleKa: "დღე 7 · ფსალმუნი 150 — „ყოველი სული“", titleEn: "Day 7 · Psalm 150 — Finale", summaryKa: "ყოველი ჩასუნთქვა როგორც მადლიერებისა და სიხარულის სიმფონია.", summaryEn: "Every living breath joining the final symphony of gratitude.", actionType: "bible", targetId: "PSA.150", actionLabelKa: "წაიკითხე ფსალმუნი 150", actionLabelEn: "Read Psalm 150" },
    ],
  },
  {
    id: "paul-letters-7",
    titleKa: "პავლე მოციქულის აზროვნება (7 დღე)",
    titleEn: "The Mind of St. Paul (7 Days)",
    subtitleKa: "როგორ გარდაქმნა პავლემ ანტიკური სამყარო თავისუფლების, თანასწორობისა და სიყვარულის იდეებით",
    subtitleEn: "Seven letters that reshaped ancient ethics, equality, and hope",
    image: "/plates/sermon-mount.jpg",
    days: [
      { day: 1, titleKa: "დღე 1 · დამასკოს გზა (საქმე 9)", titleEn: "Day 1 · Damascus Road", summaryKa: "მდევნელი სავლეს გარდაქმნა მადლისა და თავისუფლების მოციქულად.", summaryEn: "From fierce persecutor to apostle of grace and bridge-building.", actionType: "bible", targetId: "ACT.9", actionLabelKa: "წაიკითხე საქმე 9", actionLabelEn: "Read Acts 9" },
      { day: 2, titleKa: "დღე 2 · არეოპაგი ათენში (საქმე 17)", titleEn: "Day 2 · Areopagus Speech", summaryKa: "პატივისცემით სავსე დიალოგი ბერძენ ფილოსოფოსებთან და პოეტებთან.", summaryEn: "Respectful dialogue uniting Greek poetry and Gospel hope.", actionType: "atlas", targetId: "paul-athens", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 3, titleKa: "დღე 3 · თანასწორობის მანიფესტი (გალ. 3)", titleEn: "Day 3 · Charter of Equality", summaryKa: "„არღარა არს ჰურია, არცა წარმართ, არცა მონა“ — კასტების გაუქმება.", summaryEn: "Galatians 3:28 erasing ethnic, social, and class walls.", actionType: "bible", targetId: "GAL.3", actionLabelKa: "წაიკითხე გალ. 3", actionLabelEn: "Read Gal 3" },
      { day: 4, titleKa: "დღე 4 · რომაელთა 8 — იმედის მწვერვალი", titleEn: "Day 4 · Romans 8 Summit", summaryKa: "არც სიკვდილი და არც შიში ვერ განგვაშორებს სიყვარულს.", summaryEn: "Nothing in all creation can separate humanity from love.", actionType: "atlas", targetId: "romans", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 5, titleKa: "დღე 5 · კენოსისის ჰიმნი (ფილიპ. 2)", titleEn: "Day 5 · Kenosis Hymn", summaryKa: "თავმდაბლობა და მსახურება როგორც ნამდვილი სიდიადის ფორმულა.", summaryEn: "Self-emptying humility as the true measure of leadership.", actionType: "atlas", targetId: "philippians-2", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 6, titleKa: "დღე 6 · ერთი სხეული, მრავალი ნიჭი (1 კორ. 12)", titleEn: "Day 6 · Many Gifts, One Body", summaryKa: "განსხვავებულ ნიჭთა ჰარმონია და სოლიდარობა საზოგადოებაში.", summaryEn: "How diverse gifts strengthen community without rivalry.", actionType: "atlas", targetId: "corinthians-13", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 7, titleKa: "დღე 7 · ცოცხალი ეთიკა (რომაელთა 12)", titleEn: "Day 7 · Overcome Evil With Good", summaryKa: "„სძლიე ბოროტსა კეთილითა“ — ყოველდღიური მშვიდობისმყოფელობა.", summaryEn: "Practical peacebuilding echoed centuries later by Rustaveli.", actionType: "bible", targetId: "ROM.12", actionLabelKa: "წაიკითხე რომ. 12", actionLabelEn: "Read Rom 12" },
    ],
  },
  {
    id: "church-fathers-7",
    titleKa: "კაბადოკიელი და უდაბნოს მამები (7 დღე)",
    titleEn: "Cappadocian & Desert Fathers (7 Days)",
    subtitleKa: "ფსიქოლოგია, საავადმყოფოები, თავისუფლება და შინაგანი სიჩუმე IV–XIV საუკუნეებში",
    subtitleEn: "Psychology, first hospitals, human freedom, and inner stillness",
    image: "/plates/basil-icon.jpg",
    days: [
      { day: 1, titleKa: "დღე 1 · ანტონი დიდი და უდაბნო", titleEn: "Day 1 · Anthony the Great", summaryKa: "განმარტოება არა სამყაროსგან გაქცევისთვის, არამედ ადამიანის გულის განსაკურნებლად.", summaryEn: "Desert solitude aimed at healing the heart for love.", actionType: "atlas", targetId: "anthony-great", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 2, titleKa: "დღე 2 · ბასილი დიდი და პირველი საავადმყოფო", titleEn: "Day 2 · Basil & First Hospital", summaryKa: "„ბასილიადა“ (372 წ.) — მოწყალების ქალაქი სნეულთათვის და ობოლთათვის.", summaryEn: "The Basiliad (372 AD): humanity's pioneering public hospital complex.", actionType: "atlas", targetId: "basil-great", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 3, titleKa: "დღე 3 · გრიგოლ ნოსელი: მონობის დაგმობა", titleEn: "Day 3 · Gregory of Nyssa on Freedom", summaryKa: "IV საუკუნეში პირველი რადიკალური სიტყვა ადამიანის მონობის წინააღმდეგ.", summaryEn: "4th century's boldest indictment of slavery in human history.", actionType: "atlas", targetId: "gregory-nyssa", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 4, titleKa: "დღე 4 · გრიგოლ ღვთისმეტყველი", titleEn: "Day 4 · Gregory the Theologian", summaryKa: "პოეზია, მეგობრობა და სამების სიყვარულის თეოლოგია.", summaryEn: "Poet-theologian of friendship and Trinitarian harmony.", actionType: "atlas", targetId: "gregory-nazianzus", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 5, titleKa: "დღე 5 · იოანე კიბისაღმწერელი (სინა)", titleEn: "Day 5 · John Climacus", summaryKa: "30-საფეხურიანი სულიერი ფსიქოლოგია და თვითშემეცნების კიბე.", summaryEn: "The 30-step Ladder of psychological insight from Sinai.", actionType: "atlas", targetId: "john-climacus", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 6, titleKa: "დღე 6 · მაქსიმე აღმსარებელი (ლეჩხუმი)", titleEn: "Day 6 · Maximus the Confessor", summaryKa: "კოსმოსური ლოგოსი, ადამიანის თავისუფალი ნება და საქართველოში განსვენება.", summaryEn: "Cosmic Logos, free will, and his final resting place in Georgia.", actionType: "atlas", targetId: "maximus", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 7, titleKa: "დღე 7 · გრიგოლ პალამა და ისიქაზმი", titleEn: "Day 7 · Gregory Palamas", summaryKa: "თაბორის შეუქმნელი ნათელი და ყურადღების კულტურა.", summaryEn: "Uncreated light and the contemplative stillness of heart.", actionType: "atlas", targetId: "palamas", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
    ],
  },
  {
    id: "sacred-art-7",
    titleKa: "ქრისტიანული ხელოვნება და კინო (7 დღე)",
    titleEn: "Sacred Art, Music & Cinema (7 Days)",
    subtitleKa: "ყინწვისის ფრესკიდან რუბლიოვამდე, რემბრანდტამდე, ბახამდე და ტარკოვსკიმდე",
    subtitleEn: "From Kintsvisi and Rublev to Rembrandt, Bach, and Tarkovsky",
    image: "/plates/rublev-trinity.jpg",
    days: [
      { day: 1, titleKa: "დღე 1 · ყინწვისის მთავარანგელოზი", titleEn: "Day 1 · Kintsvisi Archangel", summaryKa: "XIII საუკუნის ქართული ლაჟვარდი და აღდგომის მშვიდი სინათლე.", summaryEn: "13th-century Georgian lapis lazuli radiating Easter serenity.", actionType: "atlas", targetId: "david-builder", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 2, titleKa: "დღე 2 · იოანე დამასკელი: ხატის ფილოსოფია", titleEn: "Day 2 · John of Damascus on Icons", summaryKa: "რატომ არის მატერია, ფერი და ფორმა სილამაზისა და მადლის მატარებელი.", summaryEn: "Defending visible beauty and sacred art against iconoclasm.", actionType: "atlas", targetId: "john-damascus", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 3, titleKa: "დღე 3 · ანდრეი რუბლიოვის „სამება“", titleEn: "Day 3 · Rublev's Trinity", summaryKa: "უკუპერსპექტივა და ღია ადგილი მაგიდასთან მაყურებლისთვის.", summaryEn: "Reverse perspective leaving an open seat at the table for the viewer.", actionType: "atlas", targetId: "andrei-rublev", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 4, titleKa: "დღე 4 · დანტე ალიგიერი: „ღვთაებრივი კომედია“", titleEn: "Day 4 · Dante's Divine Comedy", summaryKa: "„სიყვარული, რომელიც ამოძრავებს მზესა და ვარსკვლავებს“.", summaryEn: "'The love that moves the sun and the other stars.'", actionType: "atlas", targetId: "dante", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 5, titleKa: "დღე 5 · იოჰან სებასტიან ბახი", titleEn: "Day 5 · Johann Sebastian Bach", summaryKa: "მათემატიკური პოლიფონია როგორც მუსიკალური თეოლოგია.", summaryEn: "Counterpoint and fugue as luminous musical architecture.", actionType: "atlas", targetId: "bach", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 6, titleKa: "დღე 6 · ანდრეი ტარკოვსკი: კინო როგორც ლოცვა", titleEn: "Day 6 · Andrei Tarkovsky", summaryKa: "დროის ქანდაკება, წყალი, ცეცხლი და სინდისის ძიება კინემატოგრაფში.", summaryEn: "Sculpting in time: memory, sacrifice, and conscience on film.", actionType: "atlas", targetId: "tarkovsky", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 7, titleKa: "დღე 7 · არვო პიარტი და სიჩუმის მუსიკა", titleEn: "Day 7 · Arvo Pärt's Tintinnabuli", summaryKa: "თანამედროვე მინიმალიზმი, სადაც ერთი ბგერა მთელ სამყაროს იტევს.", summaryEn: "Modern sacred minimalism born from deep silence.", actionType: "atlas", targetId: "arvo-part", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
    ],
  },
  {
    id: "science-cosmos-7",
    titleKa: "მეცნიერება, კოსმოსი და რწმენა (7 დღე)",
    titleEn: "Science, Cosmos & Faith (7 Days)",
    subtitleKa: "როგორ შექმნეს ასტრონომიის, ფიზიკისა და კოსმოლოგიის პიონერებმა თანამედროვე მეცნიერება",
    subtitleEn: "How pioneers of physics, astronomy, and cosmology saw wonder in the laws of nature",
    image: "/plates/kepler-portrait.jpg",
    days: [
      { day: 1, titleKa: "დღე 1 · დაბადება 1 და კოსმოსის წესრიგი", titleEn: "Day 1 · Genesis 1 & Intelligibility", summaryKa: "რატომ არის მეცნიერება შესაძლებელი? იმიტომ რომ სამყაროს აქვს გასაგები წესრიგი.", summaryEn: "Science thrives because the cosmos is rational and intelligible.", actionType: "atlas", targetId: "gen-1", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 2, titleKa: "დღე 2 · იოჰანეს კეპლერი: პლანეტების ჰარმონია", titleEn: "Day 2 · Johannes Kepler", summaryKa: "პლანეტების მოძრაობის კანონები როგორც „სამყაროს ჰარმონია“.", summaryEn: "Laws of planetary motion discovered as 'Harmony of the World.'", actionType: "atlas", targetId: "kepler", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 3, titleKa: "დღე 3 · გალილეო გალილეი: ორი წიგნი", titleEn: "Day 3 · Galileo's Two Books", summaryKa: "„ბიბლია გვასწავლის როგორ მივიდეთ ცაში, და არა როგორ მოძრაობს ცა“.", summaryEn: "Distinguishing poetic Scripture from mathematical astronomy.", actionType: "atlas", targetId: "galileo", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 4, titleKa: "დღე 4 · ისააკ ნიუტონი: გრავიტაცია და სინათლე", titleEn: "Day 4 · Isaac Newton", summaryKa: "უნივერსალური ფიზიკის კანონები და უსასრულო კოსმოსით გაოცება.", summaryEn: "Universal gravitation and awe before cosmic law.", actionType: "atlas", targetId: "newton", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 5, titleKa: "დღე 5 · მაიკლ ფარადეი: ელექტრომაგნეტიზმი", titleEn: "Day 5 · Michael Faraday", summaryKa: "თვითნასწავლი წიგნის მკინძავი, რომელმაც თანამედროვე ელექტროენერგია შექმნა.", summaryEn: "Humble bookbinder who unlocked electromagnetism for humanity.", actionType: "atlas", targetId: "faraday", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 6, titleKa: "დღე 6 · გეორგ კანტორი: უსასრულობის მათემატიკა", titleEn: "Day 6 · Georg Cantor", summaryKa: "სიმრავლეთა თეორია და უსასრულობის სხვადასხვა სიღრმის აღმოჩენა.", summaryEn: "Set theory and the breathtaking mathematics of infinity.", actionType: "atlas", targetId: "cantor", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 7, titleKa: "დღე 7 · ჟორჟ ლემეტრი: დიდი აფეთქება", titleEn: "Day 7 · Georges Lemaître", summaryKa: "ბელგიელი მღვდელი და ასტროფიზიკოსი — „პირველადი ატომის“ (Big Bang) ავტორი.", summaryEn: "Priest-physicist who formulated the Big Bang theory.", actionType: "atlas", targetId: "lemaitre", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
    ],
  },
  {
    id: "georgian-polyphony-7",
    titleKa: "ქართული პოლიფონია და სიტყვის მუსიკა (7 დღე)",
    titleEn: "Georgian Polyphony & Sacred Sound (7 Days)",
    subtitleKa: "იუნესკოს არამატერიალური შედევრი: როგორ იბადება სამხმიანი ჰარმონია და ჰიმნოგრაფია",
    subtitleEn: "UNESCO heritage: how three-voice Georgian chant turns theology into sound",
    image: "/plates/svetitskhoveli.jpg",
    days: [
      { day: 1, titleKa: "დღე 1 · სამხმიანობის თეოლოგია", titleEn: "Day 1 · Theology of Three Voices", summaryKa: "პირველი ხმა, მოძახილი და ბანი — ერთობა ინდივიდუალობის დაკარგვის გარეშე.", summaryEn: "Three independent melodies woven into one living chord.", actionType: "atlas", targetId: "ioane-zosime", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 2, titleKa: "დღე 2 · მიქაელ მოდრეკილის „იადგარი“ (X ს.)", titleEn: "Day 2 · Modrekili's 10th-c. Iadgari", summaryKa: "უძველესი ქართული ნევმირებული მუსიკალური ხელნაწერი ტაო-კლარჯეთიდან.", summaryEn: "Unique 10th-century Georgian musical notation from Shatberdi.", actionType: "atlas", targetId: "giorgi-mtatsmindeli", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 3, titleKa: "დღე 3 · „შენ ხარ ვენახი“ (XII ს.)", titleEn: "Day 3 · Shen Khar Venakhi", summaryKa: "მეფე დემეტრე I-ის უკვდავი ჰიმნი — ქართული კულტურის სავიზიტო ბარათი.", summaryEn: "King Demetre I's luminous hymn to beauty and grace.", actionType: "atlas", targetId: "david-builder", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 4, titleKa: "დღე 4 · გელათისა და სვეტიცხოვლის სკოლები", titleEn: "Day 4 · Gelati & Svetitskhoveli Schools", summaryKa: "დასავლეთ და აღმოსავლეთ საქართველოს კლასიკური სამგალობლო ტრადიციები.", summaryEn: "Classical Eastern and Western Georgian liturgical chant schools.", actionType: "atlas", targetId: "petritsi", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 5, titleKa: "დღე 5 · შემოქმედის გურული კილო", titleEn: "Day 5 · Shemokmedi School (Guria)", summaryKa: "ვირტუოზული კონტრაპუნქტი და ექვთიმე კერესელიძის მიერ გადარჩენილი 5,500 საგალობელი.", summaryEn: "Virtuosic counterpoint and 5,500 chants preserved for posterity.", actionType: "atlas", targetId: "ekvtime-takaishvili", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 6, titleKa: "დღე 6 · ფსალმუნთა გალობა ლიტურგიაში", titleEn: "Day 6 · Chanting the Psalms", summaryKa: "როგორ იქცა დავითის ფსალმუნები ქართული მრავალხმიანობის მთავარ ტექსტად.", summaryEn: "How the Psalter became the lyrical backbone of Georgian chant.", actionType: "bible", targetId: "PSA.102", actionLabelKa: "წაიკითხე ფსალმუნი 102", actionLabelEn: "Read Psalm 102" },
      { day: 7, titleKa: "დღე 7 · მუსიკა და კოსმოსი (ჩაკრულო კოსმოსში)", titleEn: "Day 7 · Georgian Voice in Space", summaryKa: "1977 წელს ვოიაჯერის ოქროს ფირფიტაზე გაგზავნილი ქართული მრავალხმიანობა.", summaryEn: "Georgian polyphony sailing beyond the solar system on Voyager.", actionType: "atlas", targetId: "bach", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
    ],
  },
  {
    id: "ethics-ai-era-7",
    titleKa: "ქრისტიანული ეთიკა და AI ეპოქა (7 დღე)",
    titleEn: "Christian Ethics in the AI Era (7 Days)",
    subtitleKa: "ადამიანის ღირსება, სინდისი, სტუმართმოყვარეობა და თავისუფლება ალგორითმების საუკუნეში",
    subtitleEn: "Human dignity, conscience, hospitality, and freedom in an age of algorithms",
    image: "/plates/arendt-portrait.jpg",
    days: [
      { day: 1, titleKa: "დღე 1 · ღვთის ხატება vs მონაცემთა წერტილი", titleEn: "Day 1 · Image of God vs. Data Point", summaryKa: "რატომ არ შეიძლება ადამიანის დაყვანა მხოლოდ მეტრიკებამდე და ეფექტურობამდე.", summaryEn: "Why human dignity can never be reduced to metrics or output.", actionType: "atlas", targetId: "gen-1", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 2, titleKa: "დღე 2 · კეთილი სამარიელი ციფრულ ქალაქში", titleEn: "Day 2 · Good Samaritan Today", summaryKa: "ვინ არის ჩემი მოყვასი ეკრანებს მიღმა რეალურ ცხოვრებაში?", summaryEn: "Recognizing the real neighbor right beside us beyond our screens.", actionType: "bible", targetId: "LUK.10", actionLabelKa: "წაიკითხე ლუკა 10", actionLabelEn: "Read Luke 10" },
      { day: 3, titleKa: "დღე 3 · სიმონა ვეილი: ყურადღების ეთიკა", titleEn: "Day 3 · Simone Weil on Attention", summaryKa: "ალგორითმული გაფანტულობის წინააღმდეგ — წმინდა ყურადღება როგორც სიყვარული.", summaryEn: "Pure attention as the antidote to distraction economy.", actionType: "atlas", targetId: "simone-weil", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 4, titleKa: "დღე 4 · ჰანა არენდტი: ფიქრის მოვალეობა", titleEn: "Day 4 · Hannah Arendt on Thinking", summaryKa: "რატომ იცავს კრიტიკული აზროვნება საზოგადოებას „ბოროტების ბანალურობისგან“.", summaryEn: "How independent moral thought guards society against conformity.", actionType: "atlas", targetId: "arendt", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 5, titleKa: "დღე 5 · ალან ტურინგი: რა შეუძლია მანქანას?", titleEn: "Day 5 · Alan Turing's Question", summaryKa: "სად გადის ზღვარი გამოთვლით ინტელექტსა და ცოცხალ ცნობიერებას შორის.", summaryEn: "Drawing the boundary between computation and moral presence.", actionType: "atlas", targetId: "turing", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 6, titleKa: "დღე 6 · ვაჟა-ფშაველა: პიროვნება და თემი", titleEn: "Day 6 · Vazha: Conscience vs. Crowd", summaryKa: "როგორ ინარჩუნებს ადამიანი ღირსებას მასობრივი წნეხის პირობებში.", summaryEn: "Standing by conscience and hospitality against mob pressure.", actionType: "atlas", targetId: "vazha-pshavela", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
      { day: 7, titleKa: "დღე 7 · მამარდაშვილი: ადამიანი როგორც ძალისხმევა", titleEn: "Day 7 · Mamardashvili: Effort of Being", summaryKa: "ადამიანად ყოფნა ყოველდღიური შეგნებული არჩევანია.", summaryEn: "Being human is an ongoing, irreplaceable act of conscience.", actionType: "atlas", targetId: "mamardashvili", actionLabelKa: "გახსენი ატლასზე", actionLabelEn: "Open in Atlas" },
    ],
  },
];

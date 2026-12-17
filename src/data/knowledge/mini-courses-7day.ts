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
      { day: 7, titleKa: "დღე 7 · მამარდაშვილი: აზრის ძალისხმევა", titleEn: "Day 7 · Mamardashvili: Conscious Effort", summaryKa: "თავისუფალი პიროვნების დაბადება XX საუკუნის თბილისში.", summaryEn: "Awakening free personal consciousness in modern Tbilisi.", actionType: "atlas", targetId: "mamardashvili", actionLabelKa: "გახსენი ატლასზე →", actionLabelEn: "Open in Atlas →" },
    ],
  },
];

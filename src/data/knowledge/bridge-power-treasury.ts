export interface BridgeChapter {
  number: string;
  period: string;
  relatedNodeId: string;
  ka: { title: string; whatHappened: string; whyMattersForNt: string };
  en: { title: string; whatHappened: string; whyMattersForNt: string };
}

export interface BiblicalEraRibbonItem {
  order: string;
  years: string;
  relatedNodeId: string;
  ka: { era: string; keyFigures: string; coreStory: string };
  en: { era: string; keyFigures: string; coreStory: string };
}

export interface ChurchPowerModel {
  number: string;
  period: string;
  relatedNodeId: string;
  ka: { model: string; howWorked: string; strength: string; risk: string };
  en: { model: string; howWorked: string; strength: string; risk: string };
}

export interface GoldenQuote {
  id: string;
  theme: "love" | "freedom" | "stillness" | "truth" | "friendship" | "suffering";
  year: string;
  relatedNodeId: string;
  ka: { quote: string; author: string; source: string };
  en: { quote: string; author: string; source: string };
}

export interface DesertCityRoom {
  roomNumber: string;
  era: string;
  image: string;
  relatedNodeId: string;
  ka: { title: string; subtitle: string; curatorNote: string; quote: string };
  en: { title: string; subtitle: string; curatorNote: string; quote: string };
}

/** 1. The 400-Year Intertestamental Bridge (430 BC – 4 BC) */
export const INTERTESTAMENTAL_BRIDGE: BridgeChapter[] = [
  { number: "01", period: "336–323 ძვ.წ.", relatedNodeId: "aristotle",
    ka: { title: "ალექსანდრე მაკედონელი და ელინიზმი", whatHappened: "არისტოტელეს მოწაფე ალექსანდრემ ბერძნული ენა (კოინე) მთელი ხმელთაშუაზღვისპირეთისა და ახლო აღმოსავლეთის საერთაშორისო ენად აქცია.", whyMattersForNt: "სწორედ ამ საერთო ენაზე დაიწერა ახალი აღთქმა — რომ იერუსალიმიდან რომამდე ყველას წაეკითხა." },
    en: { title: "Alexander the Great & Hellenism", whatHappened: "Aristotle's student made Koine Greek the common international language across the Mediterranean and Near East.", whyMattersForNt: "Allowed the New Testament to be written in one universal language read from Jerusalem to Rome." } },
  { number: "02", period: "~250 ძვ.წ.", relatedNodeId: "septuagint",
    ka: { title: "სეპტუაგინტა — ბიბლიის თარგმნა ალექსანდრიაში", whatHappened: "ეგვიპტის ალექსანდრიაში 70-მა ებრაელმა მეცნიერმა ძველი აღთქმა ბერძნულად თარგმნა.", whyMattersForNt: "სახარებები და პავლე მოციქული ძველ აღთქმას სწორედ სეპტუაგინტიდან ციტირებენ — აქედან ითარგმნა ძველი ქართული ბიბლიაც." },
    en: { title: "The Septuagint in Alexandria", whatHappened: "Jewish scholars in Alexandria translated Hebrew Scripture into Greek.", whyMattersForNt: "Became the Bible quoted by the Apostles and the parent text of the classical Georgian Bible." } },
  { number: "03", period: "167–160 ძვ.წ.", relatedNodeId: "maccabees-1",
    ka: { title: "მაკაბელთა აჯანყება და სინდისის თავისუფლება", whatHappened: "იუდა მაკაბელმა დაიცვა იერუსალიმის ტაძარი და სინდისის თავისუფლება ელინისტური იძულებისგან.", whyMattersForNt: "აქ დაიბადა ხანუქას დღესასწაული (იოან. 10:22) და გაძლიერდა მესიის მოლოდინი." },
    en: { title: "The Maccabean Revolt", whatHappened: "Judas Maccabeus defended religious freedom and rededicated the Jerusalem Temple.", whyMattersForNt: "Birthed the Feast of Dedication (John 10:22) and intensified Messianic hope." } },
  { number: "04", period: "~150 ძვ.წ. – 68 ახ.წ.", relatedNodeId: "qumran",
    ka: { title: "ყუმრანის (მკვდარი ზღვის) გრაგნილები", whatHappened: "უდაბნოს მღვიმეებში გადამალული 900-ზე მეტი უძველესი ხელნაწერი, მათ შორის ესაიას სრული გრაგნილი.", whyMattersForNt: "1947 წელს აღმოჩენილმა გრაგნილებმა 1000 წლით უკან გადასწია ბიბლიის ხელნაწერი მტკიცებულება და აჩვენა იოანე ნათლისმცემლის ეპოქის სულიერი გარემო." },
    en: { title: "Dead Sea Scrolls (Qumran)", whatHappened: "Over 900 manuscripts hidden in desert caves, including the complete Great Isaiah Scroll.", whyMattersForNt: "Confirmed the remarkable preservation of Old Testament texts and illuminated John the Baptist's world." } },
  { number: "05", period: "~20 ძვ.წ. – 50 ახ.წ.", relatedNodeId: "philo",
    ka: { title: "ფილონ ალექსანდრიელი — ებრაული წერილი და პლატონი", whatHappened: "ალექსანდრიელმა ებრაელმა ფილოსოფოსმა ბიბლიური შესაქმე პლატონის „ლოგოსის“ ენაზე განმარტა.", whyMattersForNt: "მოამზადა ინტელექტუალური ნიადაგი იოანეს სახარებისა და ადრეული ქრისტიანი მოაზროვნეებისთვის." },
    en: { title: "Philo of Alexandria", whatHappened: "Synthesized Hebrew Scripture with Platonic philosophy using the concept of the 'Logos.'", whyMattersForNt: "Prepared the intellectual vocabulary for John's Gospel and early Alexandrian Fathers." } },
  { number: "06", period: "63 ძვ.წ. – I ს.", relatedNodeId: "paul-athens",
    ka: { title: "რომაული გზები და Pax Romana", whatHappened: "რომის იმპერიამ ააშენა 80,000 კმ ქვაფენილიანი გზა და საზღვაო მარშრუტები.", whyMattersForNt: "ამ გზებმა შესაძლებელი გახადა პავლე მოციქულის მოგზაურობები და სახარების სწრაფი გავრცელება მთელ სამყაროში." },
    en: { title: "Roman Roads & Pax Romana", whatHappened: "Rome engineered 80,000 km of paved roads and safe Mediterranean sea lanes.", whyMattersForNt: "Enabled St. Paul's journeys and the rapid spread of Christian letters across three continents." } },
];

/** 2. Biblical Eras Chronological Ribbon (2000 BC – 100 AD) */
export const BIBLICAL_ERAS_RIBBON: BiblicalEraRibbonItem[] = [
  { order: "01", years: "~2000–1600 ძვ.წ.", relatedNodeId: "gen-1",
    ka: { era: "მამამთავრები", keyFigures: "აბრაამი, სარა, ისააკი, იაკობი, იოსები", coreStory: "აღთქმის დასაწყისი, მოგზაურობა ურიდან ქანაანში და ეგვიპტეში დასახლება." },
    en: { era: "The Patriarchs", keyFigures: "Abraham, Sarah, Isaac, Jacob, Joseph", coreStory: "The covenant promise begins, leading from Ur to Canaan and Egypt." } },
  { order: "02", years: "~1250–1200 ძვ.წ.", relatedNodeId: "exodus",
    ka: { era: "გამოსვლა და სინას მთა", keyFigures: "მოსე, აარონი, მირიამი, იესო ნავეს ძე", coreStory: "მონობიდან გათავისუფლება, პასექი და ათი მცნების მიღება." },
    en: { era: "Exodus & Sinai", keyFigures: "Moses, Aaron, Miriam, Joshua", coreStory: "Liberation from slavery, Passover, and the Ten Commandments." } },
  { order: "03", years: "~1050–930 ძვ.წ.", relatedNodeId: "ps-110",
    ka: { era: "ერთიანი სამეფო და სიბრძნე", keyFigures: "სამუელი, დავითი, სოლომონი", coreStory: "იერუსალიმის გაერთიანება, პირველი ტაძარი, ფსალმუნები და იგავნი." },
    en: { era: "United Kingdom & Wisdom", keyFigures: "Samuel, David, Solomon", coreStory: "Jerusalem united, First Temple built, Psalms and Proverbs composed." } },
  { order: "04", years: "930–586 ძვ.წ.", relatedNodeId: "isa-53",
    ka: { era: "წინასწარმეტყველთა ხანა", keyFigures: "ელია, ამოსი, ოსია, ესაია, მიქა, იერემია", coreStory: "სოციალური სამართლიანობისა და იმედის ხმა ომებისა და იმპერიების ფონზე." },
    en: { era: "Age of the Prophets", keyFigures: "Elijah, Amos, Hosea, Isaiah, Micah, Jeremiah", coreStory: "Fearless calls for justice and mercy amid Assyrian and Babylonian threats." } },
  { order: "05", years: "586–430 ძვ.წ.", relatedNodeId: "daniel",
    ka: { era: "ბაბილონის ტყვეობა და დაბრუნება", keyFigures: "ეზეკიელი, დანიელი, ესთერი, ეზრა, ნეემია", coreStory: "გამოცდა უცხო მიწაზე, იერუსალიმში დაბრუნება და მეორე ტაძრის აღდგენა." },
    en: { era: "Exile & Return", keyFigures: "Ezekiel, Daniel, Esther, Ezra, Nehemiah", coreStory: "Faithfulness in Babylon, return home, and rebuilding Jerusalem." } },
  { order: "06", years: "430–4 ძვ.წ.", relatedNodeId: "septuagint",
    ka: { era: "400-წლიანი ხიდის ეპოქა", keyFigures: "სეპტუაგინტის მთარგმნელები, ზირაქი, მაკაბელები, ფილონი", coreStory: "ებრაული რწმენისა და ბერძნული ფილოსოფიის დიდი შეხვედრა." },
    en: { era: "The 400-Year Bridge", keyFigures: "Septuagint scholars, Ben Sira, Maccabees, Philo", coreStory: "Historic encounter of Hebrew Scripture with Greek language and thought." } },
  { order: "07", years: "~4 ძვ.წ. – 33 ახ.წ.", relatedNodeId: "matthew-sermon",
    ka: { era: "სახარებების ეპოქა", keyFigures: "იესო ქრისტე, ღვთისმშობელი, იოანე ნათლისმცემელი, მოციქულები", coreStory: "მთაზე ქადაგება, იგავები, განკურნებები, ჯვარცმა და აღდგომა." },
    en: { era: "The Gospels", keyFigures: "Jesus Christ, Mary, John the Baptist, the Twelve", coreStory: "Sermon on the Mount, parables, healing, Cross, and Resurrection." } },
  { order: "08", years: "33–100 ახ.წ.", relatedNodeId: "paul-athens",
    ka: { era: "მოციქულთა ეპოქა", keyFigures: "პეტრე, პავლე, იოანე, ლუკა, ანდრია (საქართველოში)", coreStory: "სულთმოფენობა, ეპისტოლეების დაწერა და ქრისტიანობის გავრცელება 3 კონტინენტზე." },
    en: { era: "Apostolic Age", keyFigures: "Peter, Paul, John, Luke, Andrew (in Georgia)", coreStory: "Pentecost, Epistles, and the Gospel spreading across three continents." } },
];

/** 3. Church & Power — 5 Historical Models (#40) */
export const CHURCH_AND_POWER_MODELS: ChurchPowerModel[] = [
  { number: "01", period: "33–313 წწ.", relatedNodeId: "justin-martyr",
    ka: { model: "მიწისქვეშა დევნილი ეკლესია", howWorked: "სახელმწიფოსგან სრულიად დამოუკიდებელი მცირე თემები, რომლებიც კატაკომბებსა და სახლებში იკრიბებოდნენ.", strength: "უდიდესი ზნეობრივი სიწმინდე, სოლიდარობა და სინდისის თავისუფლება.", risk: "მუდმივი ფიზიკური დევნა და წიგნების განადგურების საფრთხე." },
    en: { model: "Underground Persecuted Church", howWorked: "Small grassroots communities entirely independent of imperial power.", strength: "Extraordinary moral clarity, charity, and freedom of conscience.", risk: "Recurring persecution and destruction of manuscripts." } },
  { number: "02", period: "313–380 წწ.", relatedNodeId: "nicaea-325",
    ka: { model: "კონსტანტინეს შემობრუნება (მილანის ედიქტი)", howWorked: "ქრისტიანობა კანონიერი გახდა; აშენდა ტაძრები, საავადმყოფოები და სკოლები.", strength: "საჯარო ქველმოქმედება (ბასილიადა), საეკლესიო კრებები და განათლების გავრცელება.", risk: "პოლიტიკური კარიერიზმისა და იმპერატორთა ჩარევის ცდუნება." },
    en: { model: "Constantinian Shift (Edict of Milan)", howWorked: "Legalization of Christianity, public hospitals, schools, and ecumenical councils.", strength: "Public philanthropy (St. Basil) and flourishing scholarship.", risk: "Temptation of political conformity and imperial interference." } },
  { number: "03", period: "VI–XIII სს.", relatedNodeId: "petritsi",
    ka: { model: "ბიზანტიურ-ქართული „სიმფონია“", howWorked: "იდეალი, სადაც სახელმწიფო და ეკლესია თანამშრომლობენ, მაგრამ არ ერწყმიან ერთმანეთს (მაგ. დავით აღმაშენებელი და გელათი).", strength: "სამონასტრო აკადემიების, არქიტექტურისა და ლიტერატურის ოქროს ხანა.", risk: "როცა მეფე სუსტი ან ავტორიტარი იყო, ეკლესიის კრიტიკული ხმა (მაგ. მაქსიმე აღმსარებელი) იდევნებოდა." },
    en: { model: "Byzantine-Georgian 'Symphonia'", howWorked: "Ideal of harmony between civil governance and spiritual conscience (e.g., King David & Gelati).", strength: "Golden ages of architecture, academies, and sacred art.", risk: "Whenever emperors overreached, prophetic voices like St. Maximus faced exile." } },
  { number: "04", period: "XI–XVI სს.", relatedNodeId: "aquinas",
    ka: { model: "შუა საუკუნეების დასავლური პაპობა", howWorked: "ეკლესიამ მოიპოვა დამოუკიდებელი პოლიტიკური და სამართლებრივი ავტორიტეტი მეფეთა წინაშე.", strength: "უნივერსიტეტების (ბოლონია, პარიზი, ოქსფორდი) და საერთაშორისო სამართლის დაბადება.", risk: "საერო ძალაუფლების ზრდამ გამოიწვია კორუფცია და XVI საუკუნის რეფორმაციის კრიზისი." },
    en: { model: "Medieval Western Papacy", howWorked: "Strong centralized ecclesiastical independence balancing European monarchs.", strength: "Midwifed Europe's universities (Bologna, Paris, Oxford) and canon law.", risk: "Excessive temporal power fueled corruption and the 16th-century crisis." } },
  { number: "05", period: "XVIII–XXI სს.", relatedNodeId: "ilia-chavchavadze",
    ka: { model: "სეკულარული სახელმწიფო და სინდისის თავისუფლება", howWorked: "სახელმწიფო და ეკლესია ინსტიტუციურად გამიჯნულია; რწმენა თავისუფალი არჩევანია და არა იძულება.", strength: "რწმენა თავისუფლდება პოლიტიკური ზეწოლისგან და უბრუნდება პირველი საუკუნის გულწრფელობას.", risk: "მომხმარებლური ინდივიდუალიზმი და საერთო ზნეობრივი ენის დაკარგვა." },
    en: { model: "Secular Democracy & Freedom of Conscience", howWorked: "Institutional separation of church and state protecting free belief and non-belief alike.", strength: "Frees faith from state coercion, restoring authentic personal choice.", risk: "Hyper-individualism and loss of shared civic memory." } },
];

/** 4. Exhibition III: "Desert & City" (4 Gallery Rooms) */
export const DESERT_CITY_EXHIBITION_ROOMS: DesertCityRoom[] = [
  { roomNumber: "01", era: "51 ახ.წ.", image: "/plates/school-of-athens.jpg", relatedNodeId: "paul-athens",
    ka: { title: "დარბაზი I · ქალაქის მოედანი (ათენის არეოპაგი)", subtitle: "პავლე მოციქული ფილოსოფოსთა გარემოცვაში", curatorNote: "ქრისტიანობა პირველივე დღეებიდან ქალაქის ცენტრში — ბაზარზე, უნივერსიტეტსა და არეოპაგზე — ღია დიალოგით შევიდა.", quote: "„მასში ვცოცხლობთ, ვმოძრაობთ და ვარსებობთ.“ (საქმ. 17:28)" },
    en: { title: "Room I · The Public Square (Athens Areopagus)", subtitle: "St. Paul in Dialogue with Philosophers", curatorNote: "From its first generation, Christianity entered the heart of the city — engaging poets, Stoics, and public debate.", quote: "'In Him we live and move and have our being.' (Acts 17:28)" } },
  { roomNumber: "02", era: "IV–VI სს.", image: "/plates/sinai-monastery.jpg", relatedNodeId: "evagrius",
    ka: { title: "დარბაზი II · უდაბნოს ქალაქმყოფელნი", subtitle: "ეგვიპტე, სინა, დავით გარეჯი და ტაო-კლარჯეთი", curatorNote: "როცა მეგაპოლისი ხმაურით ივსებოდა, უდაბნოს მამები სიჩუმეში მიდიოდნენ — და უდაბნოებს განათლებისა და სულიერი სიმშვიდის ქალაქებად აქცევდნენ.", quote: "„შეიცანი საკუთარი გული და მთელ ქალაქს მოუტან მშვიდობას.“" },
    en: { title: "Room II · Citizens of the Desert", subtitle: "Egypt, Sinai, David Gareja & Tao-Klarjeti", curatorNote: "When imperial cities grew deafening, desert elders turned wilderness caves into laboratories of inner peace and literacy.", quote: "'Acquire inner peace, and thousands around you will be healed.'" } },
  { roomNumber: "03", era: "372 ახ.წ.", image: "/plates/basil-icon.jpg", relatedNodeId: "basil-great",
    ka: { title: "დარბაზი III · ბასილიადა — თანაგრძნობის ქალაქი", subtitle: "წმ. ბასილი დიდი (კაპადოკია)", curatorNote: "უდაბნოდან დაბრუნებულმა ბასილიმ ქალაქის კართან ააშენა ახალი ქალაქი — უფასო საავადმყოფო, სასწავლებელი და სასტუმრო მგზავრებისთვის.", quote: "„უდაბნოს სიჩუმე ქალაქის სიყვარულად უნდა იქცეს.“" },
    en: { title: "Room III · The Basiliad — City of Mercy", subtitle: "St. Basil the Great (Cappadocia)", curatorNote: "Returning from solitude, Basil built a new city at Caesarea's gates: free hospitals, workshops, and guest houses.", quote: "Contemplation in the desert bears fruit as compassion in the city." } },
  { roomNumber: "04", era: "XII–XXI სს.", image: "/plates/gelati-monastery.jpg", relatedNodeId: "petritsi",
    ka: { title: "დარბაზი IV · გელათი და თანამედროვე მეგაპოლისი", subtitle: "მონასტერი, უნივერსიტეტი და ციფრული სამყარო", curatorNote: "გელათის აკადემიამ დაამტკიცა, რომ „უდაბნო“ (სიჩუმე) და „ქალაქი“ (მეცნიერება და ხელოვნება) ერთ ეზოში ცხოვრობს — სწორედ ამ ბალანსს ეძებს XXI საუკუნის ადამიანიც.", quote: "სიჩუმის გარეშე ქალაქი იღლება; ქალაქის გარეშე სიჩუმე მარტოვდება." },
    en: { title: "Room IV · Gelati & the Modern Metropolis", subtitle: "Monastery, University & Digital Culture", curatorNote: "Gelati Academy proved that stillness ('desert') and scholarship ('city') belong in the same courtyard.", quote: "Without stillness the city burns out; without the city stillness turns inward." } },
];

/** 5. Treasury of 30 Timeless Quotes (Filterable by Theme + 1-Click Copy) */
export const GOLDEN_QUOTES_TREASURY: GoldenQuote[] = [
  { id: "q01", theme: "love", year: "55 ახ.წ.", relatedNodeId: "corinthians-13",
    ka: { quote: "სიყვარული სულგრძელია და ტკბილი; სიყვარულს არ შურს, არ ქედმაღლობს.", author: "პავლე მოციქული", source: "1 კორინთელთა 13:4" },
    en: { quote: "Love is patient, love is kind; it does not envy, it does not boast.", author: "Apostle Paul", source: "1 Corinthians 13:4" } },
  { id: "q02", theme: "love", year: "~1200 წ.", relatedNodeId: "rustaveli",
    ka: { quote: "რასაცა გასცემ შენია, რაც არა — დაკარგულია.", author: "შოთა რუსთაველი", source: "ვეფხისტყაოსანი" },
    en: { quote: "What you give away is yours forever; what you keep is lost.", author: "Shota Rustaveli", source: "Knight in the Panther's Skin" } },
  { id: "q03", theme: "love", year: "IV ს.", relatedNodeId: "chrysostom",
    ka: { quote: "თუ ვერ ხედავ ქრისტეს ღარიბში, ვერც ოქროს ბარძიმში იპოვი მას.", author: "წმ. იოანე ოქროპირი", source: "მათეს სახარების განმარტება" },
    en: { quote: "If you cannot find Christ in the beggar at the door, you will not find Him in the golden chalice.", author: "St. John Chrysostom", source: "Homilies on Matthew" } },
  { id: "q04", theme: "love", year: "90 ახ.წ.", relatedNodeId: "first-john",
    ka: { quote: "სრულყოფილი სიყვარული განდევნის შიშს.", author: "იოანე ღვთისმეტყველი", source: "1 იოანე 4:18" },
    en: { quote: "Perfect love casts out fear.", author: "John the Evangelist", source: "1 John 4:18" } },
  { id: "q05", theme: "love", year: "XVII ს.", relatedNodeId: "pascal",
    ka: { quote: "გულს თავისი მიზეზები აქვს, რომლებიც გონებამ არ იცის.", author: "ბლეზ პასკალი", source: "აზრები (Pensées)" },
    en: { quote: "The heart has its reasons which reason knows nothing of.", author: "Blaise Pascal", source: "Pensées" } },

  { id: "q06", theme: "freedom", year: "90 ახ.წ.", relatedNodeId: "john-1",
    ka: { quote: "შეიცნობთ ჭეშმარიტებას და ჭეშმარიტება გაგათავისუფლებთ.", author: "იოანეს სახარება", source: "იოანე 8:32" },
    en: { quote: "You will know the truth, and the truth will set you free.", author: "Gospel of John", source: "John 8:32" } },
  { id: "q07", theme: "freedom", year: "379 ახ.წ.", relatedNodeId: "gregory-nyssa",
    ka: { quote: "ვინ გაყიდის მას, ვინც ღმერთის ხატად და თავისუფლებისთვისაა შექმნილი?", author: "წმ. გრიგოლ ნოსელი", source: "ეკლესიასტეს 4-ე ჰომილია" },
    en: { quote: "Who dares buy or sell a human being created in the image of God for freedom?", author: "St. Gregory of Nyssa", source: "Homily IV on Ecclesiastes" } },
  { id: "q08", theme: "freedom", year: "VII ს.", relatedNodeId: "maximus",
    ka: { quote: "სიყვარული იძულებით შეუძლებელია — მხოლოდ თავისუფალი ნება იძლევა ნამდვილ ერთობას.", author: "წმ. მაქსიმე აღმსარებელი", source: "თავნი სიყვარულისათვის" },
    en: { quote: "Love cannot be coerced — only a free will can enter true communion.", author: "St. Maximus the Confessor", source: "Centuries on Love" } },
  { id: "q09", theme: "freedom", year: "1980-იანი წწ.", relatedNodeId: "mamardashvili",
    ka: { quote: "ადამიანად ყოფნა ყოველდღიური ძალისხმევაა და არა ავტოპილოტი.", author: "მერაბ მამარდაშვილი", source: "ლექციები ცნობიერებაზე" },
    en: { quote: "Being human is a continuous effort of consciousness, never autopilot.", author: "Merab Mamardashvili", source: "Lectures on Consciousness" } },
  { id: "q10", theme: "freedom", year: "180 ახ.წ.", relatedNodeId: "irenaeus",
    ka: { quote: "ღვთის დიდება არის ცოცხალი ადამიანი.", author: "წმ. ირინეოს ლიონელი", source: "Adversus Haereses IV.20.7" },
    en: { quote: "The glory of God is a human being fully alive.", author: "St. Irenaeus of Lyons", source: "Against Heresies IV.20.7" } },

  { id: "q11", theme: "stillness", year: "1942 წ.", relatedNodeId: "simone-weil",
    ka: { quote: "ყურადღება სულგრძელობის უიშვიათესი და უწმინდესი ფორმაა.", author: "სიმონა ვეილი", source: "წერილები" },
    en: { quote: "Attention is the rarest and purest form of generosity.", author: "Simone Weil", source: "Letters" } },
  { id: "q12", theme: "stillness", year: "IV ს.", relatedNodeId: "evagrius",
    ka: { quote: "ვერ შეაჩერებ აზრებს, რომ თავზე არ იფრინონ, მაგრამ შეგიძლია ბუდე არ გააკეთებინო.", author: "უდაბნოს მამები", source: "ევაგრეს ტრადიცია" },
    en: { quote: "You cannot stop birds from flying overhead, but you can keep them from nesting in your hair.", author: "Desert Fathers", source: "Evagrian Tradition" } },
  { id: "q13", theme: "stillness", year: "~1000 ძვ.წ.", relatedNodeId: "ps-110",
    ka: { quote: "დადუმდით და იცოდეთ, რომ მე ვარ ღმერთი.", author: "ფსალმუნნი", source: "ფსალმუნი 45:11 (46:10)" },
    en: { quote: "Be still, and know that I am God.", author: "Psalms", source: "Psalm 46:10" } },
  { id: "q14", theme: "stillness", year: "397 ახ.წ.", relatedNodeId: "augustine",
    ka: { quote: "მოუსვენარია ჩვენი გული, სანამ შენში არ ჰპოვებს სიმშვიდეს.", author: "ნეტარი ავგუსტინე", source: "აღსარებანი I.1" },
    en: { quote: "Our hearts are restless until they find their rest in You.", author: "St. Augustine", source: "Confessions I.1" } },
  { id: "q15", theme: "stillness", year: "XIV ს.", relatedNodeId: "palamas",
    ka: { quote: "სულის სიმშვიდე იწყება მაშინ, როცა გონება გულში ჩადის და ხმაური ჩერდება.", author: "წმ. გრიგოლ პალამა", source: "ტრიადები" },
    en: { quote: "Inner stillness begins when the restless mind descends into the watchfulness of the heart.", author: "St. Gregory Palamas", source: "Triads" } },

  { id: "q16", theme: "truth", year: "~150 ძვ.წ.", relatedNodeId: "septuagint",
    ka: { quote: "დიდია ჭეშმარიტება და ყოველივეს სძლევს.", author: "1 ეზდრა (სეპტუაგინტა)", source: "1 ეზდრა 4:41" },
    en: { quote: "Great is truth, and mighty above all things.", author: "1 Esdras (Septuagint)", source: "1 Esdras 4:41" } },
  { id: "q17", theme: "truth", year: "II ს.", relatedNodeId: "justin-martyr",
    ka: { quote: "ყველაფერი, რაც ჭეშმარიტად თქმულა ნებისმიერ კულტურაში, ჩვენ გვეკუთვნის.", author: "წმ. იუსტინე ფილოსოფოსი", source: "მეორე აპოლოგია" },
    en: { quote: "Whatever things were rightly said among all people belong to us.", author: "St. Justin Martyr", source: "Second Apology" } },
  { id: "q18", theme: "truth", year: "XII ს.", relatedNodeId: "petritsi",
    ka: { quote: "გონების ნათელი და რწმენის სიღრმე ერთსა და იმავე ჭეშმარიტებას ემსახურება.", author: "იოანე პეტრიწი", source: "გელათის აკადემია" },
    en: { quote: "Clarity of intellect and depth of faith serve the very same Truth.", author: "Ioane Petritsi", source: "Gelati Academy" } },
  { id: "q19", theme: "truth", year: "XVII ს.", relatedNodeId: "kepler",
    ka: { quote: "მეცნიერება არის ღვთის ფიქრების წაკითხვა სამყაროს წიგნში.", author: "იოჰანეს კეპლერი", source: "სამყაროს ჰარმონია" },
    en: { quote: "Science is thinking God's thoughts after Him.", author: "Johannes Kepler", source: "Harmonices Mundi" } },
  { id: "q20", theme: "truth", year: "XIX ს.", relatedNodeId: "ilia-chavchavadze",
    ka: { quote: "მოძრაობა და მარტო მოძრაობა არის ქვეყნის ღონისა და სიცოცხლის მიმცემი.", author: "წმ. ილია ჭავჭავაძე", source: "მგზავრის წერილები" },
    en: { quote: "Movement, and movement alone, gives life and strength to a nation.", author: "St. Ilia Chavchavadze", source: "Letters of a Traveler" } },

  { id: "q21", theme: "friendship", year: "~180 ძვ.წ.", relatedNodeId: "sirach",
    ka: { quote: "ერთგული მეგობარი ძლიერი საფარველია; ვინც იგი იპოვა, საგანძური იპოვა.", author: "სიბრძნე ზირაქისა", source: "ზირაქი 6:14" },
    en: { quote: "A faithful friend is a sturdy shelter; whoever finds one has found a treasure.", author: "Book of Sirach", source: "Sirach 6:14" } },
  { id: "q22", theme: "friendship", year: "~1200 წ.", relatedNodeId: "rustaveli",
    ka: { quote: "ვინ მოყვარესა არ ეძებს, იგი თავისა მტერია.", author: "შოთა რუსთაველი", source: "ვეფხისტყაოსანი" },
    en: { quote: "Whoever seeks no friend is their own worst enemy.", author: "Shota Rustaveli", source: "Knight in the Panther's Skin" } },
  { id: "q23", theme: "friendship", year: "IV ს.", relatedNodeId: "gregory-nazianzus",
    ka: { quote: "ერთი სული ორ სხეულში — ასეთია ნამდვილი მეგობრობა სიკეთეში.", author: "წმ. გრიგოლ ღვთისმეტყველი", source: "სიტყვა ბასილი დიდზე" },
    en: { quote: "One soul dwelling in two bodies — such is true friendship in goodness.", author: "St. Gregory of Nazianzus", source: "Oration on St. Basil" } },
  { id: "q24", theme: "friendship", year: "XVIII ს.", relatedNodeId: "sulkhan-saba",
    ka: { quote: "სიბრძნე სიცრუისა გვასწავლის, როგორ გავარჩიოთ ერთგული მეგობარი ყალბი მლიქვნელისგან.", author: "სულხან-საბა ორბელიანი", source: "სიბრძნე სიცრუისა" },
    en: { quote: "Wisdom teaches us to tell a loyal friend from a flattering shadow.", author: "Sulkhan-Saba Orbeliani", source: "Wisdom of Lies" } },
  { id: "q25", theme: "friendship", year: "90 ახ.წ.", relatedNodeId: "john-1",
    ka: { quote: "იმაზე დიდი სიყვარული არავის აქვს, ვიდრე იმას, ვინც საკუთარ სულს დადებს მეგობრებისთვის.", author: "იოანეს სახარება", source: "იოანე 15:13" },
    en: { quote: "Greater love has no one than this: to lay down one's life for one's friends.", author: "Gospel of John", source: "John 15:13" } },

  { id: "q26", theme: "suffering", year: "~500 ძვ.წ.", relatedNodeId: "job",
    ka: { quote: "ყურით მსმენოდა შენზე, ახლა კი ჩემმა თვალმა გიხილა.", author: "იობის წიგნი", source: "იობი 42:5" },
    en: { quote: "My ears had heard of You, but now my eyes have seen You.", author: "Book of Job", source: "Job 42:5" } },
  { id: "q27", theme: "suffering", year: "XIV ს.", relatedNodeId: "dionysius",
    ka: { quote: "ყველაფერი კარგად იქნება, და ყოველგვარი საქმე კარგად დასრულდება.", author: "იულიანა ნორვიჩელი", source: "გამოცხადებანი" },
    en: { quote: "All shall be well, and all manner of thing shall be well.", author: "Julian of Norwich", source: "Revelations of Divine Love" } },
  { id: "q28", theme: "suffering", year: "XIX ს.", relatedNodeId: "dostoevsky",
    ka: { quote: "სილამაზე გადაარჩენს სამყაროს.", author: "ფიოდორ დოსტოევსკი", source: "იდიოტი" },
    en: { quote: "Beauty will save the world.", author: "Fyodor Dostoevsky", source: "The Idiot" } },
  { id: "q29", theme: "suffering", year: "95 ახ.წ.", relatedNodeId: "revelation",
    ka: { quote: "მოსწმენდს ღმერთი ყოველ ცრემლს მათი თვალებიდან... აჰა, ყოველივეს ახალს ვქმნი.", author: "გამოცხადება", source: "გამოცხადება 21:4–5" },
    en: { quote: "He will wipe every tear from their eyes... Behold, I am making all things new.", author: "Book of Revelation", source: "Revelation 21:4–5" } },
  { id: "q30", theme: "suffering", year: "XX ს.", relatedNodeId: "grigol-peradze",
    ka: { quote: "სამშობლოსა და ადამიანის სიყვარული სიკვდილზე უფრო ძლიერია.", author: "წმ. გრიგოლ ფერაძე", source: "წერილები და მოწამეობა (1942)" },
    en: { quote: "Love for humanity and truth stands stronger than death itself.", author: "St. Grigol Peradze", source: "Letters & Witness (1942)" } },
];

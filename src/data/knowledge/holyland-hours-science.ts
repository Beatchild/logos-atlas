export interface HolyLandGeorgianSite {
  id: string;
  era: string;
  coords: string;
  relatedNodeId: string;
  ka: {
    name: string;
    keyFigures: string;
    significance: string;
    historicalFact: string;
  };
  en: {
    name: string;
    keyFigures: string;
    significance: string;
    historicalFact: string;
  };
}

export interface LiturgyHourEntry {
  id: string;
  number: string;
  timeLabel: string;
  startHour: number;
  endHour: number;
  relatedNodeId: string;
  ka: {
    name: string;
    ancientTheme: string;
    modernPause: string;
  };
  en: {
    name: string;
    ancientTheme: string;
    modernPause: string;
  };
}

export interface FaithSciencePioneer {
  id: string;
  years: string;
  field: string;
  relatedNodeId: string;
  ka: {
    name: string;
    breakthrough: string;
    quote: string;
    whyItMatters: string;
  };
  en: {
    name: string;
    breakthrough: string;
    quote: string;
    whyItMatters: string;
  };
}

/** 1. Georgians in the Holy Land (5th–17th c.) */
export const GEORGIANS_IN_HOLY_LAND: HolyLandGeorgianSite[] = [
  {
    id: "bir-el-qutt",
    era: "430 წ.",
    coords: "31.73°N 35.21°E",
    relatedNodeId: "peter-iberian",
    ka: {
      name: "ბირ ელ-ყუტის ქართული მონასტერი",
      keyFigures: "პეტრე იბერი, მამა ბაკური, ანტონი",
      significance: "აქ აღმოჩნდა მსოფლიოში უძველესი დათარიღებული ქართული ასომთავრული წარწერები (430 წ.) — იერუსალიმსა და ბეთლემს შორის.",
      historicalFact: "1952 წელს იტალიელმა არქეოლოგმა ვირჯილიო კორბომ გათხარა მოზაიკური იატაკი, სადაც ბაკურისა და პეტრე იბერის სახელები იკითხება.",
    },
    en: {
      name: "Bir el-Qutt Georgian Monastery",
      keyFigures: "Peter the Iberian, Abba Bakur, Antony",
      significance: "Yielded the oldest dated Georgian Asomtavruli inscriptions in history (c. 430 AD), located between Jerusalem and Bethlehem.",
      historicalFact: "Excavated in 1952 by Franciscan archaeologist Virgilio Corbo, revealing mosaic floors naming Georgian founders.",
    },
  },
  {
    id: "monastery-of-the-cross",
    era: "XI ს.",
    coords: "31.77°N 35.20°E",
    relatedNodeId: "rustaveli",
    ka: {
      name: "იერუსალიმის ჯვრის მონასტერი",
      keyFigures: "წმ. პროხორე ქართველი, შოთა რუსთაველი, ნიკიფორე ჩოლოყაშვილი",
      significance: "ქართული კულტურის მთავარი ცენტრი წმინდა მიწაზე — აგებულია XI საუკუნეში ბაგრატ IV-ის მხარდაჭერით.",
      historicalFact: "მონასტრის სვეტზე შემორჩენილია შოთა რუსთაველის ერთადერთი ავთენტური პორტრეტული ფრესკა წარწერით: „ამის დამხატავსა შოთას შეუნდვნეს ღმერთმან“.",
    },
    en: {
      name: "Monastery of the Cross, Jerusalem",
      keyFigures: "St. Prokhore of Georgia, Shota Rustaveli, Nikipore Cholokashvili",
      significance: "The flagship Georgian spiritual and literary center in Jerusalem, built in the 11th century with King Bagrat IV's patronage.",
      historicalFact: "Its nave pillar preserves the only authentic historical fresco portrait of Georgia's national poet, Shota Rustaveli.",
    },
  },
  {
    id: "golgotha-sepulchre",
    era: "XIV–XVI სს.",
    coords: "31.77°N 35.22°E",
    relatedNodeId: "giorgi-mtatsmindeli",
    ka: {
      name: "გოლგოთა და მაცხოვრის საფლავი",
      keyFigures: "გიორგი V ბრწყინვალე, ქართველი პილიგრიმები",
      significance: "საუკუნეების განმავლობაში ქართველებს ჰქონდათ გოლგოთის მფლობელობა და უნიკალური უფლება იერუსალიმში შესვლისა.",
      historicalFact: "ევროპელი მოგზაურები (ჟაკ დე ვიტრი, ბერნჰარდ ფონ ბრაიდენბახი) აღნიშნავენ, რომ ქართველები იერუსალიმში გაშლილი დროშებით, გადასახადის გარეშე შედიოდნენ.",
    },
    en: {
      name: "Golgotha & Church of the Holy Sepulchre",
      keyFigures: "King Giorgi V the Brilliant, Georgian Pilgrims",
      significance: "For centuries Georgians held custody of Golgotha and enjoyed unique diplomatic privileges in Jerusalem.",
      historicalFact: "European chroniclers (Jacques de Vitry, Breydenbach) record that Georgians entered Jerusalem with unfurled banners and exempt from pilgrim tolls.",
    },
  },
  {
    id: "mar-saba",
    era: "VI–X სს.",
    coords: "31.70°N 35.33°E",
    relatedNodeId: "ioane-zosime",
    ka: {
      name: "წმ. საბა განწმენდილის ლავრა (იუდეის უდაბნო)",
      keyFigures: "იოანე-ზოსიმე, საბაწმინდელი მთარგმნელები",
      significance: "აქ ჩამოყალიბდა ქართული ლიტურგიკული ტრადიცია და უძველესი საეკლესიო კალენდრები.",
      historicalFact: "საბაწმინდის ლავრიდან მოდის 864 წლის „სინური მრავალთავი“ — ერთ-ერთი უძველესი თარიღიანი ქართული ხელნაწერი წიგნი.",
    },
    en: {
      name: "Mar Saba Lavra (Judean Desert)",
      keyFigures: "Ioane-Zosime, Sabaitic Translators",
      significance: "The desert academy where classical Georgian liturgy, hymnography, and the ancient Jerusalem lectionary crystallized.",
      historicalFact: "Produced the 864 AD Sinai Mravaltavi, one of the earliest dated Georgian codices in existence.",
    },
  },
  {
    id: "jerusalem-network",
    era: "V–XV სს.",
    coords: "31.77°N 35.23°E",
    relatedNodeId: "grigol-khandzteli",
    ka: {
      name: "ქართული მონასტრების ქსელი იერუსალიმში",
      keyFigures: "დავით აღმაშენებელი, თამარ მეფე, კახეთისა და სამცხის მთავრები",
      significance: "შუა საუკუნეებში იერუსალიმსა და მის შემოგარენში 11-ზე მეტი ქართული მონასტერი მოქმედებდა.",
      historicalFact: "მათ შორის: წმ. იაკობის, წმ. ნიკოლოზის, კაპათის, წმ. თეოდორეს, წმ. იოანე ღვთისმეტყველისა და დერტავის სავანეები.",
    },
    en: {
      name: "The Network of 11+ Georgian Monasteries",
      keyFigures: "King David IV, Queen Tamar, Georgian Royal Houses",
      significance: "At its height, over eleven Georgian monasteries operated inside and around Jerusalem as hubs of hospitality and scholarship.",
      historicalFact: "Included St. James, St. Nicholas, Kapatha, St. Theodore, and St. John the Evangelist convents.",
    },
  },
  {
    id: "sinai-jerusalem-corridor",
    era: "IX–XIII სს.",
    coords: "28.55°N 33.97°E",
    relatedNodeId: "st-nino",
    ka: {
      name: "იერუსალიმი–სინა–ათონის წიგნის გზა",
      keyFigures: "ექვთიმე და გიორგი მთაწმინდელები, იერუსალიმელი გადამწერები",
      significance: "ქართული ხელნაწერები იერუსალიმიდან სინაზე, ხოლო იქიდან ათონსა და გელათში მოძრაობდა — ეს იყო შუა საუკუნეების ცოცხალი სამეცნიერო ქსელი.",
      historicalFact: "სწორედ ამ ქსელმა შემოგვინახა იერუსალიმის უძველესი ლიტურგიკული ტექსტები, რომელთა ბერძნული დედნებიც კი დაიკარგა.",
    },
    en: {
      name: "The Jerusalem–Sinai–Athos Book Corridor",
      keyFigures: "Ekvtime & Giorgi Mtatsmindeli, Georgian Scribes",
      significance: "Manuscripts traveled continuously between Jerusalem, Sinai, Athos, and Gelati—forming a transnational medieval research network.",
      historicalFact: "This corridor preserved early Jerusalem liturgical texts whose original Greek manuscripts later vanished.",
    },
  },
];

/** 2. The Liturgy of the Hours — 7 Sacred Anchors of a Day */
export const LITURGY_OF_THE_HOURS: LiturgyHourEntry[] = [
  {
    id: "vespers",
    number: "01",
    timeLabel: "18:00 · მზის ჩასვლა",
    startHour: 17,
    endHour: 20,
    relatedNodeId: "chrysostom",
    ka: {
      name: "მწუხრი (Vespers)",
      ancientTheme: "ბიბლიური ტრადიციით ახალი დღე მზის ჩასვლისას იწყება („იქმნა მწუხრი და იქმნა განთიადი“). იგალობება II საუკუნის ჰიმნი „ნათელო მხიარულო“.",
      modernPause: "დახურე სამუშაო დღე მადლიერებით — ჩამოწერე ერთი რამ, რისთვისაც დღეს მადლიერი ხარ.",
    },
    en: {
      name: "Vespers (Sunset)",
      ancientTheme: "In biblical time, the new day begins at sunset ('there was evening, and there was morning'). Features the 2nd-century hymn Phos Hilaron ('Gladsome Light').",
      modernPause: "Close your workday intentionally—name one gift from today before evening begins.",
    },
  },
  {
    id: "compline",
    number: "02",
    timeLabel: "21:00 · ძილის წინ",
    startHour: 20,
    endHour: 23,
    relatedNodeId: "ps-110",
    ka: {
      name: "სერობა (Compline)",
      ancientTheme: "ძილის წინა სიმშვიდე და შერიგება: „მშვიდობით მასვე ზედა დავწვე და დავიძინო“ (ფს. 4).",
      modernPause: "გადადე ტელეფონი 20 წუთით ადრე, აპატიე დღის წვრილმანი წყენები და დაიძინე მშვიდად.",
    },
    en: {
      name: "Compline (Before Sleep)",
      ancientTheme: "Nightly peace and reconciliation: 'In peace I will both lie down and sleep' (Psalm 4).",
      modernPause: "Put screens aside 20 minutes before bed and release the day's lingering irritations.",
    },
  },
  {
    id: "midnight",
    number: "03",
    timeLabel: "00:00 · შუაღამე",
    startHour: 23,
    endHour: 4,
    relatedNodeId: "evagrius",
    ka: {
      name: "შუაღამიანი (Midnight Office)",
      ancientTheme: "მდუმარებისა და სიფხიზლის საათი — როცა ქალაქს სძინავს და ფიქრები ყველაზე სუფთაა.",
      modernPause: "თუ ღამით გაგეღვიძა, შფოთვის ნაცვლად ორი ღრმა ჩასუნთქვა და ერთი მშვიდი ფრაზა თქვი.",
    },
    en: {
      name: "Midnight Office",
      ancientTheme: "The hour of watchfulness and silence when the city sleeps and thoughts grow transparent.",
      modernPause: "If you wake in the night, trade anxious scrolling for two slow breaths and stillness.",
    },
  },
  {
    id: "matins",
    number: "04",
    timeLabel: "06:00 · განთიადი",
    startHour: 4,
    endHour: 8,
    relatedNodeId: "palamas",
    ka: {
      name: "ცისკარი (Matins / Orthros)",
      ancientTheme: "მზის ამოსვლის შეხვედრა — ექვსფსალმუნება და დიდი დიდებისმეტყველება („დიდება მაღალთა შინა ღმერთსა“).",
      modernPause: "სანამ ახალ ამბებს შეამოწმებ, 2 წუთით ფანჯარასთან დადექი და ახალ დღეს მშვიდად შეხვდი.",
    },
    en: {
      name: "Matins / Orthros (Dawn)",
      ancientTheme: "Greeting the sunrise with the Six Psalms and the Great Doxology ('Glory to God in the highest').",
      modernPause: "Before checking notifications, take 2 quiet minutes by a window to greet the morning.",
    },
  },
  {
    id: "third-hour",
    number: "05",
    timeLabel: "09:00 · მესამე ჟამი",
    startHour: 8,
    endHour: 11,
    relatedNodeId: "basil-great",
    ka: {
      name: "მესამე ჟამი (Third Hour)",
      ancientTheme: "სულთმოფენობის საათი — როცა მოციქულებზე სულიწმინდა გადმოვიდა და დიალოგი ყველა ენაზე დაიწყო.",
      modernPause: "საქმის დაწყებამდე განსაზღვრე ერთი მთავარი მიზანი, რომელიც დღეს სხვასაც წაადგება.",
    },
    en: {
      name: "Third Hour (9:00 AM)",
      ancientTheme: "The hour of Pentecost—when the Spirit descended and speech turned into mutual understanding.",
      modernPause: "Before diving into tasks, choose one meaningful priority that serves others today.",
    },
  },
  {
    id: "sixth-hour",
    number: "06",
    timeLabel: "12:00 · მეექვსე ჟამი",
    startHour: 11,
    endHour: 14,
    relatedNodeId: "evagrius",
    ka: {
      name: "მეექვსე ჟამი (Sixth Hour)",
      ancientTheme: "შუადღის პაუზა — უდაბნოს მამები ამ დროს „შუადღის აკედიას“ (გადაღლასა და უაზრობის განცდას) ებრძოდნენ.",
      modernPause: "შუადღეს 3 წუთით შეჩერდი, წყალი დალიე და გათავისუფლდი აჩქარებისგან.",
    },
    en: {
      name: "Sixth Hour (Noon)",
      ancientTheme: "Midday anchor—the Desert Fathers guarded this hour against the 'noonday demon' of burnout and restlessness.",
      modernPause: "Take a 3-minute midday reset—step back, breathe, and drop frantic momentum.",
    },
  },
  {
    id: "ninth-hour",
    number: "07",
    timeLabel: "15:00 · მეცხრე ჟამი",
    startHour: 14,
    endHour: 17,
    relatedNodeId: "dionysius",
    ka: {
      name: "მეცხრე ჟამი (Ninth Hour)",
      ancientTheme: "თანაგრძნობისა და მოთმინების საათი — როცა ადამიანი სხვის ტკივილს არ გაურბის.",
      modernPause: "შუადღის დაღლილობაში მოიკითხე ერთი ადამიანი, ვისაც დღეს შენი ყურადღება სჭირდება.",
    },
    en: {
      name: "Ninth Hour (3:00 PM)",
      ancientTheme: "The hour of compassion and endurance—standing faithfully beside human suffering.",
      modernPause: "In the afternoon slump, send one encouraging message to someone who needs care.",
    },
  },
];

/** 3. Faith & Science: 8 Pioneers Who Read Both Books (Scripture & Nature) */
export const FAITH_AND_SCIENCE_PIONEERS: FaithSciencePioneer[] = [
  {
    id: "basil-hexaemeron",
    years: "330–379",
    field: "კოსმოლოგია და ბუნებისმეტყველება",
    relatedNodeId: "basil-great",
    ka: {
      name: "წმ. ბასილი დიდი",
      breakthrough: "„ჰექსაემერონი“ (ექვსთა დღეთა) — IV საუკუნის ლექციები ბუნების კანონებზე, ოკეანეებსა და ბიოლოგიაზე.",
      quote: "„თუკი ბუნების კანონს ვაკვირდებით, ჩვენ შემოქმედის სიბრძნეს ვკითხულობთ.“",
      whyItMatters: "აჩვენებს, რომ ადრეული ეკლესიის მამები ანტიკურ მეცნიერებას (არისტოტელეს, გალენოსს) კი არ კრძალავდნენ, არამედ იყენებდნენ.",
    },
    en: {
      name: "St. Basil the Great",
      breakthrough: "Hexaemeron—4th-century public lectures integrating natural science, marine biology, and cosmology with Genesis.",
      quote: "'When we study the order of nature, we read the wisdom of its Maker.'",
      whyItMatters: "Demonstrates that early Church Fathers actively engaged Greek natural science rather than opposing it.",
    },
  },
  {
    id: "kepler-pioneer",
    years: "1571–1630",
    field: "ასტრონომია",
    relatedNodeId: "kepler",
    ka: {
      name: "იოჰანეს კეპლერი",
      breakthrough: "პლანეტათა მოძრაობის სამი ფუნდამენტური კანონი — თანამედროვე ასტროფიზიკის საძირკველი.",
      quote: "„ასტრონომია არის ღვთის ფიქრების გაყოლა მას შემდეგ, რაც მან ისინი გაიფიქრა.“",
      whyItMatters: "კეპლერს მათემატიკური ჰარმონიის ძიებისკენ სწორედ იმ რწმენამ უბიძგა, რომ სამყარო ლოგოსითაა მოწესრიგებული.",
    },
    en: {
      name: "Johannes Kepler",
      breakthrough: "The three laws of planetary motion—laying the mathematical foundation for modern orbital mechanics.",
      quote: "'Astronomy is thinking God's thoughts after Him.'",
      whyItMatters: "His conviction that the universe reflects rational Logos directly drove his mathematical discoveries.",
    },
  },
  {
    id: "pascal-pioneer",
    years: "1623–1662",
    field: "მათემატიკა და ფიზიკა",
    relatedNodeId: "pascal",
    ka: {
      name: "ბლეზ პასკალი",
      breakthrough: "ალბათობის თეორია, ატმოსფერული წნევის კანონი (პასკალი) და პირველი მექანიკური გამომთვლელი მანქანა.",
      quote: "„გულს თავისი მიზეზები აქვს, რომლებიც გონებამ არ იცის.“",
      whyItMatters: "ერთსა და იმავე ადამიანში შეთავსდა ზუსტი ექსპერიმენტული ფიზიკა და ღრმა ქრისტიანული ფილოსოფია.",
    },
    en: {
      name: "Blaise Pascal",
      breakthrough: "Probability theory, fluid mechanics (Pascal's Law), and one of the first mechanical calculators.",
      quote: "'The heart has its reasons which reason knows not.'",
      whyItMatters: "Unified rigorous experimental physics with one of history's deepest Christian philosophical works.",
    },
  },
  {
    id: "faraday-pioneer",
    years: "1791–1867",
    field: "ელექტრომაგნიტიზმი",
    relatedNodeId: "turing",
    ka: {
      name: "მაიკლ ფარადეი",
      breakthrough: "ელექტრომაგნიტური ინდუქციის აღმოჩენა — ყველა თანამედროვე ელექტროძრავისა და გენერატორის საფუძველი.",
      quote: "„ბუნების წიგნი, რომელსაც ჩვენ ვკითხულობთ, იმავე ხელითაა დაწერილი.“",
      whyItMatters: "ფარადეი ღრმად მორწმუნე ქრისტიანი იყო, რომელმაც სამყაროს ერთიანი ძალების (ელექტროობა + მაგნეტიზმი) ძიება რწმენას დაუკავშირა.",
    },
    en: {
      name: "Michael Faraday",
      breakthrough: "Electromagnetic induction and electric motors—powering the entire modern electrical world.",
      quote: "'The book of nature which we have to read is written by the finger of God.'",
      whyItMatters: "His belief in the unity of creation inspired his search for unified electromagnetic fields.",
    },
  },
  {
    id: "mendel-pioneer",
    years: "1822–1884",
    field: "გენეტიკა",
    relatedNodeId: "mendel",
    ka: {
      name: "გრეგორ მენდელი",
      breakthrough: "მემკვიდრეობითობის კანონები — თანამედროვე გენეტიკის დამფუძნებელი.",
      quote: "ავგუსტინელი ბერი და ბრნოს მონასტრის წინამძღვარი, რომელმაც 28,000 ბარდის მცენარეზე ჩაატარა ზუსტი ექსპერიმენტები.",
      whyItMatters: "გენეტიკა დაიბადა არა რელიგიასთან ბრძოლაში, არამედ მონასტრის ბაღში — მოთმინებითა და სიზუსტით.",
    },
    en: {
      name: "Gregor Mendel",
      breakthrough: "Laws of biological inheritance—founder of modern genetics.",
      quote: "Augustinian friar and abbot of Brno who conducted meticulous experiments on 28,000 pea plants.",
      whyItMatters: "Modern genetics was born inside a monastery garden through patient scientific observation.",
    },
  },
  {
    id: "pasteur-pioneer",
    years: "1822–1895",
    field: "მიკრობიოლოგია",
    relatedNodeId: "aquinas",
    ka: {
      name: "ლუი პასტერი",
      breakthrough: "მიკრობული თეორია, პასტერიზაცია და ცოფის ვაქცინა — მილიონობით სიცოცხლის გადამრჩენი.",
      quote: "„მცირე მეცნიერება ადამიანს ღმერთს აშორებს, დიდი მეცნიერება კი მასთან აბრუნებს.“",
      whyItMatters: "პასტერისთვის ლაბორატორია ადამიანის მსახურებისა და სიცოცხლის დაცვის სივრცე იყო.",
    },
    en: {
      name: "Louis Pasteur",
      breakthrough: "Germ theory, pasteurization, and vaccines—saving hundreds of millions of lives.",
      quote: "'A little science distances you from God, but more science brings you nearer to Him.'",
      whyItMatters: "For Pasteur, the laboratory was a vocation of compassion and healing.",
    },
  },
  {
    id: "cantor-pioneer",
    years: "1845–1918",
    field: "მათემატიკა (უსასრულობა)",
    relatedNodeId: "cantor",
    ka: {
      name: "გიორგ კანტორი",
      breakthrough: "სიმრავლეთა თეორია და ტრანსფინიტული რიცხვები — თანამედროვე მათემატიკის ენა.",
      quote: "კანტორი სწავლობდა წმ. ავგუსტინესა და თომა აკვინელის ნაშრომებს, რათა განესხვავებინა მათემატიკური უსასრულობა და აბსოლუტური უსასრულო.",
      whyItMatters: "აჩვენებს, როგორ გაამდიდრა თეოლოგიურმა ფიქრმა თანამედროვე აბსტრაქტული მათემატიკა.",
    },
    en: {
      name: "Georg Cantor",
      breakthrough: "Set theory and transfinite numbers—the foundational language of modern mathematics.",
      quote: "Cantor consulted Augustine and Aquinas to distinguish mathematical infinities from the Absolute Infinite.",
      whyItMatters: "Reveals how philosophical theology directly fertilized modern mathematical foundations.",
    },
  },
  {
    id: "lemaitre-pioneer",
    years: "1894–1966",
    field: "ასტროფიზიკა (Big Bang)",
    relatedNodeId: "lemaitre",
    ka: {
      name: "ჟორჟ ლემეტრი",
      breakthrough: "გაფართოებადი სამყაროსა და „პირველადი ატომის“ (Big Bang) თეორიის ავტორი.",
      quote: "„სიმართლისკენ ორი გზა არსებობს და გადავწყვიტე ორივეს გავყოლოდი.“",
      whyItMatters: "კათოლიკე მღვდელმა და ფიზიკოსმა აინშტაინსაც კი დაუმტკიცა, რომ სამყაროს დასაწყისი აქვს — და ამავდროულად აფრთხილებდა ყველას, მეცნიერება და თეოლოგია ერთმანეთში არ აერიათ.",
    },
    en: {
      name: "Georges Lemaître",
      breakthrough: "Proposed the expanding universe and the 'Primeval Atom'—the Big Bang theory.",
      quote: "'There were two ways of arriving at the truth. I decided to follow them both.'",
      whyItMatters: "A Catholic priest and physicist who convinced Einstein of cosmic expansion while respecting both science and theology.",
    },
  },
];

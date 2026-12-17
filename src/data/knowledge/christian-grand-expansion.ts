export interface EcumenicalCouncil {
  number: string;
  year: string;
  relatedNodeId: string;
  ka: {
    name: string;
    city: string;
    keyFigures: string;
    question: string;
    decision: string;
    whyToday: string;
  };
  en: {
    name: string;
    city: string;
    keyFigures: string;
    question: string;
    decision: string;
    whyToday: string;
  };
}

export interface AssyrianFather {
  id: string;
  number: string;
  regionTag: "kartli" | "kakheti" | "gareja";
  relatedNodeId: string;
  ka: {
    name: string;
    monastery: string;
    region: string;
    story: string;
    legacy: string;
  };
  en: {
    name: string;
    monastery: string;
    region: string;
    story: string;
    legacy: string;
  };
}

export interface AnnotatedPrayer {
  id: string;
  occasion: "daily" | "lent" | "pascha";
  relatedNodeId: string;
  ka: {
    title: string;
    origin: string;
    oldGeorgian: string;
    modernGeorgian: string;
    meaning: string;
  };
  en: {
    title: string;
    origin: string;
    oldGeorgian: string;
    modernEnglish: string;
    meaning: string;
  };
}

export interface HolyWeekDay {
  dayNumber: string;
  relatedNodeId: string;
  ka: {
    day: string;
    theme: string;
    gospelEvent: string;
    meaning: string;
  };
  en: {
    day: string;
    theme: string;
    gospelEvent: string;
    meaning: string;
  };
}

export interface StudyTrackStep {
  day: number;
  nodeId: string;
  ka: {
    title: string;
    focus: string;
    reflection: string;
  };
  en: {
    title: string;
    focus: string;
    reflection: string;
  };
}

export interface CuratedStudyTrack {
  id: string;
  daysCount: number;
  ka: {
    title: string;
    audience: string;
    summary: string;
  };
  en: {
    title: string;
    audience: string;
    summary: string;
  };
  steps: StudyTrackStep[];
}

export interface GlossaryEntry {
  id: string;
  original: string;
  category: "theology" | "scripture" | "practice" | "georgian";
  relatedNodeId: string;
  ka: {
    term: string;
    plain: string;
    example: string;
  };
  en: {
    term: string;
    plain: string;
    example: string;
  };
}

/**
 * 1. All 7 Ecumenical Councils (325–787 AD)
 */
export const ECUMENICAL_COUNCILS: EcumenicalCouncil[] = [
  {
    number: "I",
    year: "325 ახ.წ.",
    relatedNodeId: "nicaea-325",
    ka: {
      name: "ნიკეის I მსოფლიო კრება",
      city: "ნიკეა (ბითინია)",
      keyFigures: "წმ. ათანასე დიდი, წმ. ნიკოლოზი, არიოზი, ბიჭვინთის ეპისკოპოსი სტრატოფილე",
      question: "არის თუ არა ქრისტე ჭეშმარიტი ღმერთი, თუ უბრალოდ უმაღლესი ქმნილება?",
      decision: "მიიღო ნიკეის მრწამსის პირველი ნაწილი: ძე არის „ერთარსი მამისა“ (Homoousios) — შობილი და არა ქმნილი.",
      whyToday: "თუ ქრისტე მხოლოდ ქმნილება იქნებოდა, ღმერთს ადამიანთან თავად არ გაეზიარებინა ტკივილი. ამ კრებას საქართველოდან ბიჭვინთის ეპისკოპოსი სტრატოფილეც ესწრებოდა.",
    },
    en: {
      name: "First Council of Nicaea",
      city: "Nicaea (Bithynia)",
      keyFigures: "St. Athanasius, St. Nicholas, Arius, Bishop Stratophilus of Pityus (Georgia)",
      question: "Is Christ truly God, or merely the highest created being?",
      decision: "Defined that the Son is 'of one essence with the Father' (Homoousios) — begotten, not made — and drafted the opening of the Nicene Creed.",
      whyToday: "Ensures that in Christ, God Himself enters human suffering rather than sending an intermediary. Bishop Stratophilus from Pityus (modern Bichvinta, Georgia) signed its acts.",
    },
  },
  {
    number: "II",
    year: "381 ახ.წ.",
    relatedNodeId: "gregory-nazianzus",
    ka: {
      name: "კონსტანტინოპოლის I მსოფლიო კრება",
      city: "კონსტანტინოპოლი",
      keyFigures: "წმ. გრიგოლ ღვთისმეტყველი, წმ. გრიგოლ ნოსელი",
      question: "ვინ არის სულიწმინდა და როგორ შეესაბამება ერთი ღმერთი სამ პიროვნებას?",
      decision: "დაასრულა ნიკეა-კონსტანტინოპოლის მრწამსი და კაპადოკიელთა ენით გამოაცხადა: ერთი არსება (Ousia), სამი პიროვნება (Hypostasis).",
      whyToday: "სწორედ ამ კრებამ ჩამოაყალიბა „პიროვნების“ ცნება — რომ ყოველი ადამიანი უნიკალურია და სიყვარულისა და ურთიერთობისთვისაა შექმნილი.",
    },
    en: {
      name: "First Council of Constantinople",
      city: "Constantinople",
      keyFigures: "St. Gregory of Nazianzus, St. Gregory of Nyssa",
      question: "Who is the Holy Spirit, and how is God simultaneously One and Three?",
      decision: "Completed the Nicene-Constantinopolitan Creed and affirmed the Cappadocian synthesis: one Divine Essence (Ousia), three distinct Persons (Hypostases).",
      whyToday: "Gave world philosophy the concept of the irreproducible 'Person' — grounding human dignity in relationship and freedom.",
    },
  },
  {
    number: "III",
    year: "431 ახ.წ.",
    relatedNodeId: "john-1",
    ka: {
      name: "ეფესოს III მსოფლიო კრება",
      city: "ეფესო",
      keyFigures: "წმ. კირილე ალექსანდრიელი, ნესტორი",
      question: "ქრისტეში ორი ცალკეული პიროვნებაა თუ ერთი ცოცხალი პიროვნება? ეწოდება თუ არა მარიამს ღვთისმშობელი (Theotokos)?",
      decision: "დაამტკიცა ქრისტეს პიროვნული ერთიანობა და მარიამის ტიტული „ღვთისმშობელი“ (Theotokos).",
      whyToday: "ხაზს უსვამს, რომ ღმერთი რეალურად დაიბადა ადამიანისგან — მატერია, სხეული და დედობა კურთხეულია და არა მეორეხარისხოვანი.",
    },
    en: {
      name: "Council of Ephesus",
      city: "Ephesus",
      keyFigures: "St. Cyril of Alexandria, Nestorius",
      question: "Is Christ divided into two separate persons, or one living Person? Is Mary truly 'God-bearer' (Theotokos)?",
      decision: "Affirmed the undivided unity of Christ's person and confirmed Mary as Theotokos ('Birth-giver of God').",
      whyToday: "Protects the reality of the Incarnation: God truly entered human birth, family, and physical life.",
    },
  },
  {
    number: "IV",
    year: "451 ახ.წ.",
    relatedNodeId: "chalcedon-451",
    ka: {
      name: "ქალკედონის IV მსოფლიო კრება",
      city: "ქალკედონი",
      keyFigures: "წმ. ლეონ დიდი, წმ. ფლავიანე",
      question: "როგორ თანაარსებობს ქრისტეში ღვთაებრივი და ადამიანური ბუნება ისე, რომ არც ერთი არ დაიკარგოს?",
      decision: "ჩამოაყალიბა ცნობილი ოთხი „უ“-ს ფორმულა: ორი ბუნება ერთ პიროვნებაში — „შეურევნელად, უცვლელად, განუყოფელად და განუშორებელად“.",
      whyToday: "ქალკედონი აჩვენებს, რომ ღმერთთან შეხვედრა ადამიანს კი არ შლის, არამედ სრულყოფს — ღვთაებრივი და ადამიანური ერთმანეთს არ ყლაპავს.",
    },
    en: {
      name: "Council of Chalcedon",
      city: "Chalcedon",
      keyFigures: "St. Leo the Great, St. Flavian",
      question: "How do divinity and humanity coexist in Christ without one erasing the other?",
      decision: "Defined the famous four adverbs: two full natures in one Person — 'without confusion, without change, without division, without separation.'",
      whyToday: "Teaches that union with God never erases human individuality or freedom — it heals and fulfills them.",
    },
  },
  {
    number: "V",
    year: "553 ახ.წ.",
    relatedNodeId: "maximus",
    ka: {
      name: "კონსტანტინოპოლის II მსოფლიო კრება",
      city: "კონსტანტინოპოლი",
      keyFigures: "იმპერატორი იუსტინიანე, ევტიქი კონსტანტინოპოლელი",
      question: "როგორ შევათანხმოთ ქალკედონის ფორმულა კირილე ალექსანდრიელის სწავლებასთან და უარვყოთ სულების წინასწარარსებობა?",
      decision: "განმარტა ქალკედონი ეფესოს შუქზე და უარყო ორიგენიზმის უკიდურესი თეორია, თითქოს ადამიანის სხეული მხოლოდ სულის საპყრობილე იყოს.",
      whyToday: "იცავს ქრისტიანულ ხედვას, რომ ადამიანის სხეული და ისტორია მარადიულ ღირებულებას ატარებს და არ არის დროებითი შეცდომა.",
    },
    en: {
      name: "Second Council of Constantinople",
      city: "Constantinople",
      keyFigures: "Emperor Justinian, Patriarch Eutychius",
      question: "How does Chalcedon harmonize with St. Cyril, and what is the status of the human body?",
      decision: "Clarified Chalcedon's unity of Christ's Person and rejected extreme Origenist theories viewing the physical body as a prison.",
      whyToday: "Affirms that embodied human history and physical creation have lasting meaning rather than being illusions to escape.",
    },
  },
  {
    number: "VI",
    year: "680–681 ახ.წ.",
    relatedNodeId: "maximus",
    ka: {
      name: "კონსტანტინოპოლის III მსოფლიო კრება",
      city: "კონსტანტინოპოლი",
      keyFigures: "წმ. მაქსიმე აღმსარებელი (გარდაცვალების შემდეგ გამართლებული), პაპი აგათონი",
      question: "ჰქონდა თუ არა ქრისტეს ნამდვილი ადამიანური ნება, თუ მისი ადამიანობა მხოლოდ ინსტრუმენტი იყო?",
      decision: "დაამტკიცა ორი ნება (ღვთაებრივი და ადამიანური), რომლებიც თავისუფალი სიყვარულით თანხმდებიან — გეთსიმანიის ბაღის ლოცვის მიხედვით.",
      whyToday: "წმ. მაქსიმე აღმსარებელი (რომელიც საქართველოში, ცაგერშია დაკრძალული!) იბრძოდა იმისთვის, რომ სიყვარული თავისუფალი არჩევანია და არა იძულება.",
    },
    en: {
      name: "Third Council of Constantinople",
      city: "Constantinople",
      keyFigures: "St. Maximus the Confessor (vindicated posthumously), Pope Agatho",
      question: "Did Christ possess a genuine human free will, or was His humanity merely passive?",
      decision: "Affirmed two wills (divine and human) acting in free harmony — shown in Gethsemane: 'not My will, but Yours.'",
      whyToday: "St. Maximus (buried in Tsageri, Georgia!) defended the truth that love without human freedom is not love at all.",
    },
  },
  {
    number: "VII",
    year: "787 ახ.წ.",
    relatedNodeId: "john-damascus",
    ka: {
      name: "ნიკეის II მსოფლიო კრება",
      city: "ნიკეა",
      keyFigures: "წმ. იოანე დამასკელი (თეოლოგიური საფუძველი), წმ. ტარასი, დედოფალი ირინე",
      question: "არის თუ არა ხატების პატივისცემა კერპთაყვანისმცემლობა, თუ ხილული ღმერთის მოწმობა?",
      decision: "აღადგინა ხატთაყვანისცემა და მკაფიოდ გამიჯნა: თაყვანისცემა (Latria) მხოლოდ ღმერთს ეკუთვნის, ხოლო პატივისცემა (Proskynesis) ხატის გავლით პირველსახეს გადაეცემა.",
      whyToday: "ამ კრებამ გადაარჩინა ბიზანტიური და ქართული საკრალური ხელოვნება, ფრესკა და ხატწერა — როგორც „ფერებში დაწერილი სახარება“.",
    },
    en: {
      name: "Second Council of Nicaea",
      city: "Nicaea",
      keyFigures: "St. John of Damascus (theological foundation), St. Tarasius, Empress Irene",
      question: "Is honoring icons idolatry, or a witness that God truly became visible in Christ?",
      decision: "Restored sacred icons by distinguishing worship (Latria, due to God alone) from veneration (Proskynesis, which passes from the image to the person).",
      whyToday: "Preserved the entire tradition of Byzantine and Georgian frescoes and iconography as 'the Gospel painted in color.'",
    },
  },
];

/**
 * 2. All 13 Assyrian Fathers of Georgia (6th century)
 */
export const ASSYRIAN_FATHERS: AssyrianFather[] = [
  {
    id: "ioane-zedazneli",
    number: "01",
    regionTag: "kartli",
    relatedNodeId: "st-nino",
    ka: {
      name: "წმ. იოანე ზედაზნელი",
      monastery: "ზედაზნის მონასტერი (მცხეთა)",
      region: "მცხეთა-მთიანეთი",
      story: "13 ასურელი მამის სულიერი მოძღვარი, რომელიც VI საუკუნეში ანტიოქიიდან 12 მოწაფესთან ერთად ქართლში ჩამოვიდა და ზედაზნის მთაზე დამკვიდრდა.",
      legacy: "მისი ლოცვით გაჩენილი წყარო და მისი მოწაფეების დაარსებული მონასტრები ქართული ბერმონაზვნობისა და განათლების ფუნდამენტი გახდა.",
    },
    en: {
      name: "St. John of Zedazeni",
      monastery: "Zedazeni Monastery (Mtskheta)",
      region: "Mtskheta-Mtianeti",
      story: "Spiritual leader of the 13 Assyrian Fathers who arrived in Iberia from Antioch in the 6th century and settled on Mount Zedazeni above Mtskheta.",
      legacy: "Sent his twelve disciples across eastern Georgia, establishing the monastic network that sustained Georgian literacy for centuries.",
    },
  },
  {
    id: "davit-garejeli",
    number: "02",
    regionTag: "gareja",
    relatedNodeId: "evagrius",
    ka: {
      name: "წმ. დავით გარეჯელი",
      monastery: "დავით გარეჯის ლავრა",
      region: "კახეთი / გარეჯის უდაბნო",
      story: "თბილისის მთაწმინდის ფერდობზე მოღვაწეობის შემდეგ გარეჯის უდაბნოში განმარტოვდა და კლდეში ნაკვეთი ლავრა დააარსა.",
      legacy: "დავით გარეჯი საუკუნეების განმავლობაში იყო ფრესკული მხატვრობის, კალიგრაფიისა და სულიერი სიჩუმის უდიდესი ქართული კერა.",
    },
    en: {
      name: "St. David of Gareja",
      monastery: "David Gareja Lavra",
      region: "Kakheti / Gareja Desert",
      story: "After preaching on Tbilisi's Mtatsminda slope, he retreated into the arid Gareja semi-desert and founded a rock-hewn lavra.",
      legacy: "David Gareja became one of Georgia's greatest centers of fresco painting, manuscript copying, and desert spirituality.",
    },
  },
  {
    id: "shio-mgvimeli",
    number: "03",
    regionTag: "kartli",
    relatedNodeId: "grigol-khandzteli",
    ka: {
      name: "წმ. შიო მღვიმელი",
      monastery: "შიომღვიმის მონასტერი",
      region: "მცხეთა (მტკვრის ხეობა)",
      story: "სარკინეთის კლდოვან მღვიმეში დასახლდა, სადაც მისი წმინდა ცხოვრების გამო ასობით მოწაფე შეიკრიბა; სიცოცხლის ბოლო 15 წელი ღრმა მღვიმეში სიჩუმეში გაატარა.",
      legacy: "შიომღვიმის მონასტერი დავით აღმაშენებლის განსაკუთრებული მფარველობით სარგებლობდა და დღემდე მოქმედია.",
    },
    en: {
      name: "St. Shio of Mgvime",
      monastery: "Shio-Mgvime Monastery",
      region: "Mtskheta",
      story: "Settled in a limestone canyon near Mtskheta where hundreds of disciples gathered; spent his final 15 years in silent prayer inside a deep cave.",
      legacy: "Shio-Mgvime grew into a royal monastic center patronized by King David the Builder and remains active today.",
    },
  },
  {
    id: "abibos-nekreseli",
    number: "04",
    regionTag: "kakheti",
    relatedNodeId: "justin-martyr",
    ka: {
      name: "წმ. აბიბოს ნეკრესელი",
      monastery: "ნეკრესის მონასტერი",
      region: "კახეთი (ალაზნის ველი)",
      story: "ნეკრესის ეპისკოპოსი, რომელიც სპარსელთა ბატონობის ეპოქაში უშიშრად იცავდა ქართველთა რწმენასა და თავისუფლებას და მოწამეობრივად აღესრულა.",
      legacy: "ნეკრესის კომპლექსში დღემდე შემორჩენილია IV საუკუნის უძველესი ბაზილიკა და მარანი — ქართული მევენახეობისა და რწმენის სიმბოლო.",
    },
    en: {
      name: "St. Abibos of Nekresi",
      monastery: "Nekresi Monastery",
      region: "Kakheti",
      story: "Bishop of Nekresi who fearlessly defended Georgian Christian identity during Sasanian Persian rule and died a martyr.",
      legacy: "Nekresi preserves one of Georgia's oldest 4th-century churches and ancient wine cellars overlooking the Alazani Valley.",
    },
  },
  {
    id: "anton-martkopeli",
    number: "05",
    regionTag: "kartli",
    relatedNodeId: "john-damascus",
    ka: {
      name: "წმ. ანტონ მარტყოფელი",
      monastery: "მარტყოფის ღვთაების მონასტერი",
      region: "ქვემო ქართლი / გარდაბანი",
      story: "ედესიდან საქართველოში ჩამოაბრძანა მაცხოვრის ხელთუქმნელი ხატის კეცის პირი და აკრიანის მთაზე სვეტზე განმარტოვდა („მარტო მყოფი“).",
      legacy: "სახელი „მარტყოფი“ სწორედ წმ. ანტონის განმარტოებული მოღვაწეობიდან მომდინარეობს.",
    },
    en: {
      name: "St. Anton of Martkopi",
      monastery: "Martkopi Monastery",
      region: "Kvemo Kartli",
      story: "Brought a revered copy of the Edessa Holy Image (Mandylion) to Georgia and lived in solitude atop a pillar on Mount Akriani.",
      legacy: "The name 'Martkopi' ('living alone') comes directly from St. Anton's contemplative life.",
    },
  },
  {
    id: "iosebi-alaverdeli",
    number: "06",
    regionTag: "kakheti",
    relatedNodeId: "arsen-ikaltoeli",
    ka: {
      name: "წმ. იოსებ ალავერდელი",
      monastery: "ალავერდის მონასტერი",
      region: "კახეთი (ახმეტა)",
      story: "ალაზნის ველზე დააარსა წმინდა გიორგის მონასტერი, რომლის ადგილას XI საუკუნეში კახეთის მეფე კვირიკემ დიდებული ალავერდის საკათედრო ტაძარი ააგო.",
      legacy: "ალავერდი საუკუნეების მანძილზე აერთიანებდა საეკლესიო მწიგნობრობასა და ქვევრის მეღვინეობის 1000-წლიან ტრადიციას.",
    },
    en: {
      name: "St. Joseph of Alaverdi",
      monastery: "Alaverdi Cathedral Monastery",
      region: "Kakheti (Akhmeta)",
      story: "Founded a monastery dedicated to St. George on the Alazani plain, later expanded in the 11th century into the soaring Alaverdi Cathedral.",
      legacy: "Alaverdi remains a living bridge between Georgian liturgical tradition and 1,000 years of monastic qvevri winemaking.",
    },
  },
  {
    id: "zenon-ikaltoeli",
    number: "07",
    regionTag: "kakheti",
    relatedNodeId: "arsen-ikaltoeli",
    ka: {
      name: "წმ. ზენონ იყალთოელი",
      monastery: "იყალთოს მონასტერი",
      region: "კახეთი (თელავი)",
      story: "თელავთან ახლოს დააარსა იყალთოს მონასტერი, რომელიც საუკუნეების შემდეგ დავით აღმაშენებელმა და არსენ იყალთოელმა უმაღლეს აკადემიად აქციეს.",
      legacy: "იყალთოს აკადემიაში, გადმოცემით, ახალგაზრდა შოთა რუსთაველი სწავლობდა.",
    },
    en: {
      name: "St. Zenon of Ikalto",
      monastery: "Ikalto Monastery & Academy",
      region: "Kakheti (Telavi)",
      story: "Founded Ikalto Monastery near Telavi, which King David the Builder and Arsen Ikaltoeli later transformed into a major medieval university.",
      legacy: "According to Georgian tradition, the poet Shota Rustaveli studied at Ikalto Academy.",
    },
  },
  {
    id: "tadeoz-stepantsmindeli",
    number: "08",
    regionTag: "kartli",
    relatedNodeId: "st-nino",
    ka: {
      name: "წმ. თადეოზ სტეფანწმინდელი",
      monastery: "სტეფანწმინდის მონასტერი (კასპი)",
      region: "შიდა ქართლი",
      story: "ზედაზნის ძირას და კასპის მიდამოებში დააარსა ეკლესიები და განამტკიცა ქართლის სოფლების სულიერი ცხოვრება.",
      legacy: "მისი სახელი დაკავშირებულია შიდა ქართლის ადრეული ქრისტიანული თემების ჩამოყალიბებასთან.",
    },
    en: {
      name: "St. Thaddeus of Stepantsminda",
      monastery: "Stepantsminda Monastery (Kaspi)",
      region: "Shida Kartli",
      story: "Built churches at the foot of Zedazeni and in the Kaspi region, nurturing rural Christian communities in inner Kartli.",
      legacy: "Remembered for pastoral humility and grounding monastic prayer in everyday village life.",
    },
  },
  {
    id: "ise-tsilkneli",
    number: "09",
    regionTag: "kartli",
    relatedNodeId: "basil-great",
    ka: {
      name: "წმ. ისე წილკნელი",
      monastery: "წილკნის ღვთისმშობლის ტაძარი",
      region: "მცხეთა-მთიანეთი",
      story: "წილკნის ეპისკოპოსი, რომელიც გადმოცემით ლოცვით კვერთხით გამოიყვანა ქსნის არხი წილკნის გვალვიანი ველების მოსარწყავად.",
      legacy: "მისი საფლავი წილკნის უძველეს ტაძარშია — სიმბოლო იმისა, რომ სულიერი მწყემსი ხალხის ყოველდღიურ გასაჭირზეც ზრუნავს.",
    },
    en: {
      name: "St. Jesse of Tsilkani",
      monastery: "Tsilkani Cathedral",
      region: "Mtskheta-Mtianeti",
      story: "Bishop of Tsilkani remembered in chronicle for bringing irrigation water from the Ksani River to drought-stricken local fields.",
      legacy: "Honored as a shepherd who united contemplative prayer with practical care for his people's livelihood.",
    },
  },
  {
    id: "isidore-samtavneli",
    number: "10",
    regionTag: "kartli",
    relatedNodeId: "st-nino",
    ka: {
      name: "წმ. ისიდორე სამთავნელი",
      monastery: "სამთავისის ტაძარი",
      region: "შიდა ქართლი (კასპი)",
      story: "ლეხურის ხეობაში დააარსა სამთავისის მონასტერი, რომლის ადგილას XI საუკუნეში აშენდა ქართული ჯვარ-გუმბათოვანი არქიტექტურის შედევრი.",
      legacy: "სამთავისის ტაძრის აღმოსავლეთ ფასადის დიდი ორნამენტული ჯვარი ქართული ხუროთმოძღვრების კანონად იქცა.",
    },
    en: {
      name: "St. Isidore of Samtavisi",
      monastery: "Samtavisi Cathedral",
      region: "Shida Kartli",
      story: "Founded the monastery of Samtavisi in the Lekhura valley, where Georgia's defining 11th-century cross-dome cathedral later rose.",
      legacy: "Samtavisi's carved eastern facade cross set the architectural canon for Georgian cathedrals for centuries.",
    },
  },
  {
    id: "mikael-ulumboeli",
    number: "11",
    regionTag: "kartli",
    relatedNodeId: "grigol-khandzteli",
    ka: {
      name: "წმ. მიქაელ ულუმბოელი",
      monastery: "ულუმბოს მონასტერი",
      region: "შიდა ქართლი (ხაშური)",
      story: "ჩრდილოეთ ქართლში, ულუმბოს მთებში დააარსა მონასტერი და მთიან რეგიონებში ქრისტიანული განათლება გაავრცელა.",
      legacy: "ულუმბო საუკუნეების განმავლობაში იყო დასავლეთ და აღმოსავლეთ საქართველოს დამაკავშირებელი სულიერი კერა.",
    },
    en: {
      name: "St. Michael of Ulumbo",
      monastery: "Ulumbo Monastery",
      region: "Shida Kartli (Khashuri)",
      story: "Founded Ulumbo Monastery in the mountains of upper Kartli, spreading Christian literacy to highland communities.",
      legacy: "Served for centuries as a spiritual crossroads linking eastern and western Georgia.",
    },
  },
  {
    id: "piros-breteli",
    number: "12",
    regionTag: "kartli",
    relatedNodeId: "evagrius",
    ka: {
      name: "წმ. პიროს ბრეთელი",
      monastery: "ბრეთის წმ. გიორგის მონასტერი",
      region: "შიდა ქართლი (ქარელი)",
      story: "მდინარე დვანის წყლის ნაპირზე, ბრეთში დააარსა მონასტერი და მთელი ცხოვრება მშვიდ ლოცვასა და სტუმართმოყვარეობას მიუძღვნა.",
      legacy: "ბრეთის მონასტერი VI საუკუნის ქართული კულტურის ერთ-ერთი უძველესი ძეგლია.",
    },
    en: {
      name: "St. Pyrrhus of Breti",
      monastery: "Breti St. George Monastery",
      region: "Shida Kartli (Kareli)",
      story: "Founded a quiet monastery at Breti on the Dvani River, dedicating his life to silent prayer and hospitality.",
      legacy: "Breti remains one of the earliest surviving 6th-century monastic sites in Shida Kartli.",
    },
  },
  {
    id: "stepane-khirseli",
    number: "13",
    regionTag: "kakheti",
    relatedNodeId: "st-nino",
    ka: {
      name: "წმ. სტეფანე ხირსელი",
      monastery: "ხირსის სტეფანწმინდის მონასტერი",
      region: "კახეთი (სიღნაღი)",
      story: "ქიზიყში, სოფელ ტიბაანში დააარსა წმინდა სტეფანეს მონასტერი და სამხრეთ-აღმოსავლეთ კახეთში ქრისტიანობა განამტკიცა.",
      legacy: "ხირსის ტაძარი დღემდე კახეთის ერთ-ერთი უმნიშვნელოვანესი სულიერი და არქიტექტურული ცენტრია.",
    },
    en: {
      name: "St. Stephen of Khirsa",
      monastery: "Khirsa Monastery",
      region: "Kakheti (Sighnaghi)",
      story: "Founded St. Stephen's Monastery in Tibaani (Kiziki), anchoring Christian life across southeastern Kakheti.",
      legacy: "Khirsa Monastery remains a beloved pilgrimage landmark of the Kakheti region.",
    },
  },
];

/**
 * 3. Annotated Prayer Library (Old Georgian <-> Modern Georgian <-> Plain Meaning)
 */
export const ANNOTATED_PRAYERS: AnnotatedPrayer[] = [
  {
    id: "ephraim-prayer",
    occasion: "lent",
    relatedNodeId: "evagrius",
    ka: {
      title: "წმინდა ეფრემ ასურის ლოცვა",
      origin: "IV საუკუნე · დიდი მარხვის მთავარი ლოცვა",
      oldGeorgian: "უფალო და მეუფეო ცხოვრებისა ჩემისაო, სულსა უქმობისასა და მიმომწვლილველობისასა, მთავრობისმოყვარეობისასა და ცუდადმეტყველებისასა ნუ მიმცემ მე. ხოლო სული სიწმიდისა, სიმდაბლისა, მოთმინებისა და სიყვარულისა მომმადლე მე, მონასა შენსა. ჰე, უფალო მეუფეო, მომანიჭე მე განცდა თვისთა ცოდვათა და არა განკითხვად ძმისა ჩემისა.",
      modernGeorgian: "უფალო და ჩემი სიცოცხლის მეუფეო, დამიფარე უსაქმურობისა და სასოწარკვეთისგან, ძალაუფლების წყურვილისა და ფუჭი ლაპარაკისგან. მომეცი სისუფთავის, თავმდაბლობის, მოთმინებისა და სიყვარულის სული. დიახ, უფალო, მასწავლე საკუთარი შეცდომების დანახვა და სხვისი არგანკითხვა.",
      meaning: "დიდი მარხვის ყველაზე ღრმა ფსიქოლოგიური დიაგნოზი: ის არ ითხოვს ზებუნებრივ ხილვებს — ითხოვს 4 შინაგანი სნეულებისგან (სიზარმაცე, უიმედობა, ძალაუფლების წყურვილი, ჭორაობა) გათავისუფლებას და 4 თავისუფლების (სისუფთავე, თავმდაბლობა, მოთმინება, სიყვარული) მოპოვებას.",
    },
    en: {
      title: "Prayer of St. Ephraim the Syrian",
      origin: "4th Century · Heart of Great Lent",
      oldGeorgian: "უფალო და მეუფეო ცხოვრებისა ჩემისაო...",
      modernEnglish: "O Lord and Master of my life, take from me the spirit of sloth, faint-heartedness, lust of power, and idle talk. But give rather the spirit of chastity, humility, patience, and love to Thy servant. Yea, O Lord and King, grant me to see my own faults and not to judge my brother.",
      meaning: "A concise spiritual psychology of Great Lent: instead of asking for dramatic visions, it asks to heal four inner traps (apathy, despair, control, gossip) and cultivate clarity, humility, patience, and love.",
    },
  },
  {
    id: "jesus-prayer",
    occasion: "daily",
    relatedNodeId: "palamas",
    ka: {
      title: "იესოს ლოცვა",
      origin: "უდაბნოს მამები · IV–XIV საუკუნეები",
      oldGeorgian: "უფალო იესო ქრისტე, ძეო ღმრთისაო, შემიწყალე მე ცოდვილი.",
      modernGeorgian: "უფალო იესო ქრისტე, ღვთის ძეო, შემიწყალე მე, ცოდვილი.",
      meaning: "ქრისტიანული მდუმარების (ისიქაზმის) ყველაზე მოკლე და ყოვლისმომცველი ლოცვა. ერთ წინადადებაში ეტევა მთელი სახარება: ვინ არის ქრისტე (უფალი და ღვთის ძე), ვინ ვარ მე (ადამიანი, ვისაც განკურნება სჭირდება) და რა არის ღმერთის პასუხი (წყალობა — ბერძნულად Eleos, რაც ზეთით ჭრილობის მობანვასაც ნიშნავს).",
    },
    en: {
      title: "The Jesus Prayer",
      origin: "Desert Fathers & Hesychasm · 4th–14th c.",
      oldGeorgian: "უფალო იესო ქრისტე, ძეო ღმრთისაო, შემიწყალე მე ცოდვილი.",
      modernEnglish: "Lord Jesus Christ, Son of God, have mercy on me, a sinner.",
      meaning: "The shortest prayer of the Christian East, summarizing the entire Gospel in one breath. 'Mercy' (Greek: eleos) shares a root with soothing olive oil — asking not for a courtroom pardon, but for healing.",
    },
  },
  {
    id: "trisagion",
    occasion: "daily",
    relatedNodeId: "isa-53",
    ka: {
      title: "სამწმინდაო გალობა (ტრისაგიონი)",
      origin: "V საუკუნე · ყველა მსახურების დასაწყისი",
      oldGeorgian: "წმიდაო ღმერთო, წმიდაო ძლიერო, წმიდაო უკვდავო, შეგვიწყალენ ჩვენ.",
      modernGeorgian: "წმინდა ღმერთო, წმინდა ძლიერო, წმინდა უკვდავო, შეგვიწყალე ჩვენ.",
      meaning: "ესაია წინასწარმეტყველის ხილვის (ეს. 6:3 — „წმინდა, წმინდა, წმინდა“) გამოძახილი. ტრადიციულად სამჯერ იგალობება ყოვლადწმინდა სამების სადიდებლად: წმინდა ღმერთი (მამა), წმინდა ძლიერი (ძე), წმინდა უკვდავი (სულიწმინდა).",
    },
    en: {
      title: "The Trisagion (Thrice-Holy Hymn)",
      origin: "5th Century · Opening of Daily Prayers & Liturgy",
      oldGeorgian: "წმიდაო ღმერთო, წმიდაო ძლიერო, წმიდაო უკვდავო, შეგვიწყალენ ჩვენ.",
      modernEnglish: "Holy God, Holy Mighty, Holy Immortal, have mercy on us.",
      meaning: "Echoes Isaiah's vision of the seraphim (Isa 6:3). Sung three times to honor the Holy Trinity while grounding human frailty in God's unchanging life.",
    },
  },
  {
    id: "heavenly-king",
    occasion: "daily",
    relatedNodeId: "gregory-nazianzus",
    ka: {
      title: "მეუფეო ზეცათაო",
      origin: "სულთმოფენობის ლოცვა · ყოველი საქმის დასაწყისი",
      oldGeorgian: "მეუფეო ზეცათაო, ნუგეშინისმცემელო, სულო ჭეშმარიტებისაო, რომელი ყოველგან ხარ და ყოველსავე აღავსებ მადლითა შენითა, საუნჯეო კეთილთაო, მომნიჭებელო ცხოვრებისაო, მოვედ და დაემკვიდრე ჩვენ შორის...",
      modernGeorgian: "ზეციერო მეუფეო, ნუგეშისმცემელო, ჭეშმარიტების სულო, რომელიც ყველგან ხარ და ყველაფერს ავსებ, სიკეთის საგანძურო და სიცოცხლის მომცემო — მოდი და დამკვიდრდი ჩვენში...",
      meaning: "ლოცვა სულიწმინდისადმი, რომელსაც ეკლესია ყოველი დღისა და საქმის დასაწყისში კითხულობს (გარდა აღდგომიდან სულთმოფენობამდე 50 დღისა). ღმერთს არა „ზემოთ და შორს“, არამედ „ყველგან მყოფ სიცოცხლის სუნთქვად“ წარმოაჩენს.",
    },
    en: {
      title: "O Heavenly King",
      origin: "Pentecost Prayer · Opening of Every Work",
      oldGeorgian: "მეუფეო ზეცათაო, ნუგეშინისმცემელო...",
      modernEnglish: "O Heavenly King, the Comforter, the Spirit of Truth, who art everywhere present and fillest all things, Treasury of blessings and Giver of life: come and abide in us...",
      meaning: "Invokes the Holy Spirit before any prayer or study — portraying God not as distant, but as the living breath present in every corner of creation.",
    },
  },
  {
    id: "psalm-50",
    occasion: "lent",
    relatedNodeId: "ps-110",
    ka: {
      title: "50-ე ფსალმუნი (სინანულის ფსალმუნი)",
      origin: "მეფე დავითი · ~1000 ძვ.წ.",
      oldGeorgian: "მიწყალე მე, ღმერთო, დიდითა წყალობითა შენითა... გული წმიდა დაბადე ჩემ თანა, ღმერთო, და სული წრფელი განაახლე გვამსა ჩემსა.",
      modernGeorgian: "შემიწყალე, ღმერთო, შენი დიდი წყალობით... სუფთა გული შექმენი ჩემში, ღმერთო, და წრფელი სული განაახლე ჩემს არსებაში.",
      meaning: "დაწერილია მეფე დავითის მიერ საკუთარი მძიმე დანაშაულის გაცნობიერების შემდეგ. აქ გვხვდება ბიბლიის ერთ-ერთი უმთავრესი აღმოჩენა: ღმერთს გარეგანი რიტუალი კი არ სჭირდება, არამედ „გულწრფელი, თავმდაბალი და განახლებული გული“.",
    },
    en: {
      title: "Psalm 50 (51) — Prayer of Repentance",
      origin: "King David · c. 1000 BC",
      oldGeorgian: "მიწყალე მე, ღმერთო, დიდითა წყალობითა შენითა...",
      modernEnglish: "Have mercy on me, O God, according to Your great mercy... Create in me a clean heart, O God, and renew a steadfast spirit within me.",
      meaning: "Written after King David confronted his own grave failure. Its centerpiece ('Create in me a clean heart') uses the Hebrew verb 'bara' from Genesis 1:1 — asking God for a brand-new inner creation.",
    },
  },
  {
    id: "morning-prayer",
    occasion: "daily",
    relatedNodeId: "matthew-sermon",
    ka: {
      title: "დილის ლოცვა (დღის კურთხევა)",
      origin: "ოპტინელი ბერებისა და ადრეული ტრადიციის მოკლე ლოცვა",
      oldGeorgian: "უფალო, მომმადლე მე სულიერი სიმშვიდით შევხვდე ყოველსავე, რასაც მომიტანს ეს დღე.",
      modernGeorgian: "უფალო, მომეცი ძალა, სულიერი სიმშვიდით შევხვდე ყველაფერს, რასაც დღევანდელი დღე მომიტანს. მასწავლე, არავინ შევაწუხო და არავინ გავანაწყენო, ვიყო გულწრფელი და ყურადღებიანი ყოველი ადამიანის მიმართ, ვისაც დღეს შევხვდები.",
      meaning: "დილის ლოცვის მიზანი დღის „კონტროლი“ კი არ არის, არამედ შინაგანი სიფხიზლე და მადლიერება — რომ დღის ყველა შეხვედრა სიყვარულითა და სიმშვიდით გავიაროთ.",
    },
    en: {
      title: "Morning Prayer of Peace",
      origin: "Eastern Christian Daily Rule",
      oldGeorgian: "უფალო, მომმადლე მე სულიერი სიმშვიდით შევხვდე...",
      modernEnglish: "O Lord, grant me to greet the coming day in peace. Help me in all things to rely upon Your holy will. Teach me to treat all that comes to me throughout the day with peace of soul and attentive kindness.",
      meaning: "Sets the tone of the day not through anxiety or control, but through quiet gratitude and attentiveness to every person we meet.",
    },
  },
  {
    id: "evening-prayer",
    occasion: "daily",
    relatedNodeId: "chrysostom",
    ka: {
      title: "ძილისწინა ლოცვა (მიტევება და მადლიერება)",
      origin: "წმ. იოანე ოქროპირის 24 მოკლე ლოცვიდან",
      oldGeorgian: "უფალო, მომმადლე მე მადლიერება დღისა ამისათვის და მიუტევე ყოველთა, რომელთა შემაწუხეს მე.",
      modernGeorgian: "უფალო, გმადლობ დღევანდელი დღისთვის. მაპატიე, თუ ვინმე სიტყვით ან საქმით ვაწყენინე, და მომეცი ძალა, მეც გულით ვაპატიო ყველას, სანამ ძილს მივეცემი.",
      meaning: "ძილის წინ გონების გათავისუფლება წყენისა და შფოთვისგან. პავლე მოციქულის სიტყვის („მზე ნუ ჩავა თქვენს რისხვაზე“) ყოველდღიური პრაქტიკა.",
    },
    en: {
      title: "Evening Prayer of Forgiveness",
      origin: "St. John Chrysostom's Evening Rule",
      oldGeorgian: "უფალო, მომმადლე მე მადლიერება დღისა ამისათვის...",
      modernEnglish: "Lord, thank You for the gift of this day. Forgive where I have hurt others in word or deed, and give me strength to forgive everyone from the heart before I sleep.",
      meaning: "A nightly practice of letting go of resentment and anxiety — living out St. Paul's counsel: 'Do not let the sun go down on your anger.'",
    },
  },
  {
    id: "paschal-troparion",
    occasion: "pascha",
    relatedNodeId: "corinthians-13",
    ka: {
      title: "აღდგომის ტროპარი (ქრისტე აღსდგა)",
      origin: "უძველესი სააღდგომო საგალობელი · 40 დღე იგალობება",
      oldGeorgian: "ქრისტე აღსდგა მკვდრეთით, სიკვდილითა სიკვდილისა დამთრგუნველი, და საფლავების შინათა ცხოვრების მიმნიჭებელი.",
      modernGeorgian: "ქრისტე აღდგა მკვდრეთით, საკუთარი სიკვდილით დათრგუნა სიკვდილი და საფლავებში მყოფთ სიცოცხლე მიანიჭა.",
      meaning: "მთელი ქრისტიანული რწმენის კულმინაცია 12 სიტყვაში: სიკვდილი ბოლო სიტყვა აღარ არის — სიყვარული შიგნიდან ამსხვრევს სიბნელეს და ყველას სიცოცხლეს უბრუნებს.",
    },
    en: {
      title: "Paschal Troparion (Christ Is Risen)",
      origin: "Ancient Easter Hymn · Sung for 40 Days",
      oldGeorgian: "ქრისტე აღსდგა მკვდრეთით, სიკვდილითა სიკვდილისა დამთრგუნველი...",
      modernEnglish: "Christ is risen from the dead, trampling down death by death, and upon those in the tombs bestowing life!",
      meaning: "The entire Christian hope condensed into one joyful shout: death no longer has the final word; love enters darkness from within and restores life.",
    },
  },
];

/**
 * 4. Holy Week 7-Day Guide (Palm Sunday -> Pascha)
 */
export const HOLY_WEEK_GUIDE: HolyWeekDay[] = [
  {
    dayNumber: "01",
    relatedNodeId: "matthew-sermon",
    ka: {
      day: "ბზობა (იერუსალიმში შესვლა)",
      theme: "მშვიდობის მეფე",
      gospelEvent: "იესო იერუსალიმში შედის არა საომარი ცხენით, არამედ სახედრით; ხალხი მას ბზისა და პალმის რტოებით ხვდება.",
      meaning: "აჩვენებს, რომ ქრისტეს ძალა ძალადობაში კი არა, თავმდაბლობასა და მშვიდობაშია.",
    },
    en: {
      day: "Palm Sunday (Entry into Jerusalem)",
      theme: "King of Peace",
      gospelEvent: "Jesus enters Jerusalem not on a warhorse, but on a donkey, greeted by crowds waving palm and willow branches.",
      meaning: "Reveals that Christ's kingdom is built on humility and peace rather than political force.",
    },
  },
  {
    dayNumber: "02",
    relatedNodeId: "job",
    ka: {
      day: "დიდი ორშაბათი და სამშაბათი",
      theme: "სიფხიზლე და სიწრფელე",
      gospelEvent: "უნაყოფო ლეღვის ხის იგავი, ათი ქალწულისა და ტალანტების იგავები — მოწოდება შინაგანი სიფხიზლისა და ნიჭის სიკეთისთვის გამოყენებისკენ.",
      meaning: "გვახსენებს, რომ რწმენა ცოცხალი საქმით და პასუხისმგებლობით იზომება და არა მხოლოდ ლამაზი ფოთლებით.",
    },
    en: {
      day: "Great Monday & Tuesday",
      theme: "Wakefulness & Fruitfulness",
      gospelEvent: "Parables of the Barren Fig Tree, the Ten Virgins, and the Talents — calling for inner vigilance and active stewardship.",
      meaning: "Reminds us that faith is measured by living compassion and courage, not empty appearances.",
    },
  },
  {
    dayNumber: "03",
    relatedNodeId: "luke",
    ka: {
      day: "დიდი ოთხშაბათი",
      theme: "კონტრასტი: სიყვარული და ღალატი",
      gospelEvent: "მენელსაცხებლე ქალი ძვირფას ნელსაცხებელს სცხებს იესოს, ხოლო იუდა 30 ვერცხლად გაყიდის მოძღვარს.",
      meaning: "ერთ დღეში ვხედავთ ადამიანის თავისუფალი არჩევანის ორ უკიდურესობას: უანგარო სიყვარულს და ანგარებით ღალატს.",
    },
    en: {
      day: "Great Wednesday",
      theme: "Devotion vs. Betrayal",
      gospelEvent: "A woman anoints Jesus with precious myrrh in gratitude, while Judas agrees to betray Him for thirty silver coins.",
      meaning: "Places the two poles of human freedom side by side: generous love and calculating betrayal.",
    },
  },
  {
    dayNumber: "04",
    relatedNodeId: "john-1",
    ka: {
      day: "დიდი ხუთშაბათი",
      theme: "საიდუმლო სერობა და ფეხთა ბანა",
      gospelEvent: "იესო მოწაფეებს ფეხებს ბანს, აწესებს ზიარებას (ევქარისტიას) და გეთსიმანიის ბაღში ლოცულობს.",
      meaning: "მასწავლებელი მსახური ხდება: ყველაზე მაღალი ავტორიტეტი არის ის, ვინც სხვისთვის იხრება.",
    },
    en: {
      day: "Great Thursday",
      theme: "Last Supper & Foot-Washing",
      gospelEvent: "Jesus washes His disciples' feet, institutes the Eucharist, and prays in the Garden of Gethsemane.",
      meaning: "Turns hierarchy upside down: true greatness is found in humble service and self-giving love.",
    },
  },
  {
    dayNumber: "05",
    relatedNodeId: "isa-53",
    ka: {
      day: "წითელი (დიდი) პარასკევი",
      theme: "ჯვარცმა და უპირობო პატიება",
      gospelEvent: "გოლგოთა, ჯვარცმა და სიტყვები: „მამაო, მიუტევე ამათ, რამეთუ არა იციან, რასა იქმან“.",
      meaning: "ღმერთი არ გაურბის ადამიანურ ტკივილსა და უსამართლობას — ის შუაგულში დგას და სიძულვილს პატიებით პასუხობს.",
    },
    en: {
      day: "Great & Holy Friday",
      theme: "The Cross & Forgiveness",
      gospelEvent: "Golgotha, the Crucifixion, and the words: 'Father, forgive them, for they know not what they do.'",
      meaning: "God does not stand aloof from human suffering — He enters it fully and answers hatred with forgiveness.",
    },
  },
  {
    dayNumber: "06",
    relatedNodeId: "dionysius",
    ka: {
      day: "დიდი შაბათი",
      theme: "წმინდა სიჩუმე",
      gospelEvent: "ქრისტე სხეულით საფლავშია, სულით კი ჯოჯოხეთში ჩადის და ადამსა და ევას ხელს უწვდის.",
      meaning: "სიჩუმისა და მოლოდინის დღე — გვასწავლის, რომ ყველაზე ბნელ მომენტშიც კი სიცოცხლე უხილავად მუშაობს.",
    },
    en: {
      day: "Great & Holy Saturday",
      theme: "The Great Silence",
      gospelEvent: "Christ rests in the tomb while descending to the depths to lift Adam, Eve, and all humanity into light.",
      meaning: "A day of stillness teaching that even in our darkest silence, renewal is already underway.",
    },
  },
  {
    dayNumber: "07",
    relatedNodeId: "corinthians-13",
    ka: {
      day: "ბრწყინვალე აღდგომა (პასექი)",
      theme: "სიცოცხლის გამარჯვება",
      gospelEvent: "ცარიელი საფლავი, მენელსაცხებლე დედების სიხარული და „ქრისტე აღსდგა!“ — ჭეშმარიტად აღსდგა!",
      meaning: "დღესასწაულთა დღესასწაული: შიშის, უიმედობისა და სიკვდილის დასასრული; ახალი სიცოცხლის დასაწყისი.",
    },
    en: {
      day: "Great & Holy Pascha (Easter)",
      theme: "Victory of Life",
      gospelEvent: "The empty tomb, the myrrh-bearing women's joy, and the greeting: 'Christ is risen!' — 'Truly He is risen!'",
      meaning: "The Feast of Feasts: fear and death are broken open, inaugurating a new creation of joy.",
    },
  },
];

/**
 * 5. Curated Multi-Day Study Tracks (with localStorage progress)
 */
export const CURATED_STUDY_TRACKS: CuratedStudyTrack[] = [
  {
    id: "gospels-7",
    daysCount: 7,
    ka: {
      title: "7 დღე სახარების აღმოსაჩენად",
      audience: "დამწყებთათვის და ახალგაზრდებისთვის · დღეში 5 წუთი",
      summary: "შვიდი მთავარი ნაბიჯი დაბადებიდან მთაზე ქადაგებამდე, აგაპეს ჰიმნამდე და იოანეს ლოგოსამდე.",
    },
    en: {
      title: "7 Days to Discover the Gospels",
      audience: "Beginners & Students · 5 min/day",
      summary: "Seven clear daily steps from Genesis to the Sermon on the Mount, the Hymn of Love, and John's Logos.",
    },
    steps: [
      {
        day: 1,
        nodeId: "gen-1",
        ka: { title: "დღე 1 · სამყარო როგორც საჩუქარი", focus: "დაბადება 1", reflection: "რატომ ამბობს ბიბლია შვიდჯერ, რომ შექმნილი სამყარო „კეთილია“?" },
        en: { title: "Day 1 · Creation as a Gift", focus: "Genesis 1", reflection: "Why does Genesis repeat seven times that creation is 'good'?" },
      },
      {
        day: 2,
        nodeId: "job",
        ka: { title: "დღე 2 · გულწრფელი კითხვები ტკივილზე", focus: "იობის წიგნი", reflection: "რატომ იწონებს ღმერთი იობის გულწრფელ ეჭვებს უფრო მეტად, ვიდრე ყალბ დამშვიდებას?" },
        en: { title: "Day 2 · Honest Questions in Suffering", focus: "Book of Job", reflection: "Why does God commend Job's honest questioning over his friends' clichés?" },
      },
      {
        day: 3,
        nodeId: "isa-53",
        ka: { title: "დღე 3 · წინასწარმეტყველება მსახურზე", focus: "ესაია 53", reflection: "როგორ შეცვალა ესაიამ ძალაუფლების გაგება 700 წლით ადრე?" },
        en: { title: "Day 3 · The Suffering Servant", focus: "Isaiah 53", reflection: "How did Isaiah redefine greatness 700 years before the Gospels?" },
      },
      {
        day: 4,
        nodeId: "matthew-sermon",
        ka: { title: "დღე 4 · მთაზე ქადაგება", focus: "მათე 5–7", reflection: "რატომ არიან „მშვიდობისმყოფელნი“ და „გულით წმინდანი“ ნამდვილად ბედნიერები?" },
        en: { title: "Day 4 · Sermon on the Mount", focus: "Matthew 5–7", reflection: "Why are peacemakers and the pure in heart called truly blessed?" },
      },
      {
        day: 5,
        nodeId: "luke",
        ka: { title: "დღე 5 · გულმოწყალების იგავები", focus: "ლუკას სახარება", reflection: "რას გვასწავლის უძღები შვილისა და კეთილი სამარიელის ამბები?" },
        en: { title: "Day 5 · Parables of Mercy", focus: "Gospel of Luke", reflection: "What do the Prodigal Son and Good Samaritan reveal about human dignity?" },
      },
      {
        day: 6,
        nodeId: "corinthians-13",
        ka: { title: "დღე 6 · სიყვარულის განმარტება", focus: "1 კორინთელთა 13", reflection: "რატომ არის სიყვარული მოთმინება და სიკეთე — და არა მხოლოდ ემოცია?" },
        en: { title: "Day 6 · What Love Really Is", focus: "1 Corinthians 13", reflection: "Why does St. Paul define love through patience and truth rather than mere feeling?" },
      },
      {
        day: 7,
        nodeId: "john-1",
        ka: { title: "დღე 7 · პირველითგან იყო სიტყვა", focus: "იოანე 1", reflection: "როგორ აერთიანებს „ლოგოსი“ გონებას, სინათლესა და სიყვარულს?" },
        en: { title: "Day 7 · In the Beginning Was the Logos", focus: "John 1", reflection: "How does 'Logos' unite reason, light, and living love?" },
      },
    ],
  },
  {
    id: "georgian-10",
    daysCount: 10,
    ka: {
      title: "10 დღე ქართული ქრისტიანული აზროვნების გზაზე",
      audience: "წმინდა ნინოდან პეტრიწამდე, რუსთაველამდე და გრიგოლ ფერაძემდე",
      summary: "საქართველოს 1700-წლიანი ინტელექტუალური და სულიერი მემკვიდრეობა — ათი საკვანძო ფიგურა.",
    },
    en: {
      title: "10 Days of Georgian Christian Heritage",
      audience: "From St. Nino to Petritsi, Rustaveli & St. Grigol Peradze",
      summary: "Ten landmark figures tracing 1,700 years of Georgia's spiritual and philosophical bridge between East and West.",
    },
    steps: [
      {
        day: 1,
        nodeId: "st-nino",
        ka: { title: "დღე 1 · წმინდა ნინო", focus: "ქართლის მოქცევა (IV ს.)", reflection: "როგორ შემოვიდა ქრისტიანობა და კაპადოკიური კულტურა მცხეთაში." },
        en: { title: "Day 1 · St. Nino", focus: "4th c. Iberia", reflection: "How Cappadocian Christianity sparked Georgia's literary dawn." },
      },
      {
        day: 2,
        nodeId: "peter-iberian",
        ka: { title: "დღე 2 · პეტრე იბერი", focus: "V ს. · იერუსალიმი და ღაზა", reflection: "ქართველი უფლისწული, რომლის ეპოქაშიც იერუსალიმის უძველესი ქართული წარწერა შეიქმნა." },
        en: { title: "Day 2 · Peter the Iberian", focus: "5th c. Jerusalem & Gaza", reflection: "The Georgian prince linked to the oldest surviving Georgian inscription in Jerusalem." },
      },
      {
        day: 3,
        nodeId: "grigol-khandzteli",
        ka: { title: "დღე 3 · გრიგოლ ხანძთელი", focus: "IX ს. · ტაო-კლარჯეთი", reflection: "„უდაბნოს ქალაქმყოფელი“ — როგორ იქცა მონასტერი განათლებისა და კულტურის კერად." },
        en: { title: "Day 3 · Grigol Khandzteli", focus: "9th c. Tao-Klarjeti", reflection: "How monasteries became hubs of schooling, architecture, and manuscript art." },
      },
      {
        day: 4,
        nodeId: "ioane-zosime",
        ka: { title: "დღე 4 · იოანე ზოსიმე", focus: "X ს. · სინას მთა", reflection: "„ქებაი და დიდებაი ქართულისა ენისაი“ — ენა როგორც სულიერი მეხსიერება." },
        en: { title: "Day 4 · Ioane Zosime", focus: "10th c. Mount Sinai", reflection: "'Praise of the Georgian Language' — language as a vessel of living memory." },
      },
      {
        day: 5,
        nodeId: "giorgi-mtatsmindeli",
        ka: { title: "დღე 5 · გიორგი მთაწმინდელი", focus: "XI ს. · ათონის ივერთა მონასტერი", reflection: "კლასიკური ქართული სახარების რედაქცია და ავტოკეფალიის დაცვა." },
        en: { title: "Day 5 · Giorgi Mtatsmindeli", focus: "11th c. Mount Athos", reflection: "Translating the classical Georgian Gospel and defending Church independence." },
      },
      {
        day: 6,
        nodeId: "ephrem-mtsire",
        ka: { title: "დღე 6 · ეფრემ მცირე", focus: "XI ს. · შავი მთა", reflection: "მეცნიერული თარგმანის მეთოდი — სქოლიოები, კომენტარები და ფილოლოგიური სიზუსტე." },
        en: { title: "Day 6 · Ephrem Mtsire", focus: "11th c. Black Mountain", reflection: "Pioneering scholarly translation methods with footnotes and exact terminology." },
      },
      {
        day: 7,
        nodeId: "arsen-ikaltoeli",
        ka: { title: "დღე 7 · არსენ იყალთოელი", focus: "XII ს. · იყალთო და გელათი", reflection: "„დოგმატიკონი“ და საღვთისმეტყველო-სამეცნიერო სკოლა." },
        en: { title: "Day 7 · Arsen Ikaltoeli", focus: "12th c. Ikalto & Gelati", reflection: "Compiling the Dogmatikon and building Georgia's medieval university curriculum." },
      },
      {
        day: 8,
        nodeId: "petritsi",
        ka: { title: "დღე 8 · იოანე პეტრიწი", focus: "XII ს. · გელათის აკადემია", reflection: "გელათი როგორც „მეორე ათენი“ — პლატონის, პროკლესა და ქართული ენის სინთეზი." },
        en: { title: "Day 8 · Ioane Petritsi", focus: "12th c. Gelati Academy", reflection: "Gelati as the 'Second Athens' — uniting Greek philosophy with Georgian language." },
      },
      {
        day: 9,
        nodeId: "rustaveli",
        ka: { title: "დღე 9 · შოთა რუსთაველი", focus: "XII–XIII სს. · ვეფხისტყაოსანი", reflection: "მეგობრობა, „ბრძენი დივნოსი“ და ბოროტების ხანმოკლეობა." },
        en: { title: "Day 9 · Shota Rustaveli", focus: "12th–13th c.", reflection: "Friendship, Pseudo-Dionysius, and why evil is fleeting while good endures." },
      },
      {
        day: 10,
        nodeId: "grigol-peradze",
        ka: { title: "დღე 10 · წმ. გრიგოლ ფერაძე", focus: "XX ს. · პატროლოგი და მოწამე", reflection: "უძველესი ქართული ხელნაწერების მკვლევარი, რომელმაც აუშვიცში სხვა ადამიანის სიცოცხლე იხსნა." },
        en: { title: "Day 10 · St. Grigol Peradze", focus: "20th c. Scholar & Martyr", reflection: "The patristic scholar who rescued Georgian manuscripts and gave his life for another at Auschwitz." },
      },
    ],
  },
  {
    id: "fathers-14",
    daysCount: 14,
    ka: {
      title: "14 დღე წმინდა მამებთან",
      audience: "ღრმა გაცნობა · II–XIV საუკუნეები",
      summary: "ადრეული ქრისტიანი მოაზროვნეები, კაპადოკიელები, უდაბნოს ფსიქოლოგია, ავგუსტინე, მაქსიმე და პალამა.",
    },
    en: {
      title: "14 Days with the Church Fathers",
      audience: "Deep Dive · 2nd–14th Centuries",
      summary: "From Justin Martyr and the Cappadocians to Desert Psychology, Augustine, Maximus, and Gregory Palamas.",
    },
    steps: [
      { day: 1, nodeId: "justin-martyr", ka: { title: "დღე 1 · იუსტინე ფილოსოფოსი", focus: "Logos Spermatikos", reflection: "სიმართლის მარცვლები ყველა კულტურაში." }, en: { title: "Day 1 · Justin Martyr", focus: "Logos Spermatikos", reflection: "Seeds of truth scattered across all human cultures." } },
      { day: 2, nodeId: "irenaeus", ka: { title: "დღე 2 · ირინეოს ლიონელი", focus: "ცოცხალი ადამიანი", reflection: "„ღვთის დიდება არის ცოცხალი ადამიანი“." }, en: { title: "Day 2 · Irenaeus of Lyons", focus: "Fully Alive", reflection: "'The glory of God is a human being fully alive.'" } },
      { day: 3, nodeId: "clement-alexandria", ka: { title: "დღე 3 · კლიმენტი ალექსანდრიელი", focus: "რწმენა და განათლება", reflection: "ფილოსოფია როგორც აღმზრდელი სკოლა." }, en: { title: "Day 3 · Clement of Alexandria", focus: "Faith & Learning", reflection: "Philosophy as a school preparing the mind for wisdom." } },
      { day: 4, nodeId: "athanasius", ka: { title: "დღე 4 · ათანასე დიდი", focus: "განკაცება და განღმრთობა", reflection: "რატომ გახდა ღმერთი ადამიანი." }, en: { title: "Day 4 · Athanasius of Alexandria", focus: "Incarnation & Theosis", reflection: "Why God became human so humanity might share in divine life." } },
      { day: 5, nodeId: "basil-great", ka: { title: "დღე 5 · ბასილი დიდი", focus: "ბასილიადა და ქველმოქმედება", reflection: "პირველი საჯარო საავადმყოფო და სოციალური სამართლიანობა." }, en: { title: "Day 5 · Basil the Great", focus: "The Basiliad", reflection: "Founding the world's first public hospital and defending the poor." } },
      { day: 6, nodeId: "st-macrina", ka: { title: "დღე 6 · წმ. მაკრინე", focus: "დიალოგი სულზე", reflection: "კაპადოკიელი მამების ფილოსოფიური მასწავლებელი." }, en: { title: "Day 6 · St. Macrina", focus: "On the Soul", reflection: "Philosophical teacher of St. Basil and St. Gregory of Nyssa." } },
      { day: 7, nodeId: "gregory-nazianzus", ka: { title: "დღე 7 · გრიგოლ ღვთისმეტყველი", focus: "პოეტური თეოლოგია", reflection: "როგორ ვისაუბროთ ღმერთზე თავმდაბლობით." }, en: { title: "Day 7 · Gregory of Nazianzus", focus: "Poetic Theology", reflection: "Speaking of God with reverence, clarity, and poetic beauty." } },
      { day: 8, nodeId: "gregory-nyssa", ka: { title: "დღე 8 · გრიგოლ ნოსელი", focus: "ეპექტასისი და თავისუფლება", reflection: "მარადიული ზრდა და მონობის ისტორიული კრიტიკა IV საუკუნეში." }, en: { title: "Day 8 · Gregory of Nyssa", focus: "Epektasis & Freedom", reflection: "Endless spiritual growth and the 4th century's boldest critique of slavery." } },
      { day: 9, nodeId: "evagrius", ka: { title: "დღე 9 · ევაგრე პონტოელი", focus: "8 აზრი (Logismoi)", reflection: "უდაბნოს მამების გონების ჰიგიენა და ყურადღება." }, en: { title: "Day 9 · Evagrius Ponticus", focus: "The 8 Logismoi", reflection: "Desert psychology of intrusive thoughts and inner watchfulness." } },
      { day: 10, nodeId: "chrysostom", ka: { title: "დღე 10 · იოანე ოქროპირი", focus: "ძმის საკურთხეველი", reflection: "„თუ ვერ ხედავ ქრისტეს ღარიბში, ნუ ეძებ მას მხოლოდ ოქროს თასში“." }, en: { title: "Day 10 · John Chrysostom", focus: "Sacrament of the Brother", reflection: "Linking liturgy directly to care for the poor." } },
      { day: 11, nodeId: "augustine", ka: { title: "დღე 11 · ნეტარი ავგუსტინე", focus: "აღსარებანი", reflection: "ადამიანის მეხსიერება, დრო და მოუსვენარი გული." }, en: { title: "Day 11 · St. Augustine", focus: "Confessions", reflection: "Human memory, the mystery of time, and the restless heart." } },
      { day: 12, nodeId: "dionysius", ka: { title: "დღე 12 · ფსევდო-დიონისე", focus: "აპოფატიკა", reflection: "რატომ არის ღმერთი ყველა ადამიანურ ცნებაზე უფრო დიდი." }, en: { title: "Day 12 · Pseudo-Dionysius", focus: "Apophatic Way", reflection: "Why God transcends every human label and formula." } },
      { day: 13, nodeId: "maximus", ka: { title: "დღე 13 · მაქსიმე აღმსარებელი", focus: "კოსმიური ლიტურგია", reflection: "თავისუფალი ნება და სამყაროს გაერთიანება სიყვარულში." }, en: { title: "Day 13 · Maximus the Confessor", focus: "Cosmic Liturgy", reflection: "Free will and healing all divisions in creation through love." } },
      { day: 14, nodeId: "palamas", ka: { title: "დღე 14 · გრიგოლ პალამა", focus: "თაბორის ნათელი", reflection: "ღმერთთან ცოცხალი შეხვედრა გონებითა და გულით." }, en: { title: "Day 14 · Gregory Palamas", focus: "Uncreated Light", reflection: "Real, living communion with God in body, mind, and heart." } },
    ],
  },
  {
    id: "faith-science-7",
    daysCount: 7,
    ka: {
      title: "7 დღე: რწმენა, მეცნიერება და ფილოსოფია",
      audience: "სკეპტიკოსებისა და მოაზროვნეებისთვის",
      summary: "როგორ შთააგონა სამყაროს გონივრული წესრიგის (ლოგოსის) იდეამ კეპლერი, პასკალი, მენდელი, ლემეტრი და მამარდაშვილი.",
    },
    en: {
      title: "7 Days of Faith, Science & Philosophy",
      audience: "For Curious Minds & Skeptics",
      summary: "How the idea of an intelligible universe (Logos) inspired Kepler, Pascal, Mendel, Lemaître, and Mamardashvili.",
    },
    steps: [
      { day: 1, nodeId: "heraclitus", ka: { title: "დღე 1 · ჰერაკლიტე და ლოგოსი", focus: "ძვ.წ. 500", reflection: "საიდან დაიწყო იდეა, რომ სამყაროს შინაგანი კანონზომიერება აქვს?" }, en: { title: "Day 1 · Heraclitus & Logos", focus: "500 BC", reflection: "Where did the idea of an ordered, intelligible cosmos begin?" } },
      { day: 2, nodeId: "kepler", ka: { title: "დღე 2 · იოჰანეს კეპლერი", focus: "პლანეტების კანონები", reflection: "ასტრონომია როგორც „ღვთის ფიქრების წაკითხვა“." }, en: { title: "Day 2 · Johannes Kepler", focus: "Planetary Motion", reflection: "Astronomy as 'thinking God's thoughts after Him.'" } },
      { day: 3, nodeId: "pascal", ka: { title: "დღე 3 · ბლეზ პასკალი", focus: "გულის ლოგიკა", reflection: "ალბათობის თეორიის შემქმნელი რწმენისა და გონების ბალანსზე." }, en: { title: "Day 3 · Blaise Pascal", focus: "Logic of the Heart", reflection: "A pioneer of probability and computing on reason and faith." } },
      { day: 4, nodeId: "mendel", ka: { title: "დღე 4 · გრეგორ მენდელი", focus: "გენეტიკის დაბადება", reflection: "ბერი, რომელმაც მონასტრის ბაღში თანამედროვე გენეტიკა აღმოაჩინა." }, en: { title: "Day 4 · Gregor Mendel", focus: "Modern Genetics", reflection: "The Augustinian friar who discovered genetic inheritance in his abbey garden." } },
      { day: 5, nodeId: "lemaitre", ka: { title: "დღე 5 · ჟორჟ ლემეტრი", focus: "დიდი აფეთქების თეორია", reflection: "ფიზიკოსი-მღვდელი, რომელმაც გაფართოებადი სამყარო დაამტკიცა." }, en: { title: "Day 5 · Georges Lemaître", focus: "Big Bang Cosmology", reflection: "The physicist-priest who proposed the expanding universe." } },
      { day: 6, nodeId: "dostoevsky", ka: { title: "დღე 6 · ფიოდორ დოსტოევსკი", focus: "თავისუფლება და სინდისი", reflection: "რატომ არის ადამიანის თავისუფლება მთავარი გამოცდა?" }, en: { title: "Day 6 · Fyodor Dostoevsky", focus: "Freedom & Conscience", reflection: "Why genuine human freedom is both our greatest risk and dignity." } },
      { day: 7, nodeId: "mamardashvili", ka: { title: "დღე 7 · მერაბ მამარდაშვილი", focus: "ცნობიერების ძალისხმევა", reflection: "რატომ არ შეიძლება ადამიანობა „ავტოპილოტზე“ — და რატომ სჭირდება აზროვნებას მუდმივი გაღვიძება." }, en: { title: "Day 7 · Merab Mamardashvili", focus: "Effort of Consciousness", reflection: "Why becoming human requires constant wakeful effort rather than autopilot." } },
    ],
  },
];

/**
 * 6. Searchable Christian & Patristic Glossary (28 foundational terms)
 */
export const CHRISTIAN_GLOSSARY: GlossaryEntry[] = [
  {
    id: "logos",
    original: "Λόγος (ბერძ.)",
    category: "theology",
    relatedNodeId: "john-1",
    ka: { term: "ლოგოსი (სიტყვა / საზრისი)", plain: "სამყაროს გონივრული წესრიგი და აზრი; იოანეს სახარებაში — თვით ცოცხალი ქრისტე.", example: "„პირველითგან იყო სიტყვა (ლოგოსი)“ (იოან. 1:1)." },
    en: { term: "Logos (Word / Meaning)", plain: "The rational order and meaning of the universe; in John's Gospel, the living Person of Christ.", example: "'In the beginning was the Logos' (John 1:1)." },
  },
  {
    id: "theosis",
    original: "Θέωσις (ბერძ.)",
    category: "theology",
    relatedNodeId: "athanasius",
    ka: { term: "თეოსისი (განღმრთობა)", plain: "ადამიანის თანდათანობითი მიმსგავსება ღმერთთან სიყვარულით, თავისუფლებითა და მადლით.", example: "წმ. ათანასე: „ღმერთი განკაცდა, რათა ადამიანი განიღმრთოს“." },
    en: { term: "Theosis (Deification)", plain: "Humanity's gradual transformation into likeness to God through love, freedom, and grace.", example: "St. Athanasius: 'God became human so that humanity might become divine by grace.'" },
  },
  {
    id: "kenosis",
    original: "Κένωσις (ბერძ.)",
    category: "theology",
    relatedNodeId: "philippians-2",
    ka: { term: "კენოსისი (თავმდაბლური დაცარიელება)", plain: "ქრისტეს ნებაყოფლობითი თავმდაბლობა — როცა დიდება უარყო და მსახურის სახე მიიღო.", example: "ფილიპელთა 2:7 — „დაიმდაბლა თავი თვისი“." },
    en: { term: "Kenosis (Self-Emptying)", plain: "Christ's voluntary humility — laying aside privilege to serve and heal.", example: "Philippians 2:7 — 'He emptied Himself, taking the form of a servant.'" },
  },
  {
    id: "hypostasis",
    original: "Ὑπόστασις (ბერძ.)",
    category: "theology",
    relatedNodeId: "gregory-nazianzus",
    ka: { term: "ჰიპოსტასი (პიროვნება)", plain: "უნიკალური, განუმეორებელი პიროვნება — არა უბრალოდ ბიოლოგიური ინდივიდი, არამედ თავისუფალი არსება ურთიერთობაში.", example: "კაპადოკიელმა მამებმა ამ ტერმინით შექმნეს თანამედროვე „პიროვნების“ ცნება." },
    en: { term: "Hypostasis (Person)", plain: "An irreplaceable, unique person defined by freedom and loving relationship, not just a category.", example: "The Cappadocian Fathers forged the modern concept of personhood from this term." },
  },
  {
    id: "ousia",
    original: "Οὐσία (ბერძ.)",
    category: "theology",
    relatedNodeId: "nicaea-325",
    ka: { term: "უსია (არსება / ბუნება)", plain: "ის საერთო ბუნება, რასაც ვიზიარებთ (მაგ. ყველა ადამიანს ერთი ადამიანური ბუნება აქვს, მაგრამ სხვადასხვა პიროვნებები ვართ).", example: "ნიკეის მრწამსი: ძე არის „ერთარსი“ (Homoousios) მამისა." },
    en: { term: "Ousia (Essence / Nature)", plain: "Shared nature or being — just as all humans share one human nature while remaining distinct persons.", example: "Nicene Creed: 'of one essence (Homoousios) with the Father.'" },
  },
  {
    id: "metanoia",
    original: "Μετάνοια (ბერძ.)",
    category: "practice",
    relatedNodeId: "luke",
    ka: { term: "მეტანოია (სინანული / გონების შეცვლა)", plain: "სიტყვასიტყვით „აზროვნების შემობრუნება“ — არა უბრალოდ დანაშაულის გრძნობა, არამედ ახალი ხედვითა და სიხარულით გზის შეცვლა.", example: "სახარების პირველი სიტყვა: „შეინანეთ (შეიცვალეთ გონება)“." },
    en: { term: "Metanoia (Repentance / Change of Mind)", plain: "Literally 'turning the mind around' — not endless guilt, but waking up to a new direction in life.", example: "The opening call of the Gospels: 'Repent (metanoeite).'" },
  },
  {
    id: "agape",
    original: "Ἀγάπη (ბერძ.)",
    category: "scripture",
    relatedNodeId: "corinthians-13",
    ka: { term: "აგაპე (უანგარო სიყვარული)", plain: "სიყვარული, რომელიც სხვის კეთილდღეობას ეძებს სანაცვლოს მოთხოვნის გარეშე.", example: "1 კორინთელთა 13 — „სიყვარული სულგრძელია და ტკბილი“." },
    en: { term: "Agape (Self-Giving Love)", plain: "Unconditional love that wills the good of the other without demanding anything in return.", example: "1 Corinthians 13 — 'Love is patient, love is kind.'" },
  },
  {
    id: "hesychia",
    original: "Ἡσυχία (ბერძ.)",
    category: "practice",
    relatedNodeId: "palamas",
    ka: { term: "ისიქია (შინაგანი სიჩუმე)", plain: "გულისა და გონების სიწყნარე, როცა შინაგანი ხმაური ჩერდება და ადამიანი ღმერთის მყოფობას უსმენს.", example: "იესოს ლოცვა და წმ. გრიგოლ პალამას სწავლება." },
    en: { term: "Hesychia (Inner Stillness)", plain: "Deep watchfulness and stillness of heart in which inner noise subsides into attentive prayer.", example: "Central to the Jesus Prayer and St. Gregory Palamas." },
  },
  {
    id: "apophatic",
    original: "Ἀποφατικός (ბერძ.)",
    category: "theology",
    relatedNodeId: "dionysius",
    ka: { term: "აპოფატიკა (უარყოფითი ღვთისმეტყველება)", plain: "თავმდაბალი ცოდნა იმისა, რომ ღმერთი ყველა ადამიანურ სიტყვაზე და ცნებაზე უსასრულოდ დიდია.", example: "ფსევდო-დიონისე არეოპაგელი და შოთა რუსთაველის „ბრძენი დივნოსი“." },
    en: { term: "Apophatic Theology", plain: "The humble recognition that God is infinitely beyond every human concept, formula, or box.", example: "Pseudo-Dionysius the Areopagite (quoted by Rustaveli as 'wise Divnos')." },
  },
  {
    id: "epektasis",
    original: "Ἐπέκτασις (ბერძ.)",
    category: "theology",
    relatedNodeId: "gregory-nyssa",
    ka: { term: "ეპექტასისი (უსასრულო სწრაფვა)", plain: "წმ. გრიგოლ ნოსელის იდეა: ღმერთის შემეცნება მარადისობაშიც არ მთავრდება — ყოველი მწვერვალი ახალი დასაწყისია.", example: "ფილიპ. 3:13 — „წინასა მიმართ განვიწვდი“." },
    en: { term: "Epektasis (Perpetual Ascent)", plain: "St. Gregory of Nyssa's insight that knowing God never turns static — eternity is endless discovery.", example: "Inspired by Philippians 3:13 — 'stretching forward to what lies ahead.'" },
  },
  {
    id: "koinonia",
    original: "Κοινωνία (ბერძ.)",
    category: "practice",
    relatedNodeId: "basil-great",
    ka: { term: "კოინონია (ერთობა / თანაზიარება)", plain: "ადამიანების ღრმა თანაზიარება, სადაც სიხარული და ტკივილი საერთოა.", example: "ადრეული ქრისტიანული თემი და ევქარისტიული ერთობა." },
    en: { term: "Koinonia (Communion / Fellowship)", plain: "Deep shared life where joy, resources, and burdens are held together in mutual care.", example: "The early Christian community in Acts and Eucharistic fellowship." },
  },
  {
    id: "eucharist",
    original: "Εὐχαριστία (ბერძ.)",
    category: "practice",
    relatedNodeId: "chrysostom",
    ka: { term: "ევქარისტია (მადლიერება / ზიარება)", plain: "სიტყვასიტყვით „მადლიერება“ — ლიტურგიის გული, სადაც ადამიანი ღმერთს სამყაროს საჩუქრისთვის მადლობას სწირავს და ქრისტეს ეზიარება.", example: "საიდუმლო სერობა და საკვირაო წირვა." },
    en: { term: "Eucharist (Thanksgiving)", plain: "Literally 'thanksgiving' — the heart of the Liturgy where bread, wine, and human life are offered in gratitude.", example: "Instituted at the Last Supper and celebrated every Sunday." },
  },
  {
    id: "liturgy",
    original: "Λειτουργία (ბერძ.)",
    category: "practice",
    relatedNodeId: "chrysostom",
    ka: { term: "ლიტურგია (საერთო საქმე)", plain: "ძველ საბერძნეთში ნიშნავდა ხალხის საერთო მსახურებას; ეკლესიაში — მთელი თემის ერთობლივი ლოცვა და მადლიერება.", example: "წმ. იოანე ოქროპირისა და წმ. ბასილი დიდის ლიტურგიები." },
    en: { term: "Liturgy (Work of the People)", plain: "Originally a public service for the whole city; in the Church, the shared prayer and thanksgiving of the entire community.", example: "The Divine Liturgies of St. John Chrysostom and St. Basil." },
  },
  {
    id: "icon",
    original: "Εἰκών (ბერძ.)",
    category: "practice",
    relatedNodeId: "john-damascus",
    ka: { term: "ხატი (სახე / ფანჯარა)", plain: "არა უბრალო პორტრეტი, არამედ ფერებში დაწერილი თეოლოგია — ფანჯარა მარადიული სინათლისკენ.", example: "ყინწვისის მთავარანგელოზი და ნიკეის VII კრება." },
    en: { term: "Icon (Living Image)", plain: "Not a mere portrait, but theology written in light and color — a window toward eternal reality.", example: "The Kintsvisi Archangel fresco and the Seventh Ecumenical Council." },
  },
  {
    id: "septuagint",
    original: "Οἱ Ἑβδομήκοντα (LXX)",
    category: "scripture",
    relatedNodeId: "septuagint",
    ka: { term: "სეპტუაგინტა (70-თა თარგმანი)", plain: "ძველი აღთქმის უძველესი ბერძნული თარგმანი (ძვ.წ. III ს., ალექსანდრია), საიდანაც ითარგმნა ძველი ქართული ბიბლიაც.", example: "ახალი აღთქმის ავტორები ძველ აღთქმას ძირითადად სწორედ სეპტუაგინტიდან ციტირებენ." },
    en: { term: "Septuagint (LXX)", plain: "The ancient Greek translation of the Old Testament (3rd c. BC, Alexandria), used by the Apostles and early Georgian translators.", example: "Bridged Hebrew Scripture and Greek philosophy centuries before Christ." },
  },
  {
    id: "typology",
    original: "Τύπος (ბერძ.)",
    category: "scripture",
    relatedNodeId: "exodus",
    ka: { term: "ტიპოლოგია (პირველსახე)", plain: "ბიბლიური კითხვის მეთოდი, როცა ძველი აღთქმის მოვლენები (მაგ. პასექი, ნოეს კიდობანი) ახალი აღთქმის წინასახედ იკითხება.", example: "ეგვიპტიდან გამოსვლა → ქრისტეს პასექი." },
    en: { term: "Typology (Prefiguration)", plain: "Reading earlier biblical events (like the Exodus or Noah's Ark) as living patterns fulfilled in the Gospels.", example: "The Passover lamb prefiguring Christ's self-giving." },
  },
  {
    id: "perichoresis",
    original: "Περιχώρησις (ბერძ.)",
    category: "theology",
    relatedNodeId: "john-damascus",
    ka: { term: "პერიქორესისი (ურთიერთშემსჭვალვა)", plain: "წმინდა სამების პირთა მარადიული სიყვარულის მოძრაობა და თანაზიარება, სადაც თითოეული სრულად უთმობს ადგილს მეორეს.", example: "წმ. იოანე დამასკელმა ამ სიტყვით აღწერა ღვთაებრივი ერთობა." },
    en: { term: "Perichoresis (Mutual Indwelling)", plain: "The eternal dance of love among the Three Persons of the Trinity, each giving room to the other.", example: "Systematized by St. John of Damascus." },
  },
  {
    id: "nepsis",
    original: "Νῆψις (ბერძ.)",
    category: "practice",
    relatedNodeId: "evagrius",
    ka: { term: "ნეფსისი (შინაგანი სიფხიზლე)", plain: "საკუთარი აზრებისა და ემოციების მშვიდი დაკვირვება, სანამ იმპულსი მოქმედებად იქცევა.", example: "უდაბნოს მამების პრაქტიკა, რომელიც დღეს კოგნიტურ ფსიქოლოგიას ეხმიანება." },
    en: { term: "Nepsis (Watchfulness)", plain: "Calm awareness of passing thoughts and impulses before they turn into reactive habits.", example: "A Desert Fathers practice resonating with modern cognitive psychology." },
  },
  {
    id: "acedia",
    original: "Ἀκηδία (ბერძ.)",
    category: "practice",
    relatedNodeId: "evagrius",
    ka: { term: "აკედია (სულიერი გამოფიტვა / მოწყინება)", plain: "ევაგრე პონტოელის მიერ აღწერილი „შუადღის დემონი“ — უაზრობის, მოუსვენრობისა და გამოფიტვის განცდა.", example: "თანამედროვე Burnout-ის უძველესი და უზუსტესი აღწერა IV საუკუნიდან." },
    en: { term: "Acedia (Spiritual Restlessness)", plain: "Called the 'noonday demon' by Evagrius — inner restlessness, numbness, and loss of meaning.", example: "A remarkably accurate 4th-century portrait of modern burnout." },
  },
  {
    id: "logismoi",
    original: "Λογισμοί (ბერძ.)",
    category: "practice",
    relatedNodeId: "evagrius",
    ka: { term: "ლოგისმოი (შემოჭრილი აზრები)", plain: "არა უბრალოდ ფიქრები, არამედ აკვიატებული შინაგანი სცენარები (რისხვა, შური, სიამაყე), რომლებსაც დროულად დაკვირვება სჭირდება.", example: "ევაგრე პონტოელის 8 ძირითადი აზრის რუკა." },
    en: { term: "Logismoi (Intrusive Thoughts)", plain: "Recurring inner scripts (anger, envy, vanity, despair) that pass through the mind and can be observed rather than obeyed.", example: "Mapped into eight classic patterns by Evagrius Ponticus." },
  },
  {
    id: "synergeia",
    original: "Συνέργεια (ბერძ.)",
    category: "theology",
    relatedNodeId: "maximus",
    ka: { term: "სინერგია (თანამშრომლობა)", plain: "ღმერთის მადლისა და ადამიანის თავისუფალი ნების თანამშრომლობა — ღმერთი არასდროს არღვევს ჩვენს თავისუფლებას.", example: "1 კორ. 3:9 — „ღვთის თანამშრომელნი ვართ“." },
    en: { term: "Synergeia (Cooperation)", plain: "The free partnership between God's grace and human choice — God never forces love.", example: "1 Cor 3:9 — 'We are God's fellow workers.'" },
  },
  {
    id: "anamnesis",
    original: "Ἀνάμνησις (ბერძ.)",
    category: "practice",
    relatedNodeId: "luke",
    ka: { term: "ანამნესისი (ცოცხალი მოხსენება)", plain: "არა უბრალოდ წარსულის გახსენება, არამედ მოვლენის აწმყოში გაცოცხლება ლიტურგიაში.", example: "„ამას ჰყოფდით ჩემდა მოსახსენებლად“ (ლუკა 22:19)." },
    en: { term: "Anamnesis (Living Remembrance)", plain: "Not merely recalling the past, but making a saving event actively present in worship.", example: "'Do this in remembrance of Me' (Luke 22:19)." },
  },
  {
    id: "doxology",
    original: "Δοξολογία (ბერძ.)",
    category: "practice",
    relatedNodeId: "ps-110",
    ka: { term: "დოქსოლოგია (დიდებისმეტყველება)", plain: "მადლიერებისა და სიხარულის საგალობელი, რომელიც აღიარებს სიცოცხლის სილამაზეს და მის წყაროს.", example: "„დიდება მაღალთა შინა ღმერთსა და ქვეყანასა ზედა მშვიდობა“." },
    en: { term: "Doxology (Hymn of Praise)", plain: "A joyful expression of gratitude acknowledging the beauty of life and its Source.", example: "'Glory to God in the highest, and on earth peace.'" },
  },
  {
    id: "ascesis",
    original: "Ἄσκησις (ბერძ.)",
    category: "practice",
    relatedNodeId: "basil-great",
    ka: { term: "ასკესისი (ვარჯიში / დისციპლინა)", plain: "თავდაპირველად სპორტსმენის ვარჯიშს ნიშნავდა — ქრისტიანობაში ნიშნავს თავისუფლებისა და ყურადღების ვარჯიშს (და არა სხეულის სიძულვილს).", example: "მარხვა, ლოცვა და ქველმოქმედება როგორც გულის ვარჯიში." },
    en: { term: "Ascesis (Training / Practice)", plain: "Originally athletic training; in Christianity, intentional practice of focus and generosity to free the heart.", example: "Fasting and stillness as training for love, never hatred of the body." },
  },
  {
    id: "khanmeti",
    original: "ხანმეტი (ძვ. ქართ.)",
    category: "georgian",
    relatedNodeId: "ioane-zosime",
    ka: { term: "ხანმეტი ტექსტები (V–VII სს.)", plain: "ქართული ენის უძველესი წერილობითი ფენა, სადაც ზმნებში „ხ-“ თავსართი გვხვდება; შემოგვინახა პალიმფსესტებმა.", example: "სინას მთისა და გრაცის ქართული ხანმეტი ხელნაწერები." },
    en: { term: "Khanmeti Manuscripts (5th–7th c.)", plain: "The oldest written layer of the Georgian language, identified by its archaic 'kh-' verb prefix and preserved on palimpsests.", example: "Mount Sinai and Graz Georgian palimpsests." },
  },
  {
    id: "palimpsest",
    original: "Παλίμψηστος (ბერძ.)",
    category: "georgian",
    relatedNodeId: "ioane-zosime",
    ka: { term: "პალიმფსესტი (ხელახლა ნაწერი ეტრატი)", plain: "ძვირფასი პერგამენტი, რომელზეც ძველი ტექსტი გადარეცხეს და ზემოდან ახალი დაწერეს — დღეს მულტისპექტრული შუქით ორივე ფენა იკითხება.", example: "სინას მთის ქართულმა პალიმფსესტებმა მსოფლიოს დაკარგული უძველესი ტექსტები შემოუნახა." },
    en: { term: "Palimpsest (Recycled Parchment)", plain: "Parchment washed and reused for new writing; multispectral imaging now reveals the hidden older script beneath.", example: "Georgian palimpsests at Sinai preserve lost texts of Christian antiquity." },
  },
  {
    id: "patrology",
    original: "Πατρολογία (ბერძ.)",
    category: "georgian",
    relatedNodeId: "grigol-peradze",
    ka: { term: "პატროლოგია", plain: "მეცნიერება, რომელიც სწავლობს ადრეული ქრისტიანი მწერლებისა და წმინდა მამების ტექსტებს, ენებსა და იდეებს.", example: "წმ. გრიგოლ ფერაძე XX საუკუნის ერთ-ერთი უდიდესი ქართველი პატროლოგი იყო." },
    en: { term: "Patrology", plain: "The scholarly study of early Christian thinkers, Church Fathers, their manuscripts, and ideas.", example: "St. Grigol Peradze was one of the 20th century's foremost Georgian patrologists." },
  },
  {
    id: "hagiography",
    original: "Ἁγιογραφία (ბერძ.)",
    category: "georgian",
    relatedNodeId: "grigol-khandzteli",
    ka: { term: "ჰაგიოგრაფია (წმინდანთა ცხოვრებანი)", plain: "ქართული მწერლობის უძველესი ჟანრი (V საუკუნიდან — „შუშანიკის წამება“, „გრიგოლ ხანძთელის ცხოვრება“), რომელიც ისტორიასა და ეთიკას აერთიანებს.", example: "გიორგი მერჩულეს „გრიგოლ ხანძთელის ცხოვრება“ (951 წ.)." },
    en: { term: "Hagiography", plain: "Georgia's oldest literary genre (from the 5th-century Passion of Shushanik), weaving biography, history, and moral courage.", example: "Giorgi Merchule's Life of Grigol Khandzteli (951 AD)." },
  },
];

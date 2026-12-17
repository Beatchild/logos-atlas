export interface LifeEthicsGuideEntry {
  id: string;
  number: string;
  relatedNodeId: string;
  ka: {
    topic: string;
    ancientWisdom: string;
    modernApplication: string;
    keySource: string;
  };
  en: {
    topic: string;
    ancientWisdom: string;
    modernApplication: string;
    keySource: string;
  };
}

export interface ChristianInstitutionEntry {
  id: string;
  year: string;
  place: string;
  relatedNodeId: string;
  ka: {
    institution: string;
    founder: string;
    whatChanged: string;
  };
  en: {
    institution: string;
    founder: string;
    whatChanged: string;
  };
}

export interface KidsFiveMinStory {
  id: string;
  number: string;
  readTime: string;
  relatedNodeId: string;
  ka: {
    title: string;
    story: string;
    question1: string;
    question2: string;
  };
  en: {
    title: string;
    story: string;
    question1: string;
    question2: string;
  };
}

/** 4. Eight Real-Life Ethical Guides (Money, Work, Rest, Boundaries, Hospitality, Tech) */
export const LIFE_ETHICS_GUIDE: LifeEthicsGuideEntry[] = [
  {
    id: "wealth-generosity",
    number: "01",
    relatedNodeId: "basil-great",
    ka: {
      topic: "ფული, სიმდიდრე და გაზიარება",
      ancientWisdom: "წმ. ბასილი დიდი წერს: „პური, რომელიც შენს საწყობში ობდება, მშიერს ეკუთვნის“. ქრისტიანობა არ კრძალავს კეთილდღეობას — ის კრძალავს ფულის მონობას.",
      modernApplication: "კარგი ფინანსური ჩვევაა შემოსავლის მცირე, მუდმივი ნაწილის დათმობა სხვისი დახმარებისთვის — ეს გულს სიხარბისგან ათავისუფლებს.",
      keySource: "წმ. ბასილი დიდი · 1 ტიმ. 6:10",
    },
    en: {
      topic: "Money, Wealth & Generosity",
      ancientWisdom: "St. Basil writes: 'The bread rotting in your pantry belongs to the hungry.' Faith does not condemn prosperity—it frees us from being owned by money.",
      modernApplication: "Setting aside a steady, intentional portion of income to help others breaks anxiety and greed.",
      keySource: "St. Basil the Great · 1 Tim 6:10",
    },
  },
  {
    id: "work-and-rest",
    number: "02",
    relatedNodeId: "leviticus-jubilee",
    ka: {
      topic: "შრომა და დასვენების უფლება (შაბათი/კვირა)",
      ancientWisdom: "ბიბლია მსოფლიო ისტორიაში პირველი ტექსტია, რომელმაც დასვენების დღე კანონად აქცია — არა მხოლოდ ბატონებისთვის, არამედ მუშებისა და ცხოველებისთვისაც.",
      modernApplication: "ადამიანი „მწარმოებელი მანქანა“ არ არის. კვირაში ერთი დღე სამუშაო შეტყობინებების გარეშე შენი ღირსების დაცვაა.",
      keySource: "გამოსვლა 20:8–11 · მარკ. 2:27",
    },
    en: {
      topic: "Work & the Right to Rest (Sabbath)",
      ancientWisdom: "Scripture was the first ancient law to guarantee weekly rest—not only for rulers, but for workers, foreigners, and even animals.",
      modernApplication: "You are not a productivity machine. Protecting one screen-free day of rest each week defends human dignity.",
      keySource: "Exodus 20:8–11 · Mark 2:27",
    },
  },
  {
    id: "forgiveness-boundaries",
    number: "03",
    relatedNodeId: "matthew-sermon",
    ka: {
      topic: "პატიება vs. პირადი საზღვრები",
      ancientWisdom: "პატიება ნიშნავს შურისძიებაზე უარის თქმას და შინაგან გათავისუფლებას — მაგრამ პატიება არ ნიშნავს ძალადობის ან ტყუილის მოთმენას.",
      modernApplication: "შეგიძლია ადამიანს გულით აპატიო და ამავდროულად ჯანსაღი, მტკიცე საზღვარი დაიცვა, სანამ ნდობა საქმით არ აღდგება.",
      keySource: "მთ. 18:15–17 · წმ. იოანე ოქროპირი",
    },
    en: {
      topic: "Forgiveness vs. Healthy Boundaries",
      ancientWisdom: "Forgiveness releases the poison of revenge from your own heart—it never requires tolerating ongoing harm or abuse.",
      modernApplication: "You can forgive someone genuinely while keeping clear, protective boundaries until trust is rebuilt.",
      keySource: "Matt 18:15–17 · St. John Chrysostom",
    },
  },
  {
    id: "philoxenia",
    number: "04",
    relatedNodeId: "gen-1",
    ka: {
      topic: "ფილოქსენია — უცხოს მიღება და სტუმართმოყვარეობა",
      ancientWisdom: "ბერძნული „ფილოქსენია“ სიტყვასიტყვით ნიშნავს „უცხოს სიყვარულს“ (ქსენოფობიის საპირისპიროა) — ქართული „სტუმარი ღვთისაა“ პირდაპირ აბრაამის მუხიდან მოდის.",
      modernApplication: "ახალ გარემოში მყოფი უცხოს, ახალი თანაკლასელის ან კოლეგის თბილად მიღება ყველაზე მარტივი ქრისტიანული ჟესტია.",
      keySource: "დაბ. 18 · ებრ. 13:2",
    },
    en: {
      topic: "Philoxenia — Welcoming the Stranger",
      ancientWisdom: "Greek 'philoxenia' literally means 'love of the stranger' (the opposite of xenophobia)—echoed in the Georgian proverb 'A guest is from God.'",
      modernApplication: "Warmly welcoming a newcomer at school, work, or your neighborhood is everyday Gospel in action.",
      keySource: "Genesis 18 · Hebrews 13:2",
    },
  },
  {
    id: "friendship-loyalty",
    number: "05",
    relatedNodeId: "rustaveli",
    ka: {
      topic: "მეგობრობა და ერთგულება",
      ancientWisdom: "„აღარ გიწოდებთ მონებს, არამედ მეგობრებს“ (ინ. 15:15) — კაპადოკიელი მამები (ბასილი და გრიგოლი) და რუსთაველი მეგობრობას სულიერ ძალად მიიჩნევდნენ.",
      modernApplication: "ნამდვილი მეგობარი ისაა, ვინც რთულ დღეს არ ქრება და სიმართლესაც სიყვარულით გეტყვის.",
      keySource: "იოანე 15:13–15 · გრიგოლ ღვთისმეტყველი",
    },
    en: {
      topic: "Friendship & Loyalty",
      ancientWisdom: "'I no longer call you servants, but friends' (John 15:15). Basil, Gregory, and Rustaveli treated deep friendship as sacred.",
      modernApplication: "A true friend shows up on hard days and tells you the truth with kindness.",
      keySource: "John 15:13–15 · St. Gregory Nazianzen",
    },
  },
  {
    id: "truth-in-love",
    number: "06",
    relatedNodeId: "corinthians-13",
    ka: {
      topic: "სიმართლის თქმა სიყვარულით (კამათის კულტურა)",
      ancientWisdom: "„სიმართლე სიყვარულის გარეშე სისასტიკეა, ხოლო სიყვარული სიმართლის გარეშე — ფარისევლობა“.",
      modernApplication: "სოციალურ ქსელში ან საუბარში კომენტარის დაწერამდე ჰკითხე თავს: „ეს სიტყვა აშენებს თუ ანგრევს?“",
      keySource: "ეფესელთა 4:15 · 1 კორ. 13",
    },
    en: {
      topic: "Speaking Truth in Love",
      ancientWisdom: "Truth without love becomes cruelty; love without truth becomes flattery.",
      modernApplication: "Before posting a comment or correcting someone, ask: 'Will these words heal or wound?'",
      keySource: "Ephesians 4:15 · 1 Corinthians 13",
    },
  },
  {
    id: "ecology-stewardship",
    number: "07",
    relatedNodeId: "maximus",
    ka: {
      topic: "ბუნებაზე ზრუნვა — მეურვეობა და არა ძარცვა",
      ancientWisdom: "დაბადების წიგნში ადამიანს ეძლევა დავალება „დაამუშაოს და დაიცვას“ ბაღი — ეს პასუხისმგებლიანი მეურვეობაა და არა ბუნების განადგურების უფლება.",
      modernApplication: "წყლის, ტყის, ცხოველებისა და სუფთა გარემოს გაფრთხილება პირდაპირ მადლიერების გამოხატულებაა.",
      keySource: "დაბ. 2:15 · წმ. მაქსიმე აღმსარებელი",
    },
    en: {
      topic: "Care for Creation (Stewardship)",
      ancientWisdom: "Genesis charges humanity to 'till and keep' the garden—stewardship and protection, never reckless exploitation.",
      modernApplication: "Protecting rivers, forests, and living creatures is a tangible act of gratitude.",
      keySource: "Genesis 2:15 · St. Maximus the Confessor",
    },
  },
  {
    id: "attention-technology",
    number: "08",
    relatedNodeId: "simone-weil",
    ka: {
      topic: "ტექნოლოგია და ყურადღების სისუფთავე",
      ancientWisdom: "სიმონა ვეილი წერს: „ყველაზე სუფთა ყურადღება ლოცვის ფორმაა“. ძველი მამები ამას „ნეფსისს“ (გონების სიფხიზლეს) უწოდებდნენ.",
      modernApplication: "ტექნოლოგია შესანიშნავი იარაღია, მაგრამ ცუდი ბატონი — დატოვე დღეში 30 წუთი უწყვეტი, ეკრანისგან თავისუფალი სიჩუმისთვის.",
      keySource: "სიმონა ვეილი · ევაგრე პონტოელი",
    },
    en: {
      topic: "Technology & Guarding Attention",
      ancientWisdom: "Simone Weil wrote: 'Attention, taken to its highest degree, is the same thing as prayer.' The Desert Fathers called this nepsis (watchfulness).",
      modernApplication: "Technology is a brilliant tool but a terrible master—protect 30 uninterrupted screen-free minutes daily.",
      keySource: "Simone Weil · Evagrius Ponticus",
    },
  },
];

/** 5. Six World Institutions Born from Christian Monasteries & Churches */
export const CHRISTIAN_INSTITUTIONS_BIRTH: ChristianInstitutionEntry[] = [
  {
    id: "basiliad-hospital",
    year: "372 წ.",
    place: "კესარია (კაპადოკია)",
    relatedNodeId: "basil-great",
    ka: {
      institution: "პირველი საჯარო საავადმყოფო — „ბასილიადა“",
      founder: "წმ. ბასილი დიდი",
      whatChanged: "ანტიკურ სამყაროში ღარიბებისთვის უფასო კლინიკები არ არსებობდა. ბასილი დიდმა ააშენა მთელი ქალაქი-ჰოსპიტალი ექიმებით, ექთნებითა და სასტუმროთი.",
    },
    en: {
      institution: "First Public Hospital — The Basiliad",
      founder: "St. Basil the Great",
      whatChanged: "Free public hospitals for the poor did not exist in pagan antiquity; Basil built a full medical complex with doctors, nurses, and hospices.",
    },
  },
  {
    id: "monastic-libraries",
    year: "VI–X სს.",
    place: "სინა · ათონი · შატბერდი",
    relatedNodeId: "ioane-zosime",
    ka: {
      institution: "უწყვეტი ბიბლიოთეკები და სკრიპტორიუმები",
      founder: "სინელი, ათონელი და ტაო-კლარჯეთელი ბერები",
      whatChanged: "იმპერიების ნგრევის ეპოქაში სწორედ მონასტრის ბიბლიოთეკებმა გადაარჩინა როგორც ბიბლია, ისე პლატონის, არისტოტელესა და ანტიკური მეცნიერების ტექსტები.",
    },
    en: {
      institution: "Unbroken Libraries & Scriptoria",
      founder: "Sinai, Athos & Tao-Klarjeti Monastics",
      whatChanged: "Across collapsing empires, monastic scriptoria preserved not only Scripture, but Plato, Aristotle, and ancient science.",
    },
  },
  {
    id: "gelati-ikalto",
    year: "1106 წ.",
    place: "გელათი და იყალთო (საქართველო)",
    relatedNodeId: "petritsi",
    ka: {
      institution: "ქართული აკადემიები — „ახალი ათენი“",
      founder: "დავით აღმაშენებელი, იოანე პეტრიწი, არსენ იყალთოელი",
      whatChanged: "ისწავლებოდა შვიდი თავისუფალი მეცნიერება: ფილოსოფია, ასტრონომია, გეომეტრია, არითმეტიკა, მუსიკა, რიტორიკა და გრამატიკა.",
    },
    en: {
      institution: "Gelati & Ikalto Academies",
      founder: "King David IV, Ioane Petritsi, Arsen Ikaltoeli",
      whatChanged: "Taught the full seven liberal arts—philosophy, astronomy, geometry, arithmetic, music, rhetoric, and grammar.",
    },
  },
  {
    id: "universities",
    year: "1088–1200",
    place: "ბოლონია · პარიზი · ოქსფორდი",
    relatedNodeId: "aquinas",
    ka: {
      institution: "თანამედროვე უნივერსიტეტების დაბადება",
      founder: "საკათედრო სკოლები და შუა საუკუნეების მეცნიერები",
      whatChanged: "უნივერსიტეტი (universitas) დაიბადა საეკლესიო სკოლებიდან — თავისუფალი აკადემიური დისპუტებით, ხარისხებითა და საერთაშორისო სტუდენტებით.",
    },
    en: {
      institution: "Birth of the Modern University",
      founder: "Cathedral Schools & Medieval Scholars",
      whatChanged: "Universities grew directly out of cathedral schools—introducing academic degrees, peer disputation, and international mobility.",
    },
  },
  {
    id: "musical-notation",
    year: "X–XI სს.",
    place: "შატბერდი · არეცო",
    relatedNodeId: "bach",
    ka: {
      institution: "სანოტო დამწერლობა და პოლიფონია",
      founder: "მიქაელ მოდრეკილი · გვიდო არეცოელი",
      whatChanged: "საეკლესიო გალობის ზუსტად შესანახად შეიქმნა მუსიკალური ნოტები — რამაც შესაძლებელი გახადა მთელი შემდგომი კლასიკური და თანამედროვე მუსიკა.",
    },
    en: {
      institution: "Musical Notation & Polyphony",
      founder: "Mikael Modrekili · Guido of Arezzo",
      whatChanged: "To preserve sacred chant accurately, monks invented musical notation—unlocking centuries of Western and Georgian polyphony.",
    },
  },
  {
    id: "human-rights-roots",
    year: "IV–XVI სს.",
    place: "კაპადოკია · თბილისი · სალამანკა",
    relatedNodeId: "gregory-nyssa",
    ka: {
      institution: "მონობის წინააღმდეგ ხმა და ადამიანის უფლებები",
      founder: "წმ. გრიგოლ ნოსელი (379 წ.) · თამარ მეფე · ფრანსისკო დე ვიტორია",
      whatChanged: "გრიგოლ ნოსელმა IV საუკუნეში პირველმა დაგმო მონობა სისტემურად, ხოლო თამარ მეფემ XII საუკუნეში სიკვდილით დასჯა გააუქმა.",
    },
    en: {
      institution: "Anti-Slavery & Human Rights Foundations",
      founder: "St. Gregory of Nyssa (379 AD) · Queen Tamar · Salamanca School",
      whatChanged: "Gregory of Nyssa delivered history's earliest systematic condemnation of slavery; Queen Tamar abolished capital punishment in the 12th century.",
    },
  },
];

/** 6. Ten 5-Minute Evening Stories for Children & Families */
export const KIDS_5MIN_STORIES: KidsFiveMinStory[] = [
  {
    id: "noah-ark",
    number: "01",
    readTime: "4 წთ",
    relatedNodeId: "gen-1",
    ka: {
      title: "ნოეს კიდობანი და პირველი ცისარტყელა",
      story: "როცა ყველა დასცინოდა ნოეს, რატომ აშენებ გემს შუა მინდორშიო, ნოე მაინც ერთგულად აგრძელებდა შრომას. წვიმის შემდეგ კი ცაზე პირველი ცისარტყელა გამოჩნდა — ნიშანი, რომ სიცოცხლე ყოველთვის გრძელდება.",
      question1: "ოდესმე გაგიკეთებია სწორი საქმე მაშინაც, როცა სხვებს უცნაურად ეჩვენებოდათ?",
      question2: "რა ფერები გახსენდება ცისარტყელაში და რა გახარებს წვიმის შემდეგ?",
    },
    en: {
      title: "Noah's Ark & the First Rainbow",
      story: "Even when neighbors laughed at Noah for building a ship on dry land, he kept working faithfully. After the storm, the first rainbow arched across the sky as a promise that life continues.",
      question1: "Have you ever done the right thing even when others thought it looked strange?",
      question2: "What gives you hope after a stormy or difficult day?",
    },
  },
  {
    id: "david-goliath",
    number: "02",
    readTime: "4 წთ",
    relatedNodeId: "ps-110",
    ka: {
      title: "პატარა დავითი და გოლიათი",
      story: "ყველაზე დიდ მეომრებს ეშინოდათ გოლიათის, პატარა მწყემსი დავითი კი მძიმე აბჯრის გარეშე, ხუთი გლუვი კენჭითა და სიმამაცით გამოვიდა — რადგან იცოდა, რომ სიმართლე სიდიდეზე ძლიერია.",
      question1: "როგორ ფიქრობ, რა არის შენი „ყველაზე დიდი ძალა“, მაშინაც კი, როცა პატარა ხარ?",
      question2: "ვის შეგიძლია დაუდგე გვერდით, როცა მას ეშინია?",
    },
    en: {
      title: "Young David & Goliath",
      story: "While giant armor weighed everyone down in fear, young shepherd David stepped forward with five smooth stones and steady courage—trusting that truth is stronger than size.",
      question1: "What is one quiet strength you have even when a challenge looks huge?",
      question2: "Who can you stand up for when they feel intimidated?",
    },
  },
  {
    id: "jonah-whale",
    number: "03",
    readTime: "4 წთ",
    relatedNodeId: "jonah",
    ka: {
      title: "იონა, დიდი თევზი და მეორე შანსი",
      story: "იონას შეეშინდა ნინევიაში წასვლისა და გემით გაიქცა, მაგრამ ზღვის ქარიშხალში დიდმა თევზმა გადაარჩინა. იონამ ისწავლა, რომ ღმერთი ყველას აძლევს მეორე შანსს — მათაც, ვინც არ მოგვწონს.",
      question1: "როდის გიგრძნია, რომ მეორე შანსი გჭირდებოდა?",
      question2: "რატომ არის ზოგჯერ რთული იმ ადამიანის პატიება, ვინც გაგვაბრაზა?",
    },
    en: {
      title: "Jonah, the Great Fish & Second Chances",
      story: "Jonah ran away from helping a rival city, only to be rescued by a great fish in the storm—discovering that mercy and second chances belong to everyone.",
      question1: "When have you been grateful for a second chance?",
      question2: "Why can it feel hard to be happy when someone we disagreed with does well?",
    },
  },
  {
    id: "daniel-lions",
    number: "04",
    readTime: "4 წთ",
    relatedNodeId: "daniel",
    ka: {
      title: "დანიელი ლომების ხაროში",
      story: "მეფის ახალი კანონი კრძალავდა ლოცვას, მაგრამ დანიელმა ფანჯარა არ დახურა და სინდისს არ უღალატა. ღამით ლომების ხაროშიც კი მშვიდად ეძინა — და დილით მეფემაც აღიარა მისი სიმართლე.",
      question1: "რას ნიშნავს შენთვის სინდისის ერთგულება?",
      question2: "რა გეხმარება სიმშვიდის შენარჩუნებაში, როცა ნერვიულობ?",
    },
    en: {
      title: "Daniel in the Lions' Den",
      story: "When a harsh law banned prayer, Daniel refused to hide his conscience. Even through a night among lions, peace stayed with him until morning.",
      question1: "What does staying true to your conscience look like at school or with friends?",
      question2: "What helps you stay calm when something feels scary?",
    },
  },
  {
    id: "five-loaves",
    number: "05",
    readTime: "4 წთ",
    relatedNodeId: "luke",
    ka: {
      title: "ბიჭუნას 5 პური და 2 თევზი",
      story: "ხუთი ათასი ადამიანი დამშეული იყო და მოწაფეები ფიქრობდნენ, რომ ვერაფერს იზამდნენ. ერთმა პატარა ბიჭმა თავისი სადილი — 5 პური და 2 თევზი — გაიღო და ყველას ეყო!",
      question1: "რა პატარა სიკეთე შეგიძლია გაუზიარო ხვალ ვინმეს?",
      question2: "რატომ ხდება გაზიარებული საჭმელი ან სათამაშო უფრო სასიამოვნო?",
    },
    en: {
      title: "The Boy's Five Loaves & Two Fish",
      story: "Five thousand people were hungry and everyone felt helpless—until one child offered his small lunch of five loaves and two fish, and generosity fed everyone.",
      question1: "What small thing could you share with someone tomorrow?",
      question2: "Why does sharing often make what we have feel bigger?",
    },
  },
  {
    id: "st-george",
    number: "06",
    readTime: "4 წთ",
    relatedNodeId: "justin-martyr",
    ka: {
      title: "წმინდა გიორგი — სიმამაცის რაინდი",
      story: "წმინდა გიორგი ახალგაზრდა მეომარი იყო, რომელმაც მდიდარი ქონება ღარიბებს დაურიგა და ძლიერი იმპერატორის წინაშე უდანაშაულო ადამიანები დაიცვა. გველეშაპი ხატზე ბოროტებისა და შიშის სიმბოლოა.",
      question1: "რას ნიშნავს ნამდვილი რაინდობა დღეს?",
      question2: "როგორ შეგვიძლია „გველეშაპს“ — ტყუილს ან ბულინგს — წინ აღვუდგეთ?",
    },
    en: {
      title: "St. George — Knight of Courage",
      story: "St. George gave his wealth to the poor and spoke up for innocent people before a ruthless emperor. On icons, the dragon symbolizes fear and injustice overcome by courage.",
      question1: "What does true bravery look like in everyday life today?",
      question2: "How can we stand up kindly against bullying or unfairness?",
    },
  },
  {
    id: "st-nino-cross",
    number: "07",
    readTime: "4 წთ",
    relatedNodeId: "st-nino",
    ka: {
      title: "წმინდა ნინოს ვაზის ჯვარი",
      story: "ახალგაზრდა ნინო ფეხით შემოვიდა საქართველოში ვაზის ორი ტოტისგან საკუთარი თმით შეკრული ჯვრით. მცხეთაში მაყვლის ბუჩქთან ცხოვრობდა, კურნავდა ავადმყოფებს და საქართველოს სინათლე მოუტანა.",
      question1: "რატომ არის საინტერესო, რომ ნინოს ჯვარი ოქროსი კი არა, ცოცხალი ვაზისა იყო?",
      question2: "როგორ შეგიძლია შენც მოუტანო სიხარული და სითბო სხვას?",
    },
    en: {
      title: "St. Nino's Grapevine Cross",
      story: "Young Nino walked into Georgia carrying a simple cross tied from two grapevine branches. Living humbly by a blackberry bush in Mtskheta, she healed the sick and brought light to Kartli.",
      question1: "Why is it meaningful that her cross was made of living grapevine instead of gold?",
      question2: "How can simple kindness change a whole community?",
    },
  },
  {
    id: "grigol-khandzteli-story",
    number: "08",
    readTime: "4 წთ",
    relatedNodeId: "grigol-khandzteli",
    ka: {
      title: "გრიგოლ ხანძთელი და კლდეში აშენებული სკოლები",
      story: "ტაო-კლარჯეთის ველურ კლდეებში, სადაც არც გზა იყო და არც სოფელი, გრიგოლ ხანძთელმა მეგობრებთან ერთად ააშენა მონასტრები, სადაც წიგნებს წერდნენ და ბავშვებს ასწავლიდნენ.",
      question1: "რატომ არის მნიშვნელოვანი კარგი მეგობრების გუნდი დიდი საქმის დასაწყებად?",
      question2: "შენ რა ლამაზ რამეს ააშენებდი ან შექმნიდი შენი ქალაქისთვის?",
    },
    en: {
      title: "Grigol Khandzteli & Schools in the Cliffs",
      story: "In the rugged cliffs of Tao-Klarjeti where no roads existed, Grigol and his friends built monasteries that became lively libraries and schools.",
      question1: "Why do great projects almost always need a faithful team of friends?",
      question2: "What helpful place would you love to build for your town?",
    },
  },
  {
    id: "young-king-david",
    number: "09",
    readTime: "4 წთ",
    relatedNodeId: "arsen-ikaltoeli",
    ka: {
      title: "16 წლის მეფე დავითი და წიგნების ურემი",
      story: "დავით აღმაშენებელი მხოლოდ 16 წლის იყო, როცა მეფე გახდა. ლაშქრობებშიც კი ჯორებზე აკიდებული ბიბლიოთეკა დაჰქონდა, ხოლო დასვენებისას კითხულობდა — და ბოლოს გელათის აკადემია ააშენა.",
      question1: "რომელი წიგნია შენი საყვარელი, რომელსაც მოგზაურობაში წაიღებდი?",
      question2: "რატომ სჭირდება კარგ ლიდერს ბევრი კითხვა და სწავლა?",
    },
    en: {
      title: "16-Year-Old King David & His Traveling Library",
      story: "David became king of Georgia at just sixteen. Even on journeys he carried a library of books by mule, reading whenever he paused—and later founded Gelati Academy.",
      question1: "Which book would you pack first on a long adventure?",
      question2: "Why does curiosity make someone a wiser leader?",
    },
  },
  {
    id: "shota-jerusalem",
    number: "10",
    readTime: "4 წთ",
    relatedNodeId: "rustaveli",
    ka: {
      title: "შოთა რუსთაველი და იერუსალიმის ჯვრის მონასტერი",
      story: "მსოფლიოში ცნობილი პოეტი შოთა რუსთაველი სიბერეში იერუსალიმში, ქართველთა ჯვრის მონასტერში წავიდა. იქ კედელზე დღესაც არის მისი ფრესკა — შეხსენება, რომ ნამდვილი სიმდიდრე მეგობრობა და სიკეთეა.",
      question1: "„რასაცა გასცემ შენია“ — როგორ გესმის რუსთაველის ეს სიტყვები?",
      question2: "ვინ არის შენი საუკეთესო მეგობარი და რისთვის უხდი მადლობას?",
    },
    en: {
      title: "Shota Rustaveli in Jerusalem",
      story: "In his later years, Georgia's beloved poet traveled to the Georgian Monastery of the Cross in Jerusalem, where his fresco portrait still stands—reminding us that friendship and generosity outlast everything.",
      question1: "'What you give away is yours forever'—what do you think Rustaveli meant?",
      question2: "Who is a friend you are thankful for today?",
    },
  },
];

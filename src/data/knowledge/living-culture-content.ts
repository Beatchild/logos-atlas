export interface HardQuestionEntry {
  id: string;
  number: string;
  relatedNodeId: string;
  ka: {
    question: string;
    essence: string;
    fathersView: string;
    philosophyView: string;
  };
  en: {
    question: string;
    essence: string;
    fathersView: string;
    philosophyView: string;
  };
}

export interface EverydayIdiomEntry {
  id: string;
  ref: string;
  relatedNodeId: string;
  ka: {
    phrase: string;
    origin: string;
    today: string;
  };
  en: {
    phrase: string;
    origin: string;
    today: string;
  };
}

export interface EmotionGuideEntry {
  id: string;
  greekTerm: string;
  relatedNodeId: string;
  ka: {
    emotion: string;
    fathers: string;
    psychology: string;
    practice: string;
  };
  en: {
    emotion: string;
    fathers: string;
    psychology: string;
    practice: string;
  };
}

export interface CultureEchoEntry {
  id: string;
  year: string;
  relatedNodeId: string;
  ka: {
    work: string;
    creator: string;
    hiddenCode: string;
    root: string;
  };
  en: {
    work: string;
    creator: string;
    hiddenCode: string;
    root: string;
  };
}

export interface FamilyDialogueEntry {
  id: string;
  number: string;
  relatedNodeId: string;
  ka: {
    title: string;
    story: string;
    q1: string;
    q2: string;
  };
  en: {
    title: string;
    story: string;
    q1: string;
    q2: string;
  };
}

export const HARD_QUESTIONS: HardQuestionEntry[] = [
  {
    id: "why-suffering",
    number: "01",
    relatedNodeId: "job",
    ka: {
      question: "რატომ დუმს ღმერთი ტანჯვის დროს?",
      essence: "ბიბლია ტანჯვაზე მარტივ, ცივ ფორმულას არ იძლევა — იობის წიგნშიც და სახარებაშიც ღმერთი ტკივილს გარედან კი არ ხსნის, არამედ თავად შედის მასში ადამიანთან ერთად.",
      fathersView: "წმ. ბასილი დიდი და მაქსიმე აღმსარებელი ამბობდნენ, რომ ბოროტება არ არის ცალკე არსება — ის თავისუფლების ბოროტად გამოყენებისა და სიკეთის ნაკლებობის შედეგია.",
      philosophyView: "დოსტოევსკი და პოლ რიკიორი ტანჯვას „ბოროტების საიდუმლოს“ უწოდებენ, რომელზეც ერთადერთი ღირსეული პასუხი თეორია კი არა, თანაგრძნობა და მოქმედებაა.",
    },
    en: {
      question: "Why is God silent during suffering?",
      essence: "Scripture refuses cold, easy formulas — in both Job and the Gospels, God does not lecture suffering from a distance, but enters into human pain alongside us.",
      fathersView: "Basil the Great and Maximus taught that evil is not a created substance, but the wound left when freedom turns away from love.",
      philosophyView: "Dostoevsky and Paul Ricoeur treat suffering as a mystery answered not by abstract theory, but by concrete solidarity and mercy.",
    },
  },
  {
    id: "evolution-genesis",
    number: "02",
    relatedNodeId: "gen-1",
    ka: {
      question: "ეწინააღმდეგება თუ არა ევოლუცია და Big Bang დაბადების წიგნს?",
      essence: "არა — დაბადება 1 არის პოეტური ჰიმნი იმაზე, თუ რატომ არსებობს სამყარო, ხოლო მეცნიერება იკვლევს, როგორ ვითარდება იგი.",
      fathersView: "ჯერ კიდევ IV–V საუკუნეში გრიგოლ ნოსელი და წმ. ავგუსტინე წერდნენ, რომ სამყარო თესლივით შეიქმნა და დროთა განმავლობაში დინამიკურად განვითარდა!",
      philosophyView: "დიდი აფეთქების თეორიის ავტორი მღვდელი-ფიზიკოსი ჟორჟ ლემეტრი იყო, ხოლო გენეტიკის მამა — ბერი გრეგორ მენდელი.",
    },
    en: {
      question: "Do evolution and the Big Bang contradict Genesis?",
      essence: "No — Genesis 1 is a poetic hymn answering 'Why does anything exist?', while science studies 'How did it unfold?'",
      fathersView: "Already in the 4th–5th centuries, Gregory of Nyssa and Augustine wrote that creation was planted like seeds unfolding gradually across time!",
      philosophyView: "The Big Bang was first proposed by priest-physicist Georges Lemaître, and genetics was founded by monk Gregor Mendel.",
    },
  },
  {
    id: "ot-violence",
    number: "03",
    relatedNodeId: "origen",
    ka: {
      question: "რატომ არის ძველ აღთქმაში ომები და მკაცრი კანონები?",
      essence: "ძველი აღთქმა ადამიანს იქ ხვდება, სადაც ის 3,500 წლის წინ იყო — ბრინჯაოს ხანის სასტიკ სამყაროში — და ნაბიჯ-ნაბიჯ ზრდის შურისძიებიდან პატიებისკენ.",
      fathersView: "ორიგენე და გრიგოლ ნოსელი ხაზს უსვამდნენ, რომ ძველი აღთქმის ბრძოლები სულიერად, როგორც შინაგან ვნებებთან ბრძოლა უნდა წავიკითხოთ.",
      philosophyView: "ისტორიკოსები აღნიშნავენ, რომ იმ ეპოქისთვის „თვალი თვალის წილ“ სისასტიკე კი არა, შურისძიების შეზღუდვა იყო (რომ ერთი ჭრილობისთვის მთელი სოფელი არ გაეწყვიტათ).",
    },
    en: {
      question: "Why are there wars and harsh laws in the Old Testament?",
      essence: "Scripture meets humanity inside the brutal Bronze Age world and gradually leads conscience from tribal vengeance toward mercy.",
      fathersView: "Origen and Gregory of Nyssa insisted these passages be read symbolically as the inner struggle against destructive passions.",
      philosophyView: "Historians note that 'an eye for an eye' was originally a limit on escalating blood feuds — never a call for unlimited revenge.",
    },
  },
  {
    id: "other-cultures",
    number: "04",
    relatedNodeId: "justin-martyr",
    ka: {
      question: "რა დამოკიდებულება აქვს ქრისტიანობას სხვა კულტურების სიბრძნესთან?",
      essence: "ადრეული ქრისტიანობის საუკეთესო მოაზროვნეები სხვა კულტურებს მტრებად კი არა, სიმართლის მარცვლების მატარებლებად ხედავდნენ.",
      fathersView: "II საუკუნეში იუსტინე ფილოსოფოსმა თქვა: „ყველა სიმართლე, რაც სოკრატემ ან ჰერაკლიტემ თქვა, ჩვენია — რადგან ლოგოსის თესლი ყველა ადამიანშია“.",
      philosophyView: "სწორედ ამ გახსნილობამ შექმნა ალექსანდრიის სკოლა, გელათის აკადემია და რუსთაველის ჰუმანიზმი.",
    },
    en: {
      question: "How does Christianity view wisdom in other cultures?",
      essence: "The finest early Christian thinkers saw truth in other cultures not as a threat, but as sparks of the same universal Light.",
      fathersView: "In the 2nd century, Justin Martyr wrote that whatever Socrates or any sage spoke rightly belongs to the universal Logos.",
      philosophyView: "This openness gave birth to Alexandria's schools, Georgia's Gelati Academy, and Renaissance humanism.",
    },
  },
  {
    id: "faith-and-doubt",
    number: "05",
    relatedNodeId: "kierkegaard",
    ka: {
      question: "სირცხვილია თუ არა ეჭვი და კითხვების დასმა?",
      essence: "არა — გულწრფელი ეჭვი რწმენის მტერი კი არა, მისი სიღრმის ნიშანია. თვითონ ფსალმუნები, იობი და თომა მოციქული სავსეა კითხვებით.",
      fathersView: "ბასილი დიდი და იოანე ოქროპირი არასოდეს აშინებდნენ კითხვების დამსმელებს — ისინი ბრმა ჩვევას აკრიტიკებდნენ.",
      philosophyView: "პასკალი, კირკეგორი და მამარდაშვილი ამბობდნენ, რომ ნამდვილი რწმენა და ნამდვილი ფიქრი ორივე თავისუფალ არჩევანსა და სიმამაცეს მოითხოვს.",
    },
    en: {
      question: "Is it wrong to have doubts and tough questions?",
      essence: "Never — honest questioning is not the enemy of faith; the Psalms, Job, and Thomas the Apostle are filled with candid questions.",
      fathersView: "The Church Fathers criticized unthinking habit far more than honest inquiry.",
      philosophyView: "Pascal, Kierkegaard, and Mamardashvili all insisted that genuine conviction requires wakeful freedom, not blind conformity.",
    },
  },
  {
    id: "free-will",
    number: "06",
    relatedNodeId: "maximus",
    ka: {
      question: "თუ ღმერთი ყოვლისშემძლეა, რატომ არ შეაჩერებს ყველა ბოროტებას?",
      essence: "იმიტომ, რომ იძულებითი სიკეთე სიყვარული აღარ არის — ის რობოტის პროგრამაა. სიყვარული მხოლოდ იქ არსებობს, სადაც თავისუფალი არჩევანი რეალურია.",
      fathersView: "მაქსიმე აღმსარებელი და გრიგოლ ნოსელი თავისუფალ ნებას ადამიანის უმაღლეს ღირსებად მიიჩნევდნენ.",
      philosophyView: "დოსტოევსკის „დიდი ინკვიზიტორი“ აჩვენებს: თუ ადამიანს თავისუფლებას წაართმევ უსაფრთხოების სანაცვლოდ, ის ადამიანობას კარგავს.",
    },
    en: {
      question: "Why doesn't God simply force everyone to be good?",
      essence: "Because forced goodness is not love — it is programming. Love can only exist where genuine freedom is real.",
      fathersView: "Maximus the Confessor and Gregory of Nyssa celebrated human freedom as the core mark of the divine image.",
      philosophyView: "Dostoevsky's Grand Inquisitor warns that trading freedom for guaranteed comfort strips humanity of its dignity.",
    },
  },
  {
    id: "why-many-churches",
    number: "07",
    relatedNodeId: "chalcedon-451",
    ka: {
      question: "რატომ არსებობს მართლმადიდებლობა, კათოლიციზმი და პროტესტანტიზმი?",
      essence: "2,000 წლის განმავლობაში გეოგრაფიამ, ენამ (ბერძნული vs ლათინური), პოლიტიკამ და მმართველობის წესზე დავამ ერთიანი ხე სამ დიდ ტოტად გაყო.",
      fathersView: "სამივე ტრადიცია იზიარებს ერთსა და იმავე ბიბლიას, ნიკეის მრწამსსა და ქალკედონის საფუძვლებს — განსხვავება ეკლესიის მმართველობასა და ლიტურგიულ აქცენტებშია.",
      philosophyView: "ისტორიულად ეს განშტოებები სხვადასხვა კულტურული პასუხია ერთსა და იმავე საწყისზე.",
    },
    en: {
      question: "Why are there Orthodox, Catholic, and Protestant churches?",
      essence: "Across 2,000 years, language (Greek vs. Latin), empire politics, and debates over authority branched one ancient tree into three main streams.",
      fathersView: "All three share the same New Testament, the Nicene Creed, and core teachings on love and forgiveness.",
      philosophyView: "Historically, these branches reflect how diverse cultures and eras wrestled with authority, tradition, and reform.",
    },
  },
  {
    id: "what-is-prayer",
    number: "08",
    relatedNodeId: "evagrius",
    ka: {
      question: "რას ნიშნავს ლოცვა — ეს სურვილების ჩაფიქრებაა?",
      essence: "არა — ძველი ტრადიციით ლოცვა ღმერთის დარწმუნება კი არ არის, არამედ ადამიანის საკუთარი გულის დამშვიდება, სიფხიზლე და მადლიერება.",
      fathersView: "ევაგრე პონტოელი და გრიგოლ პალამა ლოცვას „სუფთა ყურადღებასა და გონების სიჩუმეს“ უწოდებდნენ.",
      philosophyView: "სიმონა ვეილი წერდა: „ყურადღება თავის ყველაზე სუფთა ფორმაში არის ლოცვა“.",
    },
    en: {
      question: "What is prayer — is it a cosmic wish list?",
      essence: "No — in classical spirituality, prayer is not trying to bend God's arm, but quieting the noisy ego into gratitude and honest presence.",
      fathersView: "Evagrius and Gregory Palamas described prayer as wakeful stillness of the heart.",
      philosophyView: "Simone Weil famously wrote: 'Attention, taken to its highest degree, is the same thing as prayer.'",
    },
  },
];

export const EVERYDAY_IDIOMS: EverydayIdiomEntry[] = [
  {
    id: "scapegoat",
    ref: "ლევიტელთა 16:8",
    relatedNodeId: "leviticus-jubilee",
    ka: {
      phrase: "„განტევების ვაცი“",
      origin: "ძველ ისრაელში ერთხელ წელიწადში თხას სიმბოლურად აკიდებდნენ თემის შეცდომებს და უდაბნოში უშვებდნენ.",
      today: "დღეს ასე ვეძახით ადამიანს, ვისაც სხვების ბრალს უსამართლოდ აბრალებენ.",
    },
    en: {
      phrase: "“Scapegoat”",
      origin: "In ancient Israel's Day of Atonement (Leviticus 16), a goat symbolically carried the community's faults into the wilderness.",
      today: "Today it describes anyone unfairly blamed for a group's mistakes.",
    },
  },
  {
    id: "forbidden-fruit",
    ref: "დაბადება 2–3",
    relatedNodeId: "gen-1",
    ka: {
      phrase: "„აკრძალული ხილი“",
      origin: "ედემის ბაღში ცნობადის ხის ნაყოფი — ადამიანური არჩევანისა და საზღვრის გამოცდა.",
      today: "დღეს ნიშნავს იმას, რაც იმიტომ გვიზიდავს განსაკუთრებით, რომ აკრძალულია.",
    },
    en: {
      phrase: "“Forbidden Fruit”",
      origin: "The fruit of the Tree of Knowledge in Genesis 2–3 — the classic symbol of human choice and temptation.",
      today: "Used everywhere for something alluring precisely because it is off-limits.",
    },
  },
  {
    id: "vanity",
    ref: "ეკლესიასტე 1:2",
    relatedNodeId: "ecclesiastes",
    ka: {
      phrase: "„ამაოება ამაოებათა“",
      origin: "ებრაულად „ჰეველ“ — ორთქლი, კვამლი; მეფე-ბრძენის ფიქრი წარმავალ დიდებაზე.",
      today: "შეგვახსენებს, რომ ცარიელი დევნა დიდებისა და ნივთებისკენ ნისლივით ქრება.",
    },
    en: {
      phrase: "“Vanity of Vanities”",
      origin: "Hebrew 'Hevel' (vapor, breath) opening Ecclesiastes — reflecting on how fleeting status and wealth are.",
      today: "A timeless shorthand for chasing illusions that vanish like mist.",
    },
  },
  {
    id: "good-samaritan",
    ref: "ლუკა 10:25–37",
    relatedNodeId: "luke",
    ka: {
      phrase: "„კეთილი სამარიელი“",
      origin: "იესოს იგავი უცხოელზე, რომელმაც გზაზე დაჭრილი ადამიანი გადაარჩინა, როცა ყველამ გვერდი აუარა.",
      today: "მსოფლიოში სიკეთის სიმბოლო და მრავალ ქვეყანაში გადარჩენის კანონების სახელი.",
    },
    en: {
      phrase: "“Good Samaritan”",
      origin: "Jesus' parable of the outsider who stopped to care for a wounded stranger when respected passersby walked on.",
      today: "Now a global phrase — and even legal term — for helping strangers in need.",
    },
  },
  {
    id: "feet-of-clay",
    ref: "დანიელი 2:33",
    relatedNodeId: "daniel",
    ka: {
      phrase: "„თიხის ფეხებზე მდგარი გიგანტი“",
      origin: "მეფე ნაბუქოდონოსორის სიზმრის უზარმაზარი ოქროს ქანდაკება, რომელსაც ფეხები მსხვრევადი თიხისა ჰქონდა.",
      today: "ნიშნავს გარედან ძლიერ, მაგრამ შიგნიდან სუსტ იმპერიას ან სისტემას.",
    },
    en: {
      phrase: "“Feet of Clay”",
      origin: "In Daniel 2, a towering gold-and-iron statue stands on fragile clay feet and shatters.",
      today: "Describes a seemingly mighty power or hero with a hidden fatal flaw.",
    },
  },
  {
    id: "writing-on-wall",
    ref: "დანიელი 5:5",
    relatedNodeId: "daniel",
    ka: {
      phrase: "„კედელზე დაწერილი ნიშანი“",
      origin: "ბაბილონის ნადიმზე კედელზე გამოჩენილი საიდუმლო წარწერა, რომელმაც იმპერიის დაცემა იწინასწარმეტყველა.",
      today: "დღეს ნიშნავს აშკარა გამაფრთხილებელ ნიშანს, რომელსაც ყველა ხედავს.",
    },
    en: {
      phrase: "“The Writing on the Wall”",
      origin: "In Daniel 5, mysterious words appear on Babylon's palace wall foretelling the empire's fall.",
      today: "An unmistakable warning sign that trouble is coming.",
    },
  },
  {
    id: "salt-of-earth",
    ref: "მათე 5:13",
    relatedNodeId: "matthew-sermon",
    ka: {
      phrase: "„ქვეყნიერების მარილი“",
      origin: "მთაზე ქადაგებიდან — მარილი ძველ სამყაროში საჭმელს გაფუჭებისგან იცავდა და გემოს აძლევდა.",
      today: "ნიშნავს წესიერ, სანდო ადამიანებს, რომლებზეც საზოგადოება დგას.",
    },
    en: {
      phrase: "“Salt of the Earth”",
      origin: "From the Sermon on the Mount — salt preserved food and gave it flavor in the ancient world.",
      today: "Describes humble, dependable people who quietly hold a community together.",
    },
  },
  {
    id: "pearls-before-swine",
    ref: "მათე 7:6",
    relatedNodeId: "matthew-sermon",
    ka: {
      phrase: "„მარგალიტები ღორების წინაშე“",
      origin: "მთაზე ქადაგების რჩევა: ნუ დახარჯავ ძვირფას სიბრძნეს იქ, სადაც მისი გაგება არ სურთ.",
      today: "გამოიყენება მაშინ, როცა ძვირფას იდეას ან საჩუქარს ვერ აფასებენ.",
    },
    en: {
      phrase: "“Pearls Before Swine”",
      origin: "Sermon on the Mount advice not to waste precious wisdom where it will only be trampled.",
      today: "Used when offering something valuable to someone who refuses to appreciate it.",
    },
  },
  {
    id: "wolf-in-sheeps-clothing",
    ref: "მათე 7:15",
    relatedNodeId: "matthew-sermon",
    ka: {
      phrase: "„მგელი ცხვრის ტყავში“",
      origin: "გაფრთხილება ყალბი მასწავლებლების წინააღმდეგ, რომლებიც კეთილი სიტყვებით ინიღბებიან.",
      today: "ნიშნავს მატყუარა ადამიანს, რომელიც მეგობრულად იქცევა.",
    },
    en: {
      phrase: "“Wolf in Sheep's Clothing”",
      origin: "Matthew 7's warning against deceptive teachers disguised as gentle friends.",
      today: "Anyone hiding harmful intentions behind a friendly smile.",
    },
  },
  {
    id: "no-stone-unturned",
    ref: "მარკოზი 13:2",
    relatedNodeId: "mark",
    ka: {
      phrase: "„ქვა ქვაზე არ დარჩა“",
      origin: "იერუსალიმის დიდი ტაძრის შესახებ ნათქვამი წინასწარმეტყველება (რომელიც 70 წელს აღსრულდა).",
      today: "დღეს ნიშნავს სრულ ნგრევას ან ძირეულ ცვლილებას.",
    },
    en: {
      phrase: "“Not One Stone Left Upon Another”",
      origin: "Jesus' stark forecast of the Jerusalem Temple's destruction in 70 AD.",
      today: "Used to describe total collapse or sweeping transformation.",
    },
  },
  {
    id: "skin-of-teeth",
    ref: "იობი 19:20",
    relatedNodeId: "job",
    ka: {
      phrase: "„ძლივს გადარჩენა (კბილების კანით)“",
      origin: "იობის პოეტური ფრაზა უკიდურეს გასაჭირში გადარჩენაზე.",
      today: "ინგლისურში ('by the skin of one's teeth') დღემდე ყველაზე ცნობილი ფრაზაა ბოლო წამს გადარჩენაზე.",
    },
    en: {
      phrase: "“By the Skin of One's Teeth”",
      origin: "Job 19:20's vivid poetic cry of barely surviving disaster.",
      today: "Everyday English idiom for escaping danger by the narrowest possible margin.",
    },
  },
  {
    id: "time-for-everything",
    ref: "ეკლესიასტე 3:1",
    relatedNodeId: "ecclesiastes",
    ka: {
      phrase: "„ჟამი ქვათა სროლისა და ჟამი ქვათა შეკრებისა“",
      origin: "ეკლესიასტეს რიტმული პოემა ცხოვრების სეზონებზე — დაბადება, სიცილი, ტირილი, სიჩუმე და საუბარი.",
      today: "შეგვახსენებს, რომ ცხოვრებაში მოთმინება და სწორი დროის შეგრძნება გადამწყვეტია.",
    },
    en: {
      phrase: "“A Time to Cast Away Stones, a Time to Gather”",
      origin: "Ecclesiastes 3's famous poem on the seasons of human life.",
      today: "Reminds us that wisdom includes patience and knowing the right moment.",
    },
  },
];

export const EMOTION_GUIDES: EmotionGuideEntry[] = [
  {
    id: "acedia-burnout",
    greekTerm: "Ἀκηδία (Acedia)",
    relatedNodeId: "evagrius",
    ka: {
      emotion: "გადაღლა და უხალისობა (Burnout)",
      fathers: "IV საუკუნეში ევაგრე პონტოელმა მას „შუადღის დემონი“ უწოდა — როცა არაფერი გინდა, დრო იწელება და სულ სხვა ადგილას გაქცევაზე ფიქრობ.",
      psychology: "თანამედროვე ფსიქოლოგია მას ემოციურ გადაწვასა და უაზრობის განცდას უწოდებს (ვიქტორ ფრანკლის „ეგზისტენციალური ვაკუუმი“).",
      practice: "ევაგრეს რჩევა: ნუ ეცდები დიდი გმირობის გაკეთებას — გააკეთე ერთი პატარა, კონკრეტული საქმე ხელებით და არ გაექცე საკუთარ ოთახს.",
    },
    en: {
      emotion: "Burnout & Listlessness",
      fathers: "In the 4th century, Evagrius called it the 'Noonday Demon' — restless apathy where time drags and you long to escape anywhere else.",
      psychology: "Modern psychology recognizes this as burnout and Viktor Frankl's 'existential vacuum'.",
      practice: "Evagrius's remedy: skip grand plans; stay steady and finish one small, concrete task with your hands.",
    },
  },
  {
    id: "anxiety",
    greekTerm: "Μέριμνα (Merimna)",
    relatedNodeId: "matthew-sermon",
    ka: {
      emotion: "შფოთვა მომავალზე",
      fathers: "ბერძნული სიტყვა „მერიმნა“ პირდაპირ ნიშნავს „გონების ნაწილებად გაყოფას“ — როცა გონება დღევანდელ დღეში აღარ არის და ხვალინდელ შიშებში იფანტება.",
      psychology: "CBT (კოგნიტური თერაპია) ადასტურებს: შფოთვა კატასტროფული სცენარების წინასწარ გათამაშებით იკვებება.",
      practice: "დაბრუნდი ერთ წინადადებაში: „დღევანდელ დღეს თავისი საზრუნავი ეყოფა“ — აირჩიე მხოლოდ შემდეგი ერთი ნაბიჯი.",
    },
    en: {
      emotion: "Anxiety About Tomorrow",
      fathers: "The Greek word 'merimna' literally means 'a mind pulled in pieces' — leaving the present moment to fight imaginary tomorrows.",
      psychology: "CBT confirms that anxiety feeds on rehearsing worst-case futures instead of acting in the present.",
      practice: "Return to one concrete step you can take right now, today.",
    },
  },
  {
    id: "envy-comparison",
    greekTerm: "Φθόνος (Phthonos)",
    relatedNodeId: "basil-great",
    ka: {
      emotion: "შური და სხვებთან შედარება",
      fathers: "ბასილი დიდი წერდა: „შური არის ტკივილი სხვისი სიხარულის გამო“ — ის ჟანგივით შიგნიდან ჭამს თვითონ იმ ადამიანს, ვისაც შურს.",
      psychology: "სოციალური ქსელების „შედარების ხაფანგი“ ზუსტად ამ მექანიზმზე მუშაობს: სხვის საუკეთესო კადრს ადარებ შენს ჩვეულებრივ დღეს.",
      practice: "გაუგზავნე ერთ გულწრფელი მოლოცვა ადამიანს, ვისი წარმატებაც დაინახე — მადლიერება წამში ანგრევს შურს.",
    },
    en: {
      emotion: "Envy & Social Comparison",
      fathers: "Basil the Great called envy 'sorrow at another's joy' — rust that corrodes the very iron that produces it.",
      psychology: "Social media amplifies upward comparison, pitting someone else's highlight reel against your ordinary Tuesday.",
      practice: "Send one sincere word of encouragement to someone whose success you noticed.",
    },
  },
  {
    id: "anger",
    greekTerm: "Ὀργή (Orge)",
    relatedNodeId: "chrysostom",
    ka: {
      emotion: "ბრაზი და წყენა",
      fathers: "ევაგრე წერდა, რომ ბრაზი „თვალებში ნისლს აჩენს“ — გაბრაზებული ადამიანი რეალობას ვეღარ ხედავს, მხოლოდ თავის წყენას.",
      psychology: "ნეირომეცნიერება აჩვენებს, რომ ბრაზის ტალღას 90 წამი სჭირდება დასაცხრობად, თუ აზრებით ცეცხლს არ შევუკეთებთ.",
      practice: "არ გააგზავნო პასუხი პირველ 10 წუთში — დალიე წყალი, გაისეირნე და მერე შეხედე სურათს სუფთა თვალით.",
    },
    en: {
      emotion: "Anger & Resentment",
      fathers: "Evagrius observed that anger blinds perception like fog — turning every face into an enemy.",
      psychology: "Neuroscience confirms an emotional surge peaks and fades within 90 seconds unless we keep fueling it with rumination.",
      practice: "Wait 10 minutes before replying; step away until clarity returns.",
    },
  },
  {
    id: "distraction",
    greekTerm: "Νῆψις (Nepsis)",
    relatedNodeId: "simone-weil",
    ka: {
      emotion: "ყურადღების გაფანტვა",
      fathers: "უდაბნოს მამებმა ყურადღების მართვას „ნეფსისი“ (სიფხიზლე) უწოდეს: იდექი შენი გონების კართან, როგორც მშვიდი მეკარე, და ყველა ხმაურს შიგნით ნუ შემოუშვებ.",
      psychology: "სიმონა ვეილი და თანამედროვე კვლევები აჩვენებს, რომ ღრმა ყურადღება სიხარულისა და შემოქმედების მთავარი წყაროა.",
      practice: "დღეში 15 წუთი გათიშე შეტყობინებები და ბოლომდე ჩაუღრმავდი ერთ წიგნს, საუბარს ან მუსიკას.",
    },
    en: {
      emotion: "Scattered Attention",
      fathers: "The Desert Fathers called watchful attention 'Nepsis' — standing calmly at the doorway of your thoughts.",
      psychology: "Simone Weil and modern cognitive science agree: undivided attention is the soil of both creativity and empathy.",
      practice: "Give 15 uninterrupted minutes daily to one book, one conversation, or quiet stillness.",
    },
  },
  {
    id: "loneliness",
    greekTerm: "Κοινωνία (Koinonia)",
    relatedNodeId: "gregory-nyssa",
    ka: {
      emotion: "მარტოობა",
      fathers: "კაპადოკიელი მამები ასწავლიდნენ, რომ ადამიანი „ურთიერთობისთვის“ (კოინონია) არის შექმნილი — მარტო ჩაკეტილი „მე“ ყოველთვის იწურება.",
      psychology: "ჰარვარდის 80-წლიანმა კვლევამ დაამტკიცა: ადამიანის ბედნიერებისა და ჯანმრთელობის #1 ფაქტორი თბილი, სანდო ურთიერთობებია.",
      practice: "პირველი გადადგი ნაბიჯი — დაურეკე ადამიანს, ვისზეც ბოლოს გაიფიქრე, უბრალოდ მოსაკითხად.",
    },
    en: {
      emotion: "Loneliness",
      fathers: "The Cappadocians taught that personhood is relational ('Koinonia') — we become ourselves only in genuine encounter.",
      psychology: "Harvard's 80-year study confirmed that warm, trustworthy relationships are the #1 predictor of human flourishing.",
      practice: "Make the first move today — call one person simply to ask how they are.",
    },
  },
];

export const CULTURE_ECHOES: CultureEchoEntry[] = [
  {
    id: "tolkien-lotr",
    year: "1954",
    relatedNodeId: "augustine",
    ka: {
      work: "„ბეჭდების მბრძანებელი“",
      creator: "ჯ. რ. რ. ტოლკინი",
      hiddenCode: "ბეჭედი ძალაუფლების ცდუნებაა, რომელსაც ძლიერი მეფეები ვერ უძლებენ — სამყაროს კი პატარა, თავმდაბალი ჰობიტი და გოლუმის მიმართ გამოჩენილი მოწყალება გადაარჩენს.",
      root: "წმ. ავგუსტინე (ბოროტება როგორც სიკეთის დამახინჯება) · მთაზე ქადაგება · ფილიპელთა 2",
    },
    en: {
      work: "The Lord of the Rings",
      creator: "J. R. R. Tolkien",
      hiddenCode: "Mighty kings fail before the Ring of Power — yet humble hobbits and unexpected mercy toward Gollum save Middle-earth.",
      root: "St. Augustine (evil as twisted good) · Sermon on the Mount · Philippians 2",
    },
  },
  {
    id: "the-matrix",
    year: "1999",
    relatedNodeId: "baudrillard",
    ka: {
      work: "„მატრიცა“ (The Matrix)",
      creator: "ვაჩოვსკები",
      hiddenCode: "წითელი აბი და ვირტუალური ილუზიიდან გამოღვიძება პლატონის მღვიმის პირდაპირი ეკრანიზაციაა — ფილმში ნეო დისკებს სწორედ ჟან ბოდრიარის წიგნში მალავს!",
      root: "პლატონის „მღვიმე“ · ჟან ბოდრიარის „სიმულაკრი“ · იოანე 8:32",
    },
    en: {
      work: "The Matrix",
      creator: "The Wachowskis",
      hiddenCode: "Waking from a comforting simulation is Plato's Cave reborn for the digital age — Neo literally hides disks inside Baudrillard's book!",
      root: "Plato's Cave · Jean Baudrillard's Simulacra · John 8:32",
    },
  },
  {
    id: "tarkovsky-stalker",
    year: "1979",
    relatedNodeId: "tarkovsky",
    ka: {
      work: "„სტალკერი“ და „ანდრეი რუბლიოვი“",
      creator: "ანდრეი ტარკოვსკი",
      hiddenCode: "სურვილების ოთახი ადამიანის ყველაზე ფარულ გულს აშიშვლებს — ტარკოვსკის კინო ლოცვის სიჩუმესა და ხატწერის პოეზიას აცოცხლებს.",
      root: "ანდრეი რუბლიოვის „სამება“ · იოანე დამასკელი · ი.ს. ბახი",
    },
    en: {
      work: "Stalker & Andrei Rublev",
      creator: "Andrei Tarkovsky",
      hiddenCode: "The Room of Desires exposes the deepest truth of the human heart, turning slow cinema into a contemplative icon.",
      root: "Rublev's Trinity · John of Damascus · J. S. Bach",
    },
  },
  {
    id: "brothers-karamazov",
    year: "1880",
    relatedNodeId: "dostoevsky",
    ka: {
      work: "„ძმები კარამაზოვები“",
      creator: "ფიოდორ დოსტოევსკი",
      hiddenCode: "ივან კარამაზოვის ბუნტი და „დიდი ინკვიზიტორი“ ეპოქის ყველაზე ძლიერი კამათია თავისუფლებაზე — პასუხს კი ალიოშა სიტყვით კი არა, სიყვარულით იძლევა.",
      root: "იობის წიგნი · იოანე 12:24 · ისააკ ასური · ემანუელ ლევინასი",
    },
    en: {
      work: "The Brothers Karamazov",
      creator: "Fyodor Dostoevsky",
      hiddenCode: "Ivan's rebellion and the Grand Inquisitor stage modernity's fiercest debate over freedom — answered not by argument, but by Alyosha's mercy.",
      root: "Book of Job · John 12:24 · Emmanuel Levinas",
    },
  },
  {
    id: "mamardashvili-proust",
    year: "1984",
    relatedNodeId: "mamardashvili",
    ka: {
      work: "„ლექციები პრუსტზე“ (თბილისი)",
      creator: "მერაბ მამარდაშვილი",
      hiddenCode: "მამარდაშვილმა მარსელ პრუსტის რომანი წაიკითხა როგორც სახელმძღვანელო იმაზე, თუ როგორ იბადება ადამიანის ცოცხალი ცნობიერება და მეხსიერება.",
      root: "სოკრატე · წმ. ავგუსტინეს „აღსარებანი“ (დრო და მეხსიერება) · პეტრიწი",
    },
    en: {
      work: "Tbilisi Lectures on Proust",
      creator: "Merab Mamardashvili",
      hiddenCode: "Mamardashvili read Marcel Proust as a living manual for how human consciousness awakens through memory and honest effort.",
      root: "Socrates · St. Augustine's Confessions (Time & Memory) · Petritsi",
    },
  },
  {
    id: "cs-lewis-narnia",
    year: "1950",
    relatedNodeId: "dante",
    ka: {
      work: "„ნარნიის ქრონიკები“",
      creator: "კ. ს. ლუისი",
      hiddenCode: "კარადის მიღმა აღმოჩენილი ზღაპრული სამყარო ბავშვებს თავგანწირვის, პატიებისა და სიმამაცის მარადიულ ამბავს უყვება ყოველგვარი მშრალი ქადაგების გარეშე.",
      root: "სახარების იგავები · დანტე · ათანასე ალექსანდრიელი",
    },
    en: {
      work: "The Chronicles of Narnia",
      creator: "C. S. Lewis",
      hiddenCode: "A world behind a wardrobe introduces children to courage, forgiveness, and sacrificial love through pure imagination.",
      root: "Gospel Parables · Dante · Athanasius of Alexandria",
    },
  },
];

export const FAMILY_DIALOGUES: FamilyDialogueEntry[] = [
  {
    id: "socrates-questions",
    number: "01",
    relatedNodeId: "socrates",
    ka: {
      title: "რატომ არ დაწერა სოკრატემ არც ერთი წიგნი?",
      story: "ძველ ათენში ყველა ბრძენი წიგნებს წერდა, სოკრატე კი ქუჩაში დადიოდა და მეგობრებს კითხვებს უსვამდა. მას სჯეროდა, რომ ნამდვილი ცოდნა დაზეპირება კი არა, ცოცხალი საუბარი და ცნობისმოყვარეობაა.",
      q1: "რომელი იყო ყველაზე საინტერესო კითხვა, რაც ამ კვირაში დაგებადა?",
      q2: "რა განსხვავებაა რაღაცის დაზეპირებასა და მის ნამდვილად გაგებას შორის?",
    },
    en: {
      title: "Why Did Socrates Never Write a Single Book?",
      story: "While other wise people wrote scrolls, Socrates walked through Athens asking curious questions. He believed real wisdom grows through lively conversation, not memorizing answers.",
      q1: "What is the most interesting question you wondered about this week?",
      q2: "What is the difference between memorizing an answer and truly understanding it?",
    },
  },
  {
    id: "mendel-garden",
    number: "02",
    relatedNodeId: "mendel",
    ka: {
      title: "ბერი, რომელმაც 28,000 ბარდის მცენარე დათვალა",
      story: "გრეგორ მენდელი მონასტრის ბაღში 8 წელი ყოველდღე რწყავდა ბარდას და რვეულში იწერდა, რომელი ყვავილი იყო იისფერი და რომელი — თეთრი. სწორედ ამ მოთმინებით აღმოაჩინა გენეტიკა!",
      q1: "რას გვასწავლის მენდელის 8-წლიანი მოთმინება ბუნების დაკვირვებაზე?",
      q2: "შეიძლება თუ არა ერთდროულად გიყვარდეს მეცნიერებაც და სამყაროს საიდუმლოც?",
    },
    en: {
      title: "The Monk Who Counted 28,000 Pea Plants",
      story: "For eight quiet years in his monastery garden, Gregor Mendel watered pea plants and noted every flower color — and discovered the laws of genetics!",
      q1: "What does Mendel's patience teach us about how big discoveries happen?",
      q2: "How can curiosity about nature and wonder at the universe work together?",
    },
  },
  {
    id: "voyager-bach-chakrulo",
    number: "03",
    relatedNodeId: "bach",
    ka: {
      title: "რატომ გააგზავნა NASA-მ ბახი და ქართული „ჩაკრულო“ კოსმოსში?",
      story: "1977 წელს მეცნიერებმა კოსმოსში გაგზავნეს ოქროს ფირფიტა, რომ სამყაროსთვის ეჩვენებინათ, რა არის დედამიწაზე ყველაზე ლამაზი. მასზე მოხვდა ბახის მუსიკა და ქართული მრავალხმიანი „ჩაკრულო“!",
      q1: "შენ რომ აგზავნიდე ერთ სიმღერას ან სურათს კოსმოსში, რას აარჩევდი?",
      q2: "რატომ ესმის მუსიკა ყველა ადამიანს სხვადასხვა ენაზე ლაპარაკის მიუხედავად?",
    },
    en: {
      title: "Why Did NASA Send Bach and Georgia's 'Chakrulo' Into Space?",
      story: "In 1977, scientists launched the Voyager Golden Record to share Earth's greatest beauty with the cosmos — choosing J. S. Bach alongside Georgia's polyphonic song 'Chakrulo'!",
      q1: "If you could send one song or artwork into space to represent humanity, what would you pick?",
      q2: "Why can music bring people together even when they speak different languages?",
    },
  },
  {
    id: "basil-hospital",
    number: "04",
    relatedNodeId: "basil-great",
    ka: {
      title: "როგორ აშენდა მსოფლიოში პირველი უფასო საავადმყოფო",
      story: "1,650 წლის წინ, როცა ავადმყოფებს ქუჩაში ტოვებდნენ, ბასილი დიდმა თავისი ქონება გაყიდა და ააშენა მთელი ქალაქი ექიმებით, სკოლითა და სასადილოთი, სადაც ყველას უფასოდ ეხმარებოდნენ.",
      q1: "რა არის ყველაზე კარგი პატარა სიკეთე, რაც დღეს ვინმესთვის შეგვიძლია გავაკეთოთ?",
      q2: "რატომ არის კეთილი საქმე უფრო ძლიერი, ვიდრე მხოლოდ კეთილი სიტყვები?",
    },
    en: {
      title: "How the World's First Free Hospital Was Built",
      story: "1,650 years ago, when sick strangers had nowhere to go, Basil the Great sold his estate and built a whole city of doctors, nurses, and schools open to everyone.",
      q1: "What is one small, real kindness we can do for someone today?",
      q2: "Why do kind actions speak louder than kind words alone?",
    },
  },
  {
    id: "sulkhan-saba-fables",
    number: "05",
    relatedNodeId: "sulkhan-saba",
    ka: {
      title: "სულხან-საბა და „ენით დაკოდილი“ მეგობარი",
      story: "სულხან-საბას ცნობილ იგავში დათვმა ადამიანს უთხრა: „ცულით მიყენებული ჭრილობა მომირჩა, მაგრამ შენი გულსატკენი სიტყვა დღემდე მტკივაო“.",
      q1: "რატომ გვამახსოვრდება კეთილი ან მწარე სიტყვები ასე დიდხანს?",
      q2: "როგორ შეგვიძლია სიტყვები სხვის გასამხნევებლად გამოვიყენოთ?",
    },
    en: {
      title: "Sulkhan-Saba and the Wound of Harsh Words",
      story: "In Sulkhan-Saba's classic Georgian fable, a bear tells his friend: 'The axe wound on my shoulder healed completely — but the cruel word you spoke still hurts.'",
      q1: "Why do kind or hurtful words stay in our memory so much longer than we expect?",
      q2: "Who could use an encouraging word from us today?",
    },
  },
  {
    id: "pascal-calculator",
    number: "06",
    relatedNodeId: "pascal",
    ka: {
      title: "19 წლის ბიჭი, რომელმაც პირველი კალკულატორი გამოიგონა",
      story: "ბლეზ პასკალი ხედავდა, როგორ იღლებოდა მამამისი ღამით რიცხვების შეკრებით — ამიტომ 19 წლისამ ბორბლებითა და კბილანებით ააწყო პირველი მექანიკური კალკულატორი! მაგრამ მაინც თქვა: „მანქანას შეუძლია თვლა, გულს კი — სიყვარული“.",
      q1: "რა შეუძლია კომპიუტერსა და AI-ს ჩვენზე სწრაფად, და რა შეუძლია მხოლოდ ადამიანს?",
      q2: "რა გამოგონებას შექმნიდი, რომ შენი ოჯახის ან მეგობრების ცხოვრება გააადვილო?",
    },
    en: {
      title: "The 19-Year-Old Who Invented the First Calculator",
      story: "Seeing his father exhausted from late-night math, 19-year-old Blaise Pascal built the first mechanical calculator out of gears — yet still reminded the world that machines calculate, while hearts love.",
      q1: "What can computers and AI do faster than us, and what can only a human heart do?",
      q2: "If you could invent something to help your family or friends, what would it be?",
    },
  },
];

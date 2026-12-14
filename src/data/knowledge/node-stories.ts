export interface NodeStoryProfile {
  ka: {
    whoStory: string;
    bigIdea: string;
    whyToday: string;
    funFact: string;
    termExplained?: string;
  };
  en: {
    whoStory: string;
    bigIdea: string;
    whyToday: string;
    funFact: string;
    termExplained?: string;
  };
}

export const NODE_STORY_PROFILES: Record<string, NodeStoryProfile> = {
  pascal: {
    ka: {
      whoStory:
        "ბლეზ პასკალი XVII საუკუნის ფრანგი გენიოსი იყო — ერთდროულად მათემატიკოსი, ფიზიკოსი, გამომგონებელი და ღრმა მოაზროვნე. ჯერ კიდევ 19 წლისამ, მამას რომ გადასახადების დათვლაში დახმარებოდა, მსოფლიოში პირველი მექანიკური კალკულატორი („პასკალინა“) გამოიგონა.",
      bigIdea:
        "პასკალი ამბობდა: „ადამიანი სამყაროში ყველაზე სუსტი ლერწამია, მაგრამ ის მოაზროვნე ლერწამია.“ მთელ სამყაროს შეუძლია ადამიანი გაანადგუროს, მაგრამ სამყარომ ეს არ იცის — ადამიანს კი ფიქრი, სიყვარული და ვარსკვლავების დანახვა შეუძლია.",
      whyToday:
        "პასკალმა 400 წლის წინ დაწერა: „ადამიანის მთელი უბედურება ერთი რამიდან მოდის — მას არ შეუძლია მშვიდად იჯდეს საკუთარ ოთახში.“ დღეს, როცა ტელეფონს წუთითაც ვერ ვწყდებით, ეს სიტყვები ყველაზე ზუსტად აღწერს ჩვენს ცხოვრებას.",
      funFact:
        "პასკალის გარდაცვალების შემდეგ მსახურმა მისი ქურთუკის სარჩულში ჩაკერებული ქაღალდი იპოვა („მემორიალი“): იქ პასკალს 8 წელი გულთან ახლოს დაჰქონდა ერთი ღამის სიხარულისა და რწმენის ჩანაწერი. ასევე მისი სახელი ჰქვია წნევის ერთეულს ფიზიკაში (Pa) და პროგრამირების ენას (Pascal)!",
      termExplained:
        "„Pensées“ ნიშნავს „აზრებს“, ხოლო „L'esprit de finesse“ — „გულის გონიერებას“: ზოგ სიმართლეს (მაგ. სიყვარულს, მეგობრობას) კალკულატორით ვერ დათვლი, მას გულით და სიფაქიზით გრძნობ.",
    },
    en: {
      whoStory:
        "Blaise Pascal was a 17th-century French prodigy — mathematician, physicist, inventor, and deep thinker all in one. At just 19, to help his father with tax calculations, he invented one of the world's first mechanical calculators (the Pascaline).",
      bigIdea:
        "Pascal wrote: 'Man is but a reed, the weakest in nature, yet he is a thinking reed.' The vast universe can crush a human, yet the universe knows nothing — while a human can think, love, and gaze at the stars.",
      whyToday:
        "400 years ago he observed: 'All of humanity's troubles stem from inability to sit quietly in a room alone.' In an age of endless phone scrolling, his diagnosis hits closer to home than ever.",
      funFact:
        "After Pascal died, a servant found a parchment ('The Memorial') sewn inside the lining of his coat — he had carried a record of one transformative night of joy next to his heart for eight years. Both the physics unit of pressure (Pa) and the Pascal programming language are named after him!",
      termExplained:
        "'Pensées' means 'Thoughts,' and 'L'esprit de finesse' means 'the intuitive intelligence of the heart' — some truths (like love and beauty) cannot be computed by cold formulas alone.",
    },
  },
  tertullian: {
    ka: {
      whoStory:
        "ტერტულიანე II–III საუკუნეების ბრწყინვალე ადვოკატი და მწერალი იყო ჩრდილოეთ აფრიკის ქალაქ კართაგენიდან. სწორედ მან შექმნა პირველი ლათინური ქრისტიანული წიგნები და შემოიტანა სიტყვები, რომლებსაც დღეს მთელი მსოფლიო იყენებს — „სამება“ (Trinitas) და „პიროვნება“ (Persona).",
      bigIdea:
        "ტერტულიანე გვაფრთხილებს: ცოცხალი სიყვარული და რწმენა ცივ, გამომშრალ თეორიად არ უნდა იქცეს. იგი იცავდა დევნილ ქრისტიანებს რომის იმპერატორების წინაშე და ამბობდა, რომ ადამიანის სინდისს ძალით ვერავინ დაიმორჩილებს.",
      whyToday:
        "მან პირველმა ჩამოაყალიბა რელიგიური თავისუფლებისა და სინდისის თავისუფლების იდეა: „რწმენა არჩევანია და არა იძულება — არავის აქვს უფლება, სხვას ძალით შეაცვლევინოს შეხედულება.“",
      funFact:
        "მისი ცნობილი ფრაზა „რა საერთო აქვს ათენს იერუსალიმთან?“ დღემდე ყველაზე ხშირად ციტირებული კითხვაა ფილოსოფიისა და რწმენის ურთიერთობაზე — თუმცა თავად ტერტულიანე ბრწყინვალედ იცნობდა ძველ ბერძნულ ფილოსოფიას!",
      termExplained:
        "„Quid Athenae Hierosolymis?“ ლათინურად ნიშნავს: „რა საერთო აქვს ათენს (ფილოსოფიას) იერუსალიმთან (რწმენას)?“ ხოლო „Persona“ — „პიროვნებას“.",
    },
    en: {
      whoStory:
        "Tertullian was a sharp 2nd–3rd century lawyer and writer from Carthage in North Africa. He wrote the earliest major Christian works in Latin and coined words the whole world still uses today — 'Trinity' (Trinitas) and 'Person' (Persona).",
      bigIdea:
        "Tertullian warned that living faith should never be suffocated into a cold, lifeless system. Defending persecuted Christians before Roman governors, he argued that truth wins hearts by persuasion, never force.",
      whyToday:
        "He was among the first thinkers in history to champion freedom of conscience: real belief can never be forced by a ruler or empire.",
      funFact:
        "His dramatic question 'What has Athens to do with Jerusalem?' sparked a 1,800-year debate about faith and philosophy — ironically, Tertullian himself was deeply trained in classical Greek and Roman thought!",
      termExplained:
        "'Quid Athenae Hierosolymis?' is Latin for 'What has Athens (philosophy) to do with Jerusalem (faith)?' and 'Persona' means 'person.'",
    },
  },
  "gen-1": {
    ka: {
      whoStory:
        "„დაბადება“ ბიბლიის სულ პირველი წიგნია — ძველი აღთქმის დასაწყისი, რომელიც დაახლოებით 3,400 წლის წინ ჩამოყალიბდა. იგი პოეტური ჰიმნივით გვიყვება, როგორ იქცა უფორმო სიბნელე სინათლით, ზღვებით, ვარსკვლავებითა და სიცოცხლით სავსე სახლად.",
      bigIdea:
        "სამყარო შემთხვევითი ქაოსი ან ბოროტი ღმერთების ბრძოლის შედეგი კი არ არის (როგორც ძველ მითებში ეგონათ), არამედ სიყვარულით შექმნილი კეთილი სამყაროა, სადაც ყოველი ადამიანი „ღვთის ხატი“ და უნიკალური ღირებულებაა.",
      whyToday:
        "აქედან იწყება ადამიანის უფლებებისა და თანასწორობის იდეა — ასევე ეკოლოგიური პასუხისმგებლობა, რომ დედამიწა მოსავლელი ბაღია და არა გასანადგურებელი ნივთი.",
      funFact:
        "ებრაულ ორიგინალში ბიბლიის სულ პირველი სიტყვაა „ბერეშით“ (დასაბამად) — ზუსტად ამ სიტყვით იწყება 1,500 წლის შემდეგ იოანეს სახარებაც!",
      termExplained:
        "„בְּרֵאשִׁית“ (ბერეშით) ნიშნავს „დასაბამად / თავდაპირველად“, ხოლო „Imago Dei“ ლათინურად — „ღვთის ხატს“.",
    },
    en: {
      whoStory:
        "Genesis is the very first book of the Bible, opening like a majestic poem about how dark emptiness became a home filled with light, oceans, stars, and living creatures.",
      bigIdea:
        "Unlike ancient myths where the world came from violent battles among gods, Genesis declares creation good by design — and names every single human being the 'Image of God.'",
      whyToday:
        "It is the deepest root of equal human dignity and ecological care: earth is a garden entrusted to us, not disposable property.",
      funFact:
        "The opening Hebrew word 'Bereshit' ('In the beginning') is echoed word-for-word 1,500 years later in the first line of the Gospel of John!",
      termExplained:
        "'Bereshit' means 'In the beginning,' and 'Imago Dei' means 'Image of God.'",
    },
  },
  job: {
    ka: {
      whoStory:
        "იობის წიგნი ძველი აღთქმის ერთ-ერთი ყველაზე ძლიერი და ემოციური პოემაა. იობი კეთილი და პატიოსანი ადამიანია, რომელსაც უმიზეზოდ ყველაფერი ენგრევა. მისი მეგობრები ცდილობენ დააჯერონ, რომ „თვითონ იქნებოდა დამნაშავე“, მაგრამ იობი გაბედულად სვამს კითხვას: „რატომ?“",
      bigIdea:
        "იობის წიგნი ამსხვრევს მარტივ, ყალბ ფორმულას („კარგს მხოლოდ კარგი ემართება, ცუდს — ცუდი“) და აჩვენებს, რომ გულწრფელი პროტესტი და რთული კითხვების დასმა სირცხვილი კი არა, სიმამაცეა.",
      whyToday:
        "როცა მეგობარს უჭირს, იობის წიგნი გვასწავლის: არასოდეს უთხრა ცივი ლექცია „ალბათ ასე იყო საჭირო“ — უბრალოდ ჩუმად და გულწრფელად დაუდექი გვერდით.",
      funFact:
        "მწერალი ფიოდორ დოსტოევსკი წერდა, რომ იობის წიგნის კითხვისას ცრემლებს ვერ იკავებდა — სწორედ იობის გავლენით დაიწერა „ძმები კარამაზოვები“.",
      termExplained:
        "„თეოდიცეა“ ნიშნავს დიდ კითხვას: თუ ღმერთი კეთილია, რატომ არსებობს უდანაშაულო ტანჯვა?",
    },
    en: {
      whoStory:
        "The Book of Job is one of the most dramatic poems of the ancient world. Job is an honest, kind person who loses everything unfairly. When his friends offer shallow excuses, Job refuses to fake answers and bravely asks, 'Why?'",
      bigIdea:
        "Job shatters shallow karma ('good things only happen to good people') and proves that raw, honest questioning is honored more than polite pretending.",
      whyToday:
        "When a friend is hurting, Job teaches us never to deliver cold lectures — real friendship means sitting quietly beside them.",
      funFact:
        "Fyodor Dostoevsky wrote that reading Job moved him to tears — it directly inspired his masterpiece The Brothers Karamazov.",
      termExplained:
        "'Theodicy' is the classic question: if God is good, why does innocent suffering exist?",
    },
  },
  socrates: {
    ka: {
      whoStory:
        "სოკრატე ძველი ათენის ყველაზე უჩვეულო მასწავლებელი იყო. მას არც ერთი წიგნი არ დაუწერია და არც სკოლის შენობა ჰქონია — ქუჩებში დადიოდა და გამვლელებს საინტერესო კითხვებს უსვამდა, რათა თავად ეფიქრათ.",
      bigIdea:
        "„მე ვიცი, რომ არაფერი ვიცი“ — ნამდვილი სიბრძნე მაშინ იწყება, როცა აღიარებ, რომ ჯერ ყველაფერი არ იცი და მზად ხარ სიმართლის ძიებისთვის.",
      whyToday:
        "დღეს, როცა ინტერნეტში ყველა დარწმუნებულია საკუთარ სიმართლეში, სოკრატეს მეთოდი გვასწავლის: ჯერ კითხვა დასვი, შეამოწმე და საკუთარი თავით იფიქრე.",
      funFact:
        "XX საუკუნის დიდ ქართველ ფილოსოფოსს, მერაბ მამარდაშვილს, სწორედ ამ ცოცხალი საუბრის სტილის გამო „ქართველ სოკრატეს“ ეძახდნენ!",
      termExplained:
        "„მაიევტიკა“ ბერძნულად „ბებიაქალის ხელოვნებას“ ნიშნავს — სოკრატე ადამიანს კითხვებით ეხმარებოდა, საკუთარი აზრი დაებადა.",
    },
    en: {
      whoStory:
        "Socrates was the most unusual teacher in ancient Athens. He never wrote a book or built a school — he walked the marketplace asking curious questions so people would think for themselves.",
      bigIdea:
        "'I know that I know nothing' — genuine wisdom begins when you drop arrogance and stay curious enough to keep learning.",
      whyToday:
        "In an internet full of loud certainty, Socrates teaches us to pause, ask good questions, and verify what we hear.",
      funFact:
        "Because he taught through living spoken dialogue, friends nicknamed Georgia's great 20th-century thinker Merab Mamardashvili 'the Georgian Socrates'!",
      termExplained:
        "'Maieutics' literally means 'midwifery' — helping someone give birth to their own clear thought through dialogue.",
    },
  },
  plato: {
    ka: {
      whoStory:
        "პლატონი სოკრატეს საყვარელი მოსწავლე იყო და ათენში მსოფლიოში პირველი უნივერსიტეტი — „აკადემია“ გახსნა. სწორედ მისი წიგნებიდან შემოგვრჩა სოკრატეს ყველა დიალოგი.",
      bigIdea:
        "მისი ცნობილი „მღვიმის ამბავი“ გვეუბნება: თუ მთელი ცხოვრება მხოლოდ კედელზე გამოსახულ ჩრდილებს უყურებ, შეიძლება გეგონოს, რომ ეგ არის მთელი სამყარო — მაგრამ გარეთ ნამდვილი მზე ანათებს.",
      whyToday:
        "დღეს სოციალური ქსელების ეკრანები ძალიან ჰგავს პლატონის მღვიმის ჩრდილებს — პლატონი გვეძახის, გარეთ გავიდეთ და ნამდვილი მშვენიერება დავინახოთ.",
      funFact:
        "სიტყვა „აკადემია“ (მათ შორის დავით აღმაშენებლის გელათის აკადემია!) სწორედ იმ ათენური ბაღის სახელიდან მოდის, სადაც პლატონი ლექციებს კითხულობდა.",
      termExplained:
        "„Εἶδος“ (ეიდოსი / იდეა) პლატონთან ნიშნავს საგნის უცვლელ, მარადიულ ნიმუშსა და აზრს.",
    },
    en: {
      whoStory:
        "Plato was Socrates's most famous student and founded the world's first university — 'The Academy' — in Athens. Everything we know about Socrates survived through Plato's dialogues.",
      bigIdea:
        "His Allegory of the Cave warns that staring only at shadows on a wall tricks us into missing the real sun shining outside.",
      whyToday:
        "Glowing feeds and curated screens can act just like Plato's cave shadows — reminding us to step out and seek real truth.",
      funFact:
        "The word 'Academy' (including Georgia's famous Gelati Academy!) comes directly from the Athenian garden where Plato taught.",
      termExplained:
        "'Eidos' (Form/Idea) means the enduring, luminous blueprint behind visible things.",
    },
  },
  "john-1": {
    ka: {
      whoStory:
        "იოანეს სახარების პირველი თავი ბიბლიისა და ფილოსოფიის ყველაზე ცნობილი შეხვედრის წერტილია. დაახლოებით 90 წელს ეფესოში დაწერილი ეს 14 წინადადება იწყება სიტყვებით: „პირველითგან იყო სიტყვა (ლოგოსი)“.",
      bigIdea:
        "ძველი ბერძნები „ლოგოსს“ ეძახდნენ სამყაროს უხილავ წესრიგსა და კანონს. იოანემ თქვა საოცარი რამ: სამყაროს ეს მთავარი აზრი ცივი ფორმულა კი არ არის, არამედ ცოცხალი სინათლე და სიყვარულია, რომელიც ადამიანად მოვიდა.",
      whyToday:
        "სწორედ ამ იდეის გამო დაერქვა ჩვენს პროექტს „Logos Atlas“ — იგი აჩვენებს, რომ სიტყვას, აზრს და სიყვარულს სამყაროში ერთი ფესვი აქვს.",
      funFact:
        "გიორგი მთაწმინდელის XI საუკუნის ქართული თარგმანი („პირველითგან იყო სიტყუაჲ“) იმდენად ზუსტი და მუსიკალურია, რომ 1,000 წელია უცვლელად იკითხება!",
      termExplained:
        "„Ἐν ἀρχῇ ἦν ὁ Λόγος“ ბერძნულად ნიშნავს: „დასაბამიდან (პირველითგან) იყო სიტყვა / აზრი (ლოგოსი)“.",
    },
    en: {
      whoStory:
        "The opening chapter of John's Gospel (written around 90 AD in Ephesus) is the most famous bridge between Scripture and Greek philosophy, beginning: 'In the beginning was the Word (Logos).'",
      bigIdea:
        "Ancient Greeks called the hidden rational harmony of the cosmos 'Logos.' John made an astonishing leap: that cosmic meaning is not a cold equation, but living light and love who entered human history.",
      whyToday:
        "That single word inspired the name Logos Atlas — showing that reason, story, and love share one deep root.",
      funFact:
        "Giorgi Mtatsmindeli's 11th-century classical Georgian translation of John 1:1 is so crisp and musical that it is still read unchanged a thousand years later!",
      termExplained:
        "'En arche en ho Logos' is Greek for 'In the beginning was the Word / Reason (Logos).'",
    },
  },
  "st-nino": {
    ka: {
      whoStory:
        "წმინდა ნინო IV საუკუნის დასაწყისში კაპადოკიიდან (დღევანდელი თურქეთის ტერიტორიიდან) მცხეთაში ჩამოსული ახალგაზრდა ქალი იყო, რომელმაც საქართველოში ქრისტიანობა გაავრცელა — ყოველგვარი ომისა და იარაღის გარეშე, მხოლოდ სიტყვითა და ადამიანების მკურნალობით.",
      bigIdea:
        "წმინდა ნინოს მისიამ საქართველოს კულტურაში სრულიად ახალი ეპოქა გახსნა: ქართული ანბანის აყვავება, წიგნების თარგმნა, ტაძრები, პოლიფონიური გალობა და ევროპულ-ბიზანტიურ კულტურასთან ცოცხალი ხიდი.",
      whyToday:
        "საქართველო მსოფლიოში ერთ-ერთი უძველესი ქრისტიანული ქვეყანაა — ეს ამბავი გვახსენებს, რომ ისტორიის შეცვლა ერთ გაბედულ, კეთილ ადამიანსაც შეუძლია.",
      funFact:
        "წმინდა ნინო იმავე მხარიდან (კაპადოკიიდან) იყო, საიდანაც მსოფლიოში პირველი საავადმყოფოს შემქმნელი წმინდა ბასილი დიდი და გრიგოლ ნოსელი!",
      termExplained:
        "„ვაზის ჯვარი“ — ლეგენდის მიხედვით ნინომ ჯვარი ვაზის ორი რტოსგან შეკრა, რაც ქართული ქრისტიანობის უნიკალურ სიმბოლოდ იქცა.",
    },
    en: {
      whoStory:
        "St. Nino was a young woman from Cappadocia who traveled to Mtskheta in the early 4th century and brought Christianity to Georgia — not by sword or empire, but through healing, kindness, and persuasion.",
      bigIdea:
        "Her mission sparked a golden awakening of Georgian literacy, scriptoria, architecture, polyphonic chant, and a lasting bridge between East and West.",
      whyToday:
        "It reminds us that a single courageous, compassionate person can reshape the cultural story of an entire nation.",
      funFact:
        "St. Nino came from Cappadocia — the exact same region as St. Basil the Great, who built the world's first public hospital!",
      termExplained:
        "The 'Grapevine Cross' — bound from two vine branches, it became the distinctive emblem of Georgian Christianity.",
    },
  },
  "basil-great": {
    ka: {
      whoStory:
        "წმინდა ბასილი დიდი IV საუკუნის გამორჩეული მოაზროვნე და ორგანიზატორი იყო. მან ათენში საუკეთესო განათლება მიიღო, შემდეგ კი მთელი თავისი ქონება გაჭირვებულებს მოახმარა და ქალაქ კესარიასთან ააშენა „ბასილიადა“ — მსოფლიოში პირველი საჯარო საავადმყოფო!",
      bigIdea:
        "ბასილი ამბობდა, რომ სიყვარული მხოლოდ ლამაზი სიტყვები არ არის — ის საქმეში უნდა ჩანდეს. ამავე დროს, ახალგაზრდებს ასწავლიდა: ანტიკური წიგნებიდან ფუტკარივით აიღეთ ყველაფერი კარგი და სასარგებლო.",
      whyToday:
        "საჯარო საავადმყოფო, უფასო დახმარება და ღია, კრიტიკული განათლება — სამივე თანამედროვე ღირებულება პირდაპირ ბასილი დიდის ნაშრომებიდან მოდის.",
      funFact:
        "ბასილის ცნობილი სიტყვებია: „ზედმეტი პური, რომელიც შენს სახლში დევს, მშიერს ეკუთვნის; ზედმეტი ქურთუკი შენს კარადაში — შეციებულს.“",
      termExplained:
        "„ბასილიადა“ (Basiliad) — IV საუკუნეში აშენებული პირველი უფასო საავადმყოფოს, სასტუმროსა და სასწავლო კომპლექსის სახელი.",
    },
    en: {
      whoStory:
        "St. Basil the Great was a brilliant 4th-century scholar educated in Athens who used his family fortune to build the 'Basiliad' — the world's first public hospital complex open to anyone in need.",
      bigIdea:
        "Basil taught that love must be tangible and practical — and told young students to read classical literature like honeybees, gathering every drop of truth and beauty.",
      whyToday:
        "Public healthcare, social compassion, and open-minded education all carry Basil's 1,600-year-old fingerprints.",
      funFact:
        "Basil famously wrote: 'The bread in your cupboard belongs to the hungry; the coat hanging unused in your closet belongs to the one who needs it.'",
      termExplained:
        "'Basiliad' — the pioneering 4th-century free hospital, hostel, and care center built outside Caesarea.",
    },
  },
  "gregory-nyssa": {
    ka: {
      whoStory:
        "წმინდა გრიგოლ ნოსელი ბასილი დიდის უმცროსი ძმა და IV საუკუნის ყველაზე თამამი ფილოსოფოსი იყო. 379 წელს, როცა მთელი რომის იმპერია მონობაზე იდგა, გრიგოლმა საჯაროდ დაგმო მონობა როგორც ადამიანის ღირსების შელახვა — მსოფლიო ისტორიაში ერთ-ერთმა პირველმა!",
      bigIdea:
        "გრიგოლი ამბობდა, რომ ადამიანის სწავლასა და ზრდას დასასრული არ აქვს („ეპექტასისი“): სრულყოფილება უძრავად გაჩერება კი არა, მარადიული წინსვლა და ახალი აღმოჩენებია.",
      whyToday:
        "მისი ორი იდეა — რომ არც ერთი ადამიანი არ შეიძლება იყოს სხვისი საკუთრება და რომ ადამიანს მთელი ცხოვრება შეუძლია გაიზარდოს — დღევანდელი სამყაროს მთავარი საყრდენია.",
      funFact:
        "გრიგოლს ფილოსოფიას თავისი უფროსი და, წმინდა მაკრინე ასწავლიდა — გრიგოლმა მას მთელი წიგნი მიუძღვნა და „ჩემი მასწავლებელი“ უწოდა!",
      termExplained:
        "„Ἐπέκτασις“ (ეპექტასისი) ბერძნულად ნიშნავს „უსასრულო წინ სწრაფვას და ზრდას“.",
    },
    en: {
      whoStory:
        "St. Gregory of Nyssa, younger brother of Basil the Great, was one of the boldest thinkers of the 4th century. In 379 AD, when the entire Roman Empire relied on slavery, Gregory publicly condemned slavery as a violation of human dignity.",
      bigIdea:
        "Gregory invented the idea of 'Epektasis': because goodness and truth are infinite, perfection is never sitting still — it is endless growth and discovery.",
      whyToday:
        "His twin breakthroughs — universal human freedom and lifelong growth — remain cornerstones of modern ethics and learning.",
      funFact:
        "Gregory's own philosophical teacher was his older sister, St. Macrina — he dedicated a famous dialogue to her, calling her simply 'The Teacher.'",
      termExplained:
        "'Epektasis' is Greek for 'straining forward' — infinite spiritual and intellectual growth.",
    },
  },
  evagrius: {
    ka: {
      whoStory:
        "ევაგრე პონტოელი IV საუკუნეში კონსტანტინოპოლიდან ეგვიპტის უდაბნოში წავიდა და იქ ადამიანის გონებისა და ემოციების პირველი ზუსტი „რუკა“ შექმნა — ფსიქოლოგიის გაჩენამდე 1,500 წლით ადრე!",
      bigIdea:
        "ევაგრემ აღმოაჩინა, რომ აზრები ჩიტებივით თავისით მოფრინავენ, მაგრამ მათ ბუდეს ჩვენს თავში ჩვენივე ყურადღება უკეთებს. მან აღწერა „აკედია“ — შუადღის მოუსვენრობა, როცა არაფრის კეთება გინდა და სულ სხვაგან გაქცევას ნატრობ.",
      whyToday:
        "ევაგრეს 1,600 წლის წინანდელი რჩევები ზუსტად ემთხვევა თანამედროვე ფსიქოლოგიას (CBT) და გვასწავლის, როგორ ვმართოთ სტრესი, გადაწვა და ყურადღების გაფანტვა.",
      funFact:
        "ევაგრეს „8 აზრის“ (logismoi) სიიდან გაჩნდა შუა საუკუნეების ცნობილი „7 მომაკვდინებელი ცოდვის“ სიაც!",
      termExplained:
        "„Ἀκηδία“ (აკედია) = შინაგანი მოწყენილობა და გადაწვა; „Νῆψις“ (ნეფსისი) = გონების სიფხიზლე.",
    },
    en: {
      whoStory:
        "Evagrius Ponticus left bustling Constantinople for the Egyptian desert in the 4th century and wrote the earliest detailed map of human thoughts and emotions — 1,500 years before modern psychology!",
      bigIdea:
        "Evagrius noticed that intrusive thoughts arrive uninvited, yet whether they settle in depends on our attention. He diagnosed 'acedia' — restless midday burnout and distraction.",
      whyToday:
        "His 4th-century toolkit mirrors modern Cognitive Behavioral Therapy (CBT), helping people handle anxiety, burnout, and digital distraction.",
      funFact:
        "Evagrius's list of '8 troubling thoughts' (logismoi) later evolved into the famous 'Seven Deadly Sins'!",
      termExplained:
        "'Acedia' = restless burnout/apathy; 'Nepsis' = calm mental watchfulness.",
    },
  },
  augustine: {
    ka: {
      whoStory:
        "წმინდა ავგუსტინე ჩრდილოეთ აფრიკელი ბიჭი იყო, რომელიც ახალგაზრდობაში მსხლებს იპარავდა, კამათობდა, ბევრს კითხულობდა და სიმართლეს წლების განმავლობაში ეძებდა. მან დაწერა „აღსარებანი“ — მსოფლიოში პირველი თანამედროვე ავტობიოგრაფია!",
      bigIdea:
        "ავგუსტინემ გაიაზრა, რა არის დრო (მეხსიერება, ყურადღება და მოლოდინი სულში) და თქვა: „იმისათვის, რომ არსებულიყო ახალი დასაწყისი, შეიქმნა ადამიანი.“",
      whyToday:
        "მისი წიგნი „აღსარებანი“ დღესაც ცოცხალივით იკითხება — ის გვასწავლის, რომ შეცდომებზე გულწრფელად საუბარი სისუსტე კი არა, სიბრძნის დასაწყისია.",
      funFact:
        "ბაღში ბავშვის ხმა რომ გაიგონა — „აიღე და წაიკითხე!“ (Tolle, lege!) — სწორედ იმ წამმა შეცვალა მთელი მისი ცხოვრება და ევროპის ისტორია.",
      termExplained:
        "„Tolle, lege“ ლათინურად ნიშნავს: „აიღე და წაიკითხე!“",
    },
    en: {
      whoStory:
        "St. Augustine was a restless North African student who stole pears as a teenager, questioned everything, and spent years searching for meaning. He wrote 'Confessions' — the world's first deeply personal autobiography.",
      bigIdea:
        "Augustine explored how time lives inside human memory and hope, and wrote: 'That a beginning be made, humanity was created.'",
      whyToday:
        "His candid honesty proves that owning up to mistakes is the starting point of wisdom, not something to hide.",
      funFact:
        "Hearing a child chant 'Take and read!' (Tolle, lege!) over a garden wall became the turning point of his entire life.",
      termExplained:
        "'Tolle, lege' is Latin for 'Take and read!'",
    },
  },
  maximus: {
    ka: {
      whoStory:
        "წმინდა მაქსიმე აღმსარებელი VII საუკუნის უდიდესი მოაზროვნე იყო, რომელმაც სიცოცხლის ბოლო წლები საქართველოში, ცაგერში (ლეჩხუმში) გაატარა და იქვეა დაკრძალული!",
      bigIdea:
        "მაქსიმე ამბობდა, რომ ყოველ ყვავილს, ხეს, ვარსკვლავსა და ადამიანს თავისი უნიკალური შინაგანი აზრი („ლოგოსი“) აქვს — მთელი სამყარო ერთი დიდი ჰარმონიული სიმღერაა.",
      whyToday:
        "მაქსიმემ დაიცვა ადამიანის თავისუფალი ნება: არც იმპერატორს და არც ბედისწერას არ შეუძლია წაართვას ადამიანს თავისი არჩევანი.",
      funFact:
        "მისი საფლავი დღემდე საქართველოში, ცაგერის მონასტერშია — ის ერთ-ერთი ყველაზე მნიშვნელოვანი ფიგურაა, ვინც ბიზანტია და საქართველო სულიერად დააკავშირა.",
      termExplained:
        "„Λόγοι“ (ლოგოები) ნიშნავს ყოველ ქმნილებაში ჩადებულ უნიკალურ აზრსა და სილამაზეს.",
    },
    en: {
      whoStory:
        "St. Maximus the Confessor was the greatest thinker of the 7th century — and spent his final years exiled in Georgia (Tsageri, Lechkhumi), where he is buried to this day!",
      bigIdea:
        "Maximus taught that every flower, star, and person carries a unique inner meaning ('logos') — the entire cosmos is one living symphony.",
      whyToday:
        "He stood up to an emperor to defend human free will: real love and truth only exist when freely chosen.",
      funFact:
        "His monastery tomb stands in Tsageri, Georgia, making him a living bridge between Byzantine thought and Georgian heritage.",
      termExplained:
        "'Logoi' means the unique inner meaning and purpose woven into every creature.",
    },
  },
  "john-damascus": {
    ka: {
      whoStory:
        "წმინდა იოანე დამასკელი VIII საუკუნეში დამასკოში დაიბადა, შემდეგ კი იერუსალიმის უდაბნოში საბა წმინდის მონასტერში მოღვაწეობდა. მან დაწერა პირველი დიდი სისტემური წიგნი ქრისტიანობის შესახებ და დაიცვა ხელოვნებისა და ხატების უფლება.",
      bigIdea:
        "როცა ზოგი ამბობდა, რომ ხატები და ნახატები უნდა განადგურდეს, იოანემ უპასუხა: „მე ხესა და საღებავს კი არ ვეთაყვანები — ხატი ფანჯარაა, რომელიც ცოცხალ ადამიანსა და სიკეთეს მახსენებს.“",
      whyToday:
        "დღეს, როცა ეკრანები სავსეა ყალბი გამოსახულებებით, დამასკელი გვასწავლის განსხვავებას ნამდვილ ხელოვნებასა („ფანჯარა“) და ცარიელ ილუზიას შორის.",
      funFact:
        "იოანე დამასკელმა ასევე შექმნა საეკლესიო მუსიკის რვა ხმის სისტემა („ოქტოიქოსი“), რომელიც ქართულ საგალობლებზეც აისახა!",
      termExplained:
        "„Εἰκών“ (ეიკონ / ხატი) ბერძნულად ნიშნავს „გამოსახულებას / ფანჯარას“, რომელიც პირველსახისკენ მიუთითებს.",
    },
    en: {
      whoStory:
        "St. John of Damascus was born in 8th-century Damascus and later wrote in the desert monastery of Mar Saba near Jerusalem. He authored the first systematic guide to Christian thought and defended sacred art.",
      bigIdea:
        "When iconoclasts tried to destroy images, John replied: 'I do not worship wood and paint — an icon is a transparent window pointing toward living reality.'",
      whyToday:
        "In a world flooded with fake synthetic images, John helps us tell the difference between art that reveals truth and empty illusion.",
      funFact:
        "John also organized the eight-mode musical system ('Octoechos') that shaped centuries of Eastern and Georgian chant!",
      termExplained:
        "'Eikon' (Icon) means an image functioning like a transparent window toward its living prototype.",
    },
  },
  "giorgi-mtatsmindeli": {
    ka: {
      whoStory:
        "წმინდა გიორგი მთაწმინდელი XI საუკუნის დიდი ქართველი მწიგნობარი, მთარგმნელი და ათონის ივერთა მონასტრის წინამძღვარი იყო. მან ბერძნულიდან ქართულად უზუსტესი ენით თარგმნა სახარება, ფსალმუნები და ათობით ფილოსოფიური წიგნი.",
      bigIdea:
        "გიორგი მთაწმინდელმა დაამტკიცა, რომ ქართული ენა მსოფლიოს უმაღლეს აზროვნებას სრულფასოვნად გადმოსცემს — და დაიცვა ქართული ეკლესიის დამოუკიდებლობა ანტიოქიის კრებაზე.",
      whyToday:
        "მისი ენა დღევანდელი ქართული სალიტერატურო ენის ერთ-ერთი მთავარი ბურჯია — წიგნისა და თარგმანის სიზუსტის საუკეთესო მაგალითი.",
      funFact:
        "მან 80-ზე მეტი ობოლი ქართველი ბავშვი წაიყვანა სასწავლებლად, რომ საქართველოს განათლებული ახალი თაობა ჰყოლოდა!",
      termExplained:
        "„ათონის ივერთა მონასტერი“ — საბერძნეთში, ათონის მთაზე ქართველების მიერ X საუკუნეში დაარსებული დიდი კულტურული ცენტრი.",
    },
    en: {
      whoStory:
        "St. Giorgi Mtatsmindeli was an 11th-century Georgian scholar and abbot of Iviron Monastery on Mount Athos. He translated the Gospels, Psalms, and dozens of major works from Greek into luminous classical Georgian.",
      bigIdea:
        "He proved Georgian could carry the highest literary and theological precision — and defended the independence of Georgian scholarship on the international stage.",
      whyToday:
        "His work stands as a monument to translation, literacy, and cultural confidence.",
      funFact:
        "He famously gathered over 80 orphaned Georgian children to educate them as a new generation of scholars!",
      termExplained:
        "'Iviron Monastery' — the historic Georgian center of learning founded on Mount Athos in the 10th century.",
    },
  },
  petritsi: {
    ka: {
      whoStory:
        "იოანე პეტრიწი XII საუკუნის უდიდესი ქართველი ფილოსოფოსი იყო, რომელიც დავით აღმაშენებელმა გელათის აკადემიაში მოიწვია. მან ძველი ბერძნულიდან თარგმნა და განმარტა ფილოსოფოსი პროკლე.",
      bigIdea:
        "პეტრიწი აერთიანებდა რწმენასა და ფილოსოფიას: სჯეროდა, რომ ადამიანის გონება, ლოგიკა და ცნობისმოყვარეობა ღვთის საჩუქარია და სიმართლის გასაგებად აუცილებელია.",
      whyToday:
        "პეტრიწმა შექმნა ქართული ფილოსოფიური სიტყვების მთელი სამყარო — იგი გვახსენებს, რომ საქართველო შუა საუკუნეებშიც ევროპული და მსოფლიო აზროვნების შუაგულში იყო.",
      funFact:
        "მემატიანეები გელათის აკადემიას, სადაც პეტრიწი ასწავლიდა, „მეორე ათენს“ და „სხვა იერუსალიმს“ უწოდებდნენ!",
      termExplained:
        "„განმარტება პროკლე დიადოხოსისა“ — პეტრიწის მთავარი ფილოსოფიური წიგნი.",
    },
    en: {
      whoStory:
        "Ioane Petritsi was Georgia's greatest 12th-century philosopher, invited by King David the Builder to teach at the Gelati Academy. He translated and commented on the Neoplatonist philosopher Proclus.",
      bigIdea:
        "Petritsi united faith with bold philosophical inquiry, insisting that human reason and wonder belong together.",
      whyToday:
        "He forged a rich Georgian philosophical vocabulary and placed medieval Georgia at the crossroads of global thought.",
      funFact:
        "Medieval chroniclers called Gelati Academy, where Petritsi taught, 'a Second Athens and another Jerusalem'!",
      termExplained:
        "'Commentary on Proclus' — Petritsi's landmark philosophical work at Gelati.",
    },
  },
  rustaveli: {
    ka: {
      whoStory:
        "შოთა რუსთაველი XII საუკუნის გენიალური ქართველი პოეტი და მოაზროვნეა, რომელმაც თამარ მეფის ეპოქაში „ვეფხისტყაოსანი“ შექმნა.",
      bigIdea:
        "რუსთაველის მთავარი კანონია: „ბოროტსა სძლია კეთილმან, არსება მისი გრძელია“ და „რასაცა გასცემ, შენია“. ნამდვილი გმირობა მეგობრისთვის თავგანწირვა, სიმამაცე და სიყვარულია.",
      whyToday:
        "„ვეფხისტყაოსანი“ 800 წლის შემდეგაც გვასწავლის თანასწორობას („ლეკვი ლომისა სწორია, ძუ იყოს, თუნდა ხვადია“), ერთგულებას და სიკეთის რწმენას.",
      funFact:
        "რუსთაველის ტექსტში პირდაპირ ჩანს ფსევდო-დიონისე არეოპაგელის, ბიბლიისა და გელათის აკადემიის ფილოსოფიური იდეები!",
      termExplained:
        "„მიჯნურობა“ რუსთაველთან არის არა უბრალო გატაცება, არამედ ამამაღლებელი, თავგანწირული სიყვარული.",
    },
    en: {
      whoStory:
        "Shota Rustaveli was Georgia's 12th-century epic poet who composed 'The Knight in the Panther's Skin' during Queen Tamar's Golden Age.",
      bigIdea:
        "Rustaveli's core law is: 'Good has conquered evil; its essence endures' and 'What you give away is yours.' True heroism means loyalty, courage, and generosity.",
      whyToday:
        "800 years later, his famous line 'A lion's cub is equal, whether female or male' still rings astonishingly modern.",
      funFact:
        "His epic weaves together Pseudo-Dionysius's philosophy, biblical wisdom, and the learning of Gelati Academy!",
      termExplained:
        "'Mijnuroba' in Rustaveli means elevating, courageous, self-giving love.",
    },
  },
  aquinas: {
    ka: {
      whoStory:
        "თომა აქვინელი XIII საუკუნის იტალიელი მოაზროვნე იყო, რომელიც პარიზის უნივერსიტეტში ასწავლიდა. მან დაწერა გიგანტური წიგნი „Summa Theologiae“, სადაც ყველა რთულ კითხვას ჯერ მოწინააღმდეგის არგუმენტებით იწყებდა!",
      bigIdea:
        "თომა ამბობდა, რომ რწმენა და მეცნიერება/გონება ერთმანეთს არ ეწინააღმდეგება — ორივე ერთი სიმართლის ორი ფრთაა.",
      whyToday:
        "მისი დისკუსიის წესი დღესაც ოქროს სტანდარტია: სანამ ვინმეს შეეკამათები, ჯერ მისი აზრი პატიოსნად და ზუსტად გადმოეცი.",
      funFact:
        "ბავშვობაში თომა იმდენად ჩუმი იყო, რომ თანაკლასელები „მუნჯ ხარს“ ეძახდნენ — მისმა მასწავლებელმა კი თქვა: „მალე მისი ხმა მთელ მსოფლიოს მოედებაო!“",
      termExplained:
        "„Summa Theologiae“ ლათინურად ნიშნავს „თეოლოგიის სრულ შეჯამებას“.",
    },
    en: {
      whoStory:
        "Thomas Aquinas was a 13th-century Italian scholar at the University of Paris who wrote the monumental 'Summa Theologiae,' always opening every question by stating his opponents' strongest objections first.",
      bigIdea:
        "Aquinas argued that faith and reason never truly contradict each other — both seek the same truth.",
      whyToday:
        "His debate method remains the gold standard of intellectual honesty: summarize the other side fairly before answering.",
      funFact:
        "Because he was so quiet in class, fellow students called him 'the Dumb Ox' — until his teacher predicted his voice would echo across the whole world!",
      termExplained:
        "'Summa Theologiae' means 'Summary of Theology.'",
    },
  },
  dante: {
    ka: {
      whoStory:
        "დანტე ალიგიერი XIV საუკუნის ფლორენციელი პოეტი იყო, რომელიც მშობლიური ქალაქიდან გააძევეს და დევნილობაში დაწერა „ღვთაებრივი კომედია“ — მოგზაურობა სიბნელიდან ვარსკვლავებისა და სინათლისკენ.",
      bigIdea:
        "დანტეს პოემის ბოლო სტრიქონი მთელ სამყაროს ერთ წინადადებაში აჯამებს: „სიყვარული, რომელიც ამოძრავებს მზესა და სხვა ვარსკვლავებს.“",
      whyToday:
        "დანტე გვაჩვენებს, რომ ცხოვრების „ბნელ ტყეში“ დაკარგვა დასასრული არ არის — სწორედ იქიდან იწყება ახალი გზა.",
      funFact:
        "„ღვთაებრივი კომედიის“ სამივე ნაწილი (ჯოჯოხეთი, განსაწმენდელი, სამოთხე) მთავრდება ერთი და იმავე სიტყვით — „ვარსკვლავები“ (stelle)!",
      termExplained:
        "„L'amor che move il sole e l'altre stelle“ = „სიყვარული, რომელიც ამოძრავებს მზესა და სხვა ვარსკვლავებს“.",
    },
    en: {
      whoStory:
        "Dante Alighieri was a 14th-century Florentine poet exiled from his home who wrote 'The Divine Comedy' — an epic journey from a dark forest up toward the stars.",
      bigIdea:
        "His final line sums up the entire universe: 'The Love that moves the sun and the other stars.'",
      whyToday:
        "Dante reminds us that feeling lost in a 'dark wood' is never the end — it can be the start of a deeper journey.",
      funFact:
        "All three parts of The Divine Comedy (Inferno, Purgatorio, Paradiso) end on the exact same word: 'stars' (stelle)!",
      termExplained:
        "'L'amor che move il sole e l'altre stelle' = 'The Love that moves the sun and the other stars.'",
    },
  },
  kepler: {
    ka: {
      whoStory:
        "იოჰანეს კეპლერი XVII საუკუნის დიდი ასტრონომი იყო, რომელმაც აღმოაჩინა, რომ პლანეტები მზის გარშემო ზუსტი მათემატიკური კანონებით (ელიფსებზე) მოძრაობენ.",
      bigIdea:
        "კეპლერს სჯეროდა, რომ სამყარო გონივრულად („ლოგოსით“) არის შექმნილი — ამიტომაც შეგვიძლია მათემატიკითა და ტელესკოპით მისი საიდუმლოების ამოხსნა.",
      whyToday:
        "დღემდე ყველა კოსმოსური ხომალდი და თანამგზავრი კეპლერის კანონებით დაფრინავს — ის საუკეთესო მაგალითია იმისა, რომ რწმენა და მეცნიერება მეგობრები არიან.",
      funFact:
        "კეპლერმა ასევე დაწერა მსოფლიოში ერთ-ერთი პირველი სამეცნიერო ფანტასტიკის მოთხრობა („სიზმარი“) მთვარეზე მოგზაურობის შესახებ!",
      termExplained:
        "„Harmonices Mundi“ ლათინურად ნიშნავს „სამყაროს ჰარმონიას“.",
    },
    en: {
      whoStory:
        "Johannes Kepler was the 17th-century astronomer who discovered the exact mathematical laws governing how planets orbit the sun.",
      bigIdea:
        "Kepler believed the universe was crafted with rational beauty (Logos), which is why math and observation can unlock its harmony.",
      whyToday:
        "Every satellite and spacecraft still flies by Kepler's laws — proving faith and science can inspire each other.",
      funFact:
        "Kepler also wrote one of the world's very first science-fiction stories ('Somnium') about traveling to the Moon!",
      termExplained:
        "'Harmonices Mundi' is Latin for 'The Harmony of the World.'",
    },
  },
  bach: {
    ka: {
      whoStory:
        "იოჰან სებასტიან ბახი XVIII საუკუნის გერმანელი კომპოზიტორი იყო, რომელმაც 1,000-ზე მეტი მუსიკალური ნაწარმოები დაწერა — მათემატიკური სიზუსტითა და საოცარი სითბოთი.",
      bigIdea:
        "ბახისთვის მუსიკა არ იყო უბრალოდ გართობა — ის იყო ხმოვანი არქიტექტურა, სადაც ბევრი სხვადასხვა ხმა (პოლიფონია) ერთმანეთს კი არ ფარავს, არამედ ერთად ქმნის ჰარმონიას.",
      whyToday:
        "მისი მუსიკა დღესაც ჟღერს კინოში, კონცერტებსა და თვით კოსმოსში — Voyager-ის ოქროს ფირფიტაზე კაცობრიობის სავიზიტო ბარათად ბახის ნაწარმოებები გაგზავნეს!",
      funFact:
        "ბახი თავისი თითქმის ყველა პარტიტურის ბოლოს აწერდა სამ ასოს: S.D.G. (Soli Deo Gloria — „მხოლოდ ღმერთს დიდება“).",
      termExplained:
        "„Soli Deo Gloria“ (S.D.G.) = „მხოლოდ ღმერთს დიდება“.",
    },
    en: {
      whoStory:
        "Johann Sebastian Bach was an 18th-century German composer who wrote over 1,000 works blending mathematical clarity with breathtaking warmth.",
      bigIdea:
        "In Bach's polyphony, multiple independent voices weave together without drowning each other out — a musical picture of harmony.",
      whyToday:
        "When NASA launched the Voyager Golden Record into interstellar space as humanity's greeting, three of its pieces were by Bach!",
      funFact:
        "Bach signed almost every manuscript with three letters: S.D.G. (Soli Deo Gloria — 'To God alone the glory').",
      termExplained:
        "'Soli Deo Gloria' (S.D.G.) = 'To God alone the glory.'",
    },
  },
  kierkegaard: {
    ka: {
      whoStory:
        "სიორენ კირკეგორი XIX საუკუნის დანიელი ფილოსოფოსი იყო, რომელიც კოპენჰაგენის ქუჩებში სეირნობდა და ხალხს აფხიზლებდა: „ნუ იქნები უბრალოდ ბრბოს ნაწილი — გახდი ნამდვილი პიროვნება!“",
      bigIdea:
        "კირკეგორი ამბობდა, რომ რწმენა და სიყვარული ჩვევა ან მოდა კი არ არის, არამედ შენი პირადი, გაბედული არჩევანი.",
      whyToday:
        "დღეს, როცა ტრენდები და ალგორითმები გვკარნახობს, რა ვიფიქროთ, კირკეგორი გვეუბნება: „გაბედე იყო საკუთარი თავი.“",
      funFact:
        "კირკეგორმა წიგნები სხვადასხვა გამოგონილი სახელებით (ფსევდონიმებით) დაბეჭდა, რომ მკითხველს ავტორის ავტორიტეტის გამო კი არა, თავისი გონებით ეფიქრა!",
      termExplained:
        "„რწმენის ნახტომი“ — არჩევანი, რომელსაც ვერც ერთი ცივი ფორმულა შენს მაგივრად ვერ გააკეთებს.",
    },
    en: {
      whoStory:
        "Søren Kierkegaard was a 19th-century Danish philosopher who walked the streets of Copenhagen waking people up: 'Don't just disappear into the crowd — become a real individual!'",
      bigIdea:
        "He insisted that faith and love are never inherited habits — they are courageous personal choices.",
      whyToday:
        "In an era of viral trends and algorithms, Kierkegaard challenges each of us to think and choose authentically.",
      funFact:
        "He published books under playful pseudonyms so readers would wrestle with the ideas themselves rather than blindly trust a famous name!",
      termExplained:
        "'Leap of faith' — a personal commitment no cold calculation can make on your behalf.",
    },
  },
  dostoevsky: {
    ka: {
      whoStory:
        "ფიოდორ დოსტოევსკი XIX საუკუნის ერთ-ერთი უდიდესი მწერალია, რომელმაც ციმბირის კატორღა გამოიარა და იქ ადამიანის სულის ყველაზე ღრმა სიბნელეც და სინათლეც ნახა.",
      bigIdea:
        "დოსტოევსკი თავის რომანებში („ძმები კარამაზოვები“, „დანაშაული და სასჯელი“) აჩვენებს, რომ ადამიანის თავისუფლება და თანაგრძნობა ყველა თეორიასა და სისტემაზე მაღლა დგას.",
      whyToday:
        "მისი ცნობილი სიტყვები — „სილამაზე გადაარჩენს სამყაროს“ — ნიშნავს, რომ სიკეთე, სიმართლე და ხელოვნება ადამიანს იმედს უბრუნებს.",
      funFact:
        "ციმბირის ციხეში დოსტოევსკის მხოლოდ ერთი წიგნის ქონის უფლება ჰქონდა — სახარების, რომელსაც მთელი ცხოვრება ბალიშის ქვეშ ინახავდა!",
      termExplained:
        "„დიდი ინკვიზიტორი“ — „ძმები კარამაზოვების“ ცნობილი თავი თავისუფლების ფასზე.",
    },
    en: {
      whoStory:
        "Fyodor Dostoevsky was a 19th-century literary giant who survived Siberian prison camps, witnessing both the darkest cruelty and brightest kindness of the human heart.",
      bigIdea:
        "In 'The Brothers Karamazov' and 'Crime and Punishment,' he shows that human freedom and active love outrank every cold ideology.",
      whyToday:
        "His line 'Beauty will save the world' reminds us that goodness, truth, and art keep hope alive.",
      funFact:
        "In prison, the only book Dostoevsky was allowed to keep was a copy of the Gospels — he kept it beside his bed for the rest of his life!",
      termExplained:
        "'The Grand Inquisitor' — his iconic chapter asking whether people prefer comfortable control or real freedom.",
    },
  },
  mamardashvili: {
    ka: {
      whoStory:
        "მერაბ მამარდაშვილი XX საუკუნის გამორჩეული ქართველი ფილოსოფოსი იყო, რომელიც გორში დაიბადა და თავისი ცოცხალი ლექციებით ათასობით ადამიანს ასწავლა თავისუფალი აზროვნება.",
      bigIdea:
        "„ადამიანი არის ძალისხმევა დროში“ — თუ არ იღვიძებ და არ ფიქრობ საკუთარი თავით, თავისუფლება და სინდისი თავისით არ მუშაობს.",
      whyToday:
        "მამარდაშვილის სიტყვები — „სიმართლე სამშობლოზე მაღლა დგას“ და „ფილოსოფია არის ცნობიერება ხმამაღლა“ — დღეს ყველაზე აქტუალური გაკვეთილია.",
      funFact:
        "მისი ლექციები თბილისის სახელმწიფო უნივერსიტეტში ისეთი ცოცხალი იყო, რომ აუდიტორიები ბოლომდე ივსებოდა და სტუდენტები მაგნიტოფონებით იწერდნენ!",
      termExplained:
        "„ცნობიერების ტოპოლოგია“ — შინაგანი სიფხიზლისა და აზროვნების რუკა.",
    },
    en: {
      whoStory:
        "Merab Mamardashvili was Georgia's landmark 20th-century philosopher, born in Gori, whose electrifying spoken lectures taught generations how to think freely.",
      bigIdea:
        "'Man is an effort in time' — freedom and conscience are never automatic; they stay alive only while we actively stay awake.",
      whyToday:
        "His fearless clarity ('Philosophy is consciousness aloud') remains a compass for independent thinking today.",
      funFact:
        "His university lectures in Tbilisi packed halls to the brim, with students recording every word on cassette tapes!",
      termExplained:
        "'Topology of Consciousness' — mapping how human awareness stays awake.",
    },
  },
  turing: {
    ka: {
      whoStory:
        "ალან ტიურინგი XX საუკუნის ბრიტანელი მათემატიკოსი იყო, რომელმაც თანამედროვე კომპიუტერის იდეა შექმნა და II მსოფლიო ომში საიდუმლო კოდის („ენიგმას“) გატეხვით მილიონობით სიცოცხლე გადაარჩინა.",
      bigIdea:
        "ტიურინგმა დასვა XXI საუკუნის ყველაზე დიდი კითხვა: „შეუძლია თუ არა მანქანას ფიქრი?“ — რამაც ხელოვნურ ინტელექტს (AI) ჩაუყარა საფუძველი.",
      whyToday:
        "დღეს, როცა AI ჩვენთან ერთად მუშაობს, ტიურინგის კითხვა პირდაპირ უბრუნდება კაპადოკიელ მამებს: რა განასხვავებს ცოცხალ პიროვნებას (სიყვარული, სინდისი, თავისუფლება) ჭკვიანი ალგორითმისგან?",
      funFact:
        "კომპიუტერული მეცნიერების „ნობელის პრემიას“ დღეს სწორედ ტიურინგის სახელი ჰქვია — Turing Award!",
      termExplained:
        "„Turing Test“ — ცნობილი ექსპერიმენტი, რომელიც ამოწმებს, შეუძლია თუ არა კომპიუტერს ადამიანივით საუბარი.",
    },
    en: {
      whoStory:
        "Alan Turing was the 20th-century British mathematician who invented the blueprint for modern computers and helped crack the Enigma code during World War II, saving millions of lives.",
      bigIdea:
        "Turing asked the defining question of our century: 'Can machines think?' — launching the field of Artificial Intelligence.",
      whyToday:
        "As AI grows more capable, Turing's question reconnects directly with the Church Fathers: what makes a living person (freedom, conscience, love) more than computation?",
      funFact:
        "The 'Nobel Prize of Computing' is named after him — the Turing Award!",
      termExplained:
        "'Turing Test' — a famous thought experiment testing whether a machine can converse indistinguishably from a human.",
    },
  },
  exodus: {
    ka: {
      whoStory:
        "გამოსვლის წიგნი მოგვითხრობს ადამიანთა ჯგუფზე, რომლებიც ეგვიპტეში მონობაში ცხოვრობდნენ და უდაბნოს გავლით თავისუფლებისკენ გამოვიდნენ.",
      bigIdea:
        "თავისუფლება მხოლოდ ჯაჭვების მოხსნა არ არის — ნამდვილი თავისუფლება იწყება მაშინ, როცა სხვას არ ჩაგრავ და სუსტს იცავ.",
      whyToday:
        "მსოფლიოში თავისუფლებისთვის ბრძოლის თითქმის ყველა დიდი მოძრაობა (მათ შორის მარტინ ლუთერ კინგი) სწორედ გამოსვლის წიგნის ენით საუბრობდა.",
      funFact:
        "აქ ჩნდება ცნობილი ფრაზა „მე ვარ, რომელი ვარ“ — რომელიც მერე ქრისტეს ყველა ხატის შარავანდედში ჩაიწერა (Ὁ ὬΝ)!",
      termExplained:
        "„Exodus“ (ბერძნულად „გამოსვლა“) — გზა მონობიდან თავისუფლებისკენ.",
    },
    en: {
      whoStory:
        "Exodus tells the story of an enslaved people in Egypt who walked out across the desert toward freedom.",
      bigIdea:
        "Freedom is not merely escaping chains — real freedom begins when you refuse to oppress others and protect the vulnerable.",
      whyToday:
        "Nearly every major human-rights movement in history, including Martin Luther King Jr., drew its voice from Exodus.",
      funFact:
        "The Burning Bush phrase 'I AM WHO I AM' (Ὁ ὬΝ) is later inscribed inside Christ's halo on every Orthodox icon!",
      termExplained:
        "'Exodus' (Greek for 'departure') — the journey from bondage to responsibility.",
    },
  },
  "ps-110": {
    ka: {
      whoStory:
        "ფსალმუნები 150 უძველესი ლექსი და სიმღერაა, რომლებიც სამი ათასი წლის წინ ჩაიწერა — აქ არის სიხარულიც, შიშიც, ცრემლიც და მადლიერებაც.",
      bigIdea:
        "ადამიანს არ სჭირდება გრძნობების დამალვა — პოეზია და მუსიკა ყველაზე გულწრფელი ენაა, რომლითაც გული სამყაროს ელაპარაკება.",
      whyToday:
        "დღემდე ყველაზე ხშირად გალობადი წიგნია მსოფლიოში — ბერძნულ, ქართულ, ლათინურ და თანამედროვე მუსიკაში.",
      funFact:
        "ძველ საქართველოში ბავშვები წერა-კითხვას სწორედ „დავითნით“ (ფსალმუნებით) სწავლობდნენ!",
      termExplained:
        "„ფსალმუნი“ (Psalmos) — სიმებიან საკრავზე შესრულებული სიმღერა.",
    },
    en: {
      whoStory:
        "The Psalms are 150 ancient poems and songs written 3,000 years ago — holding every human emotion from joy to grief and wonder.",
      bigIdea:
        "You never have to hide honest feelings — poetry and music are the truest language of the human heart.",
      whyToday:
        "Still the most sung book on Earth, from Georgian polyphony to classical symphonies.",
      funFact:
        "In medieval Georgia, children learned to read and write using the Book of Psalms ('Davitni') as their very first textbook!",
      termExplained:
        "'Psalmos' (Greek) — a song sung to the plucking of strings.",
    },
  },
  "isa-53": {
    ka: {
      whoStory:
        "ესაია ძველი აღთქმის ერთ-ერთი უდიდესი პოეტი და წინასწარმეტყველი იყო, რომელიც იერუსალიმში ძვ.წ. VIII საუკუნეში ცხოვრობდა.",
      bigIdea:
        "ესაიას 53-ე თავი აღწერს გმირს, რომელიც ძალადობითა და მახვილით კი არა, სიყვარულითა და სხვების ტკივილის გაზიარებით იმარჯვებს.",
      whyToday:
        "ეს ტექსტი დღესაც გვახსენებს, რომ ნამდვილი ძალა სხვების დამცირებაში კი არა, თანაგრძნობაშია.",
      funFact:
        "1947 წელს მკვდარი ზღვის გამოქვაბულში იპოვეს ესაიას 2,100 წლის ხელნაწერი — და მისი ტექსტი თითქმის სიტყვასიტყვით ემთხვევა დღევანდელს!",
      termExplained:
        "„ტანჯული მსახური“ — პოეტური სახე ადამიანისა, ვინც სიკეთით ამარცხებს ბოროტებას.",
    },
    en: {
      whoStory:
        "Isaiah was one of the greatest poets and prophets of ancient Jerusalem in the 8th century BC.",
      bigIdea:
        "Chapter 53 flips the ancient idea of a hero: victory comes not through conquering others by force, but through self-giving compassion.",
      whyToday:
        "Reminds us that true strength is measured by empathy, not domination.",
      funFact:
        "In 1947, shepherds found a 2,100-year-old scroll of Isaiah in the Dead Sea caves — almost word-for-word identical to today's text!",
      termExplained:
        "'Suffering Servant' — a poetic vision of healing the world through love rather than violence.",
    },
  },
  aristotle: {
    ka: {
      whoStory:
        "არისტოტელე პლატონის მოსწავლე და ალექსანდრე მაკედონელის მასწავლებელი იყო. მან მთელი ცხოვრება ბუნების, ლოგიკისა და ადამიანის ბედნიერების შესწავლას მიუძღვნა.",
      bigIdea:
        "არისტოტელე ამბობდა, რომ სიკეთე ერთჯერადი სიტყვა კი არა, ყოველდღიური ჩვევაა — და ნამდვილი მეგობრობა ბედნიერების უმთავრესი საიდუმლოა.",
      whyToday:
        "ლოგიკა, ბიოლოგია, პოლიტიკური მეცნიერება და კინოს სცენარების სტრუქტურაც კი არისტოტელეს წიგნებიდან იწყება.",
      funFact:
        "არისტოტელე ლექციებს სეირნობისას კითხულობდა — ამიტომ მის სკოლას „პერიპატეტიკოსები“ (მოსეირნეები) შეარქვეს!",
      termExplained:
        "„ევდაიმონია“ (Eudaimonia) — ღრმა ადამიანური სისავსე და კეთილად ცხოვრება, არა უბრალოდ წუთიერი გართობა.",
    },
    en: {
      whoStory:
        "Aristotle was Plato's brilliant student and tutor to Alexander the Great, writing foundational books on nature, logic, friendship, and art.",
      bigIdea:
        "Goodness isn't a one-time speech — it is a daily habit, and true friendship is one of the highest keys to a meaningful life.",
      whyToday:
        "Formal logic, biology, ethics, and even modern movie storytelling still use Aristotle's concepts.",
      funFact:
        "Aristotle taught while walking through covered courtyards — earning his students the nickname 'Peripatetics' (the walkers)!",
      termExplained:
        "'Eudaimonia' — deep human flourishing through virtue and purpose, beyond fleeting pleasure.",
    },
  },
  heraclitus: {
    ka: {
      whoStory:
        "ჰერაკლიტე ეფესოელი ძველი ბერძენი მოაზროვნე იყო, რომელმაც სამყაროს ცვლილებაზე ფიქრით ფილოსოფიაში ახალი ეპოქა გახსნა.",
      bigIdea:
        "„ერთსა და იმავე მდინარეში ორჯერ ვერ შეხვალ“ — სამყარო მუდმივად იცვლება, მაგრამ ამ ცვლილების მიღმა ერთიანი წესრიგი, ანუ „ლოგოსი“ დგას.",
      whyToday:
        "500 წლის შემდეგ ზუსტად ეს სიტყვა — „ლოგოსი“ — აიღო იოანე მოციქულმა თავისი სახარების პირველ ფრაზაში!",
      funFact:
        "ჰერაკლიტეს იმდენად მოკლე და გამოცანასავით ფრაზები ჰქონდა, რომ ძველ საბერძნეთში „ბნელ ფილოსოფოსს“ ეძახდნენ.",
      termExplained:
        "„Panta Rhei“ (Πάντα ῥεῖ) — „ყველაფერი მიედინება“; სამყარო ცოცხალი მოძრაობაა.",
    },
    en: {
      whoStory:
        "Heraclitus of Ephesus was an ancient Greek philosopher who noticed that everything in nature is constantly changing.",
      bigIdea:
        "'You cannot step into the same river twice' — yet beneath all change runs a hidden harmony he called the Logos.",
      whyToday:
        "500 years later, the Gospel of John borrowed that exact word — Logos — for its famous opening line!",
      funFact:
        "Heraclitus wrote in such poetic riddles that ancient Greeks nicknamed him 'the Obscure'.",
      termExplained:
        "'Panta Rhei' — 'Everything flows'; reality is alive and in motion.",
    },
  },
  "matthew-sermon": {
    ka: {
      whoStory:
        "მთაზე ქადაგება (მათე 5–7) არის იესოს ყველაზე ცნობილი სიტყვა, რომელიც მან გალილეის ბორცვზე უბრალო ადამიანების წინაშე წარმოთქვა.",
      bigIdea:
        "აქ შემოტრიალებულია სამყაროს წესები: ბედნიერები არიან არა ყველაზე მდიდრები ან ძლიერები, არამედ მშვიდობისმყოფელები, გულწრფელები და მოწყალეები.",
      whyToday:
        "სწორედ ამ ტექსტშია „მამაო ჩვენო“ და „ოქროს წესი“: მოექეცი სხვას ისე, როგორც გინდა შენ მოგექცნენ.",
      funFact:
        "მაჰათმა განდი და ლევ ტოლსტოი ამბობდნენ, რომ მთაზე ქადაგება მთელი კაცობრიობის ყველაზე ძლიერი მორალური ტექსტია.",
      termExplained:
        "„ნეტარებანი“ (Beatitudes) — 9 მოკლე ფრაზა იმის შესახებ, თუ რა ქმნის ნამდვილ შინაგან სიხარულს.",
    },
    en: {
      whoStory:
        "The Sermon on the Mount (Matthew 5–7) is Jesus' most famous speech, delivered on a Galilean hillside to ordinary crowds.",
      bigIdea:
        "It turns worldly power upside down: true blessing belongs to peacemakers, the humble, and the merciful.",
      whyToday:
        "It gave humanity both the Lord's Prayer and the Golden Rule: treat others as you wish to be treated.",
      funFact:
        "Mahatma Gandhi and Leo Tolstoy both called the Sermon on the Mount the greatest moral teaching ever spoken.",
      termExplained:
        "'Beatitudes' — nine poetic statements revealing what real inner joy looks like.",
    },
  },
  luke: {
    ka: {
      whoStory:
        "ლუკა ექიმი და ისტორიკოსი იყო, რომელმაც სახარება ისე დაწერა, როგორც თბილი ადამიანური ქრონიკა — განსაკუთრებით ღარიბებზე, ქალებსა და გარიყულებზე.",
      bigIdea:
        "მხოლოდ ლუკას სახარებაშია შემონახული მსოფლიოს ორი ყველაზე ცნობილი იგავი: „კეთილი სამარიელი“ და „უძღები შვილი“.",
      whyToday:
        "სიტყვა „კეთილი სამარიელი“ დღეს მთელ მსოფლიოში საერთაშორისო სიკეთის სიმბოლოდ და კანონების სახელწოდებადაც კი იქცა.",
      funFact:
        "რემბრანდტის უკანასკნელი და ყველაზე ცნობილი ტილო „უძღები შვილის დაბრუნება“ ზუსტად ლუკას მე-15 თავის მიხედვითაა დახატული!",
      termExplained:
        "„უძღები შვილი“ — ამბავი იმაზე, რომ მამის სახლის კარი ყოველთვის ღიაა, რაც უნდა შორს წახვიდე.",
    },
    en: {
      whoStory:
        "Luke was a physician and careful historian who wrote his Gospel with special attention to the poor, women, and outsiders.",
      bigIdea:
        "Luke alone preserved the world's two most beloved parables: the Good Samaritan and the Prodigal Son.",
      whyToday:
        "The phrase 'Good Samaritan' is now a global symbol of helping strangers in need.",
      funFact:
        "Rembrandt's final masterpiece, 'Return of the Prodigal Son', paints Luke chapter 15 in unforgettable light and shadow!",
      termExplained:
        "'Prodigal' — recklessly generous; pointing both to the son's waste and the father's boundless welcome.",
    },
  },
  "paul-athens": {
    ka: {
      whoStory:
        "დაახლოებით 50 წელს პავლე მოციქული ათენში ჩავიდა და არეოპაგის ბორცვზე ბერძენ ფილოსოფოსებს (სტოიკოსებსა და ეპიკურელებს) შეხვდა.",
      bigIdea:
        "პავლემ ბერძნებს კი არ ეჩხუბა, არამედ მათივე პოეტები და „უცნობი ღმერთის“ სამსხვერპლო გაახსენა — ასე დაიწყო ბიბლიისა და ფილოსოფიის 2,000-წლიანი დიალოგი.",
      whyToday:
        "საუკეთესო მაგალითია იმისა, როგორ უნდა ესაუბრო განსხვავებული კულტურის ადამიანებს პატივისცემითა და საერთო ენით.",
      funFact:
        "ათენში, აკროპოლისის გვერდით, არეოპაგის კლდეზე დღემდეა ამოკვეთილი პავლეს ამ სიტყვის ტექსტი ბრინჯაოს დაფაზე!",
      termExplained:
        "„არეოპაგი“ — ათენის უძველესი ღია მოედანი, სადაც ფილოსოფოსები და მოქალაქეები იდეებზე კამათობდნენ.",
    },
    en: {
      whoStory:
        "Around 50 AD, the Apostle Paul stood on the Areopagus hill in Athens to converse with Greek Stoic and Epicurean philosophers.",
      bigIdea:
        "Instead of attacking Greek culture, Paul quoted their own poets and pointed to their altar 'To an Unknown God' — launching a 2,000-year dialogue.",
      whyToday:
        "A timeless model for respectful dialogue between different worldviews.",
      funFact:
        "You can still climb the Areopagus rock beside the Acropolis in Athens today and read Paul's speech cast in bronze!",
      termExplained:
        "'Areopagus' — Athens' ancient open-air forum of ideas and debate.",
    },
  },
  "corinthians-13": {
    ka: {
      whoStory:
        "1 კორინთელთა 13-ე თავი არის პავლე მოციქულის წერილიდან ამოღებული „სიყვარულის ჰიმნი“, რომელიც 2,000 წელია მსოფლიო ლიტერატურის ერთ-ერთ უმშვენიერეს ტექსტად ითვლება.",
      bigIdea:
        "ნიჭი, ცოდნა და სიმდიდრეც კი ცარიელი ხმაურია, თუ მათ უკან სიყვარული, მოთმინება და სიკეთე არ დგას.",
      whyToday:
        "ეს ტექსტი ქორწილებში, წიგნებსა და ფილმებში დღესაც ჟღერს, რადგან სიყვარულს გრძნობად კი არა, ქმედებად აღწერს.",
      funFact:
        "ბერძნულ ორიგინალში აქ გამოყენებულია სიტყვა „აგაპე“ (Agape) — უანგარო სიყვარული, რომელიც სხვის სიკეთეს ეძებს.",
      termExplained:
        "„Agape“ (Ἀγάπη) — თავისუფალი, მზრუნველი სიყვარული, რომელიც შურსა და სიამაყეს არ იცნობს.",
    },
    en: {
      whoStory:
        "1 Corinthians 13 is the Apostle Paul's 'Hymn to Love', cherished for 2,000 years as one of the finest passages in world literature.",
      bigIdea:
        "Even brilliance, eloquence, and great achievements ring hollow without patience, kindness, and genuine love.",
      whyToday:
        "Still read at weddings and gatherings worldwide because it defines love as everyday action, not just emotion.",
      funFact:
        "In the original Greek, Paul chose the rare word 'Agape' — selfless love that seeks the good of the other.",
      termExplained:
        "'Agape' — steadfast, generous love free of envy or pride.",
    },
  },
  "nicaea-325": {
    ka: {
      whoStory:
        "325 წელს ქალაქ ნიკეაში (დღევანდელი თურქეთი) მსოფლიოს ყველა კუთხიდან შეიკრიბა 318 ეპისკოპოსი — ეს იყო პირველი მსოფლიო კრება.",
      bigIdea:
        "კრებამ შეადგინა „მრწამსი“ — მოკლე შეჯამება იმისა, თუ რა სწამთ ქრისტიანებს, რათა სხვადასხვა ქვეყნის ადამიანებს ერთიანი ენა ჰქონოდათ.",
      whyToday:
        "ნიკეის კრებაზევე შეთანხმდნენ აღდგომის თარიღის გამოთვლის წესზე და ჩამოაყალიბეს მსოფლიო ეკლესიის ერთობა.",
      funFact:
        "ნიკეის კრებას ესწრებოდა ბიჭვინთის (პიტიუნტის) ეპისკოპოსი სტრატოფილეც — დღევანდელი საქართველოს ტერიტორიიდან!",
      termExplained:
        "„Homoousios“ (ერთარსი) — ნიკეის მთავარი სიტყვა, რომელიც ნიშნავს, რომ ძე და მამა ერთი და იმავე ღვთაებრივი ბუნებისაა.",
    },
    en: {
      whoStory:
        "In 325 AD, bishops from across the Mediterranean and Caucasus gathered in Nicaea for the First Ecumenical Council.",
      bigIdea:
        "They drafted the Nicene Creed — a concise shared statement of Christian faith still recited across traditions today.",
      whyToday:
        "It shaped Christian unity, calendar astronomy, and how faith speaks in philosophical language.",
      funFact:
        "Bishop Stratophilus of Pityus (modern Bichvinta in Georgia) signed the acts of Nicaea in 325 AD!",
      termExplained:
        "'Homoousios' ('of one essence') — the key Greek word affirmed at Nicaea.",
    },
  },
  chrysostom: {
    ka: {
      whoStory:
        "იოანე ოქროპირი IV საუკუნის კონსტანტინოპოლის პატრიარქი და ისეთი ბრწყინვალე ორატორი იყო, რომ ხალხმა მას „ოქროს პირი“ შეარქვა.",
      bigIdea:
        "ოქროპირი უშიშრად ამბობდა: „თუ ტაძარს ოქროთი რთავ, მაგრამ კარებთან მშიერ ადამიანს ვერ ამჩნევ, ეს ნამდვილი რწმენა არ არის.“",
      whyToday:
        "მისი სიტყვები სოციალურ სამართლიანობაზე და თანადგომაზე 1,600 წლის შემდეგაც ზუსტად თანამედროვედ ჟღერს.",
      funFact:
        "ოქროპირმა გადასახლება სწორედ კავკასიაში, კომანაში (აფხაზეთი) გაატარა და იქვე აღესრულა 407 წელს!",
      termExplained:
        "„Chrysostomos“ — ბერძნულად „ოქროპირი“, მჭევრმეტყველებისა და სიმამაცის სიმბოლო.",
    },
    en: {
      whoStory:
        "John Chrysostom was the 4th-century Archbishop of Constantinople, so gifted a speaker that people nicknamed him 'Golden-Mouthed'.",
      bigIdea:
        "He fearlessly told the wealthy: decorating churches with gold means nothing if you ignore the hungry person outside the door.",
      whyToday:
        "His sermons on social justice and human dignity still read like a modern manifesto.",
      funFact:
        "Chrysostom spent his final exile in Comana (in modern western Georgia), where he died in 407 AD!",
      termExplained:
        "'Chrysostomos' — Greek for 'golden-mouthed', honoring fearless eloquence.",
    },
  },
  dionysius: {
    ka: {
      whoStory:
        "ფსევდო-დიონისე არეოპაგელი V–VI საუკუნეების იდუმალი მოაზროვნეა, რომლის წიგნებმა მთელი შუა საუკუნეების ფილოსოფია, გოთიკური არქიტექტურა და ქართული კულტურა შეცვალა.",
      bigIdea:
        "დიონისე გვასწავლის „აპოფატიკას“ — რომ ღმერთი და სამყაროს უდიდესი საიდუმლო იმაზე ბევრად დიდია, ვიდრე ჩვენი სიტყვები და ფორმულები.",
      whyToday:
        "გოთიკური ტაძრების ფერადი ვიტრაჟები და რუსთაველის „ვეფხისტყაოსანი“ პირდაპირ დიონისეს სინათლის ფილოსოფიიდან მოდის.",
      funFact:
        "შოთა რუსთაველი „ვეფხისტყაოსანში“ პირდაპირ ასახელებს მას: „ამ საქმესა დაფარულსა ბრძენი დივნოს გააცხადებს“!",
      termExplained:
        "„აპოფატიკა“ — მოკრძალებული სიბრძნე, როცა აღიარებ, რომ საიდუმლო ჩვენს წარმოდგენაზე დიდია.",
    },
    en: {
      whoStory:
        "Pseudo-Dionysius the Areopagite was a mysterious 5th–6th century thinker whose writings transformed medieval philosophy, Gothic cathedrals, and Georgian literature.",
      bigIdea:
        "He championed 'apophatic' wisdom: ultimate reality is far greater than any human label or box we try to put around it.",
      whyToday:
        "Stained-glass light in cathedrals and Georgia's national epic by Rustaveli both draw directly from his philosophy of light.",
      funFact:
        "Shota Rustaveli explicitly cites 'wise Divnos' (Dionysius) in The Knight in the Panther's Skin!",
      termExplained:
        "'Apophatic' — approaching mystery with humility, knowing words can only point toward it.",
    },
  },
  "grigol-khandzteli": {
    ka: {
      whoStory:
        "გრიგოლ ხანძთელი VIII–IX საუკუნეების ქართველი მოღვაწე იყო, რომელმაც ტაო-კლარჯეთის მიუვალ კლდეებში მონასტრებისა და სკოლების მთელი ქსელი ააშენა.",
      bigIdea:
        "გრიგოლის სკოლებში დაიბადა უკვდავი ფორმულა: „ქართლად ფრიადი ქვეყანაი აღირაცხების, რომელსაცა შინა ქართულითა ენითა ჟამი შეიწირვის“ — ანუ სამშობლო ენა და კულტურაა.",
      whyToday:
        "გვასწავლის, რომ განათლება, წიგნი და კულტურა ყველაზე რთულ დროშიც აცოცხლებს ქვეყანას.",
      funFact:
        "ხანძთისა და შატბერდის სკრიპტორიუმებში გადაწერილი უძველესი ქართული ხელნაწერები 1,100 წლის შემდეგაც შემონახულია!",
      termExplained:
        "„ტაო-კლარჯეთის უდაბნო“ — შუა საუკუნეების ქართული განათლებისა და წიგნიერების მთავარი კერა.",
    },
    en: {
      whoStory:
        "Grigol of Khandzta (8th–9th c.) built a thriving network of monasteries, schools, and scriptoria across the rugged canyons of Tao-Klarjeti.",
      bigIdea:
        "His circle coined the immortal principle that Georgia lives wherever the Georgian language, books, and culture flourish.",
      whyToday:
        "Shows how education and cultural devotion can rebuild a nation even in difficult times.",
      funFact:
        "Beautiful Georgian manuscripts copied in his workshops still survive more than 1,100 years later!",
      termExplained:
        "'Scriptorium' — a monastic workshop where books were hand-copied, translated, and illuminated.",
    },
  },
  palamas: {
    ka: {
      whoStory:
        "გრიგოლ პალამა XIV საუკუნის ათონელი ბერი და მოაზროვნე იყო, რომელიც სულიერი სიჩუმისა და შინაგანი გამოცდილების დამცველი გახდა.",
      bigIdea:
        "პალამამ ახსნა, რომ ადამიანი სამყაროს მხოლოდ ცივი ლოგიკით კი არა, მთელი თავისი არსებით — გულით, ყურადღებით და სიმშვიდით შეიცნობს.",
      whyToday:
        "ხმაურიანი ეპოქისთვის პალამას „ისიქაზმი“ (შინაგანი სიჩუმე) გვახსენებს, რომ სიმშვიდე სისუსტე კი არა, სიღრმის პირობაა.",
      funFact:
        "პალამას იდეებმა პირდაპირ შთააგონა XV საუკუნის ხატწერა, მათ შორის ანდრეი რუბლიოვის „წმინდა სამება“!",
      termExplained:
        "„ისიქაზმი“ (Hesychia) — შინაგანი სიმშვიდე და სუფთა ყურადღება.",
    },
    en: {
      whoStory:
        "Gregory Palamas was a 14th-century Mount Athos monk and thinker who defended inner stillness and lived spiritual experience.",
      bigIdea:
        "Humans don't know reality through abstract logic alone — we encounter truth with our whole being, heart, and quiet attention.",
      whyToday:
        "In an age of constant noise, his teaching on stillness ('hesychia') speaks directly to modern burnout.",
      funFact:
        "Palamas' theology of uncreated light inspired the luminous colors of Andrei Rublev's Trinity icon!",
      termExplained:
        "'Hesychia' — deep inner stillness and wakeful presence.",
    },
  },
  mendel: {
    ka: {
      whoStory:
        "გრეგორ მენდელი XIX საუკუნის ავგუსტინელი ბერი და მეცნიერი იყო, რომელმაც ბრნოს მონასტრის ბაღში თანამედროვე გენეტიკა აღმოაჩინა.",
      bigIdea:
        "8 წლის განმავლობაში მან 28,000 ბარდის მცენარე გაზარდა, მოთმინებით დათვალა მათი ფერები და აღმოაჩინა მემკვიდრეობითობის ზუსტი კანონები.",
      whyToday:
        "მენდელის გარეშე დღეს არც დნმ-ის მეცნიერება იარსებებდა და არც თანამედროვე მედიცინა.",
      funFact:
        "მენდელი საუკეთესო მტკიცებულებაა, რომ რწმენა და მეცნიერება მტრები არ არიან — ორივეს სამყაროს სიყვარული ამოძრავებს!",
      termExplained:
        "„მენდელის კანონები“ — წესები, თუ როგორ გადაეცემა თვისებები მშობლებიდან შვილებს.",
    },
    en: {
      whoStory:
        "Gregor Mendel was a 19th-century Augustinian monk and scientist who founded modern genetics in his monastery garden.",
      bigIdea:
        "Over eight patient years, he grew 28,000 pea plants and uncovered the mathematical laws of heredity.",
      whyToday:
        "Modern medicine, biology, and DNA research all stand on Mendel's garden notebooks.",
      funFact:
        "Mendel proves that faith and science aren't enemies — both begin with patient wonder at nature!",
      termExplained:
        "'Mendelian Inheritance' — the core laws of how traits pass from one generation to the next.",
    },
  },
  "simone-weil": {
    ka: {
      whoStory:
        "სიმონა ვეილი XX საუკუნის გამორჩეული ფრანგი ფილოსოფოსი იყო, რომელმაც ქარხანაში უბრალო მუშადაც იმუშავა, რომ ადამიანთა რეალური შრომა და ტკივილი საკუთარ თავზე ეგრძნო.",
      bigIdea:
        "ვეილი ამბობდა, რომ „სუფთა ყურადღება სიკეთის უიშვიათესი და უწმინდესი ფორმაა“ — როცა სხვა ადამიანს მართლა უსმენ და ამჩნევ.",
      whyToday:
        "სმარტფონებისა და გაფანტული ყურადღების ეპოქაში სიმონა ვეილის სიტყვები ყურადღებაზე განსაკუთრებით ფასეულია.",
      funFact:
        "მისმა ნაშრომებმა ძალიან დიდი გავლენა მოახდინა ალბერ კამიუზე და თანამედროვე ეთიკაზე.",
      termExplained:
        "„Attention“ (სუფთა ყურადღება) — სრული, გულწრფელი თანდასწრება სხვა ადამიანის წინაშე.",
    },
    en: {
      whoStory:
        "Simone Weil was a remarkable 20th-century French philosopher who even worked in factories so she could understand ordinary human hardship firsthand.",
      bigIdea:
        "She taught that 'attention is the rarest and purest form of generosity' — truly seeing and listening to another person.",
      whyToday:
        "In an era of fractured digital attention, her philosophy feels prophetic.",
      funFact:
        "Albert Camus called her 'the only great spirit of our time' and helped publish her notebooks.",
      termExplained:
        "'Attention' — open, unselfish presence toward truth and other people.",
    },
  },
  tarkovsky: {
    ka: {
      whoStory:
        "ანდრეი ტარკოვსკი XX საუკუნის ერთ-ერთი უდიდესი კინორეჟისორია, რომელმაც კინო პოეზიად და „დროში ქანდაკებად“ აქცია.",
      bigIdea:
        "მისი ფილმი „ანდრეი რუბლიოვი“ გვიჩვენებს, რომ სილამაზე და ხელოვნება ყველაზე ბნელ ეპოქაშიც კი ადამიანს იმედს უბრუნებს.",
      whyToday:
        "ტარკოვსკის კადრები, წვიმა, სანთელი და ბახის მუსიკა დღემდე შთააგონებს მსოფლიოს საუკეთესო რეჟისორებს.",
      funFact:
        "ტარკოვსკიმ ფილმ „ანდრეი რუბლიოვის“ ფინალში შავ-თეთრი კინო მოულოდნელად ფერადში გადაიყვანა — ზუსტად რუბლიოვის „სამების“ ხატის გამოჩენისას!",
      termExplained:
        "„დროში ქანდაკება“ — ტარკოვსკის ფორმულა კინოს, როგორც ცოცხალი მეხსიერების შესახებ.",
    },
    en: {
      whoStory:
        "Andrei Tarkovsky was one of the greatest filmmakers of the 20th century, calling cinema 'sculpting in time'.",
      bigIdea:
        "His masterpiece 'Andrei Rublev' shows how art and beauty keep human hope alive even in the darkest centuries.",
      whyToday:
        "His slow, luminous frames and use of Bach's music continue to inspire filmmakers worldwide.",
      funFact:
        "At the very end of the black-and-white film 'Andrei Rublev', the screen suddenly bursts into color to reveal Rublev's Trinity icon!",
      termExplained:
        "'Sculpting in Time' — Tarkovsky's famous book on cinema as living poetry.",
    },
  },
};

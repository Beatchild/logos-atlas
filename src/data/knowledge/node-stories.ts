import { EXPANSION_STORIES } from "./nodes-expansion";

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
  stoics: {
    ka: {
      whoStory:
        "სტოიკოსები ძველი ბერძენი და რომაელი ფილოსოფოსები იყვნენ (ზენონი, ეპიქტეტე, მარკუს ავრელიუსი), რომლებიც ათენის მოხატულ სვეტებიან გალერეაში („სტოაში“) იკრიბებოდნენ.",
      bigIdea:
        "შენ ყოველთვის ვერ აკონტროლებ, რა მოხდება გარეთ (ამინდი, სხვისი სიტყვა), მაგრამ ყოველთვის შეგიძლია აკონტროლო შენი პასუხი და შინაგანი სიმშვიდე.",
      whyToday:
        "სტოიციზმის პრაქტიკა დღეს თანამედროვე ფსიქოლოგიისა (CBT) და სტრესის მართვის მთავარი საფუძველია.",
      funFact:
        "სტოიციზმის ორი უდიდესი მასწავლებლიდან ერთი რომის იმპერატორი (მარკუს ავრელიუსი) იყო, მეორე კი — ყოფილი მონა (ეპიქტეტე)!",
      termExplained:
        "„Apatheia“ — სტოიკოსებისთვის ეს გულგრილობა კი არა, პანიკისა და ბრაზისგან თავისუფალი ნათელი გონებაა.",
    },
    en: {
      whoStory:
        "The Stoics (Zeno, Epictetus, Marcus Aurelius) were Greek and Roman philosophers who met at Athens' painted porch ('Stoa').",
      bigIdea:
        "You cannot always control what happens outside you, but you always control your own character, choices, and inner steadiness.",
      whyToday:
        "Stoic tools directly inspired modern Cognitive Behavioral Therapy (CBT) and resilience psychology.",
      funFact:
        "Stoicism's two greatest voices were a Roman Emperor (Marcus Aurelius) and a formerly enslaved man (Epictetus)!",
      termExplained:
        "'Logos' (Stoic) — the rational harmony weaving through the entire cosmos.",
    },
  },
  septuagint: {
    ka: {
      whoStory:
        "ძვ.წ. III საუკუნეში ალექსანდრიის ბიბლიოთეკაში ებრაელმა მთარგმნელებმა ძველი აღთქმა პირველად თარგმნეს ძველ ბერძნულ ენაზე — ასე გაჩნდა „სეპტუაგინტა“ (LXX).",
      bigIdea:
        "ეს თარგმანი გახდა დიდი ხიდი იერუსალიმსა და ათენს შორის — სწორედ ამ ბერძნული ბიბლიიდან ციტირებდნენ ახალი აღთქმის ავტორებიც და ქართველი მთარგმნელებიც.",
      whyToday:
        "მართლმადიდებლური 77-წიგნიანი ბიბლია და ქართული ძველი აღთქმა სწორედ სეპტუაგინტის ტრადიციას ეფუძნება.",
      funFact:
        "სახელი „სეპტუაგინტა“ (70) ლეგენდიდან მოდის, რომლის მიხედვითაც 72 ბრძენმა ტექსტი 72 დღეში თარგმნა!",
      termExplained:
        "„LXX“ — ლათინური ციფრი 70, სეპტუაგინტის საერთაშორისო შემოკლება.",
    },
    en: {
      whoStory:
        "In 3rd-century BC Alexandria, Jewish scholars translated the Hebrew Bible into Greek for the first time — creating the Septuagint (LXX).",
      bigIdea:
        "It built the bridge between Jerusalem and Greek culture, giving the New Testament and early Church their shared vocabulary.",
      whyToday:
        "The Orthodox 77-book canon and classical Georgian Bible descend directly from the Septuagint.",
      funFact:
        "Its name ('Seventy') recalls the ancient story of 72 scholars translating the scrolls in Alexandria!",
      termExplained:
        "'LXX' — Roman numeral 70, the universal scholarly shorthand for the Septuagint.",
    },
  },
  qumran: {
    ka: {
      whoStory:
        "1947 წელს მკვდარი ზღვის სანაპიროზე ახალგაზრდა მწყემსმა დაკარგული თხის ძებნისას გამოქვაბულში თიხის დოქები და 2,000 წლის წინანდელი გრაგნილები იპოვა.",
      bigIdea:
        "ყუმრანის (მკვდარი ზღვის) გრაგნილებმა დაამტკიცა, რომ ძველი აღთქმის ტექსტები 20 საუკუნის განმავლობაში საოცარი სიზუსტით იყო გადაწერილი.",
      whyToday:
        "ეს XX საუკუნის უდიდესი არქეოლოგიური აღმოჩენაა, რომელიც გვაჩვენებს, როგორი იყო სამყარო ზუსტად სახარების დაწერამდე.",
      funFact:
        "გრაგნილებს შორის იყო ესაიას წიგნის 7-მეტრიანი სრული გრაგნილი, რომელიც დღესაც თავისუფლად იკითხება!",
      termExplained:
        "„მკვდარი ზღვის გრაგნილები“ — ძვ.წ. III – ახ.წ. I საუკუნეების უძველესი ბიბლიური ხელნაწერები.",
    },
    en: {
      whoStory:
        "In 1947, a young shepherd chasing a stray goat near the Dead Sea tossed a stone into a cave — and heard clay jars shatter, revealing 2,000-year-old scrolls.",
      bigIdea:
        "The Dead Sea Scrolls proved that ancient Hebrew Scripture was copied with astonishing fidelity across millennia.",
      whyToday:
        "The greatest manuscript discovery of the 20th century, illuminating the exact world just before the Gospels.",
      funFact:
        "Among them was a 24-foot complete scroll of Isaiah — still crisp and readable today!",
      termExplained:
        "'Qumran' — the desert community near the Dead Sea where these ancient scrolls were hidden.",
    },
  },
  proverbs: {
    ka: {
      whoStory:
        "იგავნი სოლომონისა არის ძველი აღთქმის სიბრძნის წიგნი — მოკლე, ცხოვრებისეული რჩევების კრებული მეგობრობაზე, სიტყვის ძალაზე, შრომასა და პატიოსნებაზე.",
      bigIdea:
        "სიბრძნე მხოლოდ წიგნებში კი არ ზის, არამედ ქუჩაში და ყოველდღიურ არჩევანში გელოდება — როგორ ელაპარაკები სხვებს და როგორ მართავ ბრაზს.",
      whyToday:
        "მსოფლიოს ათობით ცნობილი ანდაზა („რბილი პასუხი რისხვას აცხრობს“, „მეგობარი გაჭირვებაში იცნობა“) სწორედ ამ წიგნიდან მოდის.",
      funFact:
        "იგავებში სიბრძნე (ებრ. ხოხმა / ბერძ. სოფია) აღწერილია როგორც ცოცხალი პოეტი და მხატვარი, რომელიც სამყაროს შექმნისას ხარობდა!",
      termExplained:
        "„სოფია“ (Σοφία) — სიბრძნე; სწორედ ამ სიტყვიდან მოდის „ფილოსოფია“ (სიბრძნის სიყვარული) და „აია-სოფია“.",
    },
    en: {
      whoStory:
        "The Book of Proverbs is an ancient treasury of short, sharp wisdom about friendship, honesty, patience, and the power of words.",
      bigIdea:
        "Wisdom isn't locked inside dusty libraries — it meets you in everyday choices, how you speak, and how you treat neighbors.",
      whyToday:
        "Countless everyday sayings ('A gentle answer turns away wrath') come straight from Proverbs.",
      funFact:
        "Proverbs pictures Wisdom ('Sophia') rejoicing like a master artist alongside the creation of the cosmos!",
      termExplained:
        "'Sophia' (Greek for Wisdom) — the root of both 'philosophy' (love of wisdom) and 'Hagia Sophia'.",
    },
  },
  ecclesiastes: {
    ka: {
      whoStory:
        "ეკლესიასტე ბიბლიის ყველაზე მოულოდნელი და ფილოსოფიური წიგნია — მეფე-ბრძენის გულწრფელი ფიქრი იმაზე, თუ რა რჩება ცხოვრებაში მნიშვნელოვანი, როცა ყველაფერი მიედინება.",
      bigIdea:
        "„ყოველივეს თავისი დრო აქვს“ — ფული და დიდება კვამლივით ქრება, ამიტომ დააფასე დღევანდელი დღე, მეგობრობა, შრომა და სიყვარული.",
      whyToday:
        "ეკლესიასტემ შთააგონა ბლეზ პასკალი, შექსპირი, მერაბ მამარდაშვილი და XX საუკუნის მუსიკაც კი („Turn! Turn! Turn!“).",
      funFact:
        "სიტყვა „ამაოება“ ებრაულ ორიგინალში არის „ჰეველ“ (Hevel) — რაც პირდაპირ „ორთქლს“ ან „ამოსუნთქვას“ ნიშნავს, ანუ რაღაცას, რასაც ხელით ვერ დაიჭერ!",
      termExplained:
        "„ჰეველ“ (Hevel) — სუნთქვა, ნისლი; ცხოვრების სწრაფმავალი, მაგრამ ძვირფასი წამი.",
    },
    en: {
      whoStory:
        "Ecclesiastes is the Bible's most unexpectedly philosophical book — an honest reflection on time, mortality, and what truly lasts.",
      bigIdea:
        "'To everything there is a season' — wealth and status vanish like mist, so cherish today's joy, friendship, and honest work.",
      whyToday:
        "Inspired Pascal, Shakespeare, modern existentialism, and even famous folk songs.",
      funFact:
        "The Hebrew word translated 'vanity' is 'Hevel' — literally meaning 'vapor' or 'breath' on a cold morning!",
      termExplained:
        "'Hevel' — fleeting mist; a reminder not to chase illusions.",
    },
  },
  romans: {
    ka: {
      whoStory:
        "რომაელთა მიმართ ეპისტოლე პავლე მოციქულის ყველაზე ღრმა წერილია, რომელიც მან კორინთოდან რომის ახალგაზრდა თემს მისწერა.",
      bigIdea:
        "პავლე გულწრფელად აღიარებს შინაგან ბრძოლას: „იმ სიკეთეს კი არ ვაკეთებ, რაც მინდა, არამედ იმას, რაც არ მინდა“ — და ხსნის, რომ ადამიანს შიში კი არა, სიყვარული და პატიება ცვლის.",
      whyToday:
        "ამ წერილის ერთმა აბზაცმა 386 წელს სრულიად შეცვალა წმინდა ავგუსტინეს ცხოვრება და მთელი ევროპული ფილოსოფია.",
      funFact:
        "რომაელთა წერილი ქალმა დიაკონმა, ფებემ, ფეხითა და გემით ჩაიტანა საბერძნეთიდან რომში!",
      termExplained:
        "„მადლი“ (Charis) — უპირობო საჩუქარი, რომელსაც დამსახურება კი არა, მიღება სჭირდება.",
    },
    en: {
      whoStory:
        "Paul's Letter to the Romans is his deepest philosophical letter, written from Corinth to a diverse community in Rome.",
      bigIdea:
        "Paul candidly describes inner human conflict ('I do not do the good I want') and argues that love and grace — not fear — transform the heart.",
      whyToday:
        "A single paragraph of Romans changed St. Augustine's life in 386 AD and reshaped Western thought.",
      funFact:
        "A woman named Phoebe carried and first read this letter to the churches in Rome!",
      termExplained:
        "'Charis' (Grace) — unmerited gift and generosity.",
    },
  },
  revelation: {
    ka: {
      whoStory:
        "გამოცხადების წიგნი (აპოკალიფსი) ბიბლიის ბოლო წიგნია, რომელიც კუნძულ პატმოსზე გადასახლებულმა იოანემ პოეტური სიმბოლოებითა და ხილვებით დაწერა.",
      bigIdea:
        "სიტყვა „აპოკალიფსი“ კატასტროფას არ ნიშნავს — ის „ფარდის ახდას“ ნიშნავს: იმპერიები და უსამართლობა წარმავალია, ბოლო სიტყვა კი სინათლესა და სიცოცხლის ხეს ეკუთვნის.",
      whyToday:
        "ამ წიგნის სიმბოლოებმა მთელი მსოფლიო ხელოვნება, მუსიკა და ლიტერატურა (დიურერი, ბახი, დანტე) შექმნა.",
      funFact:
        "ბიბლია იწყება ბაღით (დაბადება) და მთავრდება ქალაქ-ბაღით (გამოცხადება), სადაც სიცოცხლის მდინარე მიედინება!",
      termExplained:
        "„Apokalypsis“ (ბერძნულად) — „გამოცხადება, ფარდის ახდა“ — და არა „ქვეყნის აღსასრული“.",
    },
    en: {
      whoStory:
        "The Book of Revelation is the Bible's final book, written in vivid poetic symbols by John while exiled on the Greek island of Patmos.",
      bigIdea:
        "'Apocalypse' doesn't mean doom — it means 'unveiling': empires and cruelty fade, and history ends in healing light.",
      whyToday:
        "Its imagery shaped Western art, music, and literature from Albrecht Dürer to Bach.",
      funFact:
        "The Bible opens in a garden (Genesis) and closes in a garden-city (Revelation) with a river of life!",
      termExplained:
        "'Apokalypsis' — Greek for 'unveiling', lifting the curtain on deeper reality.",
    },
  },
  "st-macrina": {
    ka: {
      whoStory:
        "წმინდა მაკრინე IV საუკუნის გამორჩეული ქალი მოაზროვნე იყო — ბასილი დიდისა და გრიგოლ ნოსელის უფროსი და და მათი ფილოსოფიური მასწავლებელი.",
      bigIdea:
        "მაკრინემ თავისი მამული თავისუფალ თემად აქცია, სადაც ბატონები და ყოფილი მონები თანასწორად ცხოვრობდნენ, სწავლობდნენ და გაჭირვებულებს ეხმარებოდნენ.",
      whyToday:
        "გვახსენებს, რომ ქრისტიანული ფილოსოფიის ოქროს ხანას ქალი მოაზროვნეებიც ქმნიდნენ — ხშირად კულისებში, მაგრამ გადამწყვეტი ხმით.",
      funFact:
        "გრიგოლ ნოსელმა თავის ცნობილ ფილოსოფიურ წიგნში „სულისა და აღდგომის შესახებ“ სწორედ მაკრინე დახატა სოკრატეს მსგავს ბრძენ მასწავლებლად!",
      termExplained:
        "„Didaskalos“ — ასე უწოდებდნენ ბასილი და გრიგოლი თავიანთ დას: „ჩვენი მასწავლებელი“.",
    },
    en: {
      whoStory:
        "St. Macrina (4th c.) was the brilliant elder sister and philosophical mentor of Basil the Great and Gregory of Nyssa.",
      bigIdea:
        "She transformed her family estate into a free community where former masters and enslaved people lived, studied, and cared for the poor as equals.",
      whyToday:
        "Restores the vital role of women philosophers in shaping early Christian thought.",
      funFact:
        "In his famous dialogue 'On the Soul and the Resurrection', Gregory of Nyssa casts Macrina in the role of a Christian Socrates!",
      termExplained:
        "'Didaskalos' — 'The Teacher', the title her famous brothers gave her.",
    },
  },
  "gregory-nazianzus": {
    ka: {
      whoStory:
        "გრიგოლ ღვთისმეტყველი (ნაზიანზელი) IV საუკუნის პოეტი და მოაზროვნე იყო, რომელსაც თანამედროვეები „ქრისტიან დემოსთენეს“ ეძახდნენ.",
      bigIdea:
        "მან და ბასილი დიდმა ჩამოაყალიბეს პიროვნების თავისუფლებისა და სამების ურთიერთსიყვარულის ენა — და იცავდნენ ქალთა და მამაკაცთა თანასწორ პასუხისმგებლობას.",
      whyToday:
        "მისი ცნობილი ფრაზა „რაც არ შეერთებულა, ის არც განკურნებულა“ დღემდე ადამიანური თანაგრძნობის ერთ-ერთი უძლიერესი ფორმულაა.",
      funFact:
        "ათენში სწავლისას გრიგოლი და ბასილი ისეთი განუყრელი მეგობრები იყვნენ, რომ მათი მეგობრობა საუკუნეების განმავლობაში სანიმუშოდ ითვლებოდა!",
      termExplained:
        "„ღვთისმეტყველი“ (Theologos) — საეკლესიო ისტორიაში ეს ტიტული მხოლოდ სამ ადამიანს მიენიჭა, მათ შორის გრიგოლს.",
    },
    en: {
      whoStory:
        "Gregory of Nazianzus (4th c.) was a gifted poet, orator, and lifelong friend of Basil the Great.",
      bigIdea:
        "He crafted the poetic language of the Trinity as loving communion and championed equal moral standards for women and men.",
      whyToday:
        "His maxim 'What has not been assumed has not been healed' remains a pillar of human empathy.",
      funFact:
        "While studying in Athens, Gregory and Basil's friendship became one of antiquity's most celebrated models of loyalty!",
      termExplained:
        "'Theologos' — 'The Theologian', an honor granted to only three figures in Eastern Christian history.",
    },
  },
  "chalcedon-451": {
    ka: {
      whoStory:
        "451 წელს კონსტანტინოპოლის მოპირდაპირე ნაპირზე, ქალკედონში შეიკრიბა მეოთხე მსოფლიო კრება — ისტორიის ერთ-ერთი ყველაზე მნიშვნელოვანი ფილოსოფიური ფორუმი.",
      bigIdea:
        "ქალკედონმა იპოვა ოქროს ბალანსი: ქრისტეში ღვთაებრივი და ადამიანური ბუნება შეერთებულია „შეურევნელად და განუყოფელად“ — არც ერთი არ შლის მეორეს.",
      whyToday:
        "ეს პრინციპი გვასწავლის, რომ სულიერი და მატერიალური, რწმენა და გონება, ერთობა და მრავალფეროვნება ერთმანეთს კი არ ანადგურებს, არამედ ავსებს.",
      funFact:
        "ქალკედონის ოთხი ცნობილი სიტყვა (შეურევნელად, უცვლელად, განუყოფელად, განუშორებელად) ფილოსოფიური სიზუსტის შედევრად ითვლება!",
      termExplained:
        "„შეურევნელად და განუყოფელად“ — ჰარმონია, სადაც განსხვავება ნარჩუნდება, მაგრამ ერთობა არ ირღვევა.",
    },
    en: {
      whoStory:
        "In 451 AD across the Bosphorus from Constantinople, the Fourth Ecumenical Council met at Chalcedon.",
      bigIdea:
        "Chalcedon defined a luminous balance: in Christ, the divine and human are united 'without confusion and without division'.",
      whyToday:
        "Models how unity and diversity — spirit and matter, faith and reason — can coexist without erasing each other.",
      funFact:
        "Its four Greek adverbs are still studied by philosophers as a masterpiece of conceptual precision!",
      termExplained:
        "'Chalcedonian Balance' — holding two realities together without collapsing or splitting them.",
    },
  },
  "ioane-zosime": {
    ka: {
      whoStory:
        "იოანე ზოსიმე X საუკუნის ქართველი ბერი, ჰიმნოგრაფი და წიგნის მცველი იყო, რომელიც ჯერ პალესტინაში, შემდეგ კი სინას მთის მონასტერში მოღვაწეობდა.",
      bigIdea:
        "მისმა უკვდავმა ჰიმნმა „ქებაი და დიდებაი ქართულისა ენისაი“ ქართული ენა მსოფლიო კულტურული და სულიერი ისტორიის ცენტრში დააყენა.",
      whyToday:
        "იოანე ზოსიმეს მიერ აკინძული ხელნაწერები სინას მთაზე დღემდე საქართველოს უძველესი ისტორიის ცოცხალი არქივია.",
      funFact:
        "სინას მთის უდაბნოს მშრალმა ჰავამ იოანე ზოსიმეს ხელით აკინძული 1,000-წლიანი ქართული წიგნები თითქმის უვნებლად შემოინახა!",
      termExplained:
        "„სინას ქართული კოლექცია“ — უძველესი ქართული ხელნაწერების ერთ-ერთი უმდიდრესი საცავი მსოფლიოში.",
    },
    en: {
      whoStory:
        "Ioane Zosime was a 10th-century Georgian monk, hymnographer, and bookbinder working in Palestine and at St. Catherine's Monastery on Mount Sinai.",
      bigIdea:
        "His famous hymn 'Praise and Glory of the Georgian Language' celebrated Georgian as a vessel of universal wisdom and memory.",
      whyToday:
        "The manuscripts he bound and preserved on Mount Sinai remain an irreplaceable archive of early Georgian culture.",
      funFact:
        "Sinai's dry desert air preserved books bound by Ioane Zosime's own hands for over 1,000 years!",
      termExplained:
        "'Sinai Collection' — one of the world's oldest surviving libraries of Georgian manuscripts.",
    },
  },
  "arsen-ikaltoeli": {
    ka: {
      whoStory:
        "არსენ იყალთოელი XI–XII საუკუნეების უდიდესი ქართველი მეცნიერი, დავით აღმაშენებლის თანამებრძოლი და იყალთოს აკადემიის დამაარსებელი იყო.",
      bigIdea:
        "არსენმა ქართულად თარგმნა ბიზანტიური ფილოსოფიისა და ღვთისმეტყველების უმთავრესი ენციკლოპედია („დოგმატიკონი“) და კახეთში უმაღლესი სკოლა გახსნა.",
      whyToday:
        "იყალთოსა და გელათის აკადემიები გვახსენებს, რომ XII საუკუნის საქართველო განათლებას ქვეყნის მთავარ ძალად მიიჩნევდა.",
      funFact:
        "გადმოცემით, სწორედ იყალთოს აკადემიაში სწავლობდა ახალგაზრდა შოთა რუსთაველი!",
      termExplained:
        "„დოგმატიკონი“ — არსენ იყალთოელის მიერ შედგენილი უზარმაზარი ფილოსოფიურ-თეოლოგიური კრებული.",
    },
    en: {
      whoStory:
        "Arsen of Ikalto (11th–12th c.) was a scholar, translator, adviser to King David the Builder, and founder of Georgia's Ikalto Academy.",
      bigIdea:
        "He translated major works of Byzantine philosophy and theology into Georgian ('Dogmatikon') and built an academy of sciences and arts in Kakheti.",
      whyToday:
        "Shows how 12th-century Georgia treated higher education as the true backbone of national renewal.",
      funFact:
        "Georgian tradition holds that the young poet Shota Rustaveli studied right at Ikalto Academy!",
      termExplained:
        "'Ikalto Academy' — medieval Georgian center of philosophy, rhetoric, astronomy, and winemaking.",
    },
  },
  hildegard: {
    ka: {
      whoStory:
        "ჰილდეგარდ ბინგენელი XII საუკუნის გერმანელი მონაზონი, კომპოზიტორი, ექიმი, ბოტანიკოსი და მწერალი იყო — ნამდვილი რენესანსი რენესანსამდე 300 წლით ადრე.",
      bigIdea:
        "ჰილდეგარდი ბუნების სასიცოცხლო ძალას „ვირიდიტასს“ (მწვანე სიმწიფეს) ეძახდა: ადამიანი, მუსიკა და ბუნება ერთი ცოცხალი სიმფონიაა.",
      whyToday:
        "მის მიერ 900 წლის წინ დაწერილ საგალობლებს დღესაც ასრულებენ მსოფლიოს საუკეთესო ანსამბლები.",
      funFact:
        "ჰილდეგარდმა შექმნა საკუთარი საიდუმლო ენა და ანბანი (Lingua Ignota) და დაწერა შუა საუკუნეების ერთ-ერთი პირველი სამედიცინო ენციკლოპედია!",
      termExplained:
        "„Viriditas“ — სიცოცხლის სიმწვანე, შემოქმედებითი განახლების ძალა ბუნებასა და ადამიანში.",
    },
    en: {
      whoStory:
        "Hildegard of Bingen (12th c.) was a German abbess, composer, physician, botanist, and visionary artist — a Renaissance mind 300 years early.",
      bigIdea:
        "She called nature's life-giving energy 'Viriditas' (greening power): cosmos, music, and human care form one living symphony.",
      whyToday:
        "Her haunting 900-year-old musical compositions are still recorded and performed worldwide.",
      funFact:
        "Hildegard even invented her own constructed language and alphabet ('Lingua Ignota')!",
      termExplained:
        "'Viriditas' — the lush, renewing greenness of life.",
    },
  },
  lemaitre: {
    ka: {
      whoStory:
        "ჟორჟ ლემეტრი XX საუკუნის ბელგიელი ფიზიკოსი, კოსმოლოგი და კათოლიკე მღვდელი იყო — სწორედ მან აღმოაჩინა „დიდი აფეთქების“ თეორია!",
      bigIdea:
        "1927 წელს ლემეტრმა აინშტაინის განტოლებებით დაამტკიცა, რომ სამყარო სტატიკური კი არა, გაფართოებადია და მას დასაწყისი („პირველადი ატომი“) ჰქონდა.",
      whyToday:
        "თანამედროვე კოსმოლოგიის მთავარი თეორია (Big Bang) სწორედ ლემეტრის შრომით დაიწყო.",
      funFact:
        "თავიდან აინშტაინმა ლემეტრს უთხრა: „შენი მათემატიკა სწორია, მაგრამ ფიზიკა — საშინელი“. რამდენიმე წელში კი აინშტაინი ფეხზე წამოდგა და ტაში დაუკრა: „ეს შექმნის ყველაზე ლამაზი ახსნაა!“",
      termExplained:
        "„პირველადი ატომი“ — ასე უწოდებდა ლემეტრი იმას, რასაც დღეს „დიდ აფეთქებას“ (Big Bang) ვეძახით.",
    },
    en: {
      whoStory:
        "Georges Lemaître was a 20th-century Belgian physicist, astronomer, and Catholic priest — and the original author of the Big Bang theory!",
      bigIdea:
        "In 1927, using Einstein's equations, he proved the universe is expanding from a single beginning he called the 'Primeval Atom'.",
      whyToday:
        "Modern astrophysics and our entire picture of cosmic history begin with Lemaître's insight.",
      funFact:
        "Einstein first dismissed Lemaître's idea — then a few years later stood up to applaud it as 'the most beautiful explanation of creation I have ever heard!'",
      termExplained:
        "'Primeval Atom' — Lemaître's poetic name for what we now call the Big Bang.",
    },
  },
  nietzsche: {
    ka: {
      whoStory:
        "ფრიდრიხ ნიცშე XIX საუკუნის გერმანელი ფილოსოფოსი და მწერალი იყო, რომელმაც თანამედროვე სამყაროს ყველაზე მწვავე და გულწრფელი კითხვები დაუსვა.",
      bigIdea:
        "ნიცშემ იწინასწარმეტყველა, რომ თუ ადამიანები ძველ ფასეულობებს დაკარგავენ, დადგება სიცარიელის („ნიჰილიზმის“) ეპოქა — ამიტომ ადამიანმა თავად უნდა შექმნას ცხოვრების აზრი.",
      whyToday:
        "ნიცშესა და დოსტოევსკის დიალოგი დღემდე მთავარი ფილოსოფიური კამათია: ძალა და თვითშექმნა თუ თანაგრძნობა და სიყვარული?",
      funFact:
        "ნიცშემ აღმოაჩინა დოსტოევსკი სიცოცხლის ბოლო წლებში და დაწერა: „დოსტოევსკი ერთადერთი ფსიქოლოგია, ვისგანაც რამე ვისწავლე!“",
      termExplained:
        "„ნიჰილიზმი“ — განცდა, თითქოს არაფერს აქვს აზრი; სწორედ ამ საფრთხეზე აფრთხილებდა ნიცშე XX საუკუნეს.",
    },
    en: {
      whoStory:
        "Friedrich Nietzsche was a 19th-century German philosopher and stylist who posed the sharpest challenge to modern culture and religion.",
      bigIdea:
        "He warned that losing traditional meaning would trigger an age of emptiness ('nihilism'), challenging individuals to create life-affirming values.",
      whyToday:
        "The clash between Nietzsche and Dostoevsky remains one of the defining debates of modern thought.",
      funFact:
        "When Nietzsche discovered Dostoevsky, he wrote: 'Dostoevsky is the only psychologist from whom I have anything to learn!'",
      termExplained:
        "'Nihilism' — the collapse of meaning; the crisis Nietzsche foresaw for the 20th century.",
    },
  },
  arendt: {
    ka: {
      whoStory:
        "ჰანა არენდტი XX საუკუნის უდიდესი პოლიტიკური ფილოსოფოსი იყო, რომელმაც თავად გამოიარა დევნა და მთელი ცხოვრება თავისუფლებისა და სინდისის დაცვას მიუძღვნა.",
      bigIdea:
        "არენდტმა აჩვენა, რომ ყველაზე დიდი ბოროტება ხშირად მონსტრებისგან კი არა, იმ ადამიანებისგან მოდის, ვინც „ფიქრს წყვეტს“ და ბრმად ასრულებს ბრძანებას.",
      whyToday:
        "მისი გაფრთხილება „ფიქრის უარყოფის“ საფრთხეზე დღესაც ყველაზე მნიშვნელოვანი გაკვეთილია მოქალაქეებისთვის.",
      funFact:
        "ჰანა არენდტმა თავისი სადოქტორო დისერტაცია წმინდა ავგუსტინეს სიყვარულის ფილოსოფიაზე დაწერა — და მისი მთავარი სიტყვა „ახალი დასაწყისი“ (Natality) სწორედ ავგუსტინედან აიღო!",
      termExplained:
        "„Natality“ (შობადობა) — არენდტის იმედიანი იდეა, რომ ყოველი ადამიანი სამყაროში სრულიად ახალი, კეთილი დასაწყისის ძალით მოდის.",
    },
    en: {
      whoStory:
        "Hannah Arendt was one of the 20th century's greatest political thinkers, dedicating her life to defending human freedom and moral judgment.",
      bigIdea:
        "She discovered that terrible evil often grows when ordinary people stop thinking for themselves and blindly follow orders.",
      whyToday:
        "Her call to stay awake, think critically, and protect civic space speaks urgently to every generation.",
      funFact:
        "Arendt wrote her doctoral dissertation on St. Augustine's concept of love — borrowing her signature idea of 'new beginnings' directly from him!",
      termExplained:
        "'Natality' — Arendt's hopeful principle that every human being enters the world with the power to start something genuinely new.",
    },
  },
  levinas: {
    ka: {
      whoStory:
        "ემანუელ ლევინასი XX საუკუნის ფრანგი ფილოსოფოსი იყო, რომელმაც II მსოფლიო ომის ტრაგედიის შემდეგ მთელი ფილოსოფია ერთ მარტივ გამოცდილებაზე — სხვა ადამიანთან შეხვედრაზე ააგო.",
      bigIdea:
        "როცა სხვა ადამიანს თვალებში უყურებ, მისი „სახე“ უსიტყვოდ გეუბნება: „ნუ დამაზიანებ, მე ცოცხალი პიროვნება ვარ“ — ეთიკა სწორედ აქედან იწყება.",
      whyToday:
        "ციფრული ეკრანების ეპოქაში ლევინასი გვახსენებს, რომ ნიკნეიმებისა და კომენტარების მიღმა ცოცხალი, მგრძნობიარე ადამიანები დგანან.",
      funFact:
        "ლევინასი ხშირად ციტირებდა დოსტოევსკის ფრაზას „ძმები კარამაზოვებიდან“: „თითოეული ჩვენგანი ყველას წინაშეა პასუხისმგებელი“!",
      termExplained:
        "„სხვისი სახე“ (The Face) — ცოცხალი ადამიანი, რომელსაც ვერასოდეს აქცევ უბრალო რიცხვად ან სტატისტიკად.",
    },
    en: {
      whoStory:
        "Emmanuel Levinas was a 20th-century French philosopher who rebuilt philosophy around one human experience: encountering another person.",
      bigIdea:
        "Looking into another person's face awakens immediate moral responsibility — reminding us that every person is infinitely more than a label.",
      whyToday:
        "In an age of screens and algorithms, Levinas reminds us there is a real human face behind every profile.",
      funFact:
        "Levinas loved quoting Dostoevsky: 'Each of us is responsible before all for all'!",
      termExplained:
        "'The Face of the Other' — the irreducible dignity of another living person.",
    },
  },
  baudrillard: {
    ka: {
      whoStory:
        "ჟან ბოდრიარი XX საუკუნის ფრანგი ფილოსოფოსი იყო, რომელმაც პირველმა აღწერა, როგორ ცვლის ეკრანები, რეკლამა და ვირტუალური სურათები ჩვენს რეალობას.",
      bigIdea:
        "ბოდრიარმა უწოდა „სიმულაკრი“ ისეთ ასლს, რომელსაც უკვე ნამდვილი ორიგინალი აღარ აქვს — და გაგვაფრთხილა, რომ იდეალურმა ეკრანულმა ფილტრებმა ნამდვილი ცხოვრება არ ჩაანაცვლოს.",
      whyToday:
        "სოციალური ქსელების, ფილტრებისა და Deepfake-ების ეპოქაში ბოდრიარის იდეები პირდაპირ ეხმიანება VIII საუკუნის იოანე დამასკელის კითხვას: რომელი გამოსახულება გვაახლოებს რეალობასთან და რომელი — გვაშორებს?",
      funFact:
        "ცნობილ ფილმ „მატრიცაში“ (The Matrix) ნეო სწორედ ჟან ბოდრიარის წიგნში „სიმულაკრები და სიმულაცია“ მალავს დისკებს!",
      termExplained:
        "„სიმულაკრი“ — ხელოვნური გამოსახულება, რომელიც ნამდვილ რეალობაზე უფრო „რეალურად“ გვეჩვენება.",
    },
    en: {
      whoStory:
        "Jean Baudrillard was a 20th-century French thinker who foresaw how screens, media, and virtual images reshape our sense of reality.",
      bigIdea:
        "He coined 'simulacrum' for copies detached from any real original — warning that polished virtual worlds can eclipse lived reality.",
      whyToday:
        "In the era of social-media filters and deepfakes, Baudrillard's warning echoes John of Damascus' 8th-century distinction between true icons and hollow illusions.",
      funFact:
        "In the film 'The Matrix', Neo hides his data disks inside a real copy of Baudrillard's book 'Simulacra and Simulation'!",
      termExplained:
        "'Simulacrum' — a hyper-real image that replaces the living reality it once represented.",
    },
  },
  sirach: {
    ka: {
      whoStory:
        "იესო ზირაქის ძე ძვ.წ. II საუკუნის იერუსალიმელი მასწავლებელი იყო, რომელმაც ახალგაზრდებისთვის სიბრძნის, მეგობრობისა და თავაზიანობის წიგნი დაწერა.",
      bigIdea:
        "ნამდვილი მეგობარი „ძლიერი თავშესაფარია“ — ხოლო სიბრძნე სწავლით, შრომითა და უფროსების პატივისცემით მოდის.",
      whyToday:
        "მართლმადიდებლური 77-წიგნიანი ბიბლიის ერთ-ერთი ყველაზე თბილი და პრაქტიკული წიგნია.",
      funFact:
        "ზირაქის წიგნი ებრაულად დაიწერა, მერე მისმა შვილიშვილმა ეგვიპტეში ბერძნულად თარგმნა — და 1,000 წლის მერე ქართულადაც ითარგმნა!",
      termExplained:
        "„დეიტეროკანონიკური“ — წიგნები, რომლებიც სეპტუაგინტის (77-წიგნიან) მართლმადიდებლურ კანონში შედის.",
    },
    en: {
      whoStory:
        "Ben Sira was a 2nd-century BC teacher in Jerusalem who wrote a practical guide on friendship, honesty, and everyday wisdom.",
      bigIdea:
        "A faithful friend is 'a sturdy shelter' — and wisdom grows through patience, curiosity, and kindness.",
      whyToday:
        "One of the warmest books of the 77-book Septuagint and Orthodox biblical canon.",
      funFact:
        "Written in Hebrew in Jerusalem, it was translated into Greek by the author's own grandson in Alexandria!",
      termExplained:
        "'Deuterocanonical' — ancient Jewish books preserved in the 77-book Orthodox and Catholic canon.",
    },
  },
  "maccabees-1": {
    ka: {
      whoStory:
        "მაკაბელთა პირველი წიგნი მოგვითხრობს ძვ.წ. II საუკუნის ბრძოლაზე, როცა პატარა ერმა საკუთარი კულტურის, ტაძრისა და თავისუფლების დაცვა გაბედა.",
      bigIdea:
        "თავისუფლება და სინდისი იმაზე ძვირფასია, ვიდრე იმპერიის შიში — სწორედ ამ მოვლენებმა მოამზადა ახალი აღთქმის ეპოქა.",
      whyToday:
        "გვეხმარება გავიგოთ „ხიდის ეპოქა“ — რა ხდებოდა ისტორიაში ძველ და ახალ აღთქმას შორის.",
      funFact:
        "იერუსალიმის ტაძრის გაწმენდის ეს ისტორია საფუძვლად დაედო ხანუქას დღესასწაულს, რომელიც იოანეს სახარებაშიცაა ნახსენები!",
      termExplained:
        "„მაკაბელი“ — ებრაულად „ურო“, სიმამაცისა და შეუპოვრობის მეტსახელი.",
    },
    en: {
      whoStory:
        "1 Maccabees chronicles a 2nd-century BC struggle for cultural and religious freedom against a mighty empire.",
      bigIdea:
        "Conscience and dignity are worth defending even when the odds seem impossible.",
      whyToday:
        "Bridges the crucial 400-year historical gap between the Old and New Testaments.",
      funFact:
        "The rededication of the Jerusalem Temple in 1 Maccabees is the origin of Hanukkah — also mentioned in the Gospel of John!",
      termExplained:
        "'Maccabee' — nicknamed 'The Hammer' for fearless courage.",
    },
  },
  "wisdom-solomon": {
    ka: {
      whoStory:
        "სიბრძნე სოლომონისა ალექსანდრიაში, ძვ.წ. I საუკუნეში ბერძნულად დაწერილი წიგნია, სადაც ბიბლიური რწმენა და ბერძნული ფილოსოფია პირველად საუბრობენ ერთ ენაზე.",
      bigIdea:
        "სამყარო „ზომით, რიცხვითა და წონით“ არის შექმნილი — ანუ ბუნებაში სილამაზე და მათემატიკური ჰარმონია ერთად ცხოვრობს.",
      whyToday:
        "შუა საუკუნეების ასტრონომებმა და მათემატიკოსებმა (კეპლერი, ნიუტონი) სამყაროს კანონების ძიება სწორედ ამ ფრაზით შთაგონებულებმა დაიწყეს.",
      funFact:
        "იოანეს სახარების „ლოგოსის“ წინამორბედი სწორედ სიბრძნე სოლომონისას პოეტური სახეებია!",
      termExplained:
        "„ზომა, რიცხვი და წონა“ — ძველი ფორმულა სამყაროს მათემატიკური წესრიგის შესახებ.",
    },
    en: {
      whoStory:
        "The Wisdom of Solomon was written in Greek in 1st-century BC Alexandria, where biblical faith first spoke fluently with Greek philosophy.",
      bigIdea:
        "The cosmos is arranged 'by measure, number, and weight' — uniting wonder with mathematical order.",
      whyToday:
        "Inspired early scientists like Kepler and Newton to search for nature's mathematical harmonies.",
      funFact:
        "Its poetic portraits of divine Wisdom directly paved the way for John's opening Logos hymn!",
      termExplained:
        "'Measure, Number, Weight' — ancient vision of an intelligible, orderly universe.",
    },
  },
  cicero: {
    ka: {
      whoStory:
        "მარკუს ტულიუს ციცერონი ძველი რომის უდიდესი ორატორი, იურისტი და ფილოსოფოსი იყო, რომელმაც ბერძნული ფილოსოფია ლათინურ ენაზე „აალაპარაკა“.",
      bigIdea:
        "არსებობს უნივერსალური „ბუნებითი სამართალი“ და ადამიანური სინდისი, რომელიც ყველა მეფის ბრძანებაზე მაღლა დგას.",
      whyToday:
        "ციცერონის წიგნმა „ჰორტენზიუსმა“ ახალგაზრდა წმინდა ავგუსტინე სიმართლის ძიებაზე აანთო.",
      funFact:
        "დღევანდელი სიტყვა „ჰუმანიტარული“ (Humanitas — ადამიანურობა და განათლება) სწორედ ციცერონმა დაამკვიდრა!",
      termExplained:
        "„Humanitas“ — ციცერონის იდეალი: განათლებული გონება + კეთილი, თანამგრძნობი გული.",
    },
    en: {
      whoStory:
        "Cicero was ancient Rome's greatest orator, lawyer, and philosopher, translating Greek wisdom into Latin.",
      bigIdea:
        "Above every ruler's decree stands a universal law of justice and conscience shared by all humanity.",
      whyToday:
        "Reading Cicero sparked the young St. Augustine's lifelong passion for truth.",
      funFact:
        "Our modern word 'humanities' comes straight from Cicero's ideal of 'Humanitas'!",
      termExplained:
        "'Humanitas' — the union of clear learning, civic virtue, and kindness.",
    },
  },
  philo: {
    ka: {
      whoStory:
        "ფილონ ალექსანდრიელი I საუკუნის ებრაელი ფილოსოფოსი იყო, რომელიც იესოსა და პავლე მოციქულის თანამედროვედ ეგვიპტეში ცხოვრობდა.",
      bigIdea:
        "ფილონმა პირველმა შეაკავშირა მოსეს ხუთწიგნეული და პლატონის ფილოსოფია, ხოლო ღმერთსა და სამყაროს შორის ხიდს „ლოგოსი“ უწოდა.",
      whyToday:
        "გვაჩვენებს, რომ ბიბლიასა და ფილოსოფიას შორის მეგობრობა ჯერ კიდევ I საუკუნეში დაიწყო.",
      funFact:
        "ფილონის ნაშრომები იუდაურ ტრადიციაში დაიკარგა — ისინი მსოფლიოს სწორედ ქრისტიანმა ბიბლიოთეკარებმა შემოუნახეს!",
      termExplained:
        "„ალეგორია“ — ფილონის მეთოდი, რომლითაც უძველეს ამბებში ღრმა ფილოსოფიურ აზრს პოულობდა.",
    },
    en: {
      whoStory:
        "Philo of Alexandria was a 1st-century Jewish philosopher living in Egypt at the exact same time as Jesus and Paul.",
      bigIdea:
        "He wove Moses and Plato together, calling the bridge between God and creation the 'Logos'.",
      whyToday:
        "Shows that dialogue between Scripture and philosophy began in the very first century.",
      funFact:
        "Philo's books survived for 2,000 years only because early Christian scholars treasured and copied them!",
      termExplained:
        "'Allegory' — reading ancient narratives for their deeper philosophical and spiritual layers.",
    },
  },
  plotinus: {
    ka: {
      whoStory:
        "პლოტინი III საუკუნის მოაზროვნე იყო, რომელმაც პლატონის იდეები განაახლა და შექმნა „ნეოპლატონიზმი“ — სინათლისა და სილამაზის ფილოსოფია.",
      bigIdea:
        "მთელი სამყარო ერთი დიდი წყაროდან („ერთიდან“) იღვრება ისე, როგორც მზიდან სხივები — და სილამაზე ადამიანს ამ წყაროსკენ აბრუნებს.",
      whyToday:
        "პლოტინის წიგნებმა უდიდესი გავლენა მოახდინა წმინდა ავგუსტინეზე, კაპადოკიელ მამებზე და რენესანსის ხელოვნებაზე.",
      funFact:
        "პლოტინმა დაწერა 54 ტრაქტატი, რომლებიც მისმა მოწაფემ 6 ცხრეულად („ენეადებად“) დაალაგა — რადგან 6×9 = 54!",
      termExplained:
        "„ენეადები“ (ცხრეულები) — პლოტინის მთავარი ფილოსოფიური კრებული.",
    },
    en: {
      whoStory:
        "Plotinus (3rd c.) renewed Plato's thought into Neoplatonism — a luminous philosophy of unity and beauty.",
      bigIdea:
        "All reality radiates from 'The One' like sunlight from the sun, and beauty awakens our longing to return to the source.",
      whyToday:
        "Deeply shaped St. Augustine, the Cappadocian Fathers, and Renaissance art.",
      funFact:
        "His student arranged his 54 essays into six sets of nine — called the 'Enneads' (meaning 'Nines')!",
      termExplained:
        "'The One' (To Hen) — the ultimate source of harmony and beauty.",
    },
  },
  proclus: {
    ka: {
      whoStory:
        "პროკლე დიადოხოსი V საუკუნეში ათენის პლატონის აკადემიის ბოლო დიდი ხელმძღვანელი იყო.",
      bigIdea:
        "მან მთელი ანტიკური ფილოსოფია 211 ზუსტ, გეომეტრიული თეორემასავით დალაგებულ ნაბიჯად ჩამოაყალიბა.",
      whyToday:
        "პროკლე ქართული აზროვნებისთვის განსაკუთრებულია: XII საუკუნეში იოანე პეტრიწმა გელათში სწორედ პროკლეს წიგნი თარგმნა და განმარტა!",
      funFact:
        "პეტრიწის ქართული კომენტარი პროკლეზე მსოფლიოში ყველაზე ადრეული სრული შუა საუკუნეების კომენტარია ამ წიგნზე!",
      termExplained:
        "„კავშირნი ღვთისმეტყველებითნი“ — ასე უწოდა პეტრიწმა პროკლეს მთავარ წიგნს ძველ ქართულად.",
    },
    en: {
      whoStory:
        "Proclus (5th c.) was the last great head of Plato's Academy in Athens.",
      bigIdea:
        "He distilled ancient philosophy into 211 crystal-clear, geometry-like propositions.",
      whyToday:
        "Crucial for Georgian heritage: Ioane Petritsi translated and commented on Proclus at Gelati Academy in the 12th century!",
      funFact:
        "Petritsi's Georgian commentary is the earliest complete medieval commentary on Proclus anywhere in the world!",
      termExplained:
        "'Elements of Theology' — Proclus's masterwork of 211 logical propositions.",
    },
  },
  cantor: {
    ka: {
      whoStory:
        "გეორგ კანტორი XIX საუკუნის გერმანელი მათემატიკოსი იყო, რომელმაც გაბედა ის, რისაც მანამდე ყველა მეცნიერს ეშინოდა: უსასრულობის გამოთვლა!",
      bigIdea:
        "კანტორმა დაამტკიცა, რომ არსებობს სხვადასხვა ზომის უსასრულობები — და შექმნა სიმრავლეთა თეორია, რომელზეც მთელი თანამედროვე მათემატიკა და კომპიუტერები დგას.",
      whyToday:
        "ყოველი კომპიუტერული პროგრამა და მონაცემთა ბაზა კანტორის სიმრავლეთა თეორიას იყენებს.",
      funFact:
        "კანტორმა უსასრულობის აღსანიშნავად ებრაული ანბანის პირველი ასო — ალეფი (ℵ) აირჩია!",
      termExplained:
        "„ℵ₀“ (ალეფ-ნული) — კანტორის სიმბოლო პირველი, დათვლადი უსასრულობისთვის.",
    },
    en: {
      whoStory:
        "Georg Cantor was a 19th-century mathematician who dared to study what others feared: infinity itself.",
      bigIdea:
        "He proved that some infinities are larger than others and founded Set Theory, the bedrock of modern mathematics and computing.",
      whyToday:
        "Every computer language and database relies on Cantor's Set Theory.",
      funFact:
        "Cantor named his infinite numbers using the first letter of the Hebrew alphabet — Aleph (ℵ)!",
      termExplained:
        "'Set Theory' — the mathematical language of collections, logic, and infinity.",
    },
  },
  heidegger: {
    ka: {
      whoStory:
        "მარტინ ჰაიდეგერი XX საუკუნის გერმანელი ფილოსოფოსი იყო, რომელმაც ფილოსოფიას ყველაზე მარტივი და ღრმა კითხვა დაუბრუნა: „რას ნიშნავს, რომ რაღაც არსებობს?“",
      bigIdea:
        "ადამიანი უბრალო ნივთი არ არის — ის არის არსება, რომელიც საკუთარ დროს, არჩევანს და ყოფნას აცნობიერებს.",
      whyToday:
        "ჰაიდეგერი გაფრთხილებას გვაძლევს ტექნოლოგიაზე: არ მივცეთ უფლება ტექნიკას, ბუნება და ადამიანი უბრალო „რესურსად“ აქციოს.",
      funFact:
        "ჰაიდეგერი ახალგაზრდობაში თეოლოგიას სწავლობდა და მისი მთავარი წიგნი „ყოფნა და დრო“ პავლე მოციქულისა და ავგუსტინეს ლექციებიდან გაიზარდა!",
      termExplained:
        "„Dasein“ (აქ-ყოფნა) — ჰაიდეგერის სიტყვა ადამიანზე, რომელიც სამყაროში ღია და ფხიზელია.",
    },
    en: {
      whoStory:
        "Martin Heidegger was a 20th-century German philosopher who returned to the simplest, deepest question: 'What does it mean to Be?'",
      bigIdea:
        "Humans are not objects on a shelf — we are beings who care about time, meaning, and how we live.",
      whyToday:
        "His critique of technology warns against reducing nature and people to mere 'resources'.",
      funFact:
        "Before writing 'Being and Time', Heidegger lectured extensively on St. Paul and St. Augustine!",
      termExplained:
        "'Dasein' ('Being-there') — human existence as open, aware, and situated in time.",
    },
  },
  ricoeur: {
    ka: {
      whoStory:
        "პოლ რიკიორი XX საუკუნის ფრანგი ფილოსოფოსი იყო, რომელმაც მთელი ცხოვრება ამბების, სიმბოლოებისა და პატიების აზრის კვლევას მიუძღვნა.",
      bigIdea:
        "ადამიანი საკუთარ თავს ამბების (ნარატივის) მეშვეობით იცნობს — ხოლო პატიება არის ძალა, რომელიც წარსულის ტკივილს მომავლის დაკეტვის უფლებას არ აძლევს.",
      whyToday:
        "რიკიორი გვასწავლის „მეორე გულუბრყვილობას“ — როგორ წავიკითხოთ უძველესი ტექსტები თან კრიტიკული გონებით და თან ღია გულით.",
      funFact:
        "რიკიორის ცნობილი ფრაზაა: „სიმბოლო გვაძლევს საფიქრალს“!",
      termExplained:
        "„ჰერმენევტიკა“ — ტექსტების, სიმბოლოებისა და ადამიანური ამბების ღრმა გაგების ხელოვნება.",
    },
    en: {
      whoStory:
        "Paul Ricoeur was a 20th-century French philosopher who dedicated his life to understanding stories, symbols, memory, and forgiveness.",
      bigIdea:
        "We understand who we are through the stories we tell — and forgiveness frees the future from being trapped by the past.",
      whyToday:
        "Models how to read ancient texts with both sharp critical intelligence and deep wonder.",
      funFact:
        "Ricoeur's famous motto: 'The symbol gives rise to thought!'",
      termExplained:
        "'Hermeneutics' — the art and craft of deep interpretation.",
    },
  },
  "philippians-2": {
    ka: {
      whoStory:
        "ფილიპელთა 2:6–11 ქრისტიანობის უძველესი შემონახული საგალობელია, რომელიც პავლე მოციქულმა ციხიდან დაწერილ სიხარულით სავსე წერილში ჩართო.",
      bigIdea:
        "ნამდვილი სიდიადე ძალაუფლების ჩაჭიდებაში კი არა, თავმდაბლობასა და სხვისთვის საკუთარი თავის დათმობაშია („კენოზისი“).",
      whyToday:
        "მსოფლიოში პირველი ტექსტია, რომელმაც ძალაუფლების პირამიდა ამოატრიალა: დიდია ის, ვინც სხვას ემსახურება.",
      funFact:
        "მეცნიერების აზრით, ამ ლექსს ქრისტიანები სახარებების დაწერამდეც კი გალობდნენ — სულ რაღაც 15–20 წელიწადში აღდგომიდან!",
      termExplained:
        "„კენოზისი“ (Kenosis) — სიყვარულით გამოწვეული თავმდაბლობა და ეგოიზმისგან დაცლა.",
    },
    en: {
      whoStory:
        "Philippians 2:6–11 is the earliest surviving Christian hymn, quoted by Paul inside a joyful letter written from prison.",
      bigIdea:
        "True greatness is not grasping power, but voluntary humility and self-giving love ('Kenosis').",
      whyToday:
        "Inverts the ancient pyramid of status: the greatest leader is the one who serves.",
      funFact:
        "Scholars believe early communities sang this hymn even before the four Gospels were written down!",
      termExplained:
        "'Kenosis' — self-emptying love that chooses humility over domination.",
    },
  },
  james: {
    ka: {
      whoStory:
        "იაკობის ეპისტოლე ახალი აღთქმის ყველაზე პირდაპირი და პრაქტიკული წერილია — მას ხშირად „ახალი აღთქმის იგავებს“ ეძახიან.",
      bigIdea:
        "„რწმენა საქმის გარეშე მკვდარია“ — თუ ადამიანს სცივა და შია, მხოლოდ „კარგად იყავი“-ს თქმა საკმარისი არ არის; სიყვარული ქმედებით მტკიცდება.",
      whyToday:
        "იაკობისა და პავლეს ტექსტების შედარება გვაჩვენებს, რომ სულიერი რწმენა და ყოველდღიური სიკეთე ერთი მონეტის ორი მხარეა.",
      funFact:
        "იაკობი სიტყვის ძალას გემის პატარა საჭეს ადარებს — პატარა ენას შეუძლია მთელი ხომალდის მიმართულება შეცვალოს!",
      termExplained:
        "„ცოცხალი რწმენა“ — რწმენა, რომელიც ყოველდღიურ პატიოსნებასა და თანადგომაში ჩანს.",
    },
    en: {
      whoStory:
        "The Letter of James is the New Testament's most down-to-earth, practical book — often called 'the Proverbs of the New Testament'.",
      bigIdea:
        "'Faith without action is dead' — wishing a hungry neighbor well means nothing unless you actually help them.",
      whyToday:
        "Challenges every generation to turn fine words into concrete kindness.",
      funFact:
        "James compares human speech to a tiny rudder that steers an entire massive ship!",
      termExplained:
        "'Living Faith' — conviction proven by everyday integrity and generosity.",
    },
  },
  mark: {
    ka: {
      whoStory:
        "მარკოზის სახარება ოთხი სახარებიდან ყველაზე პირველი და ყველაზე მოკლეა — ის კინოსავით სწრაფად, ენერგიულად და ცოცხალი დეტალებით იკითხება.",
      bigIdea:
        "მარკოზი ყველაზე ხშირად იყენებს სიტყვას „მაშინვე“ (Euthys) — ის გვიჩვენებს იესოს მოქმედებაში, რომელიც უშიშრად მიდის ადამიანების დასახმარებლად.",
      whyToday:
        "თუ ვინმეს სახარების წაკითხვა პირველად უნდა და მხოლოდ 1 საათი აქვს, მარკოზი საუკეთესო დასაწყისია.",
      funFact:
        "მარკოზის სახარებაში ყველაზე მეტი ცოცხალი არამეული ფრაზაა შემონახული („ტალითა კუმი!“ — „გოგონა, ადექი!“).",
      termExplained:
        "„Euthys“ (მაშინვე) — მარკოზის საყვარელი სიტყვა, რომელიც 40-ზე მეტჯერ მეორდება.",
    },
    en: {
      whoStory:
        "The Gospel of Mark is the earliest and shortest of the four Gospels — fast-paced, vivid, and cinematic.",
      bigIdea:
        "Using the word 'immediately' over 40 times, Mark portrays a life of urgent compassion and fearless action.",
      whyToday:
        "The ideal first Gospel to read in a single hour from start to finish.",
      funFact:
        "Mark preserves actual Aramaic words spoken by Jesus, like 'Talitha koum!' ('Little girl, get up!').",
      termExplained:
        "'Euthys' ('Immediately') — Mark's signature word giving his Gospel its brisk rhythm.",
    },
  },
  hebrews: {
    ka: {
      whoStory:
        "ებრაელთა მიმართ ეპისტოლე არის ახალი აღთქმის ყველაზე პოეტური ხიდი ძველ და ახალ აღთქმას შორის.",
      bigIdea:
        "ის ხსნის, როგორ გადადის ძველი აღთქმის ტაძრის სიმბოლოები, მსხვერპლი და წინასწარმეტყველებები ახალ, ცოცხალ სივრცეში.",
      whyToday:
        "აქ არის რწმენის ყველაზე ცნობილი განმარტება: „რწმენა არის იმედი იმისა, რასაც ველით“ — და იმედის „სულის ღუზა“.",
      funFact:
        "ადრექრისტიანულ კატაკომბებში ღუზის სიმბოლო სწორედ ებრაელთა 6:19-დან გაჩნდა!",
      termExplained:
        "„სულის ღუზა“ — მტკიცე იმედი ცხოვრების ქარიშხალში.",
    },
    en: {
      whoStory:
        "The Letter to the Hebrews is the New Testament's most poetic bridge between Old Testament worship and the New Covenant.",
      bigIdea:
        "It shows how ancient temple symbols and psalms blossom into a living spiritual journey.",
      whyToday:
        "Gave us the famous image of hope as 'an anchor for the soul'.",
      funFact:
        "Early Christians carved anchors in the Roman catacombs directly inspired by Hebrews 6:19!",
      termExplained:
        "'Anchor of the Soul' — steady hope amid life's storms.",
    },
  },
  "first-john": {
    ka: {
      whoStory:
        "იოანეს პირველი ეპისტოლე მარტივი, მაგრამ უსაზღვროდ ღრმა წერილია სინათლეზე, სიმართლესა და სიყვარულზე.",
      bigIdea:
        "აქ წერია ბიბლიის ყველაზე მოკლე და ყველაზე დიდი ფორმულა: „ღმერთი სიყვარულია“ — და „ვინც ძმა არ უყვარს, რომელსაც ხედავს, როგორ შეიყვარებს ღმერთს, რომელსაც ვერ ხედავს?“",
      whyToday:
        "გვახსენებს, რომ ნამდვილი სულიერება აბსტრაქტულ სიტყვებში კი არა, ადამიანების მიმართ სიკეთეში იზომება.",
      funFact:
        "ამ წერილშივეა ფრაზა „სრულყოფილი სიყვარული განდევნის შიშს“ — სიმამაცის ყველაზე ლამაზი ახსნა!",
      termExplained:
        "„Deus Caritas Est“ — ლათინურად „ღმერთი სიყვარულია“ (1 იოანე 4:8).",
    },
    en: {
      whoStory:
        "1 John is a short, luminous letter written in simple words about light, honesty, and love.",
      bigIdea:
        "Contains the Bible's most famous three words — 'God is love' — paired with a practical test: you cannot love an unseen God while hating the neighbor right beside you.",
      whyToday:
        "Measures every worldview by concrete human kindness.",
      funFact:
        "Also coined the beloved line: 'Perfect love drives out fear!'",
      termExplained:
        "'Deus Caritas Est' — 'God is love' (1 John 4:8).",
    },
  },
  "leviticus-jubilee": {
    ka: {
      whoStory:
        "ლევიტელთა 25-ე თავი აღწერს ძველი სამყაროს ყველაზე გაბედულ სოციალურ იდეას — „იუბილეს წელს“, რომელიც ყოველ 50 წელიწადში ერთხელ დგებოდა.",
      bigIdea:
        "ყოველ 50-ე წელს ყველა ვალი პატიობდა, მიწა მფლობელებს უბრუნდებოდა, მონები თავისუფლდებოდნენ და თვით მიწასაც ასვენებდნენ, რომ სიღარიბე სამუდამო არ გამხდარიყო.",
      whyToday:
        "ამ ტექსტშივეა ფრაზა „გიყვარდეს მოყვასი შენი, ვითარცა თავი შენი“ — საიდანაც ადამიანის უფლებებისა და სოციალური სამართლიანობის იდეა იწყება.",
      funFact:
        "ფილადელფიის ცნობილ „თავისუფლების ზარზე“ (Liberty Bell) ზუსტად ლევიტელთა 25:10-ის სიტყვებია ამოკვეთილი: „გამოაცხადეთ თავისუფლება მთელ ქვეყანაში!“",
      termExplained:
        "„იუბილე“ (ებრ. Yovel — საყვირი) — ახალი დასაწყისისა და თავისუფლების წელი.",
    },
    en: {
      whoStory:
        "Leviticus 25 introduced antiquity's boldest social reset — the Year of Jubilee, celebrated every 50 years.",
      bigIdea:
        "Every fiftieth year debts were canceled, land restored, captives freed, and even the soil given rest so poverty could never become permanent.",
      whyToday:
        "Leviticus also gave the world 'Love your neighbor as yourself' — a cornerstone of social ethics.",
      funFact:
        "America's famous Liberty Bell in Philadelphia is literally inscribed with Leviticus 25:10: 'Proclaim liberty throughout all the land!'",
      termExplained:
        "'Jubilee' (Hebrew 'Yovel', ram's horn) — a trumpet blast announcing freedom and fresh starts.",
    },
  },
  deuteronomy: {
    ka: {
      whoStory:
        "მეორე რჯული მოსეს გამოსამშვიდობებელი სიტყვაა — წიგნი იმაზე, როგორ უნდა აშენდეს სამართლიანი საზოგადოება, სადაც მეხსიერება და მადლიერება ცოცხლობს.",
      bigIdea:
        "„არა მხოლოდ პურით ცოცხლობს ადამიანი“ — ცხოვრებას მარტო ნივთები არ ყოფნის; მას სჭირდება აზრი, სამართლიანობა და სიყვარული.",
      whyToday:
        "უცხოელზე, ობოლსა და ღარიბზე ზრუნვა აქ კანონის ცენტრშია დაყენებული.",
      funFact:
        "იესომ უდაბნოში გამოცდისას სამივეჯერ სწორედ მეორე რჯულის წიგნიდან უპასუხა!",
      termExplained:
        "„შემა“ (Shema — „ისმინე!“) — ძველი აღთქმის უმთავრესი ლოცვა სიყვარულისა და ყურადღების შესახებ.",
    },
    en: {
      whoStory:
        "Deuteronomy is Moses' farewell speech — a vision of a just community grounded in memory, gratitude, and care for strangers.",
      bigIdea:
        "'Humans do not live on bread alone' — life needs meaning, justice, and wholehearted love.",
      whyToday:
        "Places protecting the orphan, widow, and foreigner at the very heart of fair law.",
      funFact:
        "All three of Jesus' replies during the wilderness temptation quote directly from Deuteronomy!",
      termExplained:
        "'Shema' ('Listen!') — Israel's central prayer of love and attentiveness.",
    },
  },
  "song-of-songs": {
    ka: {
      whoStory:
        "ქებათა ქება ძველი აღთქმის ყველაზე პოეტური წიგნია — გაზაფხულის, ბაღების, სურნელისა და უსაზღვრო სიყვარულის სიმღერა.",
      bigIdea:
        "„ძლიერია სიყვარული, როგორც სიკვდილი“ — წმინდა მამები (გრიგოლ ნოსელი, ორიგენე) ამ პოემაში ხედავდნენ სულისა და ღვთის უსასრულო შეხვედრას.",
      whyToday:
        "გვახსენებს, რომ ბიბლია სილამაზის, პოეზიისა და ადამიანური სიყვარულის დღესასწაულია.",
      funFact:
        "ეს ბიბლიის ერთადერთი წიგნია, სადაც სიტყვა „ღმერთი“ პირდაპირ თითქმის არ წერია, მაგრამ სიყვარული მთავარ სასწაულადაა გამოცხადებული!",
      termExplained:
        "„ეპექტასისი“ — გრიგოლ ნოსელის იდეა (ქებათა ქებიდან), რომ სიყვარულსა და შემეცნებას ზღვარი არასოდეს აქვს.",
    },
    en: {
      whoStory:
        "The Song of Songs is the Bible's most lyrical love poem — overflowing with gardens, spring rain, music, and devotion.",
      bigIdea:
        "'Love is strong as death' — early thinkers like Gregory of Nyssa read it as the soul's endless, joyful journey toward the Beloved.",
      whyToday:
        "Celebrates poetry, beauty, and faithful human love without apology.",
      funFact:
        "Inspired Gregory of Nyssa's thrilling idea of 'Epektasis' — eternal growth in love and wonder!",
      termExplained:
        "'Song of Songs' — Hebrew superlative meaning 'The Greatest Song of All'.",
    },
  },
  amos: {
    ka: {
      whoStory:
        "ამოსი უბრალო მწყემსი და ლეღვის მომვლელი იყო ძვ.წ. VIII საუკუნეში, რომელმაც გაბედა მდიდარი სამეფოს კარზე მისვლა და უსამართლობის მხილება.",
      bigIdea:
        "„იდინოს სამართლიანობამ წყალივით და სიმართლემ — დაუშრეტელ მდინარესავით“ — რიტუალი და სიმღერა ფუჭია, თუ ადამიანებს ჩაგრავ.",
      whyToday:
        "მარტინ ლუთერ კინგმა თავის ისტორიულ სიტყვაში „მე მაქვს ოცნება“ ზუსტად ამოსის ეს ფრაზა გაიმეორა!",
      funFact:
        "ამოსი თავს წინასწარმეტყველთა კლუბის წევრად არც კი თვლიდა — „მე მხოლოდ მწყემსი ვიყავი, მაგრამ უსამართლობაზე ვერ გავჩუმდი!“",
      termExplained:
        "„მიშპატ“ (Mishpat) — აქტიური სამართლიანობა, რომელიც სუსტს მხარში უდგება.",
    },
    en: {
      whoStory:
        "Amos was a humble shepherd and fig-farmer in the 8th century BC who walked into royal courts to speak truth to power.",
      bigIdea:
        "'Let justice roll down like waters, and righteousness like an ever-flowing stream' — worship means nothing while the poor are crushed.",
      whyToday:
        "Martin Luther King Jr. quoted Amos's exact words in his historic 'I Have a Dream' speech!",
      funFact:
        "Amos insisted he wasn't a professional prophet at all — just a shepherd who refused to stay silent!",
      termExplained:
        "'Mishpat' — Hebrew for active, restorative justice.",
    },
  },
  jeremiah: {
    ka: {
      whoStory:
        "იერემია იერუსალიმის ყველაზე ემოციური და მამაცი წინასწარმეტყველი იყო, რომელსაც რთული სიმართლის თქმის გამო ბევრი ეწინააღმდეგებოდა.",
      bigIdea:
        "იერემიამ იწინასწარმეტყველა „ახალი აღთქმა“, რომელიც ქვის ფილებზე კი არა, პირდაპირ ადამიანის გულში ჩაიწერება.",
      whyToday:
        "გვასწავლის, რომ სიმართლის ერთგულება მაშინაც ღირს, როცა ყველა სხვა მხარეს მიდის.",
      funFact:
        "სახელწოდება „ახალი აღთქმა“ (New Testament) სწორედ იერემიას 31-ე თავიდან მოდის!",
      termExplained:
        "„ახალი აღთქმა“ — კანონი, რომელიც გარედან იძულებით კი არა, შინაგანი გულით იცხოვრება.",
    },
    en: {
      whoStory:
        "Jeremiah was Jerusalem's most tender yet fearless prophet, speaking honest warnings when few wanted to hear.",
      bigIdea:
        "He envisioned a 'New Covenant' written not on stone tablets, but directly on the human heart.",
      whyToday:
        "Models moral courage and honesty even when standing alone.",
      funFact:
        "The very name 'New Testament' (New Covenant) comes directly from Jeremiah chapter 31!",
      termExplained:
        "'New Covenant' — inner transformation of the heart rather than external compulsion.",
    },
  },
  ezekiel: {
    ka: {
      whoStory:
        "ეზეკიელი ბაბილონში გადასახლებული პოეტი-წინასწარმეტყველი იყო, რომელმაც სამშობლოსგან შორს მყოფ ადამიანებს იმედი დაუბრუნა.",
      bigIdea:
        "ეზეკიელის ცნობილ ხილვაში („გამხმარი ძვლების ველი“) ქარი და სუნთქვა სიცოცხლეს უბრუნებს იმას, რაც ყველას დაკარგული ეგონა.",
      whyToday:
        "გვახსენებს, რომ ყველაზე მძიმე კრიზისის შემდეგაც შესაძლებელია განახლება და „ქვის გულის“ შეცვლა „ცოცხალი გულით“.",
      funFact:
        "ეზეკიელის ოთხი ცოცხალი არსების ხილვა (ლომი, ხარი, არწივი, ანგელოზი) გახდა ოთხი მახარებლის (მათე, მარკოზი, ლუკა, იოანე) სიმბოლო ყველა ტაძარში!",
      termExplained:
        "„ტეტრამორფი“ — ოთხი ფრთოსანი სიმბოლო ეზეკიელიდან, რომლებსაც გელათისა და სვეტიცხოვლის ფრესკებზეც ნახავთ.",
    },
    en: {
      whoStory:
        "Ezekiel was a visionary prophet in Babylonian exile who brought hope to a displaced community.",
      bigIdea:
        "His unforgettable Valley of Dry Bones vision promises that fresh breath can revive what seems completely lost.",
      whyToday:
        "Speaks of renewal — replacing a 'heart of stone' with a living, compassionate heart.",
      funFact:
        "Ezekiel's four winged creatures (lion, ox, eagle, human) became the universal emblems of the four Gospel writers!",
      termExplained:
        "'Tetramorph' — the four symbolic figures bridging Ezekiel, Revelation, and cathedral art.",
    },
  },
  daniel: {
    ka: {
      whoStory:
        "დანიელი ახალგაზრდა ბრძენი იყო ბაბილონის სამეფო კარზე, რომელმაც სიზმრების ახსნით, პატიოსნებითა და სიმამაცით მთელი იმპერია გააოცა.",
      bigIdea:
        "ამქვეყნიური იმპერიები ჩნდებიან და ქრებიან, მაგრამ სიბრძნე, სინდისი და სიმართლე ყველა ტირანიაზე ძლიერია.",
      whyToday:
        "დანიელის წიგნში პირველად ჩნდება სახელი „ძე კაცისა“ — სახელი, რომლითაც იესო საკუთარ თავს ყველაზე ხშირად მოიხსენიებდა.",
      funFact:
        "დანიელის ამბავი ლომების ხაროში მსოფლიო ხელოვნებისა და ბავშვთა წიგნების ერთ-ერთი უძველესი სიმბოლოა სიმამაცეზე!",
      termExplained:
        "„ძე კაცისა“ — დანიელის ხილვიდან მომავალი სახე ადამიანური და სამართლიანი სამეფოსი.",
    },
    en: {
      whoStory:
        "Daniel was a courageous young scholar in Babylon who stayed faithful to his conscience in the heart of empire.",
      bigIdea:
        "Earthly empires rise and crumble, but wisdom, integrity, and human dignity outlast every tyrant.",
      whyToday:
        "Introduced the title 'Son of Man' — the very name Jesus chose most often for himself.",
      funFact:
        "Daniel in the lions' den became one of antiquity's favorite symbols of fearless calm!",
      termExplained:
        "'Son of Man' — Daniel's vision of a humane kingdom replacing beastly empires.",
    },
  },
  jonah: {
    ka: {
      whoStory:
        "იონას წიგნი ბიბლიის ყველაზე მოკლე და ყველაზე საოცარი ირონიით სავსე ამბავია წინასწარმეტყველზე, რომელიც დავალებისგან გემით გაიქცა და გიგანტურმა ვეშაპმა გადაყლაპა!",
      bigIdea:
        "იონას ეგონა, რომ სიკეთე და პატიება მხოლოდ „მისიანებს“ ეკუთვნოდა — წიგნი კი სიცილით და სითბოთი ასწავლის, რომ თანაგრძნობა ყველა ადამიანს (და თვით ცხოველებსაც!) ეკუთვნის.",
      whyToday:
        "უძველესი ამბავია იმაზე, როგორ უნდა გადალახო სიძულვილი და მტრის მიმართაც კი ადამიანურობა შეინარჩუნო.",
      funFact:
        "იონას წიგნი სულ 4 პატარა თავია და მთავრდება კითხვის ნიშნით — რომ პასუხი თავად მკითხველმა გასცეს!",
      termExplained:
        "„ნინევე“ — უძველესი დიდი ქალაქი, რომელიც იონას ამბავში პატიების სიმბოლოდ იქცა.",
    },
    en: {
      whoStory:
        "Jonah is the Bible's shortest, wittiest story — about a reluctant prophet who ran away by ship and got swallowed by a great fish!",
      bigIdea:
        "Jonah wanted mercy only for his own tribe, and the story gently laughs at narrow-mindedness, showing compassion belongs to everyone.",
      whyToday:
        "A timeless lesson in overcoming prejudice and wishing well even to rivals.",
      funFact:
        "The entire book is only 4 tiny chapters and ends with an open question for the reader to answer!",
      termExplained:
        "'Nineveh' — the rival city whose forgiveness becomes the surprise punchline of Jonah.",
    },
  },
  malachi: {
    ka: {
      whoStory:
        "მალაქია ძველი აღთქმის უკანასკნელი წინასწარმეტყველია — ხმა, რომელიც ძველ აღთქმას ასრულებს და ახალი ეპოქის კარს აღებს.",
      bigIdea:
        "„განა ერთი მამა არ გვყავს ყველას?“ — წიგნი მოუწოდებს თაობებს, შეურიგდნენ ერთმანეთს („მამების გული შვილებისკენ, შვილებისა — მამებისკენ“).",
      whyToday:
        "თაობათა შორის ხიდისა და პატიოსანი ურთიერთობის მარადიული მოწოდებაა.",
      funFact:
        "სახელი „მალაქია“ ებრაულად პირდაპირ ნიშნავს „ჩემი მაცნე“!",
      termExplained:
        "„მალაქი“ — მაცნე; წიგნი, რომელიც ძველი აღთქმის ფინალურ აკორდს ქმნის.",
    },
    en: {
      whoStory:
        "Malachi is the final prophetic voice of the Old Testament, standing at the threshold of a new era.",
      bigIdea:
        "'Have we not all one Father?' — closing with a plea to heal the rift between parents and children.",
      whyToday:
        "A timeless call for honesty and reconciliation across generations.",
      funFact:
        "The Hebrew name 'Malachi' literally means 'My Messenger'!",
      termExplained:
        "'Messenger' — the bridging motif connecting the close of the Old Testament to the Gospels.",
    },
  },
  "justin-martyr": {
    ka: {
      whoStory:
        "იუსტინე ფილოსოფოსი II საუკუნის მოაზროვნე იყო, რომელმაც გაქრისტიანების შემდეგაც არ გაიხადა ფილოსოფოსის მოსასხამი და რომში სკოლა გახსნა.",
      bigIdea:
        "იუსტინემ მოიგონა ბრწყინვალე იდეა „თესლოვანი ლოგოსის“ (Logos Spermatikos) შესახებ: ყველა სიმართლე, რაც სოკრატემ, პლატონმა თუ პოეტებმა თქვეს, ერთი და იმავე სინათლის ნაპერწკალია!",
      whyToday:
        "საუკეთესო ხიდია რწმენასა და მეცნიერება/ფილოსოფიას შორის: სიმართლე სადაც არ უნდა იპოვო, ის ყველას საერთო საგანძურია.",
      funFact:
        "იუსტინემ თავისი წიგნები პირდაპირ რომის იმპერატორ ფილოსოფოსს, მარკუს ავრელიუსს მისწერა!",
      termExplained:
        "„Logos Spermatikos“ — სიმართლის თესლი, რომელიც ყველა კულტურასა და ადამიანშია გაბნეული.",
    },
    en: {
      whoStory:
        "Justin Martyr (2nd c.) kept wearing his philosopher's cloak after becoming a Christian and opened an open school of philosophy in Rome.",
      bigIdea:
        "He coined 'Logos Spermatikos' ('Seed of the Word'): every truth discovered by Socrates, Plato, or any culture is a spark of the same universal Light.",
      whyToday:
        "One of history's most generous bridges between faith, philosophy, and world cultures.",
      funFact:
        "Justin addressed his open letters directly to the Roman philosopher-emperor Marcus Aurelius!",
      termExplained:
        "'Logos Spermatikos' — seeds of truth scattered across all human wisdom.",
    },
  },
  irenaeus: {
    ka: {
      whoStory:
        "ირინეოს ლიონელი II საუკუნის მოაზროვნე იყო, რომელმაც სამყაროსა და ადამიანის სხეულის სილამაზე დაიცვა იმ დროს, როცა ზოგიერთი სექტა მატერიას ბოროტებად აცხადებდა.",
      bigIdea:
        "მისმა უკვდავმა ფრაზამ შეცვალა აზროვნება: „ღვთის დიდება არის ცოცხალი, სრულად გახსნილი ადამიანი!“",
      whyToday:
        "გვახსენებს, რომ ადამიანის სიხარული, შემოქმედება და სრულფასოვანი ცხოვრება სულიერებას კი არ ეწინააღმდეგება, არამედ მისი ნაყოფია.",
      funFact:
        "ირინეოსმა პირველმა ახსნა, რატომ გვაქვს ზუსტად 4 სახარება — როგორც ქვეყნიერების 4 მხარე და 4 ქარი!",
      termExplained:
        "„Gloria Dei vivens homo“ — „ღვთის დიდება ცოცხალი ადამიანია“.",
    },
    en: {
      whoStory:
        "Irenaeus of Lyon (2nd c.) defended the goodness of the physical world and human life against pessimistic sects.",
      bigIdea:
        "His unforgettable motto rings across centuries: 'The glory of God is a human being fully alive!'",
      whyToday:
        "Affirms that creativity, embodiment, and joy belong at the heart of a meaningful life.",
      funFact:
        "Irenaeus was the first thinker to celebrate the four Gospels together as a balanced fourfold symphony!",
      termExplained:
        "'Recapitulation' — the idea that all of human history is gathered up and healed.",
    },
  },
  "clement-alexandria": {
    ka: {
      whoStory:
        "კლიმენტი ალექსანდრიელი II–III საუკუნეების ბრწყინვალე მასწავლებელი იყო, რომელიც ეგვიპტის უდიდეს საუნივერსიტეტო ქალაქში, ალექსანდრიაში ასწავლიდა.",
      bigIdea:
        "ტერტულიანესგან განსხვავებით, კლიმენტი ამბობდა: „ფილოსოფია, მუსიკა და მეცნიერება რწმენის მტერი კი არა, მისი საუკეთესო მასწავლებელია!“",
      whyToday:
        "სწორედ კლიმენტის გახსნილმა მიდგომამ შექმნა საუნივერსიტეტო განათლებისა და დიალოგის ტრადიცია.",
      funFact:
        "კლიმენტის წიგნებში 300-ზე მეტი ძველი ბერძენი პოეტისა და ფილოსოფოსის ციტატაა გადარჩენილი, რომელთა ნაწილი სხვაგან აღარ შემორჩა!",
      termExplained:
        "„სტრომატა“ („ხალიჩები“) — კლიმენტის წიგნი, სადაც ბიბლია, პლატონი და ჰომეროსი ერთ ფერად ხალიჩად არის მოქსოვილი.",
    },
    en: {
      whoStory:
        "Clement of Alexandria (2nd–3rd c.) taught in the great library city of Alexandria, welcoming philosophy, poetry, and science.",
      bigIdea:
        "Against anti-intellectualism, Clement argued that Greek philosophy is a friend and stepping stone toward truth.",
      whyToday:
        "Inspired the open-minded tradition of Christian humanism and universities.",
      funFact:
        "Clement quoted over 300 ancient Greek poets and thinkers — preserving lines that would otherwise be lost forever!",
      termExplained:
        "'Stromata' ('Patchwork Tapestries') — Clement's vibrant weave of Scripture and classical literature.",
    },
  },
  origen: {
    ka: {
      whoStory:
        "ორიგენე ალექსანდრიელი III საუკუნის უდიდესი ბიბლიის მკვლევარი და მთარგმნელი იყო — კაცი, რომელმაც თანამედროვე ტექსტოლოგია გამოიგონა.",
      bigIdea:
        "მან შექმნა „ჰექსაპლა“ — 6 პარალელურ სვეტად დალაგებული ბიბლია (ებრაული + 5 ბერძნული თარგმანი), რათა ყოველი სიტყვა ზუსტად შეედარებინა.",
      whyToday:
        "ჩვენი ატლასის „თარგმანების შედარების“ (Diff) ინსტრუმენტი ორიგენეს 1,800 წლის წინანდელი იდეის ციფრული გაგრძელებაა!",
      funFact:
        "ორიგენეს მეტსახელი იყო „ადამანტიოსი“ — „ალმასის ადამიანი“, მისი დაუღალავი შრომისმოყვარეობის გამო!",
      termExplained:
        "„ჰექსაპლა“ (ექვსსვეტიანი) — ისტორიაში პირველი პარალელური ბიბლიური გამოცემა.",
    },
    en: {
      whoStory:
        "Origen of Alexandria (3rd c.) was antiquity's greatest biblical scholar and the pioneer of comparative textual study.",
      bigIdea:
        "He compiled the 'Hexapla' — placing the Hebrew text and five Greek translations side by side in six columns to compare every nuance.",
      whyToday:
        "Our Atlas's side-by-side Translation Diff is a digital descendant of Origen's 1,800-year-old method!",
      funFact:
        "His nickname was 'Adamantius' — 'Man of Diamond' — for his tireless curiosity!",
      termExplained:
        "'Hexapla' ('Sixfold') — the world's first parallel-column critical edition of Scripture.",
    },
  },
  athanasius: {
    ka: {
      whoStory:
        "ათანასე ალექსანდრიელი IV საუკუნის შეუპოვარი მოაზროვნე იყო, რომელიც 5-ჯერ გადაასახლეს იმპერატორებმა, მაგრამ სიმართლეზე უარი არ თქვა.",
      bigIdea:
        "მან დაწერა „წმინდა ანტონის ცხოვრება“ (რომელმაც წმ. ავგუსტინე შეცვალა) და გააჟღერა თეოზისის იდეა: ადამიანი მოწოდებულია უსასრულო სულიერი ზრდისკენ.",
      whyToday:
        "მის საპატივცემულოდ გაჩნდა ცნობილი გამოთქმა „Athanasius contra mundum“ — „ათანასე მთელი მსოფლიოს წინააღმდეგ“, როცა ერთი ადამიანი სიმართლის მხარეს დგას.",
      funFact:
        "367 წელს სწორედ ათანასეს სააღდგომო წერილში გამოჩნდა პირველად ახალი აღთქმის 27 წიგნის დღევანდელი სრული სია!",
      termExplained:
        "„Athanasius contra mundum“ — სიმბოლო სიმამაცისა, როცა პრინციპს უმრავლესობის ზეწოლის გამო არ ღალატობ.",
    },
    en: {
      whoStory:
        "Athanasius of Alexandria (4th c.) was exiled five times by emperors yet never bent his conscience.",
      bigIdea:
        "He wrote 'The Life of St. Antony' (which inspired St. Augustine) and articulated humanity's calling to boundless spiritual growth.",
      whyToday:
        "Gave the world the phrase 'Athanasius contra mundum' ('Athanasius against the world') for standing firm on principle.",
      funFact:
        "In 367 AD, Athanasius's Easter letter listed the exact 27 books of the New Testament for the very first time in history!",
      termExplained:
        "'Contra Mundum' — quiet courage to stand for truth even when outnumbered.",
    },
  },
  "ephrem-mtsire": {
    ka: {
      whoStory:
        "ეფრემ მცირე XI საუკუნის ბრწყინვალე ქართველი ფილოლოგი და მთარგმნელი იყო, რომელიც ანტიოქიის მახლობლად, შავ მთაზე მოღვაწეობდა.",
      bigIdea:
        "ეფრემმა ქართულ ენაში შემოიტანა აკადემიური სიზუსტე — სქოლიოები, კომენტარები და ფილოსოფიური ტერმინების ზუსტი თარგმნა, რამაც გელათის აკადემიას გზა გაუხსნა.",
      whyToday:
        "მისი თარგმანების წყალობით XII საუკუნის ქართველ მკითხველებს შეეძლოთ ბასილი დიდი, იოანე დამასკელი და დიონისე არეოპაგელი მშობლიურ ენაზე ეკითხათ.",
      funFact:
        "ეფრემ მცირე პირველი ქართველი მთარგმნელი იყო, ვინც წიგნებს თანამედროვე სამეცნიერო სქოლიოები და წყაროების მითითება დაურთო!",
      termExplained:
        "„შავი მთის სკოლა“ — XI საუკუნის ქართული სამეცნიერო-მთარგმნელობითი კერა ანტიოქიასთან.",
    },
    en: {
      whoStory:
        "Ephrem Mtsire (11th c.) was a pioneering Georgian philologist and translator working at the Black Mountain monasteries near Antioch.",
      bigIdea:
        "He introduced scholarly rigor to Georgian letters — critical footnotes, marginal commentaries, and exact philosophical translation — paving the way for Gelati Academy.",
      whyToday:
        "Made Basil the Great, John of Damascus, and Pseudo-Dionysius accessible in classical Georgian.",
      funFact:
        "Ephrem was the first Georgian scholar to attach modern-style critical footnotes and source citations to his translations!",
      termExplained:
        "'Black Mountain School' — the 11th-century Georgian translation bridge between Byzantium and Gelati.",
    },
  },
  "peter-iberian": {
    ka: {
      whoStory:
        "პეტრე იბერი V საუკუნის ქართველი უფლისწული იყო, რომელიც კონსტანტინოპოლის სამეფო კარზე იზრდებოდა, მაგრამ ფუფუნება დატოვა და იერუსალიმში უძველესი ქართული მონასტერი დააარსა.",
      bigIdea:
        "პეტრე იბერმა ჯერ კიდევ 430 წელს წმინდა მიწაზე ქართული განათლებისა და სტუმართმოყვარეობის კერა შექმნა — და ბევრი მეცნიერის აზრით, სწორედ ის დგას დიონისე არეოპაგელის მსოფლიოში ცნობილი წიგნების უკან.",
      whyToday:
        "გვახსენებს, რომ ქართული კულტურა V საუკუნიდანვე მსოფლიო ცივილიზაციის გულში — იერუსალიმში — ცოცხლობდა.",
      funFact:
        "1952 წელს არქეოლოგებმა იერუსალიმთან იპოვეს პეტრე იბერის მონასტრის 430 წლის იატაკის მოზაიკა — ყველაზე ძველი დათარიღებული ქართული ასომთავრული წარწერა მსოფლიოში!",
      termExplained:
        "„ბირ ელ-ყუტი“ — პეტრე იბერის მონასტერი იერუსალიმთან, სადაც უძველესი ქართული წარწერა აღმოაჩინეს.",
    },
    en: {
      whoStory:
        "Peter the Iberian was a 5th-century Georgian royal prince raised in Constantinople who gave up luxury to found Georgia's oldest monastery near Jerusalem.",
      bigIdea:
        "In 430 AD he built a thriving Georgian center of hospitality and philosophy in the Holy Land — and many scholars link him to the globally influential Areopagite writings.",
      whyToday:
        "Shows Georgia's presence at the very heart of world civilization from the 5th century onward.",
      funFact:
        "In 1952, archaeologists uncovered his monastery's 430 AD floor mosaic — the oldest dated Georgian inscription ever found!",
      termExplained:
        "'Bir el-Qutt' — Peter the Iberian's monastery near Jerusalem.",
    },
  },
  "sulkhan-saba": {
    ka: {
      whoStory:
        "სულხან-საბა ორბელიანი XVII–XVIII საუკუნეების უდიდესი ქართველი მწერალი, ბერი და დიპლომატი იყო, რომელმაც მომავალი მეფის აღსაზრდელად ცნობილი „სიბრძნე სიცრუისა“ დაწერა.",
      bigIdea:
        "სულხან-საბას იგავები ბავშვებსაც და უფროსებსაც სიცილითა და ჭკუით ასწავლის სიმართლეს, მეგობრობასა და ადამიანობას — ხოლო მისი „სიტყვის კონა“ პირველი ქართული ლექსიკონია.",
      whyToday:
        "1714 წელს მან პარიზში ლუი XIV-სთან და რომში პაპთან იმოგზაურა — ეს იყო საქართველოს ევროპული გზის ერთ-ერთი ყველაზე გაბედული ნაბიჯი.",
      funFact:
        "სულხან-საბამ თავის ლექსიკონზე 30 წელზე მეტხანს იმუშავა და ათასობით მივიწყებული ქართული სიტყვა გადაარჩინა!",
      termExplained:
        "„სიტყვის კონა“ — სულხან-საბას პირველი ქართული განმარტებითი ლექსიკონი.",
    },
    en: {
      whoStory:
        "Sulkhan-Saba Orbeliani (1658–1725) was a Georgian writer, monk, lexicographer, and diplomat who wrote 'A Book of Wisdom and Lies' to educate a young prince.",
      bigIdea:
        "Through playful fables he taught honesty, friendship, and wisdom — while compiling Georgia's very first explanatory dictionary.",
      whyToday:
        "His 1714 diplomatic journey to Paris and Rome stands as a landmark of Georgia's European horizon.",
      funFact:
        "He spent over 30 years gathering thousands of endangered Georgian words into his 'Bouquet of Words'!",
      termExplained:
        "'Sitkvis Kona' ('Bouquet of Words') — the first Georgian dictionary.",
    },
  },
  "ilia-chavchavadze": {
    ka: {
      whoStory:
        "ილია ჭავჭავაძე XIX საუკუნის უდიდესი ქართველი მოაზროვნე და მწერალი იყო, რომელმაც სკოლების, გაზეთების, ბანკისა და თეატრის შექმნით თანამედროვე საქართველოს საფუძველი ჩაუყარა.",
      bigIdea:
        "„მოძრაობა და მარტო მოძრაობა არის ქვეყნის ღონისა და სიცოცხლის მიმცემი“ — ილია გვასწავლის, რომ სამშობლოს სიყვარული სადღეგრძელო კი არა, ყოველდღიური შრომა და სიმართლის თქმაა.",
      whyToday:
        "ილიას სამი საყრდენი („მამული, ენა, სარწმუნოება“) და „წერა-კითხვის გამავრცელებელი საზოგადოება“ დღესაც თავისუფალი საზოგადოების მოდელია.",
      funFact:
        "ილიას დაფუძნებულმა „წერა-კითხვის გამავრცელებელმა საზოგადოებამ“ საქართველოში პირველი საჯარო ბიბლიოთეკები და სკოლები გახსნა!",
      termExplained:
        "„ივერია“ — ილია ჭავჭავაძის გაზეთი, რომელმაც თანამედროვე ქართული საზოგადოებრივი აზრი შექმნა.",
    },
    en: {
      whoStory:
        "Ilia Chavchavadze (1837–1907) was the architect of modern Georgian civic life — founding schools, newspapers, libraries, and theater.",
      bigIdea:
        "Love of country isn't empty boasting; it is daily honesty, public education, and standing up for human dignity.",
      whyToday:
        "His Society for the Spreading of Literacy remains a shining model of citizen-led education.",
      funFact:
        "Ilia's literacy society opened Georgia's earliest modern public libraries and village schools!",
      termExplained:
        "'Iveria' — the iconic newspaper Ilia edited for decades to awaken civic thought.",
    },
  },
  "grigol-peradze": {
    ka: {
      whoStory:
        "წმინდა გრიგოლ ფერაძე XX საუკუნის გამორჩეული ქართველი მეცნიერი, ვარშავის უნივერსიტეტის პროფესორი და 16 ენის მცოდნე იყო, რომელმაც ევროპისა და პალესტინის არქივებში დაკარგული უძველესი ქართული ხელნაწერები იპოვა.",
      bigIdea:
        "1942 წელს აუშვიცის ბანაკში, როცა მრავალშვილიან ებრაელ მამას სიკვდილით დასჯა მიუსაჯეს, გრიგოლ ფერაძე წინ გამოვიდა და მის ნაცვლად საკუთარი სიცოცხლე დათმო.",
      whyToday:
        "აჩვენებს, რომ უმაღლესი მეცნიერება და უმაღლესი ადამიანური სიყვარული ერთ ადამიანში შეიძლება ცხოვრობდეს.",
      funFact:
        "ვარშავის უნივერსიტეტში დღემდე არსებობს გრიგოლ ფერაძის სახელობის პრემია და ქართული კვლევების ცენტრი!",
      termExplained:
        "„პატროლოგია“ — წმინდა მამების აზროვნებისა და უძველესი ხელნაწერების მეცნიერება, რომლის მსოფლიო ოსტატიც გრიგოლ ფერაძე იყო.",
    },
    en: {
      whoStory:
        "St. Grigol Peradze (1899–1942) was a brilliant Georgian scholar, Warsaw University professor fluent in 16 languages, and discoverer of lost Georgian manuscripts.",
      bigIdea:
        "In 1942 at Auschwitz, he voluntarily stepped forward to take the place of a father of a large family — giving his life so another could live.",
      whyToday:
        "A luminous witness uniting world-class scholarship with supreme human courage.",
      funFact:
        "Warsaw University still awards the prestigious Grigol Peradze Prize in honor of his life and scholarship!",
      termExplained:
        "'Patrology' — the scholarly study of the Church Fathers and ancient manuscripts.",
    },
  },
  ...EXPANSION_STORIES,
};

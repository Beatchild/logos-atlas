export type ThesisCategory = "foundations" | "gospel" | "life" | "mind";

export interface BeginnerThesis {
  id: string;
  number: string;
  category: ThesisCategory;
  scriptureRef: string;
  relatedNodes: string[];
  ka: {
    question: string;
    shortTitle: string;
    thesis: string;
    explanation: string;
    myth: string;
    reality: string;
    dailyTakeaway: string;
  };
  en: {
    question: string;
    shortTitle: string;
    thesis: string;
    explanation: string;
    myth: string;
    reality: string;
    dailyTakeaway: string;
  };
}

export const THESIS_CATEGORIES: Array<{
  id: ThesisCategory | "all";
  ka: string;
  en: string;
}> = [
  { id: "all", ka: "ყველა (12)", en: "All (12)" },
  { id: "foundations", ka: "საფუძვლები", en: "Foundations" },
  { id: "gospel", ka: "სახარების გული", en: "Heart of the Gospel" },
  { id: "life", ka: "ცხოვრება და ეთიკა", en: "Life & Ethics" },
  { id: "mind", ka: "გონება და მარადისობა", en: "Mind & Eternity" },
];

export const CHRISTIANITY_THESES: BeginnerThesis[] = [
  {
    id: "essence",
    number: "01",
    category: "foundations",
    scriptureRef: "1 იოანე 4:8 · იოანე 1:14",
    relatedNodes: ["john-1", "first-john", "gen-1"],
    ka: {
      question: "რა არის ქრისტიანობის მთავარი არსი ერთი წინადადებით?",
      shortTitle: "ურთიერთობა და არა მხოლოდ წესები",
      thesis:
        "ქრისტიანობა არ არის უბრალოდ აკრძალვების სია ან „კარგად მოქცევის“ ინსტრუქცია; ეს არის ამბავი პიროვნულ ღმერთზე, რომელიც სიყვარულით თავად მოდის ადამიანთან.",
      explanation:
        "ბევრ ადამიანს ჰგონია, რომ რელიგია არის კიბე, რომელზეც ადამიანი საკუთარი ძალით უნდა ავიდეს ღმერთამდე. ქრისტიანობა ამ სურათს ატრიალებს: აქ ადამიანი კი არ აღწევს სრულყოფილებას მარტო, არამედ ღმერთი თავად ჩამოდის ადამიანის ისტორიაში, რათა მასთან ცოცხალი ურთიერთობა დაამყაროს.",
      myth: "„ქრისტიანობა არის წესებისა და აკრძალვების მკაცრი კოდექსი.“",
      reality: "წესები და ეთიკა არის სიყვარულის შედეგი და არა მისი პირობა — ცენტრში ყოველთვის ცოცხალი ურთიერთობაა.",
      dailyTakeaway: "დაიწყე კითხვით „ვისთან მაქვს ურთიერთობა?“ და არა „რამდენი წესი დავარღვიე?“",
    },
    en: {
      question: "What is the essence of Christianity in one sentence?",
      shortTitle: "Relationship, Not Just Rules",
      thesis:
        "Christianity is not primarily a list of prohibitions or a self-improvement manual; it is the story of a personal God who comes toward humanity in love.",
      explanation:
        "Many assume religion is a ladder humanity must climb by sheer effort to reach heaven. Christianity flips the direction: instead of humans earning perfection alone, God enters human history to meet people in living relationship.",
      myth: "'Christianity is mostly a strict rulebook of do's and don'ts.'",
      reality: "Ethics flow out of love and gratitude — living relationship stands at the center, not bureaucratic compliance.",
      dailyTakeaway: "Start with 'Who am I in relationship with?' rather than 'How many rules did I score today?'",
    },
  },
  {
    id: "trinity",
    number: "02",
    category: "foundations",
    scriptureRef: "1 იოანე 4:8 · მათე 28:19",
    relatedNodes: ["basil-great", "gregory-nyssa", "first-john"],
    ka: {
      question: "რატომ სამება (Trinity) — რა შინაარსი აქვს ამას?",
      shortTitle: "ღმერთი, როგორც მარადიული სიყვარული",
      thesis:
        "თუ „ღმერთი სიყვარულია“, სიყვარულს მარტოხელა ძალა ვერ იქნება — სამება ნიშნავს, რომ ურთიერთობა, გაცემა და ერთობა თავად სამყაროს საწყისშივეა.",
      explanation:
        "სამება არ ნიშნავს „სამ ღმერთს“ და არც მათემატიკურ თავსატეხს (1+1+1=1). კაპადოკიელმა მამებმა (IV ს.) ახსნეს: ერთი ღვთაებრივი ბუნება არსებობს სამ პიროვნებაში — მამა, ძე და სულიწმიდა — რომლებიც მარადიულ სიყვარულში არიან. ეს ნიშნავს, რომ სამყაროს ფუნდამენტი ძალაუფლება ან მარტოობა კი არა, ერთობაა.",
      myth: "„სამება გაუგებარი ლოგიკური წინააღმდეგობაა (სამი = ერთი).“",
      reality: "ეს არის პიროვნული ერთობის ენა: ერთი არსება, სამი უნიკალური პიროვნება მარადიულ სიყვარულში.",
      dailyTakeaway: "ადამიანიც მაშინ ხდება ნამდვილი პიროვნება, როცა მარტო ეგოში კი არ იკეტება, არამედ სხვას უზიარებს თავს.",
    },
    en: {
      question: "Why the Trinity — what does it actually mean?",
      shortTitle: "God as Eternal Love & Communion",
      thesis:
        "If 'God is love,' love cannot exist in solitary isolation — the Trinity means that relationship, self-giving, and communion lie at the very root of reality.",
      explanation:
        "The Trinity does not mean 'three gods' nor broken math (1+1+1=1). The 4th-century Cappadocian Fathers explained that one divine reality exists eternally as Father, Son, and Holy Spirit in mutual love. Ultimate reality is therefore communion, not lonely power.",
      myth: "'The Trinity is just an impossible math riddle.'",
      reality: "It is a relational statement: love and personhood are older than the universe itself.",
      dailyTakeaway: "Humans likewise become most fully themselves not in isolation, but in genuine love and community.",
    },
  },
  {
    id: "imago-dei",
    number: "03",
    category: "foundations",
    scriptureRef: "დაბადება 1:27 · ფსალმუნი 8",
    relatedNodes: ["gen-1", "gregory-nyssa", "basil-great"],
    ka: {
      question: "რატომ აქვს ყოველ ადამიანს ხელშეუხებელი ღირსება (Imago Dei)?",
      shortTitle: "ადამიანი, როგორც ღვთის ხატი",
      thesis:
        "ძველი აღთქმის პირველივე გვერდზე წერია, რომ ყოველი ადამიანი „ღვთის ხატია“ — მისი ფასი არ განისაზღვრება სტატუსით, სიმდიდრით, ეროვნებით ან უნარებით.",
      explanation:
        "ანტიკურ სამყაროში მხოლოდ მეფეს ან ფარაონს ეწოდებოდა „ღვთის ხატი“. ბიბლიამ ეს რადიკალურად შეცვალა და თითოეულ ქალსა და მამაკაცს მიანიჭა უმაღლესი ღირსება. სწორედ ამ იდეაზე დაყრდნობით დაგმო IV საუკუნეში გრიგოლ ნოსელმა მონობა, ხოლო ბასილი დიდმა გახსნა პირველი საჯარო საავადმყოფო.",
      myth: "„ადამიანის უფლებები მხოლოდ თანამედროვე სეკულარული გამოგონებაა.“",
      reality: "უნივერსალური ადამიანური ღირსების ფესვი პირდაპირ დაბადება 1:27-სა და წმინდა მამების „პიროვნების“ ფილოსოფიაშია.",
      dailyTakeaway: "ყოველი ადამიანი, ვისაც დღეს შეხვდები, უნიკალური და შეუცვლელია — მას ვერავინ ჩაანაცვლებს.",
    },
    en: {
      question: "Why does every human have inviolable dignity (Imago Dei)?",
      shortTitle: "Every Person as the Image of God",
      thesis:
        "The opening page of Scripture declares every human being the 'Image of God' — human worth is never earned by wealth, power, or utility.",
      explanation:
        "In the ancient Near East, only a king or pharaoh was called 'the image of god.' Genesis radically democratized that title to every woman and man. From this single verse, Gregory of Nyssa condemned slavery in the 4th century and Basil built the first public hospital.",
      myth: "'Universal human dignity was invented only in the modern era.'",
      reality: "Its deepest intellectual root runs straight through Genesis 1:27 and the Fathers' revolution of 'personhood.'",
      dailyTakeaway: "Every person you meet today carries irreplaceable worth that no title or algorithm can measure.",
    },
  },
  {
    id: "freedom-evil",
    number: "04",
    category: "foundations",
    scriptureRef: "იობი 38 · დაბადება 2–3",
    relatedNodes: ["job", "augustine", "dostoevsky", "maximus"],
    ka: {
      question: "თუ ღმერთი კეთილია, რატომ არსებობს ბოროტება და ტანჯვა?",
      shortTitle: "თავისუფალი ნება და ტანჯვის კითხვა",
      thesis:
        "იძულებითი სიყვარული სიყვარული არ არის: თავისუფლება ქმნის ნამდვილი სიკეთის შესაძლებლობას, მაგრამ ასევე ტოვებს რისკს, რომ ადამიანმა უარი თქვას სიკეთეზე.",
      explanation:
        "წმინდა ავგუსტინე და დიონისე ამბობენ, რომ ბოროტება არ არის ღვთის მიერ შექმნილი დამოუკიდებელი „ნივთი“ — ის ისეთივეა, როგორც სიბნელე (სინათლის ნაკლებობა) ან ჭრილობა ჯანმრთელ სხეულზე. ამავე დროს, იობის წიგნი და დოსტოევსკი გვახსენებენ: უდანაშაულო ტანჯვაზე ცივი თეორიული პასუხი არასაკმარისია — ქრისტიანობის პასუხი არის არა თეორია, არამედ თანაგრძნობა და თავად ღვთის შემოსვლა ადამიანურ ტკივილში.",
      myth: "„მორწმუნეს უფლება არ აქვს, ღმერთს კითხვა დაუსვას ტანჯვაზე.“",
      reality: "ბიბლიაში იობი და ფსალმუნები სავსეა გულწრფელი პროტესტითა და კითხვებით — გულწრფელობა რწმენის ნაწილია.",
      dailyTakeaway: "როცა ტკივილს ხედავ, პირველი პასუხი არა ცივი ლექცია, არამედ გვერდში დგომაა.",
    },
    en: {
      question: "If God is good, why do evil and suffering exist?",
      shortTitle: "Free Will & the Question of Suffering",
      thesis:
        "Coerced love is not love: real freedom makes genuine goodness possible, while also carrying the real risk of turning away from the good.",
      explanation:
        "Augustine and Dionysius taught that evil is not an independently created substance, but a distortion or absence of good — like darkness or a wound. Yet Job and Dostoevsky insist cold theory never heals innocent pain: Christianity's deepest answer is solidarity, with God entering human suffering from within.",
      myth: "'Faith means staying silent and never questioning suffering.'",
      reality: "The Book of Job and the Psalms are filled with raw, honest protest — candor is honored in Scripture.",
      dailyTakeaway: "In the presence of suffering, presence and compassion always outrank easy explanations.",
    },
  },
  {
    id: "sin-metanoia",
    number: "05",
    category: "gospel",
    scriptureRef: "მარკოზი 1:15 · ლუკა 15",
    relatedNodes: ["romans", "evagrius", "augustine"],
    ka: {
      question: "რას ნიშნავს „ცოდვა“ და „მონანიება“ ორიგინალ ენაში?",
      shortTitle: "მიზანს აცდენა და აზროვნების შეცვლა",
      thesis:
        "ბერძნულად „ცოდვა“ (Hamartia) ნიშნავს მიზანს აცდენას, ხოლო „მონანიება“ (Metanoia) — არა საკუთარი თავის სიძულვილს, არამედ გონებისა და გეზის შეცვლას.",
      explanation:
        "მშვილდოსნობაში Hamartia იყო ისარი, რომელიც სამიზნეს აცდა. ანუ ცოდვა პირველ რიგში არის საკუთარი თავისა და სიყვარულის დაზიანება და არა უბრალოდ „პოლიციური ჯარიმა“. ხოლო Metanoia (meta + nous) პირდაპირ ნიშნავს „გონების გარდაქმნას“ — გაღვიძებას, სიმართლის დანახვას და სახლისკენ შემობრუნებას (როგორც უძღები შვილის იგავში).",
      myth: "„მონანიება ნიშნავს მუდმივ სირცხვილსა და თვითგვემაში ცხოვრებას.“",
      reality: "მეტანოია არის განკურნებისა და თავისუფლების დასაწყისი — იმის აღიარება, რომ ახალი გზით წასვლა შეგიძლია.",
      dailyTakeaway: "შეცდომა დასასრული არ არის; ის სიგნალია, რომ კომპასი თავიდან გაასწორო.",
    },
    en: {
      question: "What do 'sin' and 'repentance' actually mean in the original Greek?",
      shortTitle: "Missing the Mark & Changing Mind",
      thesis:
        "In Greek, 'sin' (Hamartia) means missing the target, while 'repentance' (Metanoia) means transforming your mind and direction — not self-hatred.",
      explanation:
        "In ancient archery, hamartia meant an arrow missing the bullseye: sin is a wound to love and purpose, not merely a courtroom fine. Metanoia (meta + nous) literally means 'a shift of mind' — waking up, seeing clearly, and turning homeward like the Prodigal Son.",
      myth: "'Repentance means living in endless guilt and self-loathing.'",
      reality: "Metanoia is a hopeful, liberating turn toward healing and a fresh beginning.",
      dailyTakeaway: "A mistake is not a permanent identity; it is an invitation to recalibrate your compass.",
    },
  },
  {
    id: "incarnation",
    number: "06",
    category: "gospel",
    scriptureRef: "იოანე 1:14 · ფილიპელთა 2:6–8",
    relatedNodes: ["john-1", "philippians-2", "athanasius", "maximus"],
    ka: {
      question: "ვინ არის იესო ქრისტე და რას ნიშნავს განკაცება (Incarnation)?",
      shortTitle: "ხიდი ცასა და მიწას შორის",
      thesis:
        "იესო არ არის მხოლოდ ბრძენი მორალისტი — ქრისტიანობის ცენტრალური თეზისია, რომ სამყაროს შემოქმედი ლოგოსი თავად გახდა სრული ადამიანი.",
      explanation:
        "განკაცება ნიშნავს, რომ მატერიალური სამყარო, ადამიანის სხეული, მეგობრობა, ცრემლი და სიხარული წმინდაა და არა „ბინძური ციხე“ (როგორც ზოგი ძველი ფილოსოფია თვლიდა). წმინდა ათანასე (IV ს.) ამას ერთ წინადადებად აყალიბებს: „ღმერთი განკაცდა, რათა ადამიანი განღმრთობილიყო“ — ანუ სრულ სიცოცხლეს ზიარებოდა.",
      myth: "„ქრისტიანობა სხეულსა და მატერიალურ სამყაროს აკნინებს.“",
      reality: "განკაცება მატერიალური სამყაროს უმაღლესი გამართლებაა — ღმერთმა თავად მიიღო ადამიანური ხორცი და ისტორია.",
      dailyTakeaway: "სულიერი ცხოვრება რეალობიდან გაქცევა კი არა, სწორედ ყოველდღიურ, ხელშესახებ სამყაროში სიყვარულია.",
    },
    en: {
      question: "Who is Jesus Christ and what does the Incarnation mean?",
      shortTitle: "The Bridge Between Heaven & Earth",
      thesis:
        "Jesus is not merely a wise moral teacher — Christianity's central claim is that the creative Logos of the universe became fully human.",
      explanation:
        "The Incarnation declares that matter, human bodies, friendship, grief, and joy are deeply meaningful — not a 'prison' to escape. St. Athanasius (4th c.) summarized it in one line: 'God became human so that humanity might share in divine life.'",
      myth: "'Christianity despises the body and the physical world.'",
      reality: "The Incarnation is the highest affirmation of physical reality — God entered time, flesh, and history.",
      dailyTakeaway: "Spirituality is not escaping everyday life, but loving faithfully right inside it.",
    },
  },
  {
    id: "cross-resurrection",
    number: "07",
    category: "gospel",
    scriptureRef: "ესაია 53 · 1 კორინთელთა 15",
    relatedNodes: ["isa-53", "philippians-2", "kierkegaard", "dostoevsky"],
    ka: {
      question: "რატომ არის ჯვარი და აღდგომა ქრისტიანობის ცენტრი?",
      shortTitle: "სიყვარული, რომელიც სიკვდილზე ძლიერია",
      thesis:
        "ჯვარი აჩვენებს, რომ სიყვარული მზადაა ბოლომდე გაიზიაროს ადამიანის ტკივილი; აღდგომა კი — რომ სიკვდილს, ძალადობასა და უსამართლობას ბოლო სიტყვა არ ეკუთვნის.",
      explanation:
        "ძველ რომში ჯვარი ყველაზე დამამცირებელი სასჯელი იყო. ქრისტიანობამ სწორედ ეს წერტილი აქცია გამარჯვების სიმბოლოდ: ძალაუფლება არა სხვისი დათრგუნვით, არამედ თავგანწირვით (კენოზისით) იმარჯვებს. აღდგომა კი ნიშნავს, რომ ადამიანის ცხოვრება, სიყვარული და ბრძოლა სიკეთისთვის უკვალოდ არ ქრება.",
      myth: "„ჯვარი არის სისუსტის ან ტანჯვის კულტი.“",
      reality: "ჯვარი არის სიყვარულის მაქსიმალური სიმამაცე, რომელიც უარს ამბობს ძალადობაზე ძალადობით პასუხზე.",
      dailyTakeaway: "ყველაზე ბნელი მომენტიც კი არ არის ისტორიის საბოლოო წერტილი.",
    },
    en: {
      question: "Why are the Cross and Resurrection the center of Christianity?",
      shortTitle: "Love Stronger Than Death",
      thesis:
        "The Cross shows love willing to absorb pain rather than inflict it; the Resurrection declares that death and injustice do not get the final word.",
      explanation:
        "In Rome, a cross was an instrument of imperial humiliation. Christianity turned it upside down: true strength triumphs through self-giving (Kenosis), not domination. The Resurrection promises that human love, justice, and life are not erased by the grave.",
      myth: "'The Cross is a cult of passive weakness or glorifying pain.'",
      reality: "It is radical moral courage — refusing to answer violence with violence, vindicated by new life.",
      dailyTakeaway: "Even the darkest chapter is never the final word of the story.",
    },
  },
  {
    id: "grace-freedom",
    number: "08",
    category: "gospel",
    scriptureRef: "რომაელთა 3–8 · იაკობი 2",
    relatedNodes: ["romans", "james", "augustine", "maximus"],
    ka: {
      question: "რა არის „მადლი“ — რწმენა საჩუქარია თუ გამოცდა?",
      shortTitle: "მადლი და სინერგია",
      thesis:
        "მადლი ნიშნავს, რომ ღვთის სიყვარული დაუმსახურებელი საჩუქარია და არა „ქულებით“ საყიდელი ჯილდო — ადამიანის სიკეთე კი ამ საჩუქარზე თავისუფალი პასუხია.",
      explanation:
        "პავლე მოციქული ხსნის, რომ ადამიანი საკუთარი სიამაყით ვერ „იყიდის“ ღვთის კეთილგანწყობას. იაკობი კი ამატებს, რომ ცოცხალი რწმენა აუცილებლად ჩანს საქმეში — გაჭირვებულის დახმარებაში. აღმოსავლელი მამები ამ ერთიანობას „სინერგიას“ (თანამშრომლობას) უწოდებენ: ღმერთი გაწვდის ხელს, შენ კი თავისუფლად ეჭიდები.",
      myth: "„უნდა იყო უნაკლო, რომ ღმერთმა მიგიღოს.“",
      reality: "მიღება და სიყვარული დასაწყისშივეა — გარდაქმნა სწორედ ამ უპირობო მიღების შემდეგ იწყება.",
      dailyTakeaway: "სიკეთეს აკეთებ არა შიშისგან, არამედ მადლიერებისგან.",
    },
    en: {
      question: "What is 'grace' — is faith a gift or an exam?",
      shortTitle: "Grace & Synergy (Partnership)",
      thesis:
        "Grace means divine love is an unearned gift, not a wage bought with moral points — and good deeds are a free, grateful response.",
      explanation:
        "Paul emphasizes that no one can purchase love through prideful perfection, while James adds that living trust naturally overflows into mercy and care. Eastern Fathers call this 'Synergy': God extends a hand, and human freedom responds in partnership.",
      myth: "'You have to fix yourself completely before you are accepted.'",
      reality: "Acceptance comes first; healing and growth unfold inside that unconditional welcome.",
      dailyTakeaway: "Do good out of gratitude and freedom, never out of anxious fear.",
    },
  },
  {
    id: "ethics-forgiveness",
    number: "09",
    category: "life",
    scriptureRef: "მათე 5–7 · 1 კორინთელთა 13",
    relatedNodes: ["corinthians-13", "arendt", "levinas", "simone-weil"],
    ka: {
      question: "რატომ არის „პატიება“ და „მტრის სიყვარული“ ასეთი რადიკალური?",
      shortTitle: "შურისძიების ჯაჭვის გაწყვეტა",
      thesis:
        "პატიება არ არის უსამართლობის დავიწყება ან სისუსტე — ეს არის ერთადერთი ძალა, რომელიც წყვეტს შურისძიების დაუსრულებელ წრეს და ახალ მომავალს ხსნის.",
      explanation:
        "მთაზე ქადაგებაში იესო არღვევს „თვალი თვალის წილ“ ლოგიკას. XX საუკუნის დიდი პოლიტიკური ფილოსოფოსი ჰანა არენდტიც კი წერდა, რომ სწორედ იესომ აღმოაჩინა პატიების როლი ადამიანურ ისტორიაში: პატიების გარეშე ყველა ერთი ძველი შეცდომის მძევალი ვიქნებოდით. ხოლო „აგაპე“ (1 კორ. 13) ნიშნავს არა გრძნობას, არამედ აქტიურ კეთილგანწყობას სხვისი სიკეთისთვის.",
      myth: "„პატიება ნიშნავს, რომ დამნაშავეს ყველაფერი გაუტარო და საზღვრები არ გქონდეს.“",
      reality: "პატიება ათავისუფლებს შენს გულს შხამისა და შურისძიებისგან, სიმართლისა და სამართლიანობის უარყოფის გარეშე.",
      dailyTakeaway: "როცა ბრაზზე ბრაზით არ პასუხობ, შენ წყვეტ ძველ ჯაჭვს და ახალ ისტორიას იწყებ.",
    },
    en: {
      question: "Why are forgiveness and loving enemies so radical?",
      shortTitle: "Breaking the Cycle of Vengeance",
      thesis:
        "Forgiveness is neither forgetting injustice nor weakness — it is the only power capable of breaking endless retaliation and opening a new future.",
      explanation:
        "In the Sermon on the Mount, Jesus overturns 'eye for an eye.' Even 20th-century political thinker Hannah Arendt credited Jesus with discovering the power of forgiveness in human affairs: without it, we stay trapped forever by past mistakes. 'Agape' (1 Cor 13) is not mere mood, but active goodwill.",
      myth: "'Forgiveness means ignoring truth or having zero healthy boundaries.'",
      reality: "Forgiveness frees your heart from revenge while still honoring truth and justice.",
      dailyTakeaway: "Refusing to return hostility for hostility is one of the strongest acts a human can choose.",
    },
  },
  {
    id: "prayer-symbols",
    number: "10",
    category: "life",
    scriptureRef: "მათე 6:6–13 · ფსალმუნი 45:10",
    relatedNodes: ["evagrius", "john-damascus", "tarkovsky", "ps-110"],
    ka: {
      question: "რა არის ლოცვა, ტაძარი და ხატი — რა ხდება რეალურად?",
      shortTitle: "ცოცხალი ყურადღება და ხილული ფანჯარა",
      thesis:
        "ლოცვა არ არის ჯადოსნური ფორმულა სურვილების ასასრულებლად, არამედ სიჩუმე, ყურადღება და გულწრფელი საუბარი; ხატი და ტაძარი კი — ფანჯრები, რომლებიც გონებას აწმყოში აბრუნებს.",
      explanation:
        "უდაბნოს მამები ლოცვას „გონების სიფხიზლეს“ (ნეფსისს) უწოდებდნენ: როცა გარე ხმაურს აჩერებ და სიმართლის წინაშე დგები. ხოლო იოანე დამასკელმა (VIII ს.) ახსნა, რომ ხატი კერპი არ არის — მისი პატივი ხისა და საღებავისკენ კი არა, იმ ცოცხალი პიროვნებისკენ მიდის, ვისაც ის გვახსენებს.",
      myth: "„ხატის თაყვანისცემა ნივთის გაღმერთებაა, ლოცვა კი — მექანიკური ტექსტის გამეორება.“",
      reality: "ხატი გამჭვირვალე ფანჯარაა (როგორც საყვარელი ადამიანის ფოტო), ლოცვა კი — გულწრფელი, ფხიზელი დიალოგი.",
      dailyTakeaway: "დღეში 5 წუთი სრული სიჩუმე ეკრანის გარეშე უკვე ნაბიჯია შინაგანი სიმშვიდისკენ.",
    },
    en: {
      question: "What are prayer, church space, and icons really about?",
      shortTitle: "Wakeful Attention & Transparent Windows",
      thesis:
        "Prayer is not a magic vending machine for wishes, but honest attention and dialogue; icons and sacred architecture are windows that bring a scattered mind home.",
      explanation:
        "The Desert Fathers linked prayer with 'Nepsis' (inner watchfulness) — stepping out of constant noise into presence. John of Damascus (8th c.) clarified that an icon is never an idol: honor passes through wood and pigment to the living person it portrays.",
      myth: "'Icons worship paint and wood, and prayer is just reciting formulas.'",
      reality: "An icon works like a loved one's portrait — a transparent window; prayer is real, unhurried presence.",
      dailyTakeaway: "Even five minutes of quiet attention without a screen begins to restore inner clarity.",
    },
  },
  {
    id: "faith-reason",
    number: "11",
    category: "mind",
    scriptureRef: "იოანე 1:1 · იგავნი 8",
    relatedNodes: ["john-1", "petritsi", "aquinas", "kepler", "mendel", "lemaitre"],
    ka: {
      question: "ეწინააღმდეგება თუ არა ქრისტიანობა მეცნიერებასა და ფილოსოფიას?",
      shortTitle: "რწმენა და გონება — ორი ფრთა",
      thesis:
        "ქრისტიანობის ერთ-ერთი უძლიერესი თეზისია, რომ სამყარო ლოგოსით (გონივრული წესრიგით) შეიქმნა — სწორედ ამ რწმენამ მისცა ბიძგი უნივერსიტეტებსა და თანამედროვე მეცნიერებას.",
      explanation:
        "მეცნიერება პასუხობს კითხვას „როგორ მუშაობს სამყარო?“, ხოლო რწმენა და ფილოსოფია — „რატომ არსებობს იგი და რა აზრი აქვს?“. ამიტომაც იყვნენ გელათის აკადემიის მოაზროვნეები (იოანე პეტრიწი), გენეტიკის მამა გრეგორ მენდელი, დიდი აფეთქების თეორიის ავტორი ჟორჟ ლემეტრი და ასტრონომი კეპლერი ერთდროულად ღრმა მეცნიერები და მორწმუნეები.",
      myth: "„ან მეცნიერება უნდა აირჩიო, ან რწმენა — ორივე ერთად შეუძლებელია.“",
      reality: "ისტორიულად რწმენამ, რომ სამყაროს კანონზომიერება აქვს, პირდაპირ გააჩინა თანამედროვე ფიზიკა და გენეტიკა.",
      dailyTakeaway: "ცნობისმოყვარეობა და კრიტიკული აზროვნება რწმენის მტერი კი არა, მისი საუკეთესო მეგობარია.",
    },
    en: {
      question: "Does Christianity conflict with science and philosophy?",
      shortTitle: "Faith & Reason as Two Wings",
      thesis:
        "Christianity teaches that the cosmos was crafted through Logos (intelligible order) — the very conviction that helped birth universities and modern science.",
      explanation:
        "Science asks 'How does the universe operate?' while faith and philosophy ask 'Why does it exist and what is its meaning?' That is why Gelati Academy's Ioane Petritsi, genetics founder Gregor Mendel, Big Bang pioneer Georges Lemaître, and Johannes Kepler saw no war between lab and cathedral.",
      myth: "'You must choose either science or faith — never both.'",
      reality: "The belief that nature follows rational laws directly energized the rise of modern physics and genetics.",
      dailyTakeaway: "Curiosity and honest critical thinking are allies of deep faith, never enemies.",
    },
  },
  {
    id: "eternity-theosis",
    number: "12",
    category: "mind",
    scriptureRef: "ფილიპელთა 3:13 · გამოცხადება 21:5",
    relatedNodes: ["gregory-nyssa", "maximus", "palamas", "revelation", "dante"],
    ka: {
      question: "რა არის ქრისტიანული იმედი და მარადისობა (Theosis)?",
      shortTitle: "უსასრულო ზრდა სიყვარულსა და სინათლეში",
      thesis:
        "მარადისობა არ არის „ღრუბლებზე უსაქმოდ ჯდომა“ — წმინდა მამების ხედვით, ეს არის განახლებული სამყარო და უსასრულო აღმასვლა სიყვარულში, სიბრძნესა და მშვენიერებაში.",
      explanation:
        "გრიგოლ ნოსელი (IV ს.) ამას „ეპექტასისს“ უწოდებს: რადგან სიკეთე და სინათლე უსასრულოა, ადამიანის განვითარებას არასდროს ექნება მოწყენილი დასასრული — ყოველი დღე ახალი აღმოჩენა იქნება. ქრისტიანული იმედი არ უარყოფს დედამიწას; გამოცხადების წიგნი სრულდება დაპირებით: „აჰა, ყოველივეს ახალს ვქმნი“.",
      myth: "„სამოთხე არის მოწყენილი, უძრავი ადგილი ღრუბლებში.“",
      reality: "ეს არის მთელი ქმნილების განახლება და უსასრულო შემოქმედებითი ზრდა სიყვარულში (Theosis).",
      dailyTakeaway: "შენი ყოველი კეთილი ქმედება, სიყვარული და სილამაზის შექმნა მარადისობის აგურია.",
    },
    en: {
      question: "What is Christian hope and eternity (Theosis)?",
      shortTitle: "Infinite Growth in Love & Light",
      thesis:
        "Eternity is not sitting bored on a cloud — in the Fathers' vision, it is a renewed creation and an endless ascent in wisdom, beauty, and love.",
      explanation:
        "Gregory of Nyssa (4th c.) called this 'Epektasis': because goodness and truth are infinite, human discovery never hits a dull ceiling. Christian hope does not abandon earth; Scripture closes with the promise, 'Behold, I make all things new.'",
      myth: "'Heaven is a static, boring afterlife floating on clouds.'",
      reality: "It is the healing of all creation and endless creative growth in joy and love (Theosis).",
      dailyTakeaway: "Every act of kindness, truth, and beauty you create today echoes forward.",
    },
  },
];

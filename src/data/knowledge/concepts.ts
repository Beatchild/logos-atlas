import type { ConceptBiography } from "@/domain/types";

export const CONCEPTS: ConceptBiography[] = [
  {
    id: "personhood",
    term: "Hypostasis / Persona",
    relatedNodes: ["gen-1", "hebrews", "basil-great", "gregory-nyssa", "maximus"],
    ka: {
      title: "„პიროვნება“ — თეატრალური ნიღბიდან შეუცვლელ ღირსებამდე",
      stages: [
        { era: "ანტიკური საბერძნეთი", text: "Prosopon ნიშნავდა თეატრალურ ნიღაბს ან სოციალურ როლს; ინდივიდი პოლისის ნაწილი იყო და არა აბსოლუტური ღირებულება." },
        { era: "ძველი აღთქმა (დაბ. 1:27)", text: "ადამიანი ცხადდება ღვთის ხატად (Imago Dei) — მას აქვს უშუალო, პირადი დიალოგის უნარი შემოქმედთან." },
        { era: "კაპადოკიელები (IV ს.)", text: "ბასილი დიდმა და გრიგოლ ნოსელმა გააიგივეს Hypostasis და Prosopon: პიროვნება უნიკალურია, შეუცვლელია და სიყვარულის ურთიერთობაში არსებობს." },
        { era: "თანამედროვეობა", text: "ამ IV საუკუნის გარდატეხიდან ჩუმად დაიბადა ადამიანის უფლებებისა და პიროვნების ხელშეუხებელი ღირსების თანამედროვე ცნება." },
      ],
    },
    en: {
      title: "'Person' — From Theater Mask to Irreplaceable Dignity",
      stages: [
        { era: "Classical Greece", text: "Prosopon meant an actor's mask or civic role; the individual remained subordinate to the polis and cosmos." },
        { era: "Old Testament (Gen 1:27)", text: "Humanity is named Imago Dei — capable of direct personal covenant and address." },
        { era: "Cappadocians (4th c.)", text: "Basil and Gregory of Nyssa united Hypostasis and Prosopon: a person is unrepeatable, free, and defined by loving relation." },
        { era: "Modern World", text: "This 4th-century revolution quietly birthed the modern grammar of human dignity and human rights." },
      ],
    },
  },
  {
    id: "logos",
    term: "Λόγος (Logos)",
    relatedNodes: ["gen-1", "heraclitus", "philo", "john-1", "maximus", "petritsi", "kepler"],
    ka: {
      title: "„ლოგოსი“ — სიტყვა, აზრი და კოსმიური წესრიგი",
      stages: [
        { era: "ჰერაკლიტე (~500 BC)", text: "უნივერსალური კანონი და ჰარმონია, რომელიც ცვალებად სამყაროს მართავს." },
        { era: "ძველი აღთქმა (Davar)", text: "ღვთის შემოქმედებითი სიტყვა, რომელიც ქმნის სამყაროს (დაბ. 1) და ესაუბრება წინასწარმეტყველებს." },
        { era: "იოანე 1:1 (~90 AD)", text: "უპრეცედენტო სინთეზი: კოსმიური ლოგოსი პიროვნულია და ხორციელად შემოდის ისტორიაში." },
        { era: "მაქსიმე · პეტრიწი · კეპლერი", text: "ყოველ ქმნილებაში არსებული აზრი (logoi) და სამყაროს შემეცნებადი სტრუქტურა, რამაც მეცნიერებასაც მოუმზადა საძირკველი." },
      ],
    },
    en: {
      title: "'Logos' — Word, Reason & Cosmic Intelligibility",
      stages: [
        { era: "Heraclitus (~500 BC)", text: "The universal rational pattern governing cosmic flux." },
        { era: "Old Testament (Davar)", text: "God's creative speech calling reality into being (Gen 1)." },
        { era: "John 1:1 (~90 AD)", text: "Unprecedented leap: cosmic Logos is personal and enters material history." },
        { era: "Maximus · Petritsi · Kepler", text: "Inner meanings (logoi) woven into every creature — preparing the intellectual soil of modern science." },
      ],
    },
  },
  {
    id: "acedia",
    term: "Ἀκηδία (Acedia)",
    relatedNodes: ["ps-110", "evagrius", "pascal", "kierkegaard", "simone-weil"],
    ka: {
      title: "„აკედია“ — შუადღის ეშმაკიდან XXI საუკუნის გადაწვამდე",
      stages: [
        { era: "ფსალმუნი 90 (91:6)", text: "„შუადღის ეშმაკი“ — მომენტი, როცა სიცხეში დრო ჩერდება და ადამიანი აზრს კარგავს." },
        { era: "ევაგრე პონტოელი (IV ს.)", text: "აღწერს აკედიას როგორც ყურადღების გაფანტვას, მოუსვენრობას და მუდმივ სურვილს, გაიქცე „სადღაც სხვაგან“." },
        { era: "პასკალი (XVII ს.)", text: "„ადამიანის მთელი უბედურება ერთი რამიდან მოდის: მას არ შეუძლია მშვიდად იჯდეს საკუთარ ოთახში.“" },
        { era: "XXI საუკუნე", text: "გადაწვა (Burnout), დუმსქროლინგი და ყურადღების კრიზისი — ევაგრეს დიაგნოზი დღეს ყველაზე ზუსტად ჟღერს." },
      ],
    },
    en: {
      title: "'Acedia' — From Noonday Demon to Modern Burnout",
      stages: [
        { era: "Psalm 91:6", text: "'The noonday demon' — the motionless midday hour when purpose evaporates." },
        { era: "Evagrius Ponticus (4th c.)", text: "Diagnoses acedia as restlessness, distraction, and a compulsion to flee the present." },
        { era: "Blaise Pascal (17th c.)", text: "'All humanity's troubles stem from inability to sit quietly in a room alone.'" },
        { era: "21st Century", text: "Burnout, doomscrolling, and the attention crisis — Evagrius's 4th-century map feels startlingly modern." },
      ],
    },
  },
  {
    id: "freedom",
    term: "Αὐτεξούσιον (Freedom)",
    relatedNodes: ["exodus", "romans", "gregory-nyssa", "augustine", "maximus", "dostoevsky"],
    ka: {
      title: "„თავისუფლება“ — პოლიტიკური სტატუსიდან შინაგან ნებამდე",
      stages: [
        { era: "ანტიკურობა", text: "თავისუფლება ნიშნავდა მოქალაქის სტატუსს (არა-მონას) ან ბედისწერის (Fatum) მშვიდ მიღებას." },
        { era: "გამოსვლა და პავლე", text: "მონობიდან გათავისუფლება გადაიზრდება შინაგან თავისუფლებაში, სადაც არჩევანი სიყვარულით მოძრაობს." },
        { era: "ავგუსტინე და მაქსიმე", text: "თავისუფალი ნება (Autexousion) ადამიანის ხატების ბირთვია — იძულებითი სიკეთე სიკეთე არ არის." },
        { era: "კირკეგორი და დოსტოევსკი", text: "თავისუფლება ხდება ადამიანის უმაღლესი ღირსებაც და მძიმე პასუხისმგებლობაც." },
      ],
    },
    en: {
      title: "'Freedom' — From Civic Status to Sovereign Will",
      stages: [
        { era: "Classical Antiquity", text: "Freedom meant non-slave civic status or Stoic consent to impersonal Fate." },
        { era: "Exodus & Paul", text: "Liberation from empire expands into inward freedom empowered by love." },
        { era: "Augustine & Maximus", text: "Free will (Autexousion) defines the human image — coerced virtue ceases to be virtue." },
        { era: "Kierkegaard & Dostoevsky", text: "Freedom emerges as humanity's terrifying dignity and ultimate moral weight." },
      ],
    },
  },
  {
    id: "agape-eros",
    term: "Ἀγάπη ↔ Ἔρως",
    relatedNodes: ["song-of-songs", "plato", "corinthians-13", "first-john", "dionysius", "rustaveli"],
    ka: {
      title: "„აგაპე და ეროსი“ — სურვილიდან თავგაწირულ სიყვარულამდე",
      stages: [
        { era: "პლატონის „ნადიმი“", text: "ეროსი (Eros) არის სწრაფვა იმისკენ, რაც გაკლია — აღმასვლა მშვენიერების კიბეზე." },
        { era: "1 კორ. 13 და 1 იოანე 4:8", text: "აგაპე (Agape) პირიქით — სავსე სიყვარულია, რომელიც გასცემს და სხვას ქმნის." },
        { era: "ფსევდო-დიონისე (VI ს.)", text: "თამამად აერთიანებს ორივეს: ღვთის სიყვარული ერთდროულად აგაპეცაა და კოსმიური ეროსიც." },
        { era: "შოთა რუსთაველი (XII ს.)", text: "„მიჯნურობა“ ხდება ადამიანური სიმამაცის, მეგობრობისა და ამაღლების პოეტური ფილოსოფია." },
      ],
    },
    en: {
      title: "'Agape & Eros' — From Longing to Self-Giving",
      stages: [
        { era: "Plato's Symposium", text: "Eros is restless ascent toward beauty we lack." },
        { era: "1 Cor 13 & 1 John 4:8", text: "Agape is overflowing love that gives without calculation." },
        { era: "Pseudo-Dionysius (6th c.)", text: "Boldly reunites both: divine love is simultaneously overflowing Agape and ardent cosmic Eros." },
        { era: "Shota Rustaveli (12th c.)", text: "Transforms elevating love ('mijnuroba') into an epic philosophy of courage and friendship." },
      ],
    },
  },
  {
    id: "time-kairos",
    term: "Χρόνος vs Καιρός",
    relatedNodes: ["gen-1", "ecclesiastes", "augustine", "dante", "tarkovsky"],
    ka: {
      title: "„დრო“ — მექანიკური ქრონოსიდან აზრიან კაიროსამდე",
      stages: [
        { era: "ანტიკური ციკლური დრო", text: "სამყარო მარადიულ წრეზე ტრიალებს — ყველაფერი უსასრულოდ მეორდება." },
        { era: "ბიბლიური მიმართული დრო", text: "ისტორიას აქვს დასაწყისი (დაბადება) და მიზანი (ახალი იერუსალიმი); კაიროსი გადამწყვეტი, სავსე მომენტია." },
        { era: "წმ. ავგუსტინე (აღსარებანი XI)", text: "დრო არ არის მხოლოდ პლანეტების მოძრაობა — ის სულის მეხსიერება, ყურადღება და მოლოდინია." },
        { era: "ტარკოვსკი (XX ს.)", text: "„დაბეჭდილი დრო“ — კინო და ხელოვნება როგორც წამის მარადისობად შენახვა." },
      ],
    },
    en: {
      title: "'Time' — From Mechanical Chronos to Meaningful Kairos",
      stages: [
        { era: "Ancient Cyclical Time", text: "History turns on an endless wheel of eternal recurrence." },
        { era: "Biblical Directed Time", text: "Time has an origin (Genesis) and horizon (New Jerusalem); Kairos is the decisive, pregnant moment." },
        { era: "St. Augustine (Confessions XI)", text: "Time is measured in the soul's distension across memory, attention, and expectation." },
        { era: "Tarkovsky (20th c.)", text: "'Sculpting in time' — cinema holding fleeting human presence against oblivion." },
      ],
    },
  },
  {
    id: "apophaticism",
    term: "Ἀποφατική (Apophaticism)",
    relatedNodes: ["exodus", "plato", "proclus", "dionysius", "petritsi", "palamas", "heidegger"],
    ka: {
      title: "„აპოფატიკა“ — რატომ არის სიჩუმე სიტყვაზე ღრმა?",
      stages: [
        { era: "სინას მთა (გამოსვლა 20)", text: "მოსე უახლოვდება წყვდიადს: უსასრულო ღმერთი ადამიანურ კატეგორიებსა და კერპებში არ ეტევა." },
        { era: "პლატონი და პროკლე", text: "„სიკეთე არსებაზე მაღლა დგას“ — უმაღლესი საწყისი ყოველგვარ განსაზღვრებას აღემატება." },
        { era: "დიონისე და გელათი (VI–XII ს.)", text: "აპოფატიკური გზა გვათავისუფლებს ყალბი წარმოდგენებისგან: უფრო ზუსტია თქვა, რა *არ* არის ღმერთი, ვიდრე იგი ჩარჩოში ჩასვა." },
        { era: "ჰაიდეგერი (XX ს.)", text: "„ონტო-თეოლოგიის“ კრიტიკა აბრუნებს სიჩუმესა და მოწიწებას ტექნოლოგიურ ეპოქაში." },
      ],
    },
    en: {
      title: "'Apophaticism' — Knowing Beyond Words and Labels",
      stages: [
        { era: "Mount Sinai (Exodus 20)", text: "Moses enters the thick cloud: infinite reality refuses to be boxed into idols or rigid definitions." },
        { era: "Plato & Proclus", text: "'The Good stands beyond Being' — the ultimate source transcends finite concepts." },
        { era: "Dionysius & Gelati (6th–12th c.)", text: "Negative theology strips away false mental projections so wonder and silence can speak." },
        { era: "Heidegger (20th c.)", text: "Critiquing 'onto-theology' recovers humility and listening in a hyper-calculated world." },
      ],
    },
  },
  {
    id: "epektasis",
    term: "Ἐπέκτασις (Epektasis)",
    relatedNodes: ["exodus", "gregory-nyssa", "song-of-songs", "maximus"],
    ka: {
      title: "„ეპექტასისი“ — უსასრულო სულიერი ზრდა",
      stages: [
        { era: "ანტიკური იდეალი", text: "ბერძნული ფილოსოფია ცვლილებას ნაკლად თვლიდა, სრულყოფილებას კი — უძრავ წერტილად." },
        { era: "ფილიპელთა 3:13", text: "პავლე იყენებს სიტყვას „წინ სწრაფვა“ (epekteinomenos) — ადამიანი არასოდეს ჩერდება მიღწეულზე." },
        { era: "გრიგოლ ნოსელი (IV ს.)", text: "თუ სიკეთე და ჭეშმარიტება უსასრულოა, სრულყოფილება უძრაობა კი არა, მარადიული აღმასვლა და აღმოჩენაა." },
        { era: "დღევანდელი აზრი", text: "ადამიანის განვითარებას ჭერი არ აქვს: ყოველი პასუხი ახალი, უფრო ღრმა კითხვის დასაწყისია." },
      ],
    },
    en: {
      title: "'Epektasis' — Infinite Growth Without Stagnation",
      stages: [
        { era: "Ancient Static Ideal", text: "Classical Greek thought viewed change as imperfection and perfection as immobility." },
        { era: "Philippians 3:13", text: "Paul introduces 'straining forward' (epekteinomenos) toward an open horizon." },
        { era: "Gregory of Nyssa (4th c.)", text: "Because Goodness is infinite, perfection is never a static finish line, but eternal discovery." },
        { era: "Modern Meaning", text: "Human growth has no ceiling: every summit opens a wider horizon." },
      ],
    },
  },
  {
    id: "kenosis",
    term: "Κένωσις (Kenosis)",
    relatedNodes: ["isa-53", "philippians-2", "kierkegaard", "simone-weil"],
    ka: {
      title: "„კენოზისი“ — თავმდაბალი დაცლა და ძალაუფლების პარადოქსი",
      stages: [
        { era: "ესაია 53 (ძვ.წ. VIII ს.)", text: "ტანჯული მსახურის სახე: გამარჯვება არა ძალადობით, არამედ სხვისი ტკივილის გაზიარებით." },
        { era: "ფილიპელთა 2:7 (I ს.)", text: "„დაიმდაბლა (დაიცალა) თავი თვისი“ — ჭეშმარიტი სიდიადე თავს არ იკეტავს ძალაუფლებაში, არამედ სხვას უთმობს სივრცეს." },
        { era: "კირკეგორი (XIX ს.)", text: "„ინკოგნიტო მეფე“: ღმერთი ძალით კი არ იმორჩილებს, არამედ თანასწორი სიყვარულით მოდის." },
        { era: "სიმონა ვეილი (XX ს.)", text: "კენოზისი როგორც წმინდა ყურადღება: საკუთარი ეგოს დაწევა, რათა სხვა ადამიანი მართლა დაინახო." },
      ],
    },
    en: {
      title: "'Kenosis' — Self-Emptying and the Paradox of Strength",
      stages: [
        { era: "Isaiah 53 (8th c. BC)", text: "The Suffering Servant heals not by imperial force, but by bearing others' wounds." },
        { era: "Philippians 2:7 (1st c.)", text: "'Emptied himself' — true greatness makes room for the other instead of dominating." },
        { era: "Kierkegaard (19th c.)", text: "The King appearing incognito as a servant so love remains wholly uncoerced." },
        { era: "Simone Weil (20th c.)", text: "Kenosis as pure attention: stepping back from ego so another person becomes truly visible." },
      ],
    },
  },
  {
    id: "theosis",
    term: "Θέωσις (Theosis)",
    relatedNodes: ["gen-1", "irenaeus", "athanasius", "maximus", "palamas"],
    ka: {
      title: "„თეოზისი“ — ადამიანის უმაღლესი მოწოდება",
      stages: [
        { era: "დაბადება 1:26", text: "„ხატება“ ადამიანს დაბადებიდან აქვს, „მსგავსება“ კი თავისუფალი ზრდის გზაა." },
        { era: "ირინეოსი და ათანასე (II–IV ს.)", text: "ცნობილი ფორმულა: „ღმერთი განკაცდა, რათა ადამიანი განღმრთობილიყო“ (სიყვარულითა და მადლით ზიარება)." },
        { era: "მაქსიმე და პალამა (VII–XIV ს.)", text: "ადამიანი ბუნებით ღმერთი არ ხდება, მაგრამ მისი ცხოვრება და მთელი კოსმოსი შეუქმნელი ნათლით გარდაიქმნება." },
        { era: "სულიერი აზრი", text: "ადამიანი მხოლოდ გადარჩენისთვის კი არა, მშვენიერებაში, სიბრძნესა და სიყვარულში სრული გაშლისთვისაა შექმნილი." },
      ],
    },
    en: {
      title: "'Theosis' — Transformation & Human Flourishing",
      stages: [
        { era: "Genesis 1:26", text: "The 'image' is given at birth; 'likeness' is a free lifelong journey." },
        { era: "Irenaeus & Athanasius (2nd–4th c.)", text: "Classic formula: 'God became human so that humanity might share in divine life.'" },
        { era: "Maximus & Palamas (7th–14th c.)", text: "Humans remain fully human while participating in uncreated light and transfiguring the cosmos." },
        { era: "Existential Meaning", text: "Human destiny is not mere survival, but radiant growth in wisdom, beauty, and love." },
      ],
    },
  },
  {
    id: "eikon-simulacrum",
    term: "Εἰκών ↔ Simulacrum",
    relatedNodes: ["john-damascus", "tarkovsky", "baudrillard", "turing"],
    ka: {
      title: "„ხატი vs სიმულაკრი“ — ფანჯარა რეალობაში თუ ცარიელი ასლი?",
      stages: [
        { era: "იოანე დამასკელი (VIII ს.)", text: "ხატი (Eikon) გამჭვირვალე ფანჯარაა, რომლის პატივიც ცოცხალ პირველსახეზე გადადის." },
        { era: "ბიზანტიური ხატმებრძოლეობა", text: "შიში, რომ გამოსახულება თავად ჩაანაცვლებდა რეალობას და კერპად იქცეოდა." },
        { era: "ანდრეი ტარკოვსკი (XX ს.)", text: "კინო როგორც ხატი: ხელოვნება, რომელიც გვაბრუნებს სინდისთან, ბუნებასა და ნამდვილ დროსთან." },
        { era: "ჟან ბოდრიარი და AI (XX–XXI ს.)", text: "სიმულაკრი არის ასლი ორიგინალის გარეშე — როცა ეკრანები და ალგორითმები ცოცხალ სამყაროს ანაცვლებს." },
      ],
    },
    en: {
      title: "'Icon vs. Simulacrum' — Window to Reality or Hollow Copy?",
      stages: [
        { era: "John of Damascus (8th c.)", text: "A true Icon (Eikon) is a transparent window directing attention to a living Prototype." },
        { era: "Byzantine Iconoclasm", text: "The anxiety that images could eclipse and replace reality itself." },
        { era: "Andrei Tarkovsky (20th c.)", text: "Cinema as icon: images that restore stillness, conscience, and real presence." },
        { era: "Baudrillard & AI (20th–21st c.)", text: "The Simulacrum is a copy without an original — screens replacing lived reality." },
      ],
    },
  },
  {
    id: "theodicy",
    term: "Θεοδικία (Theodicy)",
    relatedNodes: ["job", "augustine", "dostoevsky", "kierkegaard", "ricoeur", "levinas"],
    ka: {
      title: "„თეოდიცეა“ — რატომ არსებობს უმიზეზო ტანჯვა?",
      stages: [
        { era: "იობის წიგნი (ძვ.წ. VI ს.)", text: "ანგრევს მარტივ სქემას („ცუდი მხოლოდ ცოდვილს ემართება“) და ამართლებს ადამიანის გულწრფელ პროტესტს." },
        { era: "წმ. ავგუსტინე და დიონისე", text: "ბოროტება დამოუკიდებელი არსება კი არა, სიკეთის ნაკლებობა და თავისუფლების ბოროტად გამოყენებაა." },
        { era: "დოსტოევსკი (XIX ს.)", text: "ივან კარამაზოვის აჯანყება („ბავშვის ერთი ცრემლი“) — ტანჯვა თეორიით არ იხსნება, მხოლოდ თანაგრძნობით იძლევა." },
        { era: "რიკიორი და ლევინასი (XX ს.)", text: "ბოროტება არ არის მხოლოდ „ასახსნელი პრობლემა“, არამედ ძახილი პასუხისმგებლობისა და მოქმედებისკენ." },
      ],
    },
    en: {
      title: "'Theodicy' — Confronting Innocent Suffering Honestly",
      stages: [
        { era: "Book of Job (6th c. BC)", text: "Shatters shallow moral bookkeeping and vindicates honest human protest." },
        { era: "Augustine & Dionysius", text: "Evil has no independent substance; it is privation of good and distorted freedom." },
        { era: "Dostoevsky (19th c.)", text: "Ivan Karamazov's rebellion shows suffering is never solved by cold theory — only met by active love." },
        { era: "Ricoeur & Levinas (20th c.)", text: "Suffering is less a puzzle to explain away than a summons to solidarity and care." },
      ],
    },
  },
  {
    id: "nepsis-consciousness",
    term: "Νῆψις · ცნობიერების ძალისხმევა",
    relatedNodes: ["stoics", "evagrius", "socrates", "mamardashvili", "simone-weil", "arendt"],
    ka: {
      title: "„ნეფსისი და ძალისხმევა“ — როგორ არ ჩავიძინოთ შინაგანად?",
      stages: [
        { era: "სოკრატე და სტოიკოსები", text: "„გამოუკვლეველი ცხოვრება საცხოვრებლად არ ღირს“ — საკუთარ აზრებზე დაკვირვება." },
        { era: "ევაგრე პონტოელი (IV ს.)", text: "ნეფსისი (სიფხიზლე): აზრი თავისით მოდის, მაგრამ მისი გაჩერება ან გაშვება ჩვენს ყურადღებაზეა დამოკიდებული." },
        { era: "ჰანა არენდტი (XX ს.)", text: "„ბოროტების ბანალურობა“ ჩნდება იქ, სადაც ადამიანი უარს ამბობს აზროვნებაზე და ინერციას ემორჩილება." },
        { era: "მერაბ მამარდაშვილი (XX ს.)", text: "„ადამიანი არის ძალისხმევა დროში“ — თუ არ იღვიძებ, აზრი და თავისუფლება მაშინვე კვდება." },
      ],
    },
    en: {
      title: "'Nepsis & Wakeful Effort' — Staying Mentally Awake",
      stages: [
        { era: "Socrates & Stoics", text: "'The unexamined life is not worth living' — disciplined attention to one's own judgments." },
        { era: "Evagrius Ponticus (4th c.)", text: "Nepsis (watchfulness): intrusive thoughts arrive uninvited, yet whether they linger is up to us." },
        { era: "Hannah Arendt (20th c.)", text: "The 'banality of evil' grows wherever people surrender thinking to routine and conformity." },
        { era: "Merab Mamardashvili (20th c.)", text: "'Man is an effort in time' — living thought survives only while we actively hold it awake." },
      ],
    },
  },
  {
    id: "synergy",
    term: "Συνεργία (Synergy)",
    relatedNodes: ["romans", "james", "augustine", "maximus", "palamas"],
    ka: {
      title: "„სინერგია“ — მადლისა და თავისუფალი ნების თანამშრომლობა",
      stages: [
        { era: "პავლე და იაკობი (I ს.)", text: "რწმენა (მადლის მიღება) და საქმენი (თავისუფალი პასუხი) ერთი ცოცხალი რეალობის ორი მხარეა." },
        { era: "ავგუსტინე vs პელაგიუსი (V ს.)", text: "დასავლური დავა: ადამიანი მხოლოდ საკუთარი ძალით ვერ იკურნება, მაგრამ არც უსულო მარიონეტია." },
        { era: "მაქსიმე აღმსარებელი (VII ს.)", text: "სინერგია: ღმერთი ადამიანის თავისუფლებას არ არღვევს — იგი მასთან თანამშრომლობს." },
        { era: "პრაქტიკული აზრი", text: "არც პასიური ლოდინი და არც ამპარტავნული თვითკმარობა — ნამდვილი ზრდა დიალოგში ხდება." },
      ],
    },
    en: {
      title: "'Synergy' — Cooperation of Grace and Freedom",
      stages: [
        { era: "Paul & James (1st c.)", text: "Trusting grace and acting in mercy form two sides of one living reality." },
        { era: "Augustine vs. Pelagius (5th c.)", text: "Humans cannot heal themselves by sheer pride, yet are never reduced to puppets." },
        { era: "Maximus the Confessor (7th c.)", text: "Synergy: divine love never overrides human freedom, but invites free partnership." },
        { era: "Lived Meaning", text: "Neither passive fatalism nor arrogant self-sufficiency — true growth happens in partnership." },
      ],
    },
  },
  {
    id: "natality",
    term: "Initium · Natality (ახალი დასაწყისი)",
    relatedNodes: ["gen-1", "augustine", "arendt", "levinas"],
    ka: {
      title: "„ახალი დასაწყისი“ — რატომ არ არის მომავალი განწირული?",
      stages: [
        { era: "დაბადება 1", text: "შექმნა ნიშნავს, რომ სამყაროში სრულიად ახალი რეალობის დაწყება შესაძლებელია." },
        { era: "წმ. ავგუსტინე (V ს.)", text: "„იმისათვის, რომ არსებულიყო დასაწყისი, შეიქმნა ადამიანი.“" },
        { era: "ჰანა არენდტი (XX ს.)", text: "ადამიანები სიკვდილისთვის კი არა, ახალი დასაწყისისთვის (Natality) იბადებიან — პატიება წყვეტს შურისძიების ჯაჭვს." },
        { era: "თანამედროვე მნიშვნელობა", text: "ისტორია არ არის დაპროგრამებული მანქანა: ერთი თავისუფალი ქმედება მთელ დინებას ცვლის." },
      ],
    },
    en: {
      title: "'Natality' — The Human Power to Begin Anew",
      stages: [
        { era: "Genesis 1", text: "Creation establishes that genuine newness can enter the world." },
        { era: "St. Augustine (5th c.)", text: "'That a beginning be made, humanity was created.'" },
        { era: "Hannah Arendt (20th c.)", text: "Humans are born not to die, but to begin — forgiveness breaks endless cycles of vengeance." },
        { era: "Modern Relevance", text: "History is never a closed deterministic loop: one free act can open a new future." },
      ],
    },
  },
  {
    id: "typology-chiasm",
    term: "Τύπος · Χιασμός (ტიპოლოგია და ხიაზმი)",
    relatedNodes: ["gen-1", "exodus", "isa-53", "john-1", "revelation", "ricoeur"],
    ka: {
      title: "„ტიპოლოგია და ხიაზმი“ — როგორ აგებს ბიბლია შინაგან არქიტექტურას?",
      stages: [
        { era: "ძველი აღთქმა", text: "ავტორები ტექსტს სარკისებურად (A → B → C → B' → A') აწყობდნენ, რომ მთავარი აზრი ცენტრში (C) გამოჩენილიყო." },
        { era: "ახალი აღთქმა", text: "ძველი სიმბოლოები (პასექის კრავი, სინას მთა, სიცოცხლის ხე) ბრუნდება ახალ, უფრო ღრმა მასშტაბში — ეს არის ტიპოლოგია." },
        { era: "ოთხშრიანი კითხვა (Quadriga)", text: "შუა საუკუნეებამდე ტექსტი არასდროს იკითხებოდა ბრტყლად: ისტორიული, სიმბოლური, ეთიკური და მისტიკური შრეები ერთად მუშაობდა." },
        { era: "პოლ რიკიორი (XX ს.)", text: "„სიმბოლო გვაძლევს სააზროვნოს“ — პოეტური სტრუქტურა ადამიანურ გამოცდილებას ყველაზე ღრმად იტევს." },
      ],
    },
    en: {
      title: "'Typology & Chiasm' — The Hidden Architecture of Scripture",
      stages: [
        { era: "Old Testament", text: "Authors arranged passages as mirrors (A → B → C → B' → A') placing the decisive message at the center (C)." },
        { era: "New Testament", text: "Earlier patterns (Passover, Sinai, Tree of Life) return on a wider cosmic scale — called Typology." },
        { era: "Fourfold Reading (Quadriga)", text: "Classical readers refused flat literalism, reading historical, symbolic, ethical, and mystical layers together." },
        { era: "Paul Ricoeur (20th c.)", text: "'The symbol gives rise to thought' — layered narrative holds human meaning deeper than flat prose." },
      ],
    },
  },
];

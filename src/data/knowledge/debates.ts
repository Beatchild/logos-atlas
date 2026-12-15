import type { Debate } from "@/domain/types";

export const DEBATES: Debate[] = [
  {
    id: "athens-jerusalem",
    year: "~200 AD",
    participants: ["tertullian", "clement-alexandria"],
    ka: {
      title: "რა საერთო აქვს ათენს იერუსალიმთან?",
      subtitle: "რწმენა და ფილოსოფია: დაპირისპირება თუ დიალოგი?",
      sideA: {
        name: "ტერტულიანე (კართაგენი)",
        thesis: "„რა საერთო აქვს ათენს იერუსალიმთან?“ — გამოცხადება თვითკმარია; აკადემიური სისტემები ხშირად აცივებენ და ამახინჯებენ სახარების ცოცხალ პარადოქსს.",
        root: "1 კორ. 1:20 · გამოცხადების უნიკალურობა",
      },
      sideB: {
        name: "კლიმენტ ალექსანდრიელი",
        thesis: "„როგორც რჯული იყო აღმზრდელი ებრაელთათვის, ისე ფილოსოფია იყო ბერძენთათვის გზა ქრისტესკენ.“ — ყველა ჭეშმარიტება ერთი ლოგოსისგან მოდის.",
        root: "იოანე 1:9 · საქმე 17:28 (არეოპაგი)",
      },
      legacy: "ქართულმა კულტურამ (გელათის აკადემია, იოანე პეტრიწი) გადამწყვეტად აირჩია კლიმენტის დიალოგის გზა — „მეორე ათენი“ და „მეორე იერუსალიმი“ ერთ სივრცეში.",
    },
    en: {
      title: "What Has Athens to Do with Jerusalem?",
      subtitle: "Faith & Philosophy: Collision or Dialogue?",
      sideA: {
        name: "Tertullian of Carthage",
        thesis: "'What indeed has Athens to do with Jerusalem?' Revelation stands on its own; forcing the Gospel into Greek metaphysical systems distorts it.",
        root: "1 Cor 1:20 · Singularity of Revelation",
      },
      sideB: {
        name: "Clement of Alexandria",
        thesis: "'Philosophy was to the Greeks what the Law was to the Hebrews — a tutor leading toward Truth.' Wherever truth appears, it belongs to the Logos.",
        root: "John 1:9 · Acts 17:28 (Areopagus)",
      },
      legacy: "Still alive in every debate over faith, reason, and science. Medieval Georgia's Gelati Academy decisively embraced Clement's path of synthesis.",
    },
  },
  {
    id: "nicaea-arius-athanasius",
    year: "325 AD",
    participants: ["nicaea-325", "athanasius", "proverbs"],
    ka: {
      title: "არიოზი vs წმ. ათანასე — ვინ არის ლოგოსი?",
      subtitle: "ნიკეის I მსოფლიო კრების არსი 30 წამში",
      sideA: {
        name: "არიოზი (ალექსანდრია)",
        thesis: "ღმერთი აბსოლუტურად ერთია და მიუწვდომელი; ლოგოსი არის უმაღლესი ქმნილება („იყო დრო, როცა ძე არ იყო“), შუამავალი ღმერთსა და სამყაროს შორის.",
        root: "იგავნი 8:22 · მკაცრი მონარქიანიზმი",
      },
      sideB: {
        name: "წმ. ათანასე ალექსანდრიელი",
        thesis: "თუ ძე ქმნილებაა, ქმნილება ქმნილებას ვერ განაღმრთობს. ქრისტე მამის ერთარსია (Homoousios) — თავად შემოქმედი შემოვიდა ისტორიაში.",
        root: "იოანე 1:1 · თეოზისის ლოგიკა",
      },
      legacy: "ამ ერთი სიტყვით (Homoousios) ეკლესიამ დაამტკიცა, რომ ღმერთი შორეული აბსტრაქცია კი არა, ადამიანთან უშუალო ურთიერთობაში შემომსვლელია.",
    },
    en: {
      title: "Arius vs. St. Athanasius — Who Is the Logos?",
      subtitle: "The Core of Nicaea (325) in 30 Seconds",
      sideA: {
        name: "Arius of Alexandria",
        thesis: "God is strictly solitary; the Logos is the highest created being ('there was when the Son was not'), acting as an intermediary.",
        root: "Proverbs 8:22 · Strict Monotheistic Hierarchy",
      },
      sideB: {
        name: "St. Athanasius of Alexandria",
        thesis: "Only God can save and divinize creation. The Son is of one essence (Homoousios) with the Father — God Himself entered human suffering.",
        root: "John 1:1 · Logic of Theosis",
      },
      legacy: "Defined the Nicene Creed shared globally across Orthodox, Catholic, and Protestant traditions.",
    },
  },
  {
    id: "augustine-pelagius",
    year: "415 AD",
    participants: ["augustine", "romans"],
    ka: {
      title: "თავისუფალი ნება vs მადლი",
      subtitle: "შეუძლია თუ არა ადამიანს მხოლოდ საკუთარი ძალით სრულყოფილება?",
      sideA: {
        name: "პელაგიუსი (ბრიტანეთი / რომი)",
        thesis: "თუ ადამიანს ეკისრება პასუხისმგებლობა, ესე იგი მას ბუნებით შეუძლია სიკეთის არჩევა მხოლოდ საკუთარი ნების დისციპლინით.",
        root: "სტოიკური მორალური ავტონომია",
      },
      sideB: {
        name: "წმ. ავგუსტინე",
        thesis: "ადამიანის ნება შინაგანად გაორებულია („რაც მინდა, იმას არ ვაკეთებ“) — ნამდვილი თავისუფლება იწყება არა ამპარტავნებით, არამედ მადლით განკურნებით.",
        root: "რომ. 7:15–25 · აღსარებანი VIII",
      },
      legacy: "აღმოსავლეთის მამებმა (მაქსიმე, კასიანე) ამ ორ პოლუსს შორის „სინერგიის“ (ღვთისა და ადამიანის თავისუფალი თანამშრომლობის) გზა აირჩიეს.",
    },
    en: {
      title: "Free Will vs. Grace",
      subtitle: "Can Humanity Perfect Itself by Effort Alone?",
      sideA: {
        name: "Pelagius",
        thesis: "Moral obligation implies natural capacity: human beings can choose goodness purely through disciplined willpower.",
        root: "Stoic Moral Autonomy",
      },
      sideB: {
        name: "St. Augustine",
        thesis: "The human will is internally fractured ('the good I want, I do not do'); authentic freedom is healed by grace awakening love.",
        root: "Romans 7:15–25 · Confessions VIII",
      },
      legacy: "Eastern Fathers charted a third way between both poles: Synergy — free divine-human cooperation.",
    },
  },
  {
    id: "chalcedon-debate",
    year: "451 AD",
    participants: ["chalcedon-451", "maximus"],
    ka: {
      title: "ერთი ბუნება თუ ორი ბუნება ქრისტეში?",
      subtitle: "ქალკედონის კრება — როგორ ერთიანდება უსასრულო და სასრული",
      sideA: {
        name: "მონოფიზიტური / მიაფიზიტური ხაზი",
        thesis: "ქრისტეს ერთიანობის დასაცავად ხაზგასმულია „ერთი განხორციელებული ბუნება“ — შიში, რომ ორ ბუნებაზე საუბარი პიროვნებას ორად გაყოფს.",
        root: "ალექსანდრიული ერთობის ტრადიცია",
      },
      sideB: {
        name: "ქალკედონის ფორმულა და წმ. მაქსიმე",
        thesis: "ერთი პიროვნება ორ სრულ ბუნებაში — „შეურევნელად და განუყოფელად“. ადამიანური ბუნება ღმერთში კი არ დნება, არამედ მთელი სისავსით ცოცხლობს.",
        root: "ფილიპ. 2 · გრიგოლ ღვთისმეტყველი",
      },
      legacy: "დღეს თანამედროვე ეკუმენური დიალოგი აღიარებს, რომ ქალკედონელებსა და აღმოსავლეთის უძველეს ეკლესიებს შორის დავა დიდწილად ტერმინოლოგიური იყო.",
    },
    en: {
      title: "One Nature or Two Natures in Christ?",
      subtitle: "Chalcedon (451) — How Infinite Meets Finite",
      sideA: {
        name: "Miaphysite Concern",
        thesis: "Emphasizes 'one incarnate nature' out of fear that speaking of two natures could fracture Christ into two separate subjects.",
        root: "Alexandrian Emphasis on Unity",
      },
      sideB: {
        name: "Chalcedon & St. Maximus",
        thesis: "One Person in two full natures — 'without confusion, without division'. Humanity is never dissolved by divinity; it shines at full capacity.",
        root: "Philippians 2 · Gregory of Nazianzus",
      },
      legacy: "Modern scholarship recognizes much of the historic Eastern-Oriental split stemmed from Greek/Syriac translation friction.",
    },
  },
  {
    id: "iconoclasm-damascus",
    year: "730 AD",
    participants: ["john-damascus", "tarkovsky"],
    ka: {
      title: "ხატმებრძოლები vs წმ. იოანე დამასკელი",
      subtitle: "შეიძლება თუ არა უხილავი ღმერთის გამოხატვა ხელოვნებაში?",
      sideA: {
        name: "ბიზანტიელი ხატმებრძოლები",
        thesis: "ძველი აღთქმის მეორე მცნება კრძალავს გამოსახულებას — უსასრულო ღმერთის ხაზებსა და საღებავებში ჩასმა კერპთაყვანისმცემლობაა.",
        root: "გამოსვლა 20:4 · სპირიტუალიზმი",
      },
      sideB: {
        name: "წმ. იოანე დამასკელი",
        thesis: "განკაცებამ მატერია აკურთხა: „არ ვეთაყვანები საღებავს, არამედ იმას, ვინც ჩემ გამო ხილული გახდა“. ხატი ფანჯარაა და არა კერპი.",
        root: "იოანე 1:14 · კოლასელთა 1:15",
      },
      legacy: "დამასკელის გამარჯვებამ გადაარჩინა ბიზანტიური და ქართული ფრესკა, ტიხრული მინანქარი და მთელი ევროპული ვიზუალური ხელოვნება.",
    },
    en: {
      title: "Iconoclasts vs. St. John of Damascus",
      subtitle: "Can Sacred Art Depict the Invisible?",
      sideA: {
        name: "Byzantine Iconoclasts",
        thesis: "The Second Commandment forbids graven images — circumscribing infinite Spirit in wood and pigment risks idolatry.",
        root: "Exodus 20:4 · Radical Spiritualism",
      },
      sideB: {
        name: "St. John of Damascus",
        thesis: "Incarnation vindicated matter: honor passes from the image to its prototype. Icons are windows of contemplation, never idols.",
        root: "John 1:14 · Colossians 1:15",
      },
      legacy: "Saved Byzantine iconography, Georgian frescoes and cloisonné enamel, and helped legitimize visual art across Europe.",
    },
  },
  {
    id: "palamas-barlaam",
    year: "1341 AD",
    participants: ["palamas", "dionysius", "aristotle"],
    ka: {
      title: "სილოგიზმი vs ცოცხალი გამოცდილება",
      subtitle: "გრიგოლ პალამა vs ბარლაამ კალაბრიელი — ისიქასტური პოლემიკა",
      sideA: {
        name: "ბარლაამ კალაბრიელი",
        thesis: "ღმერთი აბსოლუტურად მიუწვდომელია — მასზე მხოლოდ ირიბად, ფილოსოფიური ლოგიკითა და საერო მეცნიერებით შეგვიძლია მსჯელობა.",
        root: "არისტოტელეს დიალექტიკა · სქოლასტიკა",
      },
      sideB: {
        name: "წმ. გრიგოლ პალამა",
        thesis: "ღვთის არსი მიუწვდომელია, მაგრამ მისი შეუქმნელი ენერგიები რეალურად განიცდება სიჩუმესა და სიყვარულში. ადამიანი მთლიანად (სხეულითაც) იმეცნებს.",
        root: "მათე 17 (თაბორი) · წმ. მაქსიმე",
      },
      legacy: "განსაზღვრა აღმოსავლეთისა და დასავლეთის ფილოსოფიური განსხვავება და დღემდე აინტერესებს თანამედროვე ფენომენოლოგებს.",
    },
    en: {
      title: "Syllogism vs. Lived Encounter",
      subtitle: "St. Gregory Palamas vs. Barlaam of Calabria",
      sideA: {
        name: "Barlaam of Calabria",
        thesis: "God is wholly beyond direct perception; we approach Him only indirectly via philosophical reasoning and secular learning.",
        root: "Aristotelian Logic · Early Humanism",
      },
      sideB: {
        name: "St. Gregory Palamas",
        thesis: "Unknowable in essence, yet truly encountered in uncreated energies. Truth is grasped not by detached intellect alone, but by the whole transfigured person.",
        root: "Matt 17 (Tabor) · St. Maximus",
      },
      legacy: "Shaped Eastern Christian epistemology and resonates deeply with modern phenomenology.",
    },
  },
  {
    id: "paul-james-faith-works",
    year: "~60 AD",
    participants: ["romans", "james"],
    ka: {
      title: "რწმენა vs საქმეები — პავლე და იაკობი",
      subtitle: "ახალი აღთქმის ყველაზე ცნობილი შიდა დაძაბულობა",
      sideA: {
        name: "პავლე მოციქული (რომაელთა 3:28)",
        thesis: "„ადამიანი გამართლდება რწმენით, რჯულის საქმეთა გარეშე“ — ღვთის სიყვარული საჩუქარია და არა ფორმალური რიტუალებით ნაყიდი ხელფასი.",
        root: "დაბადება 15:6 · მადლის უპირატესობა",
      },
      sideB: {
        name: "იაკობ მოციქული (იაკობი 2:24)",
        thesis: "„ადამიანი გამართლდება საქმეებით და არა მხოლოდ რწმენით“ — მხოლოდ ინტელექტუალური დათანხმება, რომელსაც მოწყალება არ მოსდევს, მკვდარია.",
        root: "ზირაქი · ამოსი · მოქმედი თანაგრძნობა",
      },
      legacy: "წმინდა მამები აჩვენებენ, რომ პავლე ებრძვის „რიტუალურ სიამაყეს“, იაკობი კი — „უსაქმურ, ცარიელ სიტყვებს“: ორივე სიყვარულით მოქმედ რწმენაზე საუბრობს.",
    },
    en: {
      title: "Faith vs. Works — Paul & James",
      subtitle: "The New Testament's Most Famous Productive Tension",
      sideA: {
        name: "Paul (Romans 3:28)",
        thesis: "'A person is justified by faith apart from works of the law' — grace is a gift, never a wage earned by boundary rituals.",
        root: "Genesis 15:6 · Primacy of Grace",
      },
      sideB: {
        name: "James (James 2:24)",
        thesis: "'A person is justified by works and not by faith alone' — passive intellectual assent that ignores a hungry neighbor is dead.",
        root: "Sirach · Amos · Active Compassion",
      },
      legacy: "Classic exegesis reconciles both: Paul counters legalistic pride; James counters lifeless slogans — both converge on 'faith working through love'.",
    },
  },
  {
    id: "slavery-nyssa-antiquity",
    year: "379 AD",
    participants: ["gregory-nyssa", "gen-1", "aristotle"],
    ka: {
      title: "„ბუნებრივი მონა“ vs ღვთის ხატი (Imago Dei)",
      subtitle: "არისტოტელე vs წმ. გრიგოლ ნოსელი",
      sideA: {
        name: "ანტიკური კონსენსუსი (არისტოტელე)",
        thesis: "„ზოგი ადამიანი ბუნებით მბრძანებლად იბადება, ზოგი კი — მონად“ — მონობა ცივილიზაციის ეკონომიკური და ბუნებრივი საყრდენია.",
        root: "არისტოტელე, „პოლიტიკა“ I.5",
      },
      sideB: {
        name: "წმ. გრიგოლ ნოსელი (IV ს.)",
        thesis: "„ვის შეუძლია იყიდოს ან გაყიდოს ის, ვინც მთელი დედამიწის ბატონად და ღვთის ხატად შეიქმნა?“ — მონობა შემოქმედის შეურაცხყოფაა.",
        root: "დაბადება 1:27 · IV ჰომილია ეკლესიასტეზე",
      },
      legacy: "IV საუკუნის ეს ქადაგება 1,400 წლით უსწრებს თანამედროვე აბოლიციონიზმს და ადამიანის თანასწორი ღირსების ფილოსოფიას.",
    },
    en: {
      title: "'Natural Slaves' vs. Imago Dei",
      subtitle: "Aristotle vs. St. Gregory of Nyssa (379 AD)",
      sideA: {
        name: "Classical Consensus (Aristotle)",
        thesis: "'From the hour of their birth, some are marked out for subjection, others for rule' — slavery is natural and economically necessary.",
        root: "Aristotle, Politics I.5",
      },
      sideB: {
        name: "St. Gregory of Nyssa",
        thesis: "'For what price could you buy the ruler of the whole earth made in the image of God?' Owning another human being is arrogant usurpation.",
        root: "Genesis 1:27 · Homily IV on Ecclesiastes",
      },
      legacy: "Anticipated modern abolitionism and universal human rights by 1,400 years.",
    },
  },
  {
    id: "science-faith-cosmos",
    year: "1619–1927",
    participants: ["kepler", "lemaitre", "gen-1"],
    ka: {
      title: "მეცნიერება და რწმენა: ომი თუ საერთო ფესვი?",
      subtitle: "კეპლერი, ავგუსტინე და ჟორჟ ლემეტრი კონფლიქტის მითის წინააღმდეგ",
      sideA: {
        name: "„მუდმივი კონფლიქტის“ თეზისი (XIX ს.)",
        thesis: "მეცნიერება და რელიგია ურთიერთგამომრიცხავია — კოსმოსის ფიზიკური ახსნა გამორიცხავს თეოლოგიურ საზრისს.",
        root: "XIX საუკუნის პოზიტივიზმი",
      },
      sideB: {
        name: "ავგუსტინე, კეპლერი და ჟორჟ ლემეტრი",
        thesis: "მეცნიერება იკვლევს „როგორ“ მუშაობს სამყარო, თეოლოგია და ფილოსოფია — „რატომ“ არსებობს იგი. Big Bang-ის ავტორიც მღვდელი-ფიზიკოსი იყო.",
        root: "იოანე 1:1 (Logos) · სიბრძნე 11:20",
      },
      legacy: "თანამედროვე მეცნიერების ისტორიკოსთა უმრავლესობა უარყოფს მარტივ „კონფლიქტის მითს“ და რთულ, ნაყოფიერ დიალოგს ხედავს.",
    },
    en: {
      title: "Science & Faith: Warfare or Shared Roots?",
      subtitle: "Augustine, Kepler & Lemaître vs. The Conflict Myth",
      sideA: {
        name: "19th-Century Warfare Thesis",
        thesis: "Science and religion are locked in zero-sum combat; physical explanation leaves no space for ultimate meaning.",
        root: "19th-c. Positivism",
      },
      sideB: {
        name: "Augustine, Kepler & Lemaître",
        thesis: "Science maps how the cosmos unfolds; philosophy and theology ask why there is intelligible order at all. Even the Big Bang's pioneer was a priest-physicist.",
        root: "John 1:1 (Logos) · Wisdom 11:20",
      },
      legacy: "Contemporary historians of science overwhelmingly reject the simplistic warfare myth in favor of complex dialogue.",
    },
  },
  {
    id: "inquisitor-freedom",
    year: "1880 AD",
    participants: ["dostoevsky", "job", "kierkegaard"],
    ka: {
      title: "უსაფრთხო პური vs მძიმე თავისუფლება",
      subtitle: "დოსტოევსკის „დიდი ინკვიზიტორი“ — თანამედროვე სამყაროს დილემა",
      sideA: {
        name: "დიდი ინკვიზიტორი",
        thesis: "ადამიანს თავისუფლება არ სჭირდება — ის მძიმეა. მიეცი ხალხს პური, კომფორტი და ავტორიტეტი, და ისინი სიხარულით ჩაგაბარებენ საკუთარ სინდისს.",
        root: "ტოტალიტარიზმისა და კონსუმერიზმის ცდუნება",
      },
      sideB: {
        name: "ქრისტეს სიჩუმე (დოსტოევსკი & კირკეგორი)",
        thesis: "იძულებითი ბედნიერება ადამიანს მექანიზმად აქცევს. სიყვარული და ღირსება მხოლოდ რისკიან, თავისუფალ არჩევანში არსებობს.",
        root: "იობი · მათე 4 · თავისუფლების დრამა",
      },
      legacy: "XXI საუკუნის ალგორითმებისა და ავტომატიზებული კომფორტის ეპოქაში „დიდი ინკვიზიტორის“ კითხვა უფრო მწვავეა, ვიდრე ოდესმე.",
    },
    en: {
      title: "Guaranteed Bread vs. Costly Freedom",
      subtitle: "Dostoevsky's Grand Inquisitor — Modernity's Dilemma",
      sideA: {
        name: "The Grand Inquisitor",
        thesis: "Humanity cannot bear the burden of freedom — give people guaranteed bread, distraction, and authority, and they gladly surrender conscience.",
        root: "Authoritarian & Algorithmic Comfort",
      },
      sideB: {
        name: "The Silent Kiss (Dostoevsky & Kierkegaard)",
        thesis: "Coerced goodness turns humans into piano keys. Dignity and love exist only where freedom remains real.",
        root: "Job · Matthew 4 · Drama of Freedom",
      },
      legacy: "In an age of algorithmic optimization and curated comfort, the Grand Inquisitor feels uncannily prophetic.",
    },
  },
  {
    id: "damascus-baudrillard-image",
    year: "730 AD ↔ 1981 AD",
    participants: ["john-damascus", "baudrillard", "tarkovsky"],
    ka: {
      title: "ხატი თუ სიმულაკრი? — რეალობა ეკრანების ეპოქაში",
      subtitle: "იოანე დამასკელი (VIII ს.) vs ჟან ბოდრიარი (XX ს.)",
      sideA: {
        name: "იოანე დამასკელი (ხატი როგორც ფანჯარა)",
        thesis: "ჭეშმარიტი ხატი (Eikon) არ ცვლის რეალობას — იგი გამჭვირვალე ფანჯარაა, რომლის მიღმაც ცოცხალი პირველსახე დგას. მატერია და ხელოვნება შეიძლება გახდეს ჭეშმარიტების გამტარი.",
        root: "ხატთა დაცვა I.16 · განკაცების ესთეტიკა",
      },
      sideB: {
        name: "ჟან ბოდრიარი (სიმულაკრი და ჰიპერრეალობა)",
        thesis: "მასმედიისა და ალგორითმების სამყაროში გამოსახულება წყვეტს კავშირს ორიგინალთან და თავად ხდება რეალობის შემცვლელი — იბადება სიმულაკრი, ასლი პირველსახის გარეშე.",
        root: "სიმულაკრები და სიმულაცია (1981)",
      },
      legacy: "XXI საუკუნის გენერაციული AI-სა და სოციალური ქსელების ეპოქაში ეს 1300-წლიანი დიალოგი გვეხმარება განვასხვავოთ ცოცხალი ხელოვნება (ხატი) და ცარიელი ილუზია (სიმულაკრი).",
    },
    en: {
      title: "Icon or Simulacrum? — Reality in the Age of Screens",
      subtitle: "John of Damascus (8th c.) vs. Jean Baudrillard (20th c.)",
      sideA: {
        name: "John of Damascus (Icon as Window)",
        thesis: "A true Icon (Eikon) never replaces reality — it is a transparent window honoring a living Prototype beyond itself. Matter and art can genuinely mediate presence.",
        root: "On the Divine Images I.16 · Incarnational Aesthetics",
      },
      sideB: {
        name: "Jean Baudrillard (Simulacrum & Hyperreality)",
        thesis: "Under mass media and digital screens, images sever their link to any original and substitute themselves for reality — producing pure simulacra.",
        root: "Simulacra and Simulation (1981)",
      },
      legacy: "In the era of generative AI and infinite feeds, this 1,300-year dialogue helps distinguish art that reveals reality from illusion that replaces it.",
    },
  },
  {
    id: "dostoevsky-nietzsche-freedom",
    year: "1880–1888 AD",
    participants: ["nietzsche", "dostoevsky", "kierkegaard"],
    ka: {
      title: "თანაგრძნობა თუ ძალაუფლების ნება?",
      subtitle: "დოსტოევსკი vs ნიცშე — პასუხი ნიჰილიზმის უფსკრულზე",
      sideA: {
        name: "ფრიდრიხ ნიცშე",
        thesis: "ტრადიციული მორალი („ღმერთი მოკვდა“) სიცოცხლის დამთრგუნველი სუსტთა იარაღია; ადამიანმა თავად უნდა შექმნას ახალი ღირებულებები ძალაუფლების ნებით.",
        root: "მორალის გენეალოგია · ზეკაცი",
      },
      sideB: {
        name: "თ. დოსტოევსკი (და კირკეგორი)",
        thesis: "როდესაც ადამიანი საკუთარ თავს ღმერთად აცხადებს („ყოველივე ნებადართულია“), იგი თავისუფლებას კი არა, თვითგანადგურებასა და ტირანიას შობს; ადამიანს მხოლოდ თანაგრძნობა გადაარჩენს.",
        root: "ძმები კარამაზოვები · იოანე 12:24",
      },
      legacy: "XX საუკუნის ტოტალიტარულმა კატასტროფებმა აჩვენა, რამდენად წინასწარმეტყველური იყო ორივე მოაზროვნის დიაგნოზი ნიჰილიზმზე.",
    },
    en: {
      title: "Compassion or Will to Power?",
      subtitle: "Dostoevsky vs. Nietzsche — Confronting the Abyss of Nihilism",
      sideA: {
        name: "Friedrich Nietzsche",
        thesis: "Traditional compassion suppresses vitality ('God is dead'); humanity must transcend herd morality and forge new values through the Will to Power.",
        root: "Genealogy of Morality · Übermensch",
      },
      sideB: {
        name: "Fyodor Dostoevsky (& Kierkegaard)",
        thesis: "When humans enthrone themselves as absolute ('all is permitted'), freedom collapses into cruelty and despair; only uncoerced mercy preserves human dignity.",
        root: "The Brothers Karamazov · John 12:24",
      },
      legacy: "The tragedies of the 20th century vindicated how deeply both thinkers diagnosed the crisis of modern meaning.",
    },
  },
  {
    id: "mamardashvili-arendt-conscience",
    year: "1963–1990 AD",
    participants: ["mamardashvili", "arendt", "socrates"],
    ka: {
      title: "პიროვნული სინდისი vs კოლექტიური ილუზია",
      subtitle: "მერაბ მამარდაშვილი & ჰანა არენდტი — ტოტალიტარული უაზრობის წინააღმდეგ",
      sideA: {
        name: "კოლექტიური კონფორმიზმი („ბოროტების ბანალურობა“)",
        thesis: "„მე მხოლოდ ბრძანებას ვასრულებდი“ ან „უმრავლესობა ასე ფიქრობს“ — უარი საკუთარ აზროვნებაზე, რომელიც უსახო იდეოლოგიასა და ბრბოს ძალას ქმნის.",
        root: "ინერციული აზროვნება · იდეოლოგიური ძილი",
      },
      sideB: {
        name: "მამარდაშვილი & არენდტი (სოკრატული ძალისხმევა)",
        thesis: "აზროვნება და სინდისი არ გადაიბარება: „ჭეშმარიტება სამშობლოზე მაღლა დგას“ (მამარდაშვილი) და ადამიანი ახალი დასაწყისისთვისაა შექმნილი (არენდტი / ავგუსტინე).",
        root: "სოკრატეს აპოლოგია · ავგუსტინე · ცნობიერების ძალისხმევა",
      },
      legacy: "თანამედროვე დემოკრატიისა და ქართული სამოქალაქო აზროვნების ყველაზე მწვავე ეთიკური კომპასი.",
    },
    en: {
      title: "Personal Conscience vs. Collective Illusion",
      subtitle: "Merab Mamardashvili & Hannah Arendt — Against Thoughtless Conformity",
      sideA: {
        name: "Collective Conformity ('Banality of Evil')",
        thesis: "'I was only following orders' or 'the majority agrees' — surrendering personal judgment to ideology and crowd inertia.",
        root: "Mental Automatism · Ideological Sleep",
      },
      sideB: {
        name: "Mamardashvili & Arendt (Socratic Wakefulness)",
        thesis: "Conscience cannot be outsourced: 'Truth stands higher than homeland' (Mamardashvili), and every person is born to initiate a new beginning (Arendt / Augustine).",
        root: "Socrates's Apology · Augustine · Effort of Thought",
      },
      legacy: "A timeless civic and ethical compass for free societies and contemporary Georgian thought.",
    },
  },
];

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
];

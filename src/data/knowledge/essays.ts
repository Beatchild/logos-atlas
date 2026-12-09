import type { VisualEssay } from "@/domain/types";

export const ESSAYS: VisualEssay[] = [
  {
    id: "fourth-century-person",
    readTime: "4 min",
    era: "patristic",
    featuredNodes: ["gen-1", "basil-great", "st-macrina", "gregory-nyssa"],
    ka: {
      title: "როგორ მოიგონა IV საუკუნემ თანამედროვე ადამიანი",
      subtitle: "გზა ანტიკური თეატრის ნიღბიდან კაპადოკიელების „პიროვნებამდე“ და მონობის გაუქმებამდე",
      sections: [
        {
          heading: "1. სანამ „პიროვნება“ არსებობდა",
          body: "ძველ ათენსა და რომში ადამიანი უპირველესად როლი იყო — მოქალაქე, მონა, მამა, ჯარისკაცი. ბერძნული სიტყვა prosopon და ლათინური persona თეატრალურ ნიღაბს ნიშნავდა. ინდივიდის სიცოცხლე კოსმოსისა და სახელმწიფოს ნაწილი იყო და არა შეუცვლელი სამყარო.",
          focusNodeId: "plato",
        },
        {
          heading: "2. კაპადოკიური გარდატეხა",
          body: "IV საუკუნეში ბასილი დიდმა, გრიგოლ ღვთისმეტყველმა, წმ. მაკრინემ და გრიგოლ ნოსელმა გააკეთეს რადიკალური სვლა: მათ დააკავშირეს Hypostasis (რეალური არსებობა) და Prosopon (ურთიერთობა). პიროვნება გახდა უნიკალური, თავისუფალი და განუმეორებელი — და ზუსტად აქედან გააკეთა გრიგოლ ნოსელმა დასკვნა, რომ არცერთ ადამიანს არ აქვს უფლება, ფლობდეს მეორეს.",
          focusNodeId: "gregory-nyssa",
        },
        {
          heading: "3. კვალი დღევანდელ სამყაროში",
          body: "როცა დღეს ვსაუბრობთ ადამიანის ხელშეუხებელ ღირსებაზე, საჯარო საავადმყოფოებზე (ბასილიადა) და პიროვნების თავისუფლებაზე — ჩვენ ვსაუბრობთ იმ ენაზე, რომელიც IV საუკუნის კაპადოკიაში გამოიჭედა დაბადება 1:27-ისა და ბერძნული ფილოსოფიის შეხვედრაზე.",
          focusNodeId: "basil-great",
        },
      ],
    },
    en: {
      title: "How the 4th Century Invented the Modern Person",
      subtitle: "From Greek theater masks to Cappadocian personhood and antiquity's first abolitionist speech",
      sections: [
        {
          heading: "1. Before 'Person' Existed",
          body: "In classical Athens and Rome, a human being was first a civic role — citizen, slave, soldier. Prosopon and persona meant an actor's mask. Individual life served the polis rather than possessing absolute irreducible worth.",
          focusNodeId: "plato",
        },
        {
          heading: "2. The Cappadocian Breakthrough",
          body: "In the 4th century, Basil, Gregory of Nazianzus, St. Macrina, and Gregory of Nyssa fused Hypostasis (unique reality) with Prosopon (face-to-face relation). From Genesis 1:27 and this new grammar of personhood, Gregory of Nyssa drew an explosive conclusion in 379 AD: no human can ever own another human.",
          focusNodeId: "gregory-nyssa",
        },
        {
          heading: "3. Quietly Living Inside Modernity",
          body: "Whenever modern societies invoke universal human dignity, public hospitals (the Basiliad), or the irreducibility of a single person, we speak a vocabulary forged in 4th-century Cappadocia.",
          focusNodeId: "basil-great",
        },
      ],
    },
  },
  {
    id: "plato-meets-gelati",
    readTime: "4 min",
    era: "patristic",
    featuredNodes: ["plato", "proclus", "dionysius", "ephrem-mtsire", "petritsi", "rustaveli"],
    ka: {
      title: "როგორ შეხვდა პლატონი საქართველოს — გელათის აკადემია",
      subtitle: "ათონიდან შავ მთამდე და გელათამდე: ქართული ფილოსოფიის ოქროს ხიდი",
      sections: [
        {
          heading: "1. „მეორე ათენი“ კავკასიაში",
          body: "1106 წელს დავით აღმაშენებელმა გელათში დააარსა აკადემია, რომელსაც თანამედროვენი „სხუა ათინას“ და „მეორე იერუსალიმს“ უწოდებდნენ — ზუსტად ტერტულიანეს ძველი კითხვის ქართული პასუხი: ათენი და იერუსალიმი ერთ სივრცეში.",
          focusNodeId: "petritsi",
        },
        {
          heading: "2. იოანე პეტრიწის გამბედაობა",
          body: "პეტრიწმა ქართულად თარგმნა და განმარტა ათენის უკანასკნელი ნეოპლატონიკოსი პროკლე — და ამ პროცესში შექმნა აბსტრაქტული ქართული ფილოსოფიური ენა. მისი ტექსტი დღეს მსოფლიოში პროკლეს ერთ-ერთი უძველესი შემორჩენილი მოწმეა.",
          focusNodeId: "proclus",
        },
        {
          heading: "3. გზა რუსთაველამდე",
          body: "გიორგი მთაწმინდელის ბიბლიური ენა, ეფრემ მცირის დიონისე არეოპაგელი და პეტრიწის ნეოპლატონიზმი ერთ საუკუნეში შოთა რუსთაველის „ვეფხისტყაოსანში“ შეერთდა.",
          focusNodeId: "rustaveli",
        },
      ],
    },
    en: {
      title: "How Plato Met Georgia — Inside Gelati Academy",
      subtitle: "From Mount Athos and Black Mountain to 'Second Athens' in 12th-century Georgia",
      sections: [
        {
          heading: "1. 'Second Athens' in the Caucasus",
          body: "In 1106, King David IV founded Gelati Academy, hailed by chroniclers as both 'Second Athens' and 'Second Jerusalem' — Georgia's bold living answer to Tertullian's old antithesis.",
          focusNodeId: "petritsi",
        },
        {
          heading: "2. Ioane Petritsi's Bold Synthesis",
          body: "Petritsi translated and wrote a penetrating commentary on Proclus's Elements of Theology, inventing Georgian metaphysical vocabulary while weaving Neoplatonic unity together with John's Logos.",
          focusNodeId: "proclus",
        },
        {
          heading: "3. Flowering in Rustaveli",
          body: "A century of Georgian scholarly craft — Mtatsmindeli's Gospels, Ephrem Mtsire's Dionysius, and Petritsi's Gelati Platonism — burst into world poetry in Shota Rustaveli's Knight in the Panther's Skin.",
          focusNodeId: "rustaveli",
        },
      ],
    },
  },
  {
    id: "evagrius-and-burnout",
    readTime: "3 min",
    era: "modern",
    featuredNodes: ["evagrius", "pascal", "simone-weil", "job"],
    ka: {
      title: "ევაგრე პონტოელი და XXI საუკუნის დუმსქროლინგი",
      subtitle: "რატომ ესმის IV საუკუნის უდაბნოს ბერს შენი ყურადღების კრიზისი ყველაზე ზუსტად",
      sections: [
        {
          heading: "1. შუადღის ეშმაკი — აკედია",
          body: "390 წელს ეგვიპტის უდაბნოში ევაგრე პონტოელმა აღწერა უცნაური სულიერი გადაწვა: „ფანჯარაში იხედები, დრო გაჩერებული გეჩვენება, საქმე გეზიზღება და გგონია, ბედნიერება მხოლოდ სხვა ადგილასაა“. დღეს ამას burnout-ს და უმიზნო სქროლვას ვუწოდებთ.",
          focusNodeId: "evagrius",
        },
        {
          heading: "2. აზრებზე დაკვირვება (ნეფსისი)",
          body: "ევაგრემ დაასწრო კოგნიტურ ფსიქოლოგიას 1,600 წლით: შენ ვერ აკონტროლებ, რომელი აზრი შემოფრინდება თავში, მაგრამ აკონტროლებ, რომელს დაუჯდები სასაუბროდ.",
          focusNodeId: "pascal",
        },
        {
          heading: "3. ყურადღება როგორც განკურნება",
          body: "საუკუნეების შემდეგ სიმონა ვეილმა იგივე წამალი დაასახელა: სუფთა, გაუფანტავი ყურადღება — რაც დღევანდელ ალგორითმულ ხმაურში რევოლუციურ თავისუფლებად იქცა.",
          focusNodeId: "simone-weil",
        },
      ],
    },
    en: {
      title: "Evagrius Ponticus & 21st-Century Doomscrolling",
      subtitle: "Why a 4th-century desert monk diagnosed your modern attention crisis with eerie precision",
      sections: [
        {
          heading: "1. The Noonday Demon — Acedia",
          body: "In 390 AD in the Egyptian desert, Evagrius described an uncanny restlessness: staring out the window, feeling time freeze, loathing the task in front of you, convinced meaning lies only somewhere else. Today we call it burnout and doomscrolling.",
          focusNodeId: "evagrius",
        },
        {
          heading: "2. Watching Thoughts (Nepsis)",
          body: "Sixteen centuries before cognitive behavioral therapy, Evagrius drew a razor-sharp line: you cannot stop automatic thoughts from knocking, but you decide which ones you invite inside.",
          focusNodeId: "pascal",
        },
        {
          heading: "3. Attention as Liberation",
          body: "Centuries later, Simone Weil named the same antidote: pure, undivided attention — a quietly radical act of freedom inside our algorithmic noise.",
          focusNodeId: "simone-weil",
        },
      ],
    },
  },
];

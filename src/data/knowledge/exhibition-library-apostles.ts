export interface ExhibitionRoom {
  roomNumber: string;
  era: string;
  image: string;
  relatedNodeId: string;
  ka: {
    title: string;
    subtitle: string;
    curatorNote: string;
    quote: string;
  };
  en: {
    title: string;
    subtitle: string;
    curatorNote: string;
    quote: string;
  };
}

export interface ThinkerDesk {
  nodeId: string;
  era: string;
  ka: {
    name: string;
    booksOnDesk: string[];
    readByLater: string[];
    deskNote: string;
  };
  en: {
    name: string;
    booksOnDesk: string[];
    readByLater: string[];
    deskNote: string;
  };
}

export interface GuessQuoteItem {
  id: string;
  correctEra: "ot" | "antiquity" | "patristic" | "georgian" | "modern";
  relatedNodeId: string;
  ka: {
    quote: string;
    author: string;
    year: string;
    whySurprising: string;
  };
  en: {
    quote: string;
    author: string;
    year: string;
    whySurprising: string;
  };
}

export interface ApostleEntry {
  number: string;
  symbol: string;
  relatedNodeId: string;
  ka: {
    name: string;
    missionRegion: string;
    story: string;
    georgianOrGlobalLink: string;
  };
  en: {
    name: string;
    missionRegion: string;
    story: string;
    georgianOrGlobalLink: string;
  };
}

/**
 * 1. Annual Curated Digital Exhibition 2026: "The History of Light" (7 Museum Rooms)
 */
export const LIGHT_EXHIBITION_ROOMS: ExhibitionRoom[] = [
  {
    roomNumber: "01",
    era: "~1400 ძვ.წ.",
    image: "/plates/creation-of-adam.jpg",
    relatedNodeId: "gen-1",
    ka: {
      title: "დარბაზი I · „იქმნენ ნათელი“",
      subtitle: "დაბადება 1:3 — პირველი სიტყვა ქაოსში",
      curatorNote: "სამყაროს პირველი საჩუქარი არ არის ოქრო ან ძალაუფლება — ეს არის სინათლე, რომელიც მზის შექმნამდეც კი ჩნდება, როგორც წესრიგისა და სიცოცხლის პირობა.",
      quote: "„და თქვა ღმერთმა: იყოს ნათელი! და იქმნა ნათელი.“",
    },
    en: {
      title: "Room I · 'Let There Be Light'",
      subtitle: "Genesis 1:3 — The First Word Spoken into Chaos",
      curatorNote: "Before stars or empires exist, the Bible opens with light — declaring that reality is intelligible, good, and meant to be seen.",
      quote: "'And God said, Let there be light: and there was light.'",
    },
  },
  {
    roomNumber: "02",
    era: "380 ძვ.წ.",
    image: "/plates/school-of-athens.jpg",
    relatedNodeId: "plato",
    ka: {
      title: "დარბაზი II · გამოსვლა მღვიმიდან",
      subtitle: "პლატონის მზე და გონების თვალი",
      curatorNote: "ათენში პლატონმა აჩვენა, რომ ადამიანები ხშირად კედლის ჩრდილებს რეალობად იღებენ — სინამდვილეში კი განათლება მზისკენ შემობრუნებაა.",
      quote: "„სიკეთე აზროვნების სამყაროში ისეთივეა, როგორიც მზე — ხილულ სამყაროში.“",
    },
    en: {
      title: "Room II · Stepping Out of the Cave",
      subtitle: "Plato's Sun and the Eye of the Mind",
      curatorNote: "Plato warned that mistaking shadows on a wall for truth keeps humanity asleep — education is turning the whole soul toward light.",
      quote: "'The Good is to the intelligible world what the Sun is to the visible world.'",
    },
  },
  {
    roomNumber: "03",
    era: "90 ახ.წ.",
    image: "/plates/sinai-monastery.jpg",
    relatedNodeId: "john-1",
    ka: {
      title: "დარბაზი III · ნათელი ბნელში ანათებს",
      subtitle: "იოანე 1:5 — სინათლე როგორც პიროვნება",
      curatorNote: "იოანე მახარებელმა ძველი აღთქმისა და ათენის ძიება ერთ წერტილში შეკრა: სინათლე ცივი ფიზიკური სხივი კი არა, ცოცხალი სიყვარულია, რომელსაც სიბნელე ვერასდროს შთანთქავს.",
      quote: "„და ნათელი იგი ბნელსა შინა ჩანს, და ბნელი იგი მას ვერ ეწია.“",
    },
    en: {
      title: "Room III · The Light Shines in Darkness",
      subtitle: "John 1:5 — Light as Living Person",
      curatorNote: "John united Jerusalem and Athens: the ultimate light of the cosmos is not a cold beam, but living love that darkness cannot extinguish.",
      quote: "'The light shines in the darkness, and the darkness has not overcome it.'",
    },
  },
  {
    roomNumber: "04",
    era: "1106–1130 წწ.",
    image: "/plates/gelati-monastery.jpg",
    relatedNodeId: "petritsi",
    ka: {
      title: "დარბაზი IV · გელათის ოქროს მოზაიკა",
      subtitle: "ოქროს ფონი — ჩრდილის გარეშე სამყარო",
      curatorNote: "გელათის აფსიდის ოქროს კენჭები განზრახ ოდნავ დახრილია, რომ სანთლის შუქი სხვადასხვა კუთხიდან აირეკლოს და ტაძრის სივრცე ცოცხალ სინათლედ აქციოს.",
      quote: "ხატი იწერება არა გარე განათებით, არამედ შიგნიდან გამომავალი სინათლით.",
    },
    en: {
      title: "Room IV · Gelati's Golden Mosaic",
      subtitle: "Gold Ground — A World Without Shadow",
      curatorNote: "Gelati's 12th-century golden tesserae are tilted at subtle angles so candlelight shimmers across the apse like living uncreated light.",
      quote: "In sacred iconography, light radiates from within the person rather than from outside.",
    },
  },
  {
    roomNumber: "05",
    era: "XIII ს.",
    image: "/plates/kintsvisi-archangel.jpg",
    relatedNodeId: "rustaveli",
    ka: {
      title: "დარბაზი V · ყინწვისის ლაპის-ლაზული",
      subtitle: "ცისფერი როგორც მდუმარე სიხარული",
      curatorNote: "ყინწვისის მთავარანგელოზი აღდგომის დილის სიჩუმეს გადმოსცემს — ძვირფასი ლაპის-ლაზულის ცისფერი ფონი მიწასა და ცას შორის ზღვარს შლის.",
      quote: "„რად ეძებთ ცოცხალს მკვდართა შორის?“",
    },
    en: {
      title: "Room V · Kintsvisi Lapis Lazuli",
      subtitle: "Ultramarine as Silent Easter Morning",
      curatorNote: "The Kintsvisi Archangel radiates the quiet awe of Easter dawn, framed in precious mineral ultramarine.",
      quote: "'Why do you seek the living among the dead?'",
    },
  },
  {
    roomNumber: "06",
    era: "XIV–XV სს.",
    image: "/plates/rublev-trinity.jpg",
    relatedNodeId: "palamas",
    ka: {
      title: "დარბაზი VI · თაბორის შეუქმნელი ნათელი",
      subtitle: "წმ. გრიგოლ პალამა და ანდრეი რუბლიოვი",
      curatorNote: "გრიგოლ პალამამ დაამტკიცა, რომ ღმერთის ნათელი მხოლოდ მეტაფორა არ არის — მას ადამიანის მთელი არსება (გონება, გული და სხეული) განიცდის სიჩუმესა და სიყვარულში.",
      quote: "„ღმერთი არსებით მიუწვდომელია, მაგრამ მადლითა და ნათლით — ახლოს.“",
    },
    en: {
      title: "Room VI · Uncreated Light of Mount Tabor",
      subtitle: "St. Gregory Palamas & Andrei Rublev",
      curatorNote: "Gregory Palamas defended the lived reality of divine light — experienced by the whole human person in stillness and love.",
      quote: "'God is unknowable in essence, yet intimately present in His uncreated light and grace.'",
    },
  },
  {
    roomNumber: "07",
    era: "1927–2026 წწ.",
    image: "/plates/lemaitre-portrait.jpg",
    relatedNodeId: "lemaitre",
    ka: {
      title: "დარბაზი VII · პირველი ფოტონიდან დიდ აფეთქებამდე",
      subtitle: "ჟორჟ ლემეტრი და თანამედროვე კოსმოლოგია",
      curatorNote: "ბელგიელმა ფიზიკოსმა-მღვდელმა ჟორჟ ლემეტრმა აღმოაჩინა, რომ სამყაროს ჰქონდა დასაწყისი — პირველი სინათლის ამოფრქვევა. 3500 წლის წინანდელი ჰიმნი და თანამედროვე ასტროფიზიკა ერთ საოცრებაზე საუბრობენ.",
      quote: "„სამყაროს კანონზომიერება არის პოეზია, რომელსაც მეცნიერება კითხულობს.“",
    },
    en: {
      title: "Room VII · From First Photon to the Big Bang",
      subtitle: "Georges Lemaître & Modern Astrophysics",
      curatorNote: "Belgian physicist-priest Georges Lemaître proved the universe began in a radiant expansion — echoing the wonder of Genesis across 3,500 years.",
      quote: "Science reads the mathematical poetry of a cosmos born in light.",
    },
  },
];

/**
 * 2. "What Was on Their Desk?" — Library Graph (12 Landmark Thinkers)
 */
export const THINKER_DESKS: ThinkerDesk[] = [
  { nodeId: "paul-athens", era: "I ს.",
    ka: { name: "პავლე მოციქული", booksOnDesk: ["სეპტუაგინტა (ესაია, ფსალმუნები, აბაკუმი)", "სტოიკოსი პოეტები (არატოსი, კლეანთე)", "ებრაული რაბინული განმარტებები"], readByLater: ["წმ. იოანე ოქროპირი", "ნეტარი ავგუსტინე", "ბლეზ პასკალი", "სიმონა ვეილი"], deskNote: "პავლე ერთდროულად ფლობდა ებრაულ წმინდა წერილს და ბერძნულ ფილოსოფიას — ამიტომ ათენში პოეტებიდან ციტირებდა." },
    en: { name: "Apostle Paul", booksOnDesk: ["Septuagint (Isaiah, Psalms, Habakkuk)", "Greek Stoic poets (Aratus, Cleanthes)", "Second Temple Jewish commentary"], readByLater: ["St. John Chrysostom", "St. Augustine", "Blaise Pascal", "Simone Weil"], deskNote: "Fluent in both Hebrew Scripture and Greek philosophy, enabling his dialogue at the Areopagus." } },
  { nodeId: "basil-great", era: "IV ს.",
    ka: { name: "წმ. ბასილი დიდი", booksOnDesk: ["დაბადება და ფსალმუნები", "პლატონის „ტიმეოსი“ და არისტოტელეს ბუნებისმეტყველება", "ჰომეროსი და ანტიკური რიტორიკა"], readByLater: ["წმ. ბენედიქტე", "წმ. გიორგი მთაწმინდელი", "თომა აკვინელი"], deskNote: "ბასილიმ ათენის უნივერსიტეტში ისწავლა და ახალგაზრდებს ურჩია, კლასიკური ლიტერატურა ფუტკრებივით ეკითხათ." },
    en: { name: "St. Basil the Great", booksOnDesk: ["Genesis & Psalms", "Plato's Timaeus & Aristotle's natural science", "Homer & classical rhetoric"], readByLater: ["St. Benedict", "Giorgi Mtatsmindeli", "Thomas Aquinas"], deskNote: "Trained in Athens, Basil taught students to gather wisdom from classic literature like bees from flowers." } },
  { nodeId: "augustine", era: "IV–V სს.",
    ka: { name: "ნეტარი ავგუსტინე", booksOnDesk: ["ციცერონის „ჰორტენზიუსი“", "პლოტინის „ენეადები“", "პავლეს ეპისტოლე რომაელთა მიმართ"], readByLater: ["თომა აკვინელი", "ბლეზ პასკალი", "ჰანა არენდტი (სადოქტორო ავგუსტინეზე!)"], deskNote: "ციცერონმა გააღვიძა მასში სიმართლის წყურვილი, პავლე მოციქულმა კი მისი ცხოვრება შეცვალა." },
    en: { name: "St. Augustine", booksOnDesk: ["Cicero's Hortensius", "Plotinus's Enneads", "St. Paul's Letter to the Romans"], readByLater: ["Thomas Aquinas", "Blaise Pascal", "Hannah Arendt (wrote her PhD on Augustine!)"], deskNote: "Cicero awakened his hunger for truth; Paul's Romans transformed his life." } },
  { nodeId: "maximus", era: "VII ს.",
    ka: { name: "წმ. მაქსიმე აღმსარებელი", booksOnDesk: ["კაპადოკიელი მამები (გრიგოლ ღვთისმეტყველი)", "ფსევდო-დიონისე არეოპაგელი", "არისტოტელეს ლოგიკა"], readByLater: ["იოანე დამასკელი", "იოანე სკოტ ერიუგენა", "გრიგოლ პალამა", "თანამედროვე ეკოლოგიური თეოლოგია"], deskNote: "მაქსიმემ შეკრიბა მთელი ანტიკური და პატრისტიკული მემკვიდრეობა და თავისუფალი ნების ფილოსოფიად აქცია." },
    en: { name: "St. Maximus the Confessor", booksOnDesk: ["Cappadocian Fathers", "Pseudo-Dionysius", "Aristotle's logic & ethics"], readByLater: ["St. John of Damascus", "John Scotus Eriugena", "Gregory Palamas"], deskNote: "Synthesized seven centuries of theology into the vision of free will and Cosmic Liturgy." } },
  { nodeId: "petritsi", era: "XII ს.",
    ka: { name: "იოანე პეტრიწი", booksOnDesk: ["პროკლეს „თეოლოგიის საფუძვლები“", "პლატონი და არისტოტელე", "იოანეს სახარება და ნემესიოს ემესელი"], readByLater: ["შოთა რუსთაველი", "გელათის აკადემიის სკოლა", "მერაბ მამარდაშვილი"], deskNote: "გელათის მაგიდაზე პეტრიწმა ბერძნული ფილოსოფია ქართულ ენაზე აამეტყველა." },
    en: { name: "Ioane Petritsi", booksOnDesk: ["Proclus's Elements of Theology", "Plato & Aristotle", "Gospel of John & Nemesius"], readByLater: ["Shota Rustaveli", "Gelati Academy scholars", "Modern Georgian philosophy"], deskNote: "At Gelati Academy, Petritsi forged Georgian philosophical vocabulary directly from Greek classics." } },
  { nodeId: "rustaveli", era: "XII–XIII სს.",
    ka: { name: "შოთა რუსთაველი", booksOnDesk: ["ფსევდო-დიონისე („ბრძენი დივნოსი“)", "იოანე პეტრიწის განმარტებები", "ფსალმუნები, ეკლესიასტე და „სახარება“"], readByLater: ["დავით გურამიშვილი", "ილია ჭავჭავაძე", "ვაჟა-ფშაველა", "მსოფლიო ლიტერატურა"], deskNote: "რუსთაველმა გელათის ფილოსოფია უკვდავ პოეტურ მეტაფორად აქცია." },
    en: { name: "Shota Rustaveli", booksOnDesk: ["Pseudo-Dionysius ('wise Divnos')", "Ioane Petritsi's commentaries", "Psalms, Ecclesiastes & Gospels"], readByLater: ["Davit Guramishvili", "Ilia Chavchavadze", "Vazha-Pshavela"], deskNote: "Translated Gelati's philosophy into an unforgettable epic of friendship and courage." } },
  { nodeId: "aquinas", era: "XIII ს.",
    ka: { name: "თომა აკვინელი", booksOnDesk: ["არისტოტელე (სრული კორპუსი)", "წმ. იოანე დამასკელი და ავგუსტინე", "ავიცენა და მაიმონიდე"], readByLater: ["დანტე ალიგიერი", "ევროპული უნივერსიტეტები", "თანამედროვე სამართლის ფილოსოფია"], deskNote: "აკვინელის მაგიდაზე ქრისტიანი, ებრაელი და მუსლიმი ფილოსოფოსები ერთ დიალოგში ხვდებოდნენ." },
    en: { name: "Thomas Aquinas", booksOnDesk: ["Aristotle", "St. John of Damascus & Augustine", "Avicenna & Maimonides"], readByLater: ["Dante Alighieri", "European universities", "Natural law philosophy"], deskNote: "Engaged Christian, Jewish, Muslim, and Greek thinkers in a single rigorous dialogue." } },
  { nodeId: "pascal", era: "XVII ს.",
    ka: { name: "ბლეზ პასკალი", booksOnDesk: ["ეკლესიასტე და იობის წიგნი", "ნეტარი ავგუსტინე", "მონტენის „ესეები“ და ევკლიდეს გეომეტრია"], readByLater: ["სიორენ კირკეგორი", "ფიოდორ დოსტოევსკი", "სიმონა ვეილი"], deskNote: "მათემატიკოსი, რომელმაც გეომეტრია და „გულის ლოგიკა“ ერთ მაგიდაზე დადო." },
    en: { name: "Blaise Pascal", booksOnDesk: ["Ecclesiastes & Job", "St. Augustine", "Montaigne & Euclid"], readByLater: ["Søren Kierkegaard", "Fyodor Dostoevsky", "Simone Weil"], deskNote: "Paired probability mathematics with existential depth on the human heart." } },
  { nodeId: "dostoevsky", era: "XIX ს.",
    ka: { name: "ფიოდორ დოსტოევსკი", booksOnDesk: ["იობის წიგნი და იოანეს სახარება (ციხის ეგზემპლარი)", "წმ. ისააკ ასური", "ბლეზ პასკალი და შილერი"], readByLater: ["ფრიდრიხ ნიცშე", "ალბერ კამიუ", "ემანუელ ლევინასი", "ანდრეი ტარკოვსკი"], deskNote: "ციმბირის კატორღაში მხოლოდ ერთი წიგნი ჰქონდა — სახარება, რომლის არშიებზეც 1,400 მონიშვნა დატოვა." },
    en: { name: "Fyodor Dostoevsky", booksOnDesk: ["Book of Job & Gospel of John", "St. Isaac the Syrian", "Pascal & Schiller"], readByLater: ["Nietzsche", "Camus", "Levinas", "Andrei Tarkovsky"], deskNote: "Annotated his Siberian prison New Testament with over 1,400 pencil marks." } },
  { nodeId: "ilia-chavchavadze", era: "XIX ს.",
    ka: { name: "წმ. ილია ჭავჭავაძე", booksOnDesk: ["სახარება და ძველი ქართული ქრონიკები", "შოთა რუსთაველი და სულხან-საბა", "ევროპული სამართალი და ეკონომიკა"], readByLater: ["ქართული დემოკრატიული რესპუბლიკა", "წმ. გრიგოლ ფერაძე", "მერაბ მამარდაშვილი"], deskNote: "ილიამ გააერთიანა ქართული ქრისტიანული მემკვიდრეობა და თანამედროვე სამოქალაქო განათლება." },
    en: { name: "St. Ilia Chavchavadze", booksOnDesk: ["Gospels & Georgian Chronicles", "Rustaveli & Sulkhan-Saba", "European constitutional law"], readByLater: ["Modern Georgian civic thought", "St. Grigol Peradze", "Merab Mamardashvili"], deskNote: "Wove Georgia's Christian heritage into modern civic education and public banking." } },
  { nodeId: "grigol-peradze", era: "XX ს.",
    ka: { name: "წმ. გრიგოლ ფერაძე", booksOnDesk: ["სინასა და იერუსალიმის ქართული პალიმფსესტები", "სირიული და ბერძნული პატროლოგია", "გიორგი მთაწმინდელი"], readByLater: ["ევროპული და ქართული პატროლოგია", "ვარშავის უნივერსიტეტი"], deskNote: "ფლობდა 15-ზე მეტ უძველეს და თანამედროვე ენას და ევროპის არქივებში დაკარგულ ქართულ ხელნაწერებს პოულობდა." },
    en: { name: "St. Grigol Peradze", booksOnDesk: ["Sinai & Jerusalem Georgian palimpsests", "Syriac & Greek Patrology", "Giorgi Mtatsmindeli"], readByLater: ["International Kartvelology & Patristics", "University of Warsaw"], deskNote: "Mastered over 15 ancient and modern languages while rescuing forgotten Georgian manuscripts." } },
  { nodeId: "mamardashvili", era: "XX ს.",
    ka: { name: "მერაბ მამარდაშვილი", booksOnDesk: ["დეკარტი და კანტი", "მარსელ პრუსტი", "სახარება და იოანე პეტრიწის ტრადიცია"], readByLater: ["თანამედროვე ქართული და ევროპული ფილოსოფია"], deskNote: "მამარდაშვილისთვის ფილოსოფია წიგნების დაზეპირება კი არა, ცოცხალი სულის გაღვიძება იყო." },
    en: { name: "Merab Mamardashvili", booksOnDesk: ["Descartes & Kant", "Marcel Proust", "Gospels & Georgian philosophical tradition"], readByLater: ["Contemporary Georgian & European philosophy"], deskNote: "Treated philosophy not as memorizing systems, but as the living effort of wakefulness." } },
];

/**
 * 3. "Guess the Era & Author" — Stereotype-Shattering Quote Game (8 Quotes)
 */
export const GUESS_QUOTE_GAME: GuessQuoteItem[] = [
  { id: "gq1", correctEra: "patristic", relatedNodeId: "gregory-nyssa",
    ka: { quote: "„რამდენ ოქროდ შეაფასებ იმას, ვინც სამყაროს მთელ სიმდიდრეზე მეტი ღირს? ვინ გაყიდის ღმერთის ხატად შექმნილ ადამიანს?“", author: "წმ. გრიგოლ ნოსელი", year: "379 ახ.წ.", whySurprising: "ბევრს ჰგონია, რომ მონობის კრიტიკა XVIII–XIX საუკუნეში დაიწყო — ეს კი IV საუკუნის კაპადოკიელი მამის სიტყვებია!" },
    en: { quote: "'For how much gold will you price one who is worth more than the entire world? Who dares buy or sell an image of God?'", author: "St. Gregory of Nyssa", year: "379 AD", whySurprising: "Often mistaken for an 18th-century abolitionist — actually spoken in 4th-century Cappadocia!" } },
  { id: "gq2", correctEra: "ot", relatedNodeId: "ecclesiastes",
    ka: { quote: "„ყველაფერს თავისი დრო აქვს... ჟამი დუმილისა და ჟამი ლაპარაკისა.“", author: "ეკლესიასტე", year: "~350 ძვ.წ.", whySurprising: "ჟღერს როგორც თანამედროვე ეგზისტენციალიზმი, მაგრამ ძველი აღთქმის სიბრძნის წიგნია." },
    en: { quote: "'For everything there is a season... a time to keep silence, and a time to speak.'", author: "Ecclesiastes", year: "c. 350 BC", whySurprising: "Reads like modern existential poetry, yet comes from ancient Hebrew wisdom literature." } },
  { id: "gq3", correctEra: "patristic", relatedNodeId: "evagrius",
    ka: { quote: "„შენ ვერ შეაჩერებ ჩიტებს, რომ შენს თავზე არ იფრინონ, მაგრამ შეგიძლია არ მისცე ნება, ბუდე გაიკეთონ.“", author: "უდაბნოს მამები / ევაგრეს ტრადიცია", year: "IV ს.", whySurprising: "ზუსტად ემთხვევა თანამედროვე კოგნიტური ფსიქოლოგიის (CBT) მთავარ პრინციპს აკვიატებულ აზრებზე." },
    en: { quote: "'You cannot stop thoughts from flying overhead like birds, but you can keep them from building a nest in your mind.'", author: "Desert Fathers / Evagrian Tradition", year: "4th c.", whySurprising: "Mirrors modern cognitive behavioral therapy (CBT) 1,600 years early." } },
  { id: "gq4", correctEra: "georgian", relatedNodeId: "rustaveli",
    ka: { quote: "„რასაცა გასცემ შენია, რაც არა — დაკარგულია.“", author: "შოთა რუსთაველი", year: "~1200 წ.", whySurprising: "XII საუკუნის ქართული პოეზია, რომელიც ერთ ხაზში აერთიანებს სახარებისა და გელათის ფილოსოფიას." },
    en: { quote: "'What you give away is yours forever; what you hoard is lost.'", author: "Shota Rustaveli", year: "c. 1200 AD", whySurprising: "12th-century Georgian verse distilling Gospel generosity into a single unforgettable line." } },
  { id: "gq5", correctEra: "modern", relatedNodeId: "simone-weil",
    ka: { quote: "„ყურადღება სულგრძელობის უიშვიათესი და უწმინდესი ფორმაა.“", author: "სიმონა ვეილი", year: "1942 წ.", whySurprising: "XX საუკუნის ფილოსოფოსი, რომელიც პირდაპირ აცოცხლებს უდაბნოს მამების „ნეფსისს“." },
    en: { quote: "'Attention is the rarest and purest form of generosity.'", author: "Simone Weil", year: "1942", whySurprising: "A 20th-century philosopher directly reviving the ancient Desert Fathers' practice of watchfulness." } },
  { id: "gq6", correctEra: "antiquity", relatedNodeId: "heraclitus",
    ka: { quote: "„ერთსა და იმავე მდინარეში ორჯერ ვერ შეხვალ — მაგრამ ყველაფერს ერთი საერთო ლოგოსი მართავს.“", author: "ჰერაკლიტე ეფესელი", year: "~500 ძვ.წ.", whySurprising: "სწორედ ამ ბერძენი ფილოსოფოსის სიტყვა „ლოგოსი“ აიღო იოანემ 600 წლის შემდეგ თავისი სახარების პირველ მუხლში." },
    en: { quote: "'You cannot step into the same river twice — yet all things are steered by one common Logos.'", author: "Heraclitus of Ephesus", year: "c. 500 BC", whySurprising: "Coined the exact Greek term 'Logos' that John's Gospel adopted 600 years later." } },
  { id: "gq7", correctEra: "georgian", relatedNodeId: "mamardashvili",
    ka: { quote: "„ადამიანი არ იბადება ერთხელ და სამუდამოდ — ადამიანად ყოფნა ყოველდღიური ძალისხმევაა.“", author: "მერაბ მამარდაშვილი", year: "1980-იანი წწ.", whySurprising: "XX საუკუნის ქართველი ფილოსოფოსი, რომელიც თანამედროვე ენაზე ხსნის ქრისტიანულ „მეტანოიას“." },
    en: { quote: "'A human being is not born once and for all — being human is a continuous effort of consciousness.'", author: "Merab Mamardashvili", year: "1980s", whySurprising: "Twentieth-century Georgian philosopher reframing Christian Metanoia for the modern world." } },
  { id: "gq8", correctEra: "patristic", relatedNodeId: "chrysostom",
    ka: { quote: "„თუ ვერ ხედავ ქრისტეს ეკლესიის კართან მდგარ ღარიბში, ვერც საკურთხევლის ოქროს ბარძიმში იპოვი მას.“", author: "წმ. იოანე ოქროპირი", year: "390 ახ.წ.", whySurprising: "IV საუკუნის ქადაგება, რომელიც უფრო მწვავე სოციალური კრიტიკაა, ვიდრე მრავალი თანამედროვე მანიფესტი." },
    en: { quote: "'If you cannot recognize Christ in the poor person at the church door, you will not find Him in the golden chalice.'", author: "St. John Chrysostom", year: "390 AD", whySurprising: "4th-century homily linking liturgy directly to social justice." } },
];

/**
 * 4. All 12 Apostles Dossier (with Georgian & Global Mission Links)
 */
export const TWELVE_APOSTLES: ApostleEntry[] = [
  { number: "01", symbol: "გასაღებები", relatedNodeId: "matthew-sermon",
    ka: { name: "წმ. პეტრე მოციქული", missionRegion: "იერუსალიმი · ანტიოქია · რომი", story: "გალილეველი მეთევზე, რომლის გულწრფელი აღსარებაც („შენ ხარ ქრისტე“) ეკლესიის ქვაკუთხედი გახდა.", georgianOrGlobalLink: "დაწერა ორი კათოლიკე ეპისტოლე; მარკოზის სახარება სწორედ პეტრეს მოგონებებზეა დაფუძნებული." },
    en: { name: "St. Peter", missionRegion: "Jerusalem · Antioch · Rome", story: "Galilean fisherman whose confession of faith and restored love anchored the apostolic Church.", georgianOrGlobalLink: "His eyewitness preaching stands behind the Gospel of Mark." } },
  { number: "02", symbol: "X-ჯვარი", relatedNodeId: "st-nino",
    ka: { name: "წმ. ანდრია პირველწოდებული", missionRegion: "საქართველო (აჭარა, სამცხე, აფხაზეთი) · ბიზანტია · საბერძნეთი", story: "პირველი მოციქული, რომელსაც იესომ დაუძახა — საქართველოს ეკლესიის სამოციქულო დამფუძნებელი.", georgianOrGlobalLink: "საეკლესიო გადმოცემით, I საუკუნეში იქადაგა დასავლეთ საქართველოში და დატოვა ღვთისმშობლის აწყურის ხატი." },
    en: { name: "St. Andrew the First-Called", missionRegion: "Georgia (Colchis/Iberia) · Byzantium · Greece", story: "The very first disciple called by Jesus and the apostolic founder honored by the Georgian Church.", georgianOrGlobalLink: "Tradition records his 1st-century mission along Georgia's Black Sea coast and in Atskuri." } },
  { number: "03", symbol: "პილიგრიმის ნიჟარა", relatedNodeId: "mark",
    ka: { name: "წმ. იაკობ ზებედეს ძე", missionRegion: "იერუსალიმი · ესპანეთის ტრადიცია (სანტიაგო)", story: "იოანე ღვთისმეტყველის უფროსი ძმა; ფერისცვალების მოწმე და პირველი მოწამე თორმეტთაგან (44 წ.).", georgianOrGlobalLink: "მისი სახელი ატარებს ევროპის ცნობილ პილიგრიმულ გზას (Camino de Santiago)." },
    en: { name: "St. James, Son of Zebedee", missionRegion: "Jerusalem · Santiago Tradition", story: "Elder brother of John, witness of the Transfiguration, and first Apostle martyred (44 AD).", georgianOrGlobalLink: "Inspired Europe's famed Camino de Santiago pilgrimage route." } },
  { number: "04", symbol: "არწივი", relatedNodeId: "john-1",
    ka: { name: "წმ. იოანე ღვთისმეტყველი", missionRegion: "იერუსალიმი · ეფესო · პატმოსი", story: "„საყვარელი მოწაფე“, მეოთხე სახარებისა და გამოცხადების ავტორი — სიყვარულისა და ლოგოსის მახარებელი.", georgianOrGlobalLink: "იოანეს სახარების გიორგი მთაწმინდელისეული თარგმანი ქართული ენის შედევრია." },
    en: { name: "St. John the Theologian", missionRegion: "Jerusalem · Ephesus · Patmos", story: "Beloved disciple who authored the Fourth Gospel, three Epistles, and Revelation.", georgianOrGlobalLink: "His Logos prologue shaped Gelati Academy and global Christian philosophy." } },
  { number: "05", symbol: "ჯვარი და პური", relatedNodeId: "john-1",
    ka: { name: "წმ. ფილიპე მოციქული", missionRegion: "მცირე აზია · ჰიერაპოლისი", story: "ბეთსაიდელი მოწაფე, რომელმაც ნათანაელს უთხრა უმარტივესი მოწვევა: „მოდი და ნახე“ (იოან. 1:46).", georgianOrGlobalLink: "მისი სამარხი 2011 წელს არქეოლოგებმა თურქეთში (ჰიერაპოლისში) აღმოაჩინეს." },
    en: { name: "St. Philip", missionRegion: "Asia Minor · Hierapolis", story: "Answered skepticism not with argument, but with the warm invitation: 'Come and see' (John 1:46).", georgianOrGlobalLink: "His tomb was archaeologically identified in Hierapolis in 2011." } },
  { number: "06", symbol: "გრაგნილი", relatedNodeId: "st-nino",
    ka: { name: "წმ. ბართლომე (ნათანაელი)", missionRegion: "სომხეთი · კავკასიის ალბანეთი · ინდოეთი", story: "„ჭეშმარიტი ისრაელიანი, რომელშიც სიცრუე არ არის“ — კავკასიის რეგიონის ერთ-ერთი პირველი მახარებელი.", georgianOrGlobalLink: "კავკასიაში ადრეული სამოციქულო ქადაგების უმნიშვნელოვანესი მოწმე." },
    en: { name: "St. Bartholomew (Nathanael)", missionRegion: "Armenia · Caucasus · India", story: "Praised by Jesus as 'a person in whom there is no deceit.'", georgianOrGlobalLink: "Early apostolic witness across the South Caucasus." } },
  { number: "07", symbol: "ხუროთმოძღვრის გონიო", relatedNodeId: "john-1",
    ka: { name: "წმ. თომა მოციქული", missionRegion: "სირია · სპარსეთი · ინდოეთი (კერალა)", story: "გულწრფელი მაძიებელი, რომელმაც ეჭვის გავლით ყველაზე მაღალი აღსარება წარმოთქვა: „უფალი ჩემი და ღმერთი ჩემი!“", georgianOrGlobalLink: "ინდოეთის წმ. თომას ქრისტიანთა უძველესი თემი (I ს.) დღემდე არსებობს." },
    en: { name: "St. Thomas", missionRegion: "Syria · Persia · Kerala, India", story: "Honest questioner whose doubt matured into the boldest confession: 'My Lord and my God!'", georgianOrGlobalLink: "Founder of India's ancient St. Thomas Christian community." } },
  { number: "08", symbol: "ანგელოზი", relatedNodeId: "matthew-sermon",
    ka: { name: "წმ. მათე მახარებელი", missionRegion: "იუდეა · ეთიოპია", story: "ყოფილი მეზვერე, რომელმაც დაწერა პირველი სახარება და შემოგვინახა მთაზე ქადაგება.", georgianOrGlobalLink: "ეთიოპიის უძველეს ქრისტიანულ ტრადიციასთან დაკავშირებული მოციქული." },
    en: { name: "St. Matthew", missionRegion: "Judea · Ethiopia", story: "Tax collector turned Evangelist who preserved the Beatitudes and Lord's Prayer.", georgianOrGlobalLink: "Linked by ancient tradition with Ethiopia's early Christian heritage." } },
  { number: "09", symbol: "წიგნი", relatedNodeId: "james",
    ka: { name: "წმ. იაკობ ალფეს ძე", missionRegion: "იუდეა · სირია · ეგვიპტე", story: "თორმეტთაგან ერთ-ერთი მშვიდი და ერთგული მოწაფე, რომელმაც იუდეასა და ეგვიპტეში იქადაგა.", georgianOrGlobalLink: "ადრეული ქრისტიანული თემების თავმდაბალი მშენებელი." },
    en: { name: "St. James, Son of Alphaeus", missionRegion: "Judea · Syria · Egypt", story: "Quiet, steadfast Apostle who nurtured early communities in Syria and Egypt.", georgianOrGlobalLink: "Remembrance of faithful, uncelebrated service." } },
  { number: "10", symbol: "წმინდა ხატი (მანდილიონი)", relatedNodeId: "john-damascus",
    ka: { name: "წმ. თადეოზი (იუდა იაკობის ძე)", missionRegion: "ედესა · მესოპოტამია · კავკასია", story: "საიდუმლო სერობაზე იესოს ჰკითხა, როგორ გამოეცხადებოდა სამყაროს; სირიულ ტრადიციაში ედესის მახარებელი.", georgianOrGlobalLink: "ედესის ხელთუქმნელი ხატის ტრადიცია VI საუკუნეში წმ. ანტონ მარტყოფელმა საქართველოში ჩამოიტანა." },
    en: { name: "St. Jude Thaddeus", missionRegion: "Edessa · Mesopotamia · Caucasus", story: "Apostle remembered in Eastern tradition for evangelizing Edessa and Mesopotamia.", georgianOrGlobalLink: "Connected to the Edessa Mandylion tradition brought to Martkopi, Georgia." } },
  { number: "11", symbol: "წიგნი და ჯვარი", relatedNodeId: "st-nino",
    ka: { name: "წმ. სიმონ კანანელი", missionRegion: "საქართველო (აფხაზეთი — ახალი ათონი)", story: "კანას ქორწილის მასპინძელი (ტრადიციით), რომელმაც წმ. ანდრიასთან ერთად საქართველოში იქადაგა.", georgianOrGlobalLink: "დაკრძალულია აფხაზეთში, ნიკოფსიის/ახალი ათონის მღვიმეში — საქართველოს მიწაზე განსვენებული მოციქული!" },
    en: { name: "St. Simon the Zealot (Canaanite)", missionRegion: "Georgia (Abkhazia — Anakopia / New Athos)", story: "Traveled with St. Andrew to preach the Gospel along the Black Sea coast of Georgia.", georgianOrGlobalLink: "Tradition holds his tomb in Abkhazia (Georgia) — one of two Apostles buried on Georgian soil!" } },
  { number: "12", symbol: "წიგნი და კვერთხი", relatedNodeId: "st-nino",
    ka: { name: "წმ. მატათა მოციქული", missionRegion: "იუდეა · დასავლეთ საქართველო (გონიო)", story: "იუდას ნაცვლად წილისყრით გამორჩეული მეთორმეტე მოციქული (საქმ. 1:26).", georgianOrGlobalLink: "გადმოცემით, დაკრძალულია საქართველოში, აჭარაში — გონიოს ციხესიმაგრეში!" },
    en: { name: "St. Matthias", missionRegion: "Judea · Western Georgia (Gonio, Adjara)", story: "Chosen to complete the Twelve in Acts 1:26.", georgianOrGlobalLink: "Tradition holds his burial site at Gonio Fortress in Adjara, Georgia!" } },
];

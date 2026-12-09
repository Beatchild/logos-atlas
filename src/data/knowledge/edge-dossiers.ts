import type { EdgeDossier } from "@/domain/types";

/**
 * Curated scholarly connection dossiers keyed by `${source}->${target}`.
 * Each dossier provides primary texts in original languages, bilingual quotes,
 * conceptual bridge terms, deep analytical essays, and manuscript/textual witnesses.
 */
export const EDGE_DOSSIERS: Record<string, EdgeDossier> = {
  "gen-1->john-1": {
    bridgeTerm: "בְּרֵאשִׁית · Ἐν ἀρχῇ · პირველითგან",
    ideas: {
      ka: ["ახალი შესაქმე", "შემოქმედი სიტყვა (ლოგოსი)", "ნათელი და წყვდიადი", "სეპტუაგინტის ექო"],
      en: ["New Creation", "Creative Word (Logos)", "Light & Darkness", "Septuagint Echo"],
    },
    sourceQuote: {
      ref: "დაბადება / Genesis 1:1–3",
      original: "בְּרֵאשִׁית בָּרָא אֱלֹהִים ... Ἐν ἀρχῇ ἐποίησεν ὁ θεὸς τὸν οὐρανὸν καὶ τὴν γῆν",
      ka: "„დასაბამად ქმნნა ღმერთმან ცაჲ და ქუეყანაჲ... და თქუა ღმერთმან: იქმენინ ნათელი. და იქმნა ნათელი.“",
      en: "“In the beginning God created the heavens and the earth... And God said, ‘Let there be light,’ and there was light.”",
    },
    targetQuote: {
      ref: "იოანე / John 1:1–5",
      original: "Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος",
      ka: "„პირველითგან იყო სიტყუაჲ, და სიტყუაჲ იგი იყო ღმრთისა თანა, და ღმერთი იყო სიტყუაჲ იგი... მას შინა ცხორებაჲ იყო, და ცხორებაჲ იგი იყო ნათელ კაცთა.“",
      en: "“In the beginning was the Word, and the Word was with God, and the Word was God... In him was life, and that life was the light of all mankind.”",
    },
    analysis: {
      ka: "იოანე მახარებელი განზრახ იწყებს სახარებას ზუსტად იმავე ორი ბერძნული სიტყვით (Ἐν ἀρχῇ), რომლითაც სეპტუაგინტაში დაბადების წიგნი იხსნება. თუმცა გრამატიკულად ხდება გადამწყვეტი შემობრუნება: დაბადება 1:1-ში ზმნა არის ἐποίησεν („შექმნა“ — დროის დასაწყისში), იოანე 1:1-ში კი — იმპერფექტი ἦν („იყო“ — მარადიული არსებობა შექმნამდე). ის სიტყვა, რომლითაც ღმერთმა კოსმოსი წარმოთქვა („და თქუა ღმერთმან“), აქ აღარ არის უბრალო ბგერა ან ბრძანება, არამედ პიროვნული ლოგოსი, რომელიც ხორცს ისხამს და იწყებს მეორე, განახლებულ შესაქმეს.",
      en: "John deliberately opens his Gospel with the exact two Greek words (En arche) that open the Septuagint Genesis. Yet a decisive grammatical shift occurs: Genesis uses the aorist epoiesen ('created' at the dawn of time), while John uses the imperfect en ('was already existing' before creation). The spoken word by which God called light out of chaos is revealed not as an impersonal vibration, but as a personal Logos who enters history to inaugurate a New Creation.",
    },
    textualWitness: {
      ka: "LXX Codex Vaticanus (IV ს.) · Papyrus P66 (≈200 ახ.წ.) · გიორგი მთაწმინდელის ოთხთავის რედაქცია (XI ს.).",
      en: "LXX Codex Vaticanus (4th c.) · Bodmer Papyrus P66 (c. 200 AD) · Giorgi Mtatsmindeli's Georgian Gospel recension (11th c.).",
    },
  },

  "gen-1->basil-great": {
    bridgeTerm: "Ἑξαήμερος · ექვსთა დღეთა",
    ideas: {
      ka: ["კოსმოლოგია და მეცნიერება", "დროის ბუნება", "სამყაროს გონივრული წესრიგი"],
      en: ["Cosmology & Science", "Nature of Time", "Intelligible Cosmos"],
    },
    sourceQuote: {
      ref: "დაბადება / Genesis 1:1, 14",
      original: "וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד",
      ka: "„და იქმნა მწუხრი და იქმნა განთიად — დღე ერთი.“",
      en: "“And there was evening, and there was morning — one day.”",
    },
    targetQuote: {
      ref: "ბასილი დიდი, ექვსთა დღეთა I.6 / Hexaemeron I.6",
      original: "Ἐν ἀκαρεῖ καὶ ἀχρόνως τὸν κόσμον ὑπέστησεν",
      ka: "„შემოქმედებითი დასაწყისი უდროო და მყისიერია; ხოლო სამყაროს მშვენიერება არის სკოლა, სადაც ხილულით უხილავი შეიმეცნება.“",
      en: "“The beginning of creation is instantaneous and timeless; the beauty of the visible world is a school through which the invisible is known.”",
    },
    analysis: {
      ka: "IV საუკუნის კესარიაში, დიდი მარხვის დროს, ბასილი დიდმა 9 საჯარო ლექცია წაიკითხა უბრალო ხელოსნებისა და განათლებული ელინისტების წინაშე. იგი კრიტიკულად აანალიზებს არისტოტელეს, სტოიკოსებისა და ანტიკური ასტრონომიის თეორიებს, უარყოფს სამყაროს მარადიულობასა და ასტროლოგიურ ფატალიზმს, და ამტკიცებს, რომ დაბადება 1 არ არის მითი, არამედ თავისუფალი გონიერი შემოქმედების აქტი. „ექვსთა დღეთა“ გახდა ქრისტიანული ბუნებისმეტყველების საფუძველი — ქართულად იგი ჯერ კიდევ X–XI საუკუნეებში ითარგმნა.",
      en: "During Lent in 4th-century Caesarea, Basil delivered nine public homilies before artisans and Greek-educated scholars alike. Engaging Aristotle, Stoic physics, and ancient astronomy, he rejected both eternal matter and astrological fatalism, framing Genesis 1 as a free, intelligible act of creation. The Hexaemeron became the blueprint for Christian natural philosophy and was translated into classical Georgian by the 10th–11th century.",
    },
    textualWitness: {
      ka: "Basil, Homiliae in Hexaemeron (PG 29) · ძველი ქართული თარგმანი (გიორგი მთაწმინდელისა და ათონის წრე).",
      en: "Basil of Caesarea, Homiliae in Hexaemeron (PG 29) · Classical Georgian recension (Athonite school).",
    },
  },

  "gen-1->gregory-nyssa": {
    bridgeTerm: "Imago Dei · Κατ' εἰκόνα Θεοῦ",
    ideas: {
      ka: ["ადამიანის უფლებების ფესვი", "მონობის უპირობო დაგმობა", "პიროვნული თავისუფლება"],
      en: ["Root of Human Rights", "Abolition of Slavery", "Personal Freedom"],
    },
    sourceQuote: {
      ref: "დაბადება / Genesis 1:26–27",
      original: "בְּצַלְמֵנוּ כִּדְמוּתֵנוּ · Κατ' εἰκόνα ἡμετέραν καὶ καθ' ὁμοίωσιν",
      ka: "„ვქმნეთ კაცი ხატებისაებრ ჩუენისა და მსგავსებისაებრ... და მთავრობდინ იგი თევზთა ზედა ზღჳსათა.“",
      en: "“Let us make mankind in our image, in our likeness, so that they may rule over the fish in the sea...”",
    },
    targetQuote: {
      ref: "გრიგოლ ნოსელი, ჰომილია ეკლესიასტეზე IV (379 წ.)",
      original: "Πόσου τὴν εἰκόνα τοῦ Θεοῦ ἐτιμήσω; Πόσων ὀβολῶν ἀπεκήρυξας τὴν θεόπλαστον φύσιν;",
      ka: "„ღმერთმა გითხრა, იბატონე პირუტყვზე — და არა შენსავე მსგავს ადამიანზე! რამდენ ობოლად შეაფასე ღვთის ხატება? მთელი სამყარო არ ეყოფა ერთი ადამიანის სულის გამოსასყიდად.“",
      en: "“God gave you dominion over irrational creatures — not over your fellow human! For how many coins have you priced the image of God? The entire cosmos is not worth the ransom of a single human soul.”",
    },
    analysis: {
      ka: "ანტიკურ სამყაროში არისტოტელეც კი მონობას „ბუნებრივ მდგომარეობად“ მიიჩნევდა. გრიგოლ ნოსელმა 379 წელს, დაბადება 1:27-ის („ხატება ღმრთისა“) რადიკალური ეგზეგეზით, კაცობრიობის ისტორიაში პირველი სისტემური ფილოსოფიური პროტესტი გამოაცხადა მონობის ინსტიტუტის წინააღმდეგ. მისი არგუმენტი წმინდად ონტოლოგიურია: თუ ღვთის ხატება გულისხმობს თვითმფლობელობასა და თავისუფლებას (αὐτεξούσιον), მაშინ ადამიანის ყიდვა-გაყიდვა შეუძლებელია თვით ღმერთის უფლებების უზურპაციის გარეშე.",
      en: "In antiquity, even Aristotle defended 'natural slavery'. In 379 AD, Gregory of Nyssa unleashed history's first categorical philosophical indictment of slavery directly from Genesis 1:27. His argument is strictly ontological: because bearing the Image of God means possessing sovereign freedom (autexousion), buying or owning another human being is an ontological contradiction and an assault on God Himself.",
    },
    textualWitness: {
      ka: "Gregory of Nyssa, In Ecclesiasten Homilia IV (GNO V, 334–338); De Opificio Hominis (თარგმ. გიორგი მთაწმინდელი).",
      en: "Gregory of Nyssa, Homilies on Ecclesiastes IV (GNO V, 334–338); On the Making of Man.",
    },
  },

  "gen-1->revelation": {
    bridgeTerm: "עֵץ הַחַיִּים · Ξύλον ζωῆς · ხე ცხორებისაჲ",
    ideas: {
      ka: ["ბიბლიის ალფა-ომეგა სიმეტრია", "ბაღიდან ქალაქ-ბაღამდე", "კოსმიური განახლება"],
      en: ["Alpha-Omega Inclusio", "Garden to Garden-City", "Cosmic Renewal"],
    },
    sourceQuote: {
      ref: "დაბადება / Genesis 2:9–10",
      original: "וְעֵץ הַחַיִּים בְּתוֹךְ הַגָּן וְנָהָר יֹצֵא מֵעֵדֶן",
      ka: "„და ხე ცხორებისაჲ შორის სამოთხისა... და მდინარე გამოვალს ედემით მორწყვად სამოთხისა.“",
      en: "“In the middle of the garden were the tree of life... A river watering the garden flowed from Eden.”",
    },
    targetQuote: {
      ref: "გამოცხადება / Revelation 22:1–2",
      original: "Ποταμὸν ὕδατος ζωῆς ... καὶ τοῦ ποταμοῦ ἐντεῦθεν καὶ ἐκεῖθεν ξύλον ζωῆς",
      ka: "„და მიჩუენა მე მდინარე წყლისა ცხოველისაჲ... და იმიერ და ამიერ მდინარისა მის ხე ცხორებისაჲ, და ფურცელნი ხისა მის საკურნებელად წარმართთა.“",
      en: "“Then the angel showed me the river of the water of life... On each side of the river stood the tree of life, and the leaves of the tree are for the healing of the nations.”",
    },
    analysis: {
      ka: "მთელი ბიბლიური კანონი ერთი გიგანტური ლიტერატურული რკალია (Inclusio). დაბადება 1–3-ში ჩნდება შესაქმე, სიცოცხლის ხე, მდინარე, წყევლა და განდევნა; გამოცხადება 21–22-ში ზუსტად ეს ელემენტები ბრუნდება, მაგრამ ტრანსფორმირებული: ადამიანი არ ბრუნდება პრიმიტიულ ბაღში — იგი შედის „ქალაქ-ბაღში“ (ახალი იერუსალიმი), სადაც ბუნება და კულტურა, ერების ისტორია და მარადისობა შერიგებულია, ხოლო სიცოცხლის ხის ფოთლები ყველა ერის განკურნებას ემსახურება.",
      en: "The entire biblical canon forms a vast literary inclusio. Genesis 1–3 introduces creation, the river, the Tree of Life, curse, and exile; Revelation 21–22 mirrors every motif in reverse, yet not as a nostalgic rewind. History ends not in an empty garden but in a Garden-City (New Jerusalem) where nature and human culture are reconciled and the leaves of the Tree of Life heal the nations.",
    },
    textualWitness: {
      ka: "Codex Sinaiticus (IV ს.) · ეფთვიმე მთაწმინდელის გამოცხადების ქართული თარგმანი (X ს.).",
      en: "Codex Sinaiticus (4th c.) · Euthymius the Athonite's Georgian translation of Revelation (10th c.).",
    },
  },

  "exodus->aquinas": {
    bridgeTerm: "אֶהְיֶה אֲשֶׁר אֶהְיֶה · Ὁ Ὤν · Ipsum Esse Subsistens",
    ideas: {
      ka: ["ყოფიერების მეტაფიზიკა", "არსი და არსებობა", "ბიბლიური ონტოლოგია"],
      en: ["Metaphysics of Being", "Essence & Existence", "Biblical Ontology"],
    },
    sourceQuote: {
      ref: "გამოსვლა / Exodus 3:14",
      original: "אֶהְיֶה אֲשֶׁר אֶהְיֶה · Ἐγώ εἰμι ὁ ὤν",
      ka: "„და ჰრქუა ღმერთმან მოსეს: მე ვარ, რომელი ვარ.“",
      en: "“God said to Moses, ‘I AM WHO I AM.’ (LXX: ‘I am the One Who Is.’)”",
    },
    targetQuote: {
      ref: "თომა აქვინელი, Summa Theologiae I, q. 13, a. 11",
      original: "Hoc nomen QUI EST est maxime proprium nomen Dei... Deus est ipsum suum esse",
      ka: "„სახელი ‘რომელი არს’ (Qui Est) ღმერთის ყველაზე საკუთარი სახელია, რადგან იგი არ აღნიშნავს რაიმე კერძო ფორმას, არამედ თვით უსაზღვრო ყოფიერებას.“",
      en: "“This name ‘HE WHO IS’ is the most proper name of God, because it signifies not some limited form, but Being itself — an infinite ocean of substance.”",
    },
    analysis: {
      ka: "როდესაც ალექსანდრიელმა მთარგმნელებმა ებრაული დინამიკური ფრაზა „ეჰიე აშერ ეჰიე“ ბერძნულად გადმოსცეს როგორც ὁ ὤν („მყოფი“), მათ ხიდი გასდეს სინას მთასა და პარმენიდე-პლატონის ონტოლოგიას შორის. თომა აქვინელმა XIII საუკუნეში ამ მუხლზე ააგო დასავლური ფილოსოფიის რევოლუცია: ყველა ქმნილებაში არსი (რა არის) და არსებობა (რომ არის) განცალკევებულია, მხოლოდ ღმერთშია ისინი იდენტური — ღმერთი არ არის „ერთ-ერთი არსება“, არამედ თვით ყოფიერების წმინდა აქტი (Ipsum Esse Subsistens).",
      en: "When the Septuagint rendered Exodus's dynamic Hebrew 'Ehyeh asher Ehyeh' as ho on ('The Being'), it bridged Mount Sinai with Greek ontology. Thomas Aquinas turned this single verse into a revolution in metaphysics: in every finite creature, essence (what it is) and existence (that it is) are distinct; in God alone they coincide. God is not merely the biggest entity inside the universe, but the sheer, subsistent Act of Being itself.",
    },
    textualWitness: {
      ka: "Thomas Aquinas, Summa Theologiae I, q. 3, a. 4 & q. 13, a. 11; De Ente et Essentia.",
      en: "Thomas Aquinas, Summa Theologiae I, q. 3, a. 4 & q. 13, a. 11; De Ente et Essentia.",
    },
  },

  "exodus->gregory-nyssa": {
    bridgeTerm: "Ἐπέκτασις · ღრუბელსა შინა შესლვაჲ",
    ideas: {
      ka: ["უსასრულო სულიერი ზრდა", "აპოფატიკური წყვდიადი", "მარადიული ძიება"],
      en: ["Infinite Spiritual Ascent", "Apophatic Darkness", "Perpetual Discovery"],
    },
    sourceQuote: {
      ref: "გამოსვლა / Exodus 20:21; 33:20–23",
      original: "מֹשֶׁה נִגַּשׁ אֶל־הָעֲרָפֶל אֲשֶׁר־שָׁם הָאֱלֹהִים",
      ka: "„და მოსე მიეახლა წყვდიადსა მას, სადაცა იყო ღმერთი.“",
      en: "“And Moses approached the thick darkness where God was.”",
    },
    targetQuote: {
      ref: "გრიგოლ ნოსელი, მოსეს ცხოვრება II.163, II.239",
      original: "Τοῦτό ἐστιν ἡ ἀληθὴς τοῦ ζητουμένου εἴδησις, τὸ ἰδεῖν ἐν τῷ μὴ ἰδεῖν",
      ka: "„ჭეშმარიტი ხედვა სწორედ არ-ხედვაშია: რადგან რასაც ვეძებთ, ყოველგვარ ცოდნაზე მაღლაა. სრულყოფილება სტატიკური წერტილი კი არა, უსასრულო წინსვლაა (ეპექტასისი).“",
      en: "“True seeing consists in not seeing, because that which is sought transcends all knowledge. Perfection is never static rest, but endless stretching forward (Epektasis).”",
    },
    analysis: {
      ka: "ანტიკურ ფილოსოფიაში (პლატონი, პლოტინი) ცვალებადობა ნაკლად ითვლებოდა, სრულყოფილება კი — უძრაობად. გრიგოლ ნოსელმა სინას მთაზე მოსეს ასვლის ანალიზით ეს პარადიგმა შეცვალა: თუ ღმერთი უსასრულოა, მაშინ მისი შემეცნება ვერასდროს „დასრულდება“ და მოსაწყენ სტატიკად ვერ იქცევა. ყოველი აღმოჩენა ახალი სურვილის დასაწყისია — მარადისობა არის მარადიული შემოქმედებითი ზრდა.",
      en: "Classical Greek philosophy viewed change as a defect and perfection as static immobility. Reading Moses's climb into Sinai's cloud, Gregory of Nyssa inverted antiquity's paradigm: because God is infinite, knowing Him can never reach a stagnant finish line. Every peak becomes the base camp of a higher horizon — eternity itself is dynamic, endless discovery.",
    },
    textualWitness: {
      ka: "Gregory of Nyssa, De Vita Moysis II.162–164, II.231–244 (GNO VII/1).",
      en: "Gregory of Nyssa, The Life of Moses II.162–164, II.231–244 (GNO VII/1).",
    },
  },

  "ps-110->hebrews": {
    bridgeTerm: "מַלְכִּי־צֶדֶק · Μελχισεδέκ · წესსა მელქისედეკისსა",
    ideas: {
      ka: ["LXX 109 ↔ MT 110", "მეფე-მღვდელმთავრის ქრისტოლოგია", "მარადიული შუამდგომლობა"],
      en: ["LXX 109 ↔ MT 110", "Royal-Priestly Christology", "Eternal Mediation"],
    },
    sourceQuote: {
      ref: "ფსალმუნი 109:1, 4 (LXX) / Psalm 110:1, 4 (MT)",
      original: "Εἶπεν ὁ κύριος τῷ κυρίῳ μου· κάθου ἐκ δεξιῶν μου ... Σὺ ἱερεὺς εἰς τὸν αἰῶνα κατὰ τὴν τάξιν Μελχισεδέκ",
      ka: "„ჰრქუა უფალმან უფალსა ჩემსა: დაჯედ მარჯუენით ჩემსა... შენ ხარ მღდელ უკუნისამდე წესსა მას ზედა მელქისედეკისსა.“",
      en: "“The LORD says to my lord: ‘Sit at my right hand’... ‘You are a priest forever, in the order of Melchizedek.’”",
    },
    targetQuote: {
      ref: "ებრაელთა / Hebrews 7:17, 24–25",
      original: "Σὺ ἱερεὺς εἰς τὸν αἰῶνα κατὰ τὴν τάξιν Μελχισεδέκ",
      ka: "„რამეთუ ეწამების მას, ვითარმედ: შენ ხარ მღდელ უკუნისამდე წესსა მას მელქისედეკისსა... მარადის ცხოველ არს მეოხებად მათთჳს.“",
      en: "“For it is declared: ‘You are a priest forever, in the order of Melchizedek’... because Jesus lives forever, he has a permanent priesthood.”",
    },
    analysis: {
      ka: "ფსალმუნი 109/110 ახალ აღთქმაში ყველაზე ხშირად ციტირებული ძველი აღთქმის ტექსტია (20-ზე მეტი პირდაპირი ციტატა და ალუზია). ებრაელთა ეპისტოლის ავტორი მთელ თავის საღვთისმეტყველო არგუმენტს სწორედ ამ ორ მუხლზე აშენებს: იგი ხსნის, როგორ შეუძლია იუდას ტომიდან გამოსულ მესიას იყოს მღვდელმთავარი — არა ლევიტელთა წარმავალი კანონით, არამედ აბრაამამდელი უნივერსალური მელქისედეკის წესით, რაც აერთიანებს მეფობას, სიმართლეს და მშვიდობას.",
      en: "Psalm 110 (109 LXX) is the single most frequently cited Old Testament text in the New Testament. The Epistle to the Hebrews constructs its entire theological architecture on verses 1 and 4: explaining how a Messiah from the royal tribe of Judah holds an eternal priesthood transcending Levitical lineage, modeled on the universal, pre-Mosaic priest-king Melchizedek.",
    },
    textualWitness: {
      ka: "Papyrus P46 (≈200 ახ.წ.) · მცხეთური და გიორგი მთაწმინდელის ფსალმუნთა რედაქცია.",
      en: "Chester Beatty Papyrus P46 (c. 200 AD) · Septuagint Psalm 109 / Masoretic Psalm 110.",
    },
  },

  "proverbs->nicaea-325": {
    bridgeTerm: "קָנָנִי · Ἔκτισέν με · Ὁμοούσιος",
    ideas: {
      ka: ["თარგმანის ისტორიული წონა", "არიანული კრიზისი", "ერთარსობა (Homoousios)"],
      en: ["Weight of Translation", "Arian Crisis", "Consubstantiality (Homoousios)"],
    },
    sourceQuote: {
      ref: "იგავნი / Proverbs 8:22 (MT vs LXX)",
      original: "יְהוָה קָנָנִי רֵאשִׁית דַּרְכּוֹ · Κύριος ἔκτισέν με ἀρχὴν ὁδῶν αὐτοῦ",
      ka: "„უფალმან დამბადა (LXX: შემქმნა / MT: მომიპოვა) მე დასაბამად გზათა მისთა.“",
      en: "“The LORD possessed/brought me forth (MT: qanani / LXX: ektisen, ‘created’) at the beginning of his work.”",
    },
    targetQuote: {
      ref: "ნიკეის მრწამსი / Nicene Creed (325 AD)",
      original: "Γεννηθέντα, οὐ ποιηθέντα, ὁμοούσιον τῷ Πατρί",
      ka: "„შობილი და არა ქმნილი, ერთარსი მამისა, რომლისაგან ყოველი შეიქმნა.“",
      en: "“Begotten, not made, of one essence (Homoousios) with the Father, through whom all things were made.”",
    },
    analysis: {
      ka: "ეს კავშირი აჩვენებს, როგორ შეიძლება ერთი სიტყვის თარგმანმა შეძრას მთელი ცივილიზაცია. ებრაული ზმნა qanani ნიშნავს როგორც „შეძენას/შობას“, ისე „შექმნას“, მაგრამ სეპტუაგინტამ იგი თარგმნა როგორც ἔκτισέν („შექმნა“). არიოზმა IV საუკუნეში სწორედ ამ მუხლზე დაყრდნობით ამტკიცა, რომ ძე-სიბრძნე ქმნილებაა („იყო დრო, როცა არ იყო“). ნიკეის კრებამ და ათანასე ალექსანდრიელმა უპასუხეს ფუნდამენტური განსხვავებით: „შობა“ (მარადიული ბუნება) არ არის „შექმნა“ (დროებითი ქმნილება).",
      en: "Few links show more vividly how a single translated verb can shake an empire. Hebrew qanani can mean 'begot/acquired' or 'created', yet the Septuagint chose ektisen ('created'). Arius seized on Proverbs 8:22 to argue that the Son was a creature ('there was a time when he was not'). Nicaea and Athanasius answered by distinguishing eternal generation ('begotten') from temporal fabrication ('made'), enshrining Homoousios.",
    },
    textualWitness: {
      ka: "Athanasius, Orationes contra Arianos II.18–82 · Acts of Nicaea I (325 AD).",
      en: "Athanasius, Orations Against the Arians II.18–82 · Creed of Nicaea (325 AD).",
    },
  },

  "job->dostoevsky": {
    bridgeTerm: "תְּאוֹדִיצֵאָה · Бунт и Принятие · თეოდიცეა",
    ideas: {
      ka: ["უმიზეზო ტანჯვის საიდუმლო", "ივან კარამაზოვის აჯანყება", "სტარეც ზოსიმას პასუხი"],
      en: ["Mystery of Innocent Suffering", "Ivan Karamazov's Rebellion", "Elder Zosima's Answer"],
    },
    sourceQuote: {
      ref: "იობი / Job 13:15; 42:5",
      original: "לְשֵׁמַע־אֹזֶן שְׁמַעְתִּיךָ וְעַתָּה עֵינִי רָאָתְךָ",
      ka: "„ყურთა სმენით მესმოდა შენთჳს, ხოლო აწ თვალმან ჩემმან გიხილა შენ.“",
      en: "“My ears had heard of you, but now my eyes have seen you.”",
    },
    targetQuote: {
      ref: "ფ. დოსტოევსკი, წერილი ანა დოსტოევსკაიას (1875) & ძმები კარამაზოვები",
      original: "Читаю книгу Иова, и она приводит меня в болезненный восторг",
      ka: "„ვკითხულობ იობის წიგნს და იგი მტკივნეულ აღტაცებაში მაგდებს: ბავშვის ერთი ცრემლიც კი საკმარისია, რომ ბილეთი უკან დავაბრუნო... და მაინც, იობის ძველი სიხარული ახალ ცხოვრებაში გარდაიქმნება.“",
      en: "“I am reading the Book of Job and it throws me into painful rapture... Even a single child's tear makes Ivan return his ticket — yet Zosima answers through Job's mystery of renewed life.”",
    },
    analysis: {
      ka: "„ძმები კარამაზოვების“ მთელი დრამატურგია იობის წიგნის თანამედროვე რეინკარნაციაა. დოსტოევსკი არ ეშინია ათეიზმის ყველაზე ძლიერი არგუმენტის — ივანის აჯანყება („ბუნტი“) იობის მეგობრების ყალბ, ფორმალურ გამართლებებს ანგრევს. დოსტოევსკის პასუხი კი არ არის ლოგიკური ტრაქტატი, არამედ სტარეც ზოსიმას მიერ იობის წიგნის კითხვა: ტანჯვა არ „აიხსნება“ აბსტრაქტულად, იგი მხოლოდ ცოცხალი შეხვედრითა და აქტიური თანაგრძნობით იძლევა.",
      en: "The entire dramatic core of The Brothers Karamazov is a modern re-enactment of the Book of Job. Dostoevsky gives atheism its sharpest possible voice in Ivan's 'Rebellion', shattering the shallow moralizing of Job's comforters. His reply through Elder Zosima is not a cold syllogism, but Job's own paradox: innocent suffering is never 'solved' by theory, only met through living presence and active love.",
    },
    textualWitness: {
      ka: "F. Dostoevsky, Letter to A. G. Dostoevskaya (10 June 1875); The Brothers Karamazov, Books V–VI.",
      en: "F. Dostoevsky, Letter to A. G. Dostoevskaya (June 1875); The Brothers Karamazov, Books V–VI.",
    },
  },

  "job->kierkegaard": {
    bridgeTerm: "Gjentagelsen · განმეორება და გულწრფელი პროტესტი",
    ideas: {
      ka: ["ეგზისტენციალური გულწრფელობა", "განსაცდელი (Prøvelse)", "რწმენა როგორც განმეორება"],
      en: ["Existential Honesty", "The Ordeal (Prøvelse)", "Faith as Repetition"],
    },
    sourceQuote: {
      ref: "იობი / Job 1:21; 19:25",
      original: "יְהוָה נָתַן וַיהוָה לָקָח",
      ka: "„უფალმან მომცა, უფალმან მიიღო... მე ვიცი, რომ ცოცხალია ჩემი გამომსყიდველი.“",
      en: "“The LORD gave and the LORD has taken away... I know that my Redeemer lives.”",
    },
    targetQuote: {
      ref: "ს. კირკეგორი, განმეორება (1843) / Repetition",
      original: "Job er velsignet og har fået Alt dobbelt igjen — det kalder man en Gjentagelse",
      ka: "„იობი კაცობრიობის დიდი კერძო მოაზროვნეა: მას არავინ დაუთმო, არ დათანხმდა მეგობრების თვალთმაქცურ ნუგეშს, და სწორედ ამ გულწრფელმა ყვირილმა დაუბრუნა სამყარო — აი რა არის ‘განმეორება’.“",
      en: "“Job is humanity's great private thinker: he refused the pious platitudes of his friends, insisted on speaking honestly before God, and received existence back anew — that is ‘Repetition’.”",
    },
    analysis: {
      ka: "კირკეგორი იობის წიგნს უპირისპირებს ჰეგელის სისტემურ ფილოსოფიას, სადაც ინდივიდის ტკივილი „ისტორიის ლოგიკაში“ ქრება. კირკეგორისთვის იობი არის არა პასიური მორჩილების, არამედ სულიერი გამბედაობის გმირი: ადამიანი, რომელიც ღმერთს პირდაპირ ეკამათება, რადგან რეალური ურთიერთობა მხოლოდ სრულ სიმართლეშია შესაძლებელი.",
      en: "Kierkegaard wields Job against Hegelian systematic philosophy, which dissolves individual agony into abstract historical progress. For Kierkegaard, Job is not a monument of passive resignation but of spiritual courage: the person who argues fiercely with God because real relationship can exist only in uncompromising honesty.",
    },
    textualWitness: {
      ka: "Søren Kierkegaard, Gjentagelsen (1843), Part II: Letters of the Young Man.",
      en: "Søren Kierkegaard, Repetition (1843), Part II.",
    },
  },

  "ecclesiastes->rustaveli": {
    bridgeTerm: "הֶבֶל · Ματαιότης · წუთისოფელი",
    ideas: {
      ka: ["დროის წარმავლობა", "სულიერი მედგრობა", "მშვენიერება და მარადისობა"],
      en: ["Transience of Time", "Moral Steadfastness", "Beauty & Eternity"],
    },
    sourceQuote: {
      ref: "ეკლესიასტე / Ecclesiastes 1:2; 3:1",
      original: "הֲבֵל הֲבָלִים ... לַכֹּל זְמָן וְעֵת לְכָל־חֵפֶץ",
      ka: "„ამაოება ამაოებათა... ყოველსა საქმესა აქუს ჟამი თჳსი ცასა ქუეშე.“",
      en: "“Vapor of vapors... There is a time for everything, and a season for every activity under the heavens.”",
    },
    targetQuote: {
      ref: "შოთა რუსთაველი, ვეფხისტყაოსანი (≈1200)",
      original: "ესე ასეთი სოფელი, არ ვისგან მისანდობელი",
      ka: "„ასეთია წუთისოფელი — წამია თვალისა დახამხამება... მაგრამ სჯობს სახელისა მოხვეჭა ყოველსა მოსახვეჭელსა.“",
      en: "“Such is this fleeting world, a blink of the eye... Yet winning noble honor and steadfast love outlasts every passing possession.”",
    },
    analysis: {
      ka: "ძველი ქართული სიტყვა „წუთისოფელი“ (ერთი წუთის სოფელი) ეკლესიასტეს ებრაული hevel-ის („ორთქლი, წამიერი სუნთქვა“) ყველაზე ზუსტი კულტურული ეკვივალენტია. თუმცა რუსთაველი ეკლესიასტეს სევდას ნიჰილიზმში არ ტოვებს: სწორედ იმიტომ, რომ დრო წამიერია, მეგობრობა, სიყვარული და უანგარო მოქმედება იძენს აბსოლუტურ წონას.",
      en: "The Georgian word tsutisopeli ('world of a fleeting minute') is one of world literature's finest cultural equivalents to Ecclesiastes's Hebrew hevel ('breath, vapor'). Yet Rustaveli refuses cynicism: precisely because earthly fortune vanishes in a blink, loyalty, friendship, and courageous love acquire eternal weight.",
    },
    textualWitness: {
      ka: "მცხეთური ხელნაწერი (ეკლესიასტე) · შოთა რუსთაველი, ვეფხისტყაოსანი (ავთანდილის ანდერძი).",
      en: "Classical Georgian Ecclesiastes · Shota Rustaveli, The Knight in the Panther's Skin (Avtandil's Testament).",
    },
  },

  "isa-53->john-1": {
    bridgeTerm: "כַּשֶּׂה · Ὁ ἀμνὸς τοῦ θεοῦ · ტარიგი ღმრთისაჲ",
    ideas: {
      ka: ["ტანჯული მსახური", "პასექის კრავის სინთეზი", "გამომსყიდველი სიყვარული"],
      en: ["Suffering Servant", "Passover Lamb Synthesis", "Redemptive Love"],
    },
    sourceQuote: {
      ref: "ესაია / Isaiah 53:7",
      original: "כַּשֶּׂה לַטֶּבַח יוּבָל · Ὡς πρόβατον ἐπὶ σφαγὴν ἤχθη",
      ka: "„ვითარცა ცხოვარი კლვად მიიგუარა და ვითარცა კრავი წინაშე მპარსველისა თჳსისა უჴმოჲ.“",
      en: "“He was led like a lamb to the slaughter, and as a sheep before its shearers is silent.”",
    },
    targetQuote: {
      ref: "იოანე / John 1:29",
      original: "Ἴδε ὁ ἀμνὸς τοῦ θεοῦ ὁ αἴρων τὴν ἁμαρτίαν τοῦ κόσμου",
      ka: "„აჰა ტარიგი ღმრთისაჲ, რომელმან აღიხუნეს ცოდვანი სოფლისანი.“",
      en: "“Look, the Lamb of God, who takes away the sin of the world!”",
    },
    analysis: {
      ka: "იოანე ნათლისმცემლის ერთ ფრაზაში („ტარიგი ღმრთისაჲ“) იოანე მახარებელი აერთიანებს ძველი აღთქმის ორ უდიდეს არქეტიპს: გამოსვლის პასექის კრავს (განთავისუფლება მონობისგან) და ესაია 53-ის ტანჯულ მსახურს (სხვისი ტკივილის საკუთარ თავზე აღება). მთელ ახალ აღთქმაში ძალაუფლების პარადოქსი სწორედ აქ ყალიბდება: სამყაროს გამარჯვება ხდება არა ძალადობით, არამედ თავგანწირული სიყვარულით.",
      en: "In a single exclamation ('Behold the Lamb of God'), John fuses two towering Old Testament archetypes: the Exodus Passover lamb (liberation from bondage) and Isaiah 53's Suffering Servant (bearing the wounds of others). Here the New Testament's paradox of power crystallizes: evil is overcome not by imperial force, but by self-giving love.",
    },
    textualWitness: {
      ka: "Great Isaiah Scroll 1QIsaᵃ (ყუმრანი, II ს. ძვ.წ.) · Codex Sinaiticus (იოანე 1:29).",
      en: "Great Isaiah Scroll 1QIsaᵃ (Qumran, 2nd c. BC) · Codex Sinaiticus (John 1:29).",
    },
  },

  "heraclitus->john-1": {
    bridgeTerm: "Λόγος · კოსმიური კანონი → პიროვნება",
    ideas: {
      ka: ["ეფესოს ფილოსოფიური მეხსიერება", "ცვლილება და წესრიგი", "ლოგოსის განკაცება"],
      en: ["Ephesian Philosophical Memory", "Flux & Order", "Incarnation of Logos"],
    },
    sourceQuote: {
      ref: "ჰერაკლიტე ეფესელი, ფრაგმენტი B1 / DK 22 B1",
      original: "Τοῦ δὲ λόγου τοῦδ' ἐόντος ἀεὶ ἀξύνετοι γίνονται ἄνθρωποι... γινομένων γὰρ πάντων κατὰ τὸν λόγον τόνδε",
      ka: "„თუმცა ეს ლოგოსი მარადიულად არსებობს, ადამიანები მას ვერ სწვდებიან... არადა ყოველივე სწორედ ამ ლოგოსის მიხედვით ხდება.“",
      en: "“Though this Logos exists forever, humans fail to comprehend it... yet all things come to pass in accordance with this Logos.”",
    },
    targetQuote: {
      ref: "იოანე / John 1:1, 14 (დაწერილი ეფესოში)",
      original: "Καὶ ὁ λόγος σὰρξ ἐγένετο καὶ ἐσκήνωσεν ἐν ἡμῖν",
      ka: "„და სიტყუაჲ იგი ჴორციელ იქმნა და დაემკჳდრა ჩუენ შორის.“",
      en: "“And the Logos became flesh and dwelt among us.”",
    },
    analysis: {
      ka: "ისტორიული გადმოცემით, იოანეს სახარება სწორედ ეფესოში დაიწერა — იმავე ქალაქში, სადაც 600 წლით ადრე ჰერაკლიტემ პირველმა უწოდა სამყაროს მმართველ გონივრულ წესრიგს Λόγος. ორივე ტექსტი ერთნაირი ტრაგიკული ნოტით იწყება: „ლოგოსი აქ არის, მაგრამ ადამიანებმა იგი ვერ იცნეს“. მაგრამ იოანე 1:14 ბერძნული ფილოსოფიისთვის წარმოუდგენელ ნახტომს აკეთებს: კოსმიური პრინციპი ხორცს ისხამს, იძენს სახეს, ხმას და ადამიანურ ბიოგრაფიას.",
      en: "Early tradition places the writing of John's Gospel in Ephesus — the very city where Heraclitus, 600 years earlier, named the cosmos's governing rationality Logos. Both openings even share the same tragic chord ('the Logos is present, yet humans do not recognize it'). Then John 1:14 makes a leap unthinkable to Greek philosophy: the eternal cosmic principle becomes flesh, entering history as a living Person.",
    },
    textualWitness: {
      ka: "Diels-Kranz 22 B1, B2, B50 · Justin Martyr, First Apology 46 (ჰერაკლიტე როგორც ლოგოსით მცხოვრები).",
      en: "Diels-Kranz 22 B1, B2, B50 · Justin Martyr, First Apology 46.",
    },
  },

  "plato->philo": {
    bridgeTerm: "Τίμαιος ↔ בְּרֵאשִׁית · კოსმოსის მოდელი",
    ideas: {
      ka: ["ალექსანდრიული სინთეზი", "იდეათა სამყარო როგორც ღვთის გონება", "ალეგორიული მეთოდი"],
      en: ["Alexandrian Synthesis", "Forms as Divine Mind", "Allegorical Method"],
    },
    sourceQuote: {
      ref: "პლატონი, ტიმეოსი / Timaeus 29e",
      original: "Ἀγαθὸς ἦν, ἀγαθῷ δὲ οὐδεὶς περὶ οὐδενὸς οὐδέποτε ἐγγίγνεται φθόνος",
      ka: "„შემოქმედი კეთილი იყო, კეთილს კი შური არასოდეს ეუფლება; ამიტომ ისურვა, ყოველივე მაქსიმალურად მასავით კეთილი ყოფილიყო.“",
      en: "“The Maker was good, and in the good no jealousy ever arises; therefore he desired that all things should be as like himself as possible.”",
    },
    targetQuote: {
      ref: "ფილონ ალექსანდრიელი, სამყაროს შექმნის შესახებ / De Opificio Mundi 16–20",
      original: "Ὁ ἐκ τῶν ἰδεῶν κόσμος οὐκ ἂν ἕτερον τόπον ἔχοι ἢ τὸν θεῖον λόγον",
      ka: "„როგორც არქიტექტორი ჯერ გონებაში ხაზავს ქალაქის გეგმას, ასევე პლატონის იდეათა სამყარო სხვა არაფერია, თუ არა ღვთის შემოქმედი ლოგოსი.“",
      en: "“Just as an architect first conceives a city in his mind, the intelligible cosmos of Plato's Forms has no other place than the divine Logos.”",
    },
    analysis: {
      ka: "ძვ.წ. I – ახ.წ. I საუკუნის ალექსანდრიაში ფილონმა განახორციელა კაცობრიობის ერთ-ერთი უმნიშვნელოვანესი ინტელექტუალური შეხვედრა: მან პლატონის „იდეათა სამყარო“ დამოუკიდებელი მარადიული სფეროდან გადაიტანა ბიბლიური ღმერთის გონებაში (Logos). ამ სვლამ საფუძველი ჩაუყარა მთელ შემდგომ ქრისტიანულ, ებრაულ და ისლამურ რელიგიურ ფილოსოფიას (კლიმენტი, ორიგენე, ავგუსტინე, მაქსიმე).",
      en: "In first-century Alexandria, Philo performed one of intellectual history's decisive syntheses: relocating Plato's eternal Realm of Forms inside the mind of the biblical Creator (the Logos). That single architectural move shaped the next 1,500 years of Christian, Jewish, and Islamic philosophy, from Clement and Augustine to Maximus the Confessor.",
    },
    textualWitness: {
      ka: "Plato, Timaeus 28a–30c · Philo of Alexandria, De Opificio Mundi 16–25.",
      en: "Plato, Timaeus 28a–30c · Philo of Alexandria, On the Creation of the Cosmos 16–25.",
    },
  },

  "plato->augustine": {
    bridgeTerm: "Libri Platonicorum · ჭეშმარიტების შინაგანი ნათელი",
    ideas: {
      ka: ["მატერიალიზმიდან გათავისუფლება", "ბოროტება როგორც სიკეთის ნაკლებობა", "შინაგანი გზა"],
      en: ["Freedom from Materialism", "Evil as Privation of Good", "Inward Ascent"],
    },
    sourceQuote: {
      ref: "პლატონი, სახელმწიფო / Republic VI 509b",
      original: "Οὐκ οὐσίας ὄντος τοῦ ἀγαθοῦ, ἀλλ' ἔτι ἐπέκεινα τῆς οὐσίας",
      ka: "„სიკეთე თვით არსება კი არ არის, არამედ არსებაზე მაღლა დგას ღირსებითა და ძალით.“",
      en: "“The Good is not mere essence, but still transcends essence in dignity and power.”",
    },
    targetQuote: {
      ref: "წმ. ავგუსტინე, აღსარებანი / Confessions VII.9–10",
      original: "Inveni ibi non quidem his verbis, sed hoc idem omnino... Quia verbum caro factum est, non ibi legi",
      ka: "„პლატონისტების წიგნებში ვიპოვე იგივე აზრი — რომ დასაბამად იყო სიტყვა და ყოველივე მისით შეიქმნა; მაგრამ რომ სიტყვა ხორციელ იქმნა და დაემკვიდრა ჩვენ შორის — ეს იქ არ წამიკითხავს.“",
      en: "“In the books of the Platonists I read — not in these exact words, yet to the very same effect — that in the beginning was the Word; but that the Word became flesh and dwelt among us, that I did not read there.”",
    },
    analysis: {
      ka: "ავგუსტინეს „აღსარებანის“ VII წიგნი არის ანტიკური ფილოსოფიისა და სახარების ყველაზე გულწრფელი შეხვედრის დოკუმენტი. პლატონიზმმა ავგუსტინე იხსნა მანიქეური მატერიალიზმისგან და დაანახა, რომ ბოროტება დამოუკიდებელი სუბსტანცია კი არა, სიკეთის ნაკლებობაა (privatio boni). მაგრამ ავგუსტინემ ზუსტად დააფიქსირა ზღვარიც: ფილოსოფიამ აჩვენა „მწვერვალი“, საითკენაც უნდა წასულიყო, მაგრამ ვერ მისცა „გზა“ — თავმდაბლობა და განკაცება.",
      en: "Book VII of Augustine's Confessions records antiquity's most candid encounter between Platonism and the Gospel. Platonist texts freed Augustine from Manichaean materialism and gave him the concept of evil as privation of good (privatio boni). Yet Augustine drew an unforgettable boundary: philosophy revealed the distant summit of truth, but could not supply the humble road to reach it — the Incarnation.",
    },
    textualWitness: {
      ka: "Augustine, Confessiones VII.9.13–VII.21.27 · De Civitate Dei VIII.4–10.",
      en: "Augustine, Confessions VII.9.13–VII.21.27 · City of God VIII.4–10.",
    },
  },

  "plato->petritsi": {
    bridgeTerm: "Πλάτων · „სამეუფო გზა“ · გელათის ფილოსოფიური ენა",
    ideas: {
      ka: ["ქართული მეტაფიზიკური ტერმინოლოგია", "ერთი და სიმრავლე", "მეორე ათენი"],
      en: ["Georgian Metaphysical Lexicon", "The One & The Many", "Second Athens at Gelati"],
    },
    sourceQuote: {
      ref: "პლატონი, პარმენიდე / Parmenides 137c–142a",
      original: "Τὸ ἓν ... οὔτε ὀνομάζεται οὔτε λέγεται",
      ka: "„ერთი არც ერთ კერძო საზღვარში არ ეტევა და ყოველგვარი მრავლობითობის საფუძველია.“",
      en: "“The One exceeds every partial boundary while grounding every multiplicity.”",
    },
    targetQuote: {
      ref: "იოანე პეტრიწი, განმარტებაჲ პროკლესთჳს (XII ს.)",
      original: "ვითარცა პლატონ ბრძენი იტყჳს... ერთი ზეშთა არს ყოველთა არსთა",
      ka: "„თუ ბერძნული ენა ფილოსოფიის ენაა, არც ჩვენი ქართული ენაა უძლური, რომ პლატონისა და პროკლეს უმაღლესი გონივრული საიდუმლონი გამოთქვას.“",
      en: "“If Greek is the tongue of philosophy, our Georgian language is no less capable of articulating the highest intelligible mysteries of Plato and Proclus.”",
    },
    analysis: {
      ka: "დავით აღმაშენებლის მიერ დაარსებულ გელათის აკადემიაში იოანე პეტრიწმა შექმნა დასავლეთ ევროპის რენესანსზე 300 წლით ადრეული ნეოპლატონური სინთეზი. მან ქართულ ენაში შემოიტანა ათეულობით ზუსტი ფილოსოფიური ტერმინი („ზესთაარსი“, „არსება“, „გონება“, „მყოფობა“) და პლატონის „ერთი“ ქრისტიანული სამებისა და იოანეს ლოგოსის ჰორიზონტში გააზრა.",
      en: "At David the Builder's Gelati Academy — three centuries before Marsilio Ficino's Florentine Renaissance — Ioane Petritsi forged a daring Platonic-Christian synthesis. Coining a rigorous Georgian metaphysical lexicon, he brought Plato's transcendent One into direct conversation with biblical Logos and Trinitarian theology.",
    },
    textualWitness: {
      ka: "იოანე პეტრიწი, შრომები, ტ. I–II (ს. ყაუხჩიშვილისა და შ. ნუცუბიძის გამოცემა).",
      en: "Ioane Petritsi, Commentary on Proclus's Elements of Theology (Gelati, 12th c.).",
    },
  },

  "proclus->petritsi": {
    bridgeTerm: "Στοιχείωσις θεολογική · კავშირნი ღმრთისმეტყუელებითნი",
    ideas: {
      ka: ["აქსიომატური მეტაფიზიკა", "გამოსვლა და უკუქცევა", "გელათის აკადემია"],
      en: ["Axiomatic Metaphysics", "Procession & Return", "Gelati Academy"],
    },
    sourceQuote: {
      ref: "პროკლე დიადოხოსი, თეოლოგიის საფუძვლები, დებულება 1",
      original: "Πᾶν πλῆθος μετέχει πῃ τοῦ ἑνός",
      ka: "„ყოველი სიმრავლე რაიმე სახით ეზიარება ერთს.“",
      en: "“Every manifold in some way participates in unity.”",
    },
    targetQuote: {
      ref: "იოანე პეტრიწი, განმარტებაჲ (წინასიტყვაობა და დებულება 1)",
      original: "ყოველი სიმრავლე რაჲთმე ეზიარების ერთსა",
      ka: "„პროკლეს 211 დებულება გეომეტრიული სიზუსტით აჩვენებს, როგორ გამოდის ყოველი არსება პირველმიზეზიდან და როგორ უბრუნდება მას — ვითარცა მზე და მისი სხივები.“",
      en: "“Proclus's 211 propositions demonstrate with geometric rigor how all beings proceed from the First Cause and return toward it — like rays returning to the sun.”",
    },
    analysis: {
      ka: "იოანე პეტრიწის კომენტარი პროკლეს „თეოლოგიის საფუძვლებზე“ მსოფლიო მედიევისტიკის უნიკალური ძეგლია: იგი ერთადერთი სრული შუა საუკუნეების კომენტარია პროკლეს ამ ტექსტზე მთელ ქრისტიანულ აღმოსავლეთსა და დასავლეთში. პეტრიწი უბრალოდ კი არ თარგმნის პროკლეს, არამედ ადარებს მას ბიბლიასთან (ფსალმუნები, იოანე 1), რითაც გელათს რეალურად აქცევს „მეორე ათენად“.",
      en: "Petritsi's commentary on Proclus's Elements of Theology is a unique treasure of global medieval philosophy: the earliest complete medieval commentary on Proclus in either East or West. Rather than passively translating, Petritsi cross-examines Proclus alongside the Psalms and John's Gospel, turning Gelati into a genuine 'Second Athens'.",
    },
    textualWitness: {
      ka: "Proclus, Elements of Theology (Prop. 1–211) · იოანე პეტრიწის ხელნაწერი H-1337 (ხელნაწერთა ეროვნული ცენტრი).",
      en: "Proclus, Elements of Theology · Georgian MS H-1337 (National Centre of Manuscripts, Tbilisi).",
    },
  },

  "proclus->dionysius": {
    bridgeTerm: "Μονή · Πρόοδος · Ἐπιστροφή → Θεολογία ἀποφατική",
    ideas: {
      ka: ["აპოფატიკური ღვთისმეტყველება", "ღვთაებრივი ეროსი", "იერარქიის გარდაქმნა"],
      en: ["Apophatic Theology", "Divine Eros", "Transfigured Hierarchy"],
    },
    sourceQuote: {
      ref: "პროკლე, პლატონის თეოლოგია II.10",
      original: "Δι' ἀποφάσεων ἡ πρὸς τὸ ἓν ἄνοδος",
      ka: "„ერთისკენ აღმასვლა უარყოფათა (აპოფატიკის) გზით ხდება, რადგან იგი ყოველგვარ სახელს აღემატება.“",
      en: "“The ascent toward the One proceeds through negations, for it surpasses every finite name.”",
    },
    targetQuote: {
      ref: "ფსევდო-დიონისე, მისტიკური ღვთისმეტყველება I.1",
      original: "Εἰς τὸν ὑπέρφωτον τῆς κρυφιομύστου σιγῆς γνόφον",
      ka: "„აღვედი ზენათელ წყვდიადში საიდუმლო სიჩუმისა, სადაც სიტყვა სრულდება და იწყება ზიარება.“",
      en: "“Plunge into the truly mysterious, super-luminous darkness of silence, where speech yields to union.”",
    },
    analysis: {
      ka: "V–VI საუკუნეების მიჯნაზე უცნობმა ქრისტიანმა მოაზროვნემ (რომელმაც პავლეს ათენელი მოწაფის, დიონისე არეოპაგელის სახელი აიღო — ზოგიერთი მკვლევარი მას ქართველ მოღვაწე პეტრე იბერთანაც აკავშირებს) პროკლეს ნეოპლატონური არქიტექტურა რადიკალურად გარდაქმნა: პროკლესთან „ერთი“ უძრავი და გულგრილია, დიონისესთან კი ღმერთი „ეკსტაზური სიყვარულით“ (Eros) თავად გამოდის ქმნილების შესახვედრად.",
      en: "Around 500 AD, an anonymous Christian thinker writing as Paul's Athenian convert Dionysius (linked by several scholars to Peter the Iberian) radically transformed Proclus's Neoplatonism: whereas Proclus's One remains impassive, Dionysius dares to describe God as moved by ecstatic Eros, stepping out of Himself to meet creation.",
    },
    textualWitness: {
      ka: "Corpus Dionysiacum (De Divinis Nominibus, De Mystica Theologia) · ეფრემ მცირის ქართული თარგმანი (XI ს.).",
      en: "Corpus Dionysiacum (PG 3) · Ephrem Mtsire's Georgian translation (Black Mountain, 11th c.).",
    },
  },

  "aristotle->aquinas": {
    bridgeTerm: "Ἐνέργεια · Actus et Potentia · გონება და მადლი",
    ideas: {
      ka: ["გონებისა და რწმენის ჰარმონია", "პირველი მამოძრავებელი", "ბუნებითი სამართალი"],
      en: ["Harmony of Reason & Faith", "Unmoved Mover", "Natural Law"],
    },
    sourceQuote: {
      ref: "არისტოტელე, მეტაფიზიკა XII.7 / Metaphysics Λ.7",
      original: "Κινεῖ δὲ ὡς ἐρώμενον... ἡ γὰρ νοῦ ἐνέργεια ζωή",
      ka: "„პირველი მამოძრავებელი ამოძრავებს სამყაროს როგორც სიყვარულის საგანი... გონების ქმედება კი სიცოცხლეა.“",
      en: "“The First Mover moves the cosmos as the object of love... for the actuality of thought is life.”",
    },
    targetQuote: {
      ref: "თომა აქვინელი, Summa Theologiae I, q. 1, a. 8",
      original: "Gratia non tollit naturam, sed perficit",
      ka: "„მადლი არ ანგრევს ბუნებას, არამედ სრულყოფს მას; ამიტომ ბუნებრივი გონება რწმენის მოკავშირეა.“",
      en: "“Grace does not destroy nature, but perfects it; therefore natural reason stands as the ally of faith.”",
    },
    analysis: {
      ka: "XIII საუკუნის პარიზში არისტოტელეს ახლად თარგმნილი ტექსტები (არაბული და ბერძნული ხელნაწერებიდან) უნივერსიტეტში კრიზისს იწვევდა. თომა აქვინელმა აკრძალვის ნაცვლად ინტეგრაციის გზა აირჩია: მან არისტოტელეს („ფილოსოფოსი“) ემპირიული ფიზიკა, ეთიკა და მიზეზობრიობა ქრისტიანული თეოლოგიის საფუძვლად აქცია, რითაც ევროპულ უნივერსიტეტებს მეცნიერული კვლევის სრული ლეგიტიმაცია მისცა.",
      en: "When Aristotle's newly translated works triggered panic in 13th-century Paris, Thomas Aquinas chose integration over censorship. Embracing empirical observation, causal reasoning, and Aristotelian virtue ethics, he declared that grace perfects rather than abolishes nature — securing the autonomy of science inside European universities.",
    },
    textualWitness: {
      ka: "Aristotle, Metaphysics XII & Nicomachean Ethics · Thomas Aquinas, Summa Theologiae I, q. 2, a. 3.",
      en: "Aristotle, Metaphysics XII & Nicomachean Ethics · Thomas Aquinas, Summa Theologiae I, q. 2, a. 3.",
    },
  },

  "stoics->paul-athens": {
    bridgeTerm: "Ἄρειος Πάγος · Ἀγνώστῳ Θεῷ · კულტურათა დიალოგი",
    ideas: {
      ka: ["ათენის არეოპაგი", "ანტიკური პოეზიის ციტირება", "კაცობრიობის ერთიანობა"],
      en: ["Areopagus Address", "Citing Pagan Poetry", "Unity of Humanity"],
    },
    sourceQuote: {
      ref: "არატოსი (სტოიკოსი პოეტი), ფენომენები / Phaenomena 5",
      original: "Τοῦ γὰρ καὶ γένος εἰμέν",
      ka: "„რამეთუ მისი ნათესავნიც კი ვართ.“",
      en: "“For we are indeed his offspring.”",
    },
    targetQuote: {
      ref: "საქმე მოციქულთა / Acts 17:28 (პავლე ათენში)",
      original: "Ἐν αὐτῷ γὰρ ζῶμεν καὶ κινούμεθα καὶ ἐσμέν, ὡς καί τινες τῶν καθ' ὑμᾶς ποιητῶν εἰρήκασιν· τοῦ γὰρ καὶ γένος ἐσμέν",
      ka: "„რამეთუ მის მიერ ცხოველ ვართ და ვიძრვით და ვართ, ვითარცა ვიეთმე თქუენგანთა მწერალთა თქუეს: რამეთუ ნათესავნიცა მისნი ვართ.“",
      en: "“‘For in him we live and move and have our being.’ As some of your own poets have said, ‘We are his offspring.’”",
    },
    analysis: {
      ka: "51 წელს ათენის არეოპაგზე პავლე მოციქული სტოიკოს და ეპიკურელ ფილოსოფოსებს არ უკითხავს ძველი აღთქმის მუხლებს — იგი მათ საკუთარი კულტურის ენაზე ესაუბრება და პირდაპირ ციტირებს სტოიკოს პოეტ არატოსსა და კრეტელ ეპიმენიდეს. ეს ეპიზოდი გახდა ქრისტიანული ინტელექტუალური გახსნილობის მაგნა-ქარტა: ჭეშმარიტების მარცვლები ყველა კულტურაშია და დიალოგი საერთო საფუძვლიდან იწყება.",
      en: "Standing before Stoic and Epicurean philosophers on Athens's Areopagus around 51 AD, Paul does not quote Moses — he speaks in the idiom of Greek philosophy, citing the Stoic poet Aratus and Cretan Epimenides directly. Acts 17 became the Magna Carta of Christian cultural dialogue: recognizing genuine sparks of truth wherever human reason seeks them.",
    },
    textualWitness: {
      ka: "Aratus, Phaenomena 5 · Acts 17:16–34 (Codex Vaticanus).",
      en: "Aratus, Phaenomena 5 · Acts 17:16–34.",
    },
  },

  "stoics->evagrius": {
    bridgeTerm: "Πάθη → Λογισμοί & Νῆψις · აზრების ფსიქოლოგია",
    ideas: {
      ka: ["8 ძირითადი აზრი (Logismoi)", "ყურადღების კულტურა (ნეფსისი)", "კოგნიტური ფსიქოლოგიის წინაპარი"],
      en: ["8 Core Thoughts (Logismoi)", "Watchful Attention (Nepsis)", "Precursor to CBT"],
    },
    sourceQuote: {
      ref: "ეპიქტეტე, ენქირიდიონი / Enchiridion 5",
      original: "Ταράσσει τοὺς ἀνθρώπους οὐ τὰ πράγματα, ἀλλὰ τὰ περὶ τῶν πραγμάτων δόγματα",
      ka: "„ადამიანებს თავად საგნები კი არ აშფოთებთ, არამედ მათი წარმოდგენები ამ საგნების შესახებ.“",
      en: "“People are disturbed not by things themselves, but by the judgments they form about those things.”",
    },
    targetQuote: {
      ref: "ევაგრე პონტოელი, პრაქტიკოსი 6 / Praktikos 6 (IV ს.)",
      original: "Τὸ μὲν οὖν ταράττειν ἢ μὴ ταράττειν τοὺς λογισμοὺς οὐκ ἔστιν ἐφ' ἡμῖν· τὸ δὲ χρονίζειν αὐτοὺς ἢ μὴ χρονίζειν, ἐφ' ἡμῖν",
      ka: "„აზრის გაჩენა ჩვენს ნებაზე არ არის დამოკიდებული; მაგრამ დაყოვნდება თუ არა ის ჩვენში და ააფორიაქებს თუ არა ვნებებს — ეს სრულად ჩვენს ხელშია.“",
      en: "“Whether intrusive thoughts arise is not up to us; whether they linger and stir up passions within us — that is entirely within our power.”",
    },
    analysis: {
      ka: "ეგვიპტის ნიტრიის უდაბნოში IV საუკუნეში ევაგრე პონტოელმა სტოიკური ფსიქოლოგია გადაიყვანა ღრმა პრაქტიკულ თვითდაკვირვებაში. მისმა 8 ლოგისმოსის სისტემამ (მათ შორის „აკედიამ“ — შუადღის ეგზისტენციალურმა დაღლილობამ და ყურადღების გაფანტვამ) 1500 წლით ადრე აღწერა ის კოგნიტური მექანიზმები, რომლებსაც დღეს CBT და mindfulness ფსიქოთერაპია იკვლევს — ოღონდ სტოიკური თვითკმარობის ნაცვლად, მიზანი სიყვარულია (Agape).",
      en: "In 4th-century Egypt's Nitrian Desert, Evagrius Ponticus transformed Stoic passion analysis into an astonishingly precise psychology of inner thoughts. His taxonomy of eight logismoi (including acedia — existential restlessness and burnout) anticipated modern CBT by 1,500 years, while shifting the Stoic goal from cold detachment to warm, clear-eyed love (Agape).",
    },
    textualWitness: {
      ka: "Epictetus, Enchiridion 5 · Evagrius Ponticus, Praktikos 6–14; Antirrhetikos.",
      en: "Epictetus, Enchiridion 5 · Evagrius Ponticus, Praktikos 6–14.",
    },
  },

  "romans->augustine": {
    bridgeTerm: "Tolle, lege · მილანის ბაღის შემობრუნება",
    ideas: {
      ka: ["ნების გაორება", "მადლი და თავისუფლება", "ავტობიოგრაფიის დაბადება"],
      en: ["Divided Will", "Grace & Freedom", "Birth of Autobiography"],
    },
    sourceQuote: {
      ref: "რომაელთა / Romans 7:19; 13:13–14",
      original: "Οὐ γὰρ ὃ θέλω ποιῶ ἀγαθόν, ἀλλὰ ὃ οὐ θέλω κακὸν τοῦτο πράσσω",
      ka: "„რამეთუ არა რომელი-იგი მნებავს კეთილი, მას ვჰყოფ, არამედ რომელი-იგი არა მნებავს ბოროტი, მას ვიქმ... შეიმოსეთ უფალი იესუ ქრისტე.“",
      en: "“For I do not do the good I want to do, but the evil I do not want to do — this I keep on doing... Clothe yourselves with the Lord Jesus Christ.”",
    },
    targetQuote: {
      ref: "წმ. ავგუსტინე, აღსარებანი VIII.12 / Confessions VIII.12",
      original: "Tolle lege, tolle lege... quasi luce securitatis infusa cordi meo",
      ka: "„ავიღე, გადავშალე და ჩუმად წავიკითხე პირველივე აბზაცი (რომ. 13:13–14)... თითქოს სიმშვიდის სინათლე ჩაიღვარა ჩემს გულში და ეჭვის ყველა წყვდიადი გაქრა.“",
      en: "“I seized it, opened, and read in silence the first passage on which my eyes fell (Rom 13:13–14)... Instantly, as though a light of serene confidence flooded my heart, every shadow of doubt vanished.”",
    },
    analysis: {
      ka: "386 წლის ზაფხულში მილანის ბაღში პავლეს რომაელთა ეპისტოლის წაკითხვამ არა მხოლოდ ერთი ადამიანის ბედი, არამედ მთელი დასავლური აზროვნება შეცვალა. პავლეს „გაორებული ნების“ (რომ. 7) ფსიქოლოგიამ ავგუსტინეს მისცა გასაღები შინაგანი კონფლიქტის გასაანალიზებლად, საიდანაც დაიბადა თანამედროვე ფსიქოლოგიური ავტობიოგრაფიის ჟანრი.",
      en: "Reading Paul's Epistle to the Romans in a Milan garden in 386 AD reshaped Western self-understanding. Paul's anatomy of the divided will (Romans 7) gave Augustine the psychological vocabulary to examine inner conflict, giving birth to the modern genre of introspective autobiography.",
    },
    textualWitness: {
      ka: "Romans 7:15–25; 13:13–14 · Augustine, Confessiones VIII.8–12.",
      en: "Romans 7:15–25; 13:13–14 · Augustine, Confessions VIII.8–12.",
    },
  },

  "romans->james": {
    bridgeTerm: "Πίστις ↔ Ἔργα · რწმენა და საქმენი",
    ideas: {
      ka: ["კანონიკური დაძაბულობა", "აბრაამის ორი წაკითხვა", "ცოცხალი ეთიკა"],
      en: ["Canonical Tension", "Two Readings of Abraham", "Embodied Ethics"],
    },
    sourceQuote: {
      ref: "რომაელთა / Romans 3:28",
      original: "Λογιζόμεθα γὰρ δικαιοῦσθαι πίστει ἄνθρωπον χωρὶς ἔργων νόμου",
      ka: "„ვამტკიცებთ, რომ კაცი რწმენით გამართლდება რჯულის საქმეთა გარეშე.“",
      en: "“For we maintain that a person is justified by faith apart from the works of the law.”",
    },
    targetQuote: {
      ref: "იაკობი / James 2:24, 26",
      original: "Ὁρᾶτε ὅτι ἐξ ἔργων δικαιοῦται ἄνθρωπος καὶ οὐκ ἐκ πίστεως μόνον",
      ka: "„ხედავთ, რომ კაცი საქმეებით მართლდება და არა მხოლოდ რწმენით... რწმენა საქმეთა გარეშე მკვდარია.“",
      en: "“You see that a person is considered righteous by what they do and not by faith alone... faith without deeds is dead.”",
    },
    analysis: {
      ka: "ეს არის ახალი აღთქმის ყველაზე ცნობილი და პროდუქტიული შიდა დიალოგი. პავლე ებრძვის რელიგიურ ექსკლუზივიზმს („რჯულის საქმენი“ როგორც საზღვარი ერებს შორის) და ხაზს უსვამს უანგარო მადლს; იაკობი კი ებრძვის პასიურ, უმოქმედო ინტელექტუალურ თანხმობას („დემონებსაც სწამთ და ძრწიან“) და მოითხოვს კონკრეტულ თანაგრძნობას. ორივე აბრაამს იმოწმებს, მაგრამ სხვადასხვა კითხვას პასუხობს: პავლე — საიდან იწყება ხსნა, იაკობი — როგორ ჩანს ცოცხალი რწმენა სინამდვილეში.",
      en: "This is the New Testament's most famous and productive internal dialectic. Paul confronts ethnic-legal boundary markers ('works of the law') to proclaim unearned grace; James confronts complacent verbal belief ('even demons believe') to demand concrete mercy. Both cite Abraham while answering different questions: Paul asks what begins reconciliation; James asks what proves faith is alive.",
    },
    textualWitness: {
      ka: "Romans 3:28–4:5 · James 2:14–26 · Augustine, De Fide et Operibus (413 AD).",
      en: "Romans 3:28–4:5 · James 2:14–26 · Augustine, On Faith and Works (413 AD).",
    },
  },

  "john-1->maximus": {
    bridgeTerm: "Ὁ Λόγος → Οἱ Λόγοι τῶν ὄντων · კოსმიური ლიტურგია",
    ideas: {
      ka: ["ერთი ლოგოსი — მრავალი ლოგო", "სამყაროს საკრალური აზრი", "ადამიანი როგორც მიკროკოსმოსი"],
      en: ["One Logos — Many Logoi", "Cosmic Intelligibility", "Human as Microcosm"],
    },
    sourceQuote: {
      ref: "იოანე / John 1:3",
      original: "Πάντα δι' αὐτοῦ ἐγένετο, καὶ χωρὶς αὐτοῦ ἐγένετο οὐδὲ ἕν",
      ka: "„ყოველივე მის მიერ შეიქმნა, და თჳნიერ მისა არცა ერთი რაჲ იქმნა, რაოდენი-რაჲ იქმნა.“",
      en: "“Through him all things were made; without him nothing was made that has been made.”",
    },
    targetQuote: {
      ref: "მაქსიმე აღმსარებელი, ამბიგუა 7 / Ambiguum 7 (PG 91, 1081C)",
      original: "Οἱ πολλοὶ λόγοι εἷς ἐστι Λόγος, καὶ ὁ εἷς Λόγος πολλοί",
      ka: "„ერთი ლოგოსი მრავალი ლოგოა, ხოლო მრავალი ლოგო — ერთი ლოგოსი: ყოველი ქმნილება ატარებს საკუთარ შემოქმედებით აზრს და საერთო კოსმიურ სიმფონიაში მონაწილეობს.“",
      en: "“The one Logos is many logoi, and the many logoi are the one Logos: every creature bears its own intelligible purpose within a single cosmic symphony.”",
    },
    analysis: {
      ka: "მაქსიმე აღმსარებელმა (რომელიც სიცოცხლის ბოლოს საქართველოში, ცაგერში/ლაზიკაში დაიკრძალა) იოანე 1:3 გადააქცია ქრისტიანული ეკოლოგიისა და კოსმოლოგიის მწვერვალად. სტოიკური და ფილონის „ლოგოების“ თეორია მან ქრისტოლოგიურად გარდაქმნა: არც ერთი მცენარე, ვარსკვლავი ან ადამიანი შემთხვევითი არ არის — თითოეული ღვთაებრივი ლოგოსის უნიკალური „ნოტია“, ხოლო ადამიანის მისიაა მათი შერიგება სიყვარულში.",
      en: "Maximus the Confessor — exiled and buried in western Georgia (Lazica/Tsageri) — turned John 1:3 into the summit of Christian cosmology and ecology. Transforming Stoic and Philonic philosophy, he taught that every star, tree, and person holds a unique divine logos (meaning), and humanity's vocation is to unite creation in a Cosmic Liturgy.",
    },
    textualWitness: {
      ka: "Maximus the Confessor, Ambigua ad Ioannem 7 & 41 (PG 91) · ექვთიმე მთაწმინდელის ქართული თარგმანები.",
      en: "Maximus the Confessor, Ambigua 7 & 41 (PG 91) · St. Maximus's tomb in Tsageri, Georgia.",
    },
  },

  "john-1->petritsi": {
    bridgeTerm: "Λόγος · სიტყუაჲ · გონიერი ერთობა",
    ideas: {
      ka: ["იოანეს პროლოგი და ნეოპლატონიზმი", "გელათის სინთეზი", "სიტყვა როგორც მზე"],
      en: ["John's Prologue & Neoplatonism", "Gelati Synthesis", "Logos as Intelligible Sun"],
    },
    sourceQuote: {
      ref: "იოანე / John 1:1, 9 (ათონური რედაქცია)",
      original: "Ἦν τὸ φῶς τὸ ἀληθινόν, ὃ φωτίζει πάντα ἄνθρωπον",
      ka: "„იყო ნათელი ჭეშმარიტი, რომელი განანათლებს ყოველსა კაცსა მომავალსა სოფლად.“",
      en: "“The true light that gives light to everyone was coming into the world.”",
    },
    targetQuote: {
      ref: "იოანე პეტრიწი, ბოლოსიტყვაობა პროკლეს განმარტებისა (XII ს.)",
      original: "დასაბამად იყო სიტყუაჲ — ზესთაარსი ნათელი გონებათა",
      ka: "„რასაც პლატონი და პროკლე გონიერ მზედ და პირველ ერთად ეძებდნენ, იოანე მახარებელმა განაცხადა როგორც ‘პირველითგან სიტყუაჲ’ — ჭეშმარიტი ნათელი.“",
      en: "“What Plato and Proclus sought as the Intelligible Sun and First One, John the Evangelist proclaimed as the Logos from the beginning — the true Light.”",
    },
    analysis: {
      ka: "პეტრიწის „ბოლოსიტყვაობა“ ქართული ინტელექტუალური ისტორიის ერთ-ერთი ყველაზე გაბედული მანიფესტია. იგი არ უპირისპირებს ბერძნულ ფილოსოფიასა და სახარებას: პირიქით, იოანე 1-ის ლოგოსი მისთვის არის ის ცენტრალური გასაღები, რომელიც პროკლეს აბსტრაქტულ მეტაფიზიკას ცოცხალ სულიერ შინაარსს ანიჭებს.",
      en: "Petritsi's Epilogue to his Proclus commentary is one of medieval Europe's boldest intellectual manifestos. Refusing to pit Athens against Jerusalem, he reads John 1's Logos as the keystone that fulfills Proclus's abstract metaphysics with living, personal illumination.",
    },
    textualWitness: {
      ka: "იოანე პეტრიწი, ბოლოსიტყვაობა (გელათი, XII ს.) · იოანეს სახარების ათონური რედაქცია.",
      en: "Ioane Petritsi, Epilogue to Commentary on Proclus (Gelati, 12th c.).",
    },
  },

  "clement-alexandria->tertullian": {
    bridgeTerm: "Ἀθῆναι ↔ Ἱεροσόλυμα · ათენი და იერუსალიმი",
    ideas: {
      ka: ["ფილოსოფია როგორც აღმზრდელი", "რწმენის ავტონომია", "2000-წლიანი დიალექტიკა"],
      en: ["Philosophy as Tutor", "Autonomy of Faith", "2,000-Year Dialectic"],
    },
    sourceQuote: {
      ref: "კლიმენტ ალექსანდრიელი, სტრომატა I.5 (≈200 წ.)",
      original: "Ἐπαιδαγώγει γὰρ καὶ αὐτὴ τὸ Ἑλληνικὸν ὡς ὁ νόμος τοὺς Ἑβραίους εἰς Χριστόν",
      ka: "„ფილოსოფია ელინელებისთვის ისეთივე აღმზრდელი იყო ქრისტესკენ მიმავალ გზაზე, როგორც მოსეს რჯული — ებრაელებისთვის.“",
      en: "“Philosophy served as a tutor to bring the Greeks to Christ, just as the Law did for the Hebrews.”",
    },
    targetQuote: {
      ref: "ტერტულიანე, მწვალებელთა წინააღმდეგ 7 (≈200 წ.)",
      original: "Quid ergo Athenis et Hierosolymis? Quid academiae et ecclesiae?",
      ka: "„მაშ რა საერთო აქვს ათენს იერუსალიმთან? რა საერთო აქვს აკადემიას ეკლესიასთან?“",
      en: "“What indeed has Athens to do with Jerusalem? What concord is there between the Academy and the Church?”",
    },
    analysis: {
      ka: "ზუსტად ერთსა და იმავე ეპოქაში (≈200 წ.), ხმელთაშუა ზღვის ორ სხვადასხვა ნაპირზე — ალექსანდრიასა და კართაგენში — დაიბადა ქრისტიანული აზროვნების ორი მარადიული პოლუსი. კლიმენტის გზამ შვა კაპადოკიელები, გელათის აკადემია და აქვინელი; ტერტულიანეს სიფხიზლემ კი (რომ რწმენა აბსტრაქტულ სისტემად არ გადაგვარდეს) შვა პასკალი და კირკეგორი.",
      en: "At the very same historical moment (c. 200 AD) on opposite shores of the Mediterranean — Alexandria and Carthage — Christian thought articulated its two perennial poles. Clement's openness birthed the Cappadocians, Gelati, and Aquinas; Tertullian's fierce resistance to reducing faith into a neat system echoed centuries later in Pascal and Kierkegaard.",
    },
    textualWitness: {
      ka: "Clement of Alexandria, Stromata I.5 · Tertullian, De Praescriptione Haereticorum 7.",
      en: "Clement of Alexandria, Stromata I.5 · Tertullian, Prescription Against Heretics 7.",
    },
  },

  "dionysius->rustaveli": {
    bridgeTerm: "„ბრძენი დივანოსი“ · ბოროტების არარსობრივობა",
    ideas: {
      ka: ["სიკეთის ონტოლოგიური უპირატესობა", "სიყვარული როგორც აღმასვლა", "ქართული ოქროს ხანა"],
      en: ["Ontological Primacy of Good", "Love as Ascent", "Georgian Golden Age"],
    },
    sourceQuote: {
      ref: "ფსევდო-დიონისე, საღმრთო სახელთა შესახებ IV.20",
      original: "Τὸ κακὸν οὐκ ὄν ... οὐδὲ ἔχει ὑπόστασιν",
      ka: "„ბოროტებას საკუთარი არსი არ გააჩნია; იგი სიკეთის ნაკლებობაა და ამიტომ მუდმივი ვერასოდეს იქნება.“",
      en: "“Evil has no substance of its own; it is a deficiency of the good and therefore can never endure.”",
    },
    targetQuote: {
      ref: "შოთა რუსთაველი, ვეფხისტყაოსანი (სტროფი 1492)",
      original: "ამ საქმესა დაფარულსა ბრძენი დივნოს გააცხადებს: ღმერთი კარგსა მოავლინებს და ბოროტსა არ დაჰბადებს",
      ka: "„ამ საქმესა დაფარულსა ბრძენი დივნოს გააცხადებს: ღმერთი კარგსა მოავლინებს და ბოროტსა არ დაჰბადებს, ავსა წამით შეამოკლებს, კარგსა ხანგრძლივ განამზადებს!“",
      en: "“This hidden mystery wise Divnos (Dionysius) reveals: God sends forth the good and creates no evil; He cuts short the fleeting ill and establishes the good forever.”",
    },
    analysis: {
      ka: "რუსთაველის ეს სტროფი მსოფლიო ლიტერატურაში ერთ-ერთი ყველაზე მკაფიო ფილოსოფიური ციტატაა: ეფრემ მცირის მიერ XI საუკუნეში თარგმნილი დიონისე არეოპაგელის ტრაქტატი („საღმრთო სახელთა შესახებ“) XII საუკუნის ბოლოს ქართული ეპოსის ცენტრალურ მსოფლმხედველობრივ საყრდენად იქცა. ბოროტებას არ აქვს მარადიული ძალა — სწორედ ამ ონტოლოგიურ იმედზე დგას მთელი „ვეფხისტყაოსნის“ ოპტიმიზმი.",
      en: "This celebrated stanza is one of world literature's clearest philosophical citations: Ephrem Mtsire's 11th-century Georgian translation of Pseudo-Dionysius's Divine Names became the metaphysical anchor of Georgia's national epic. Evil possesses no enduring being — and upon that Dionysian hope rests the radiant humanism of The Knight in the Panther's Skin.",
    },
    textualWitness: {
      ka: "Pseudo-Dionysius, De Divinis Nominibus IV.18–35 · ეფრემ მცირის თარგმანი · ვეფხისტყაოსანი.",
      en: "Pseudo-Dionysius, Divine Names IV.18–35 · Shota Rustaveli, Vepkhistqaosani.",
    },
  },

  "maximus->palamas": {
    bridgeTerm: "Οὐσία ↔ Ἐνέργεια · არსი და ენერგია",
    ideas: {
      ka: ["თაბორის შეუქმნელი ნათელი", "ღვთის შეცნობა გამოცდილებით", "ისიქაზმი"],
      en: ["Uncreated Light of Tabor", "Experiential Knowledge of God", "Hesychasm"],
    },
    sourceQuote: {
      ref: "მაქსიმე აღმსარებელი, თეოლოგიური თავები I.48",
      original: "Τὰ περὶ Θεὸν ἄναρχά ἐστι ... ἡ δὲ οὐσία ἀμέθεκτος",
      ka: "„ღმერთი თავისი არსით სრულიად მიუწვდომელია, მაგრამ თავისი მარადიული მოქმედებებითა და ენერგიებით უშუალოდ ეზიარება ქმნილებას.“",
      en: "“God remains wholly transcendent in His essence, yet truly shareable through His eternal energies.”",
    },
    targetQuote: {
      ref: "გრიგოლ პალამა, ტრიადები III.2.12 (XIV ს.)",
      original: "Ὁ Θεὸς καὶ ἀμέθεκτος καὶ μεθεκτός ἐστι",
      ka: "„ღმერთი ერთდროულად მიუწვდომელიცაა (არსით) და სრულად ზიარებადიც (ენერგიით) — სწორედ ამ შეუქმნელ ნათელს ჭვრეტენ წმინდანები გულის სიჩუმეში.“",
      en: "“God is at once unparticipable (in essence) and genuinely participated (in energy) — this uncreated light is encountered directly in stillness of heart.”",
    },
    analysis: {
      ka: "XIV საუკუნის ბიზანტიურ კამათში ბარლაამ კალაბრიელთან, გრიგოლ პალამამ დაიცვა ათონელი ბერების (მათ შორის ივერთა მონასტრის ტრადიციის) გამოცდილება არა ახალი დოგმატით, არამედ მაქსიმე აღმსარებლისა და კაპადოკიელების სწავლებით. არსისა და ენერგიის განსხვავებამ შეინარჩუნა ერთდროულად ღვთის აბსოლუტური ტრანსცენდენტობა (პანთეიზმის გარეშე) და ადამიანთან რეალური, ცოცხალი სიახლოვე.",
      en: "In the 14th-century Hesychast controversy with Barlaam of Calabria, Gregory Palamas defended Athonite contemplative experience directly through Maximus the Confessor. The essence-energies distinction preserved both God's absolute transcendence (avoiding pantheism) and authentic, transformative communion with humanity.",
    },
    textualWitness: {
      ka: "Maximus, Capita Theologica I.48–50 · Gregory Palamas, Triads in Defense of the Holy Hesychasts (1338–1341).",
      en: "Maximus, Chapters on Theology I.48–50 · Gregory Palamas, Triads (1338–1341).",
    },
  },

  "petritsi->rustaveli": {
    bridgeTerm: "გელათის აკადემია → ვეფხისტყაოსანი",
    ideas: {
      ka: ["მზე როგორც ღვთაებრივი ხატი", "უმაღლესი მიჯნურობა", "ქართული ჰუმანიზმი"],
      en: ["Sun as Divine Icon", "Transcendent Love (Mijnuroba)", "Georgian Humanism"],
    },
    sourceQuote: {
      ref: "იოანე პეტრიწი, განმარტებაჲ პროკლესთჳს (XII ს.)",
      original: "მზე გონიერი, რომელმან განანათლნა ყოველნი ცანი",
      ka: "„პირველი ერთი ვითარცა მზე ჰფენს სხივებს, ხოლო სიყვარული და მშვენიერება არის ძალა, რომელიც სულს ზეცად აღამაღლებს.“",
      en: "“The First One radiates like the sun, while beauty and love are the powers that draw the soul upward.”",
    },
    targetQuote: {
      ref: "შოთა რუსთაველი, ვეფხისტყაოსანი (პროლოგი)",
      original: "მიჯნურობა არის ტურფა, საცოდნელად ძნელი გვარი... მას ერთსა მიჯნურობასა ჭკვიანნი ვერ მიხვდებიან",
      ka: "„მიჯნურობა არის ტურფა, საცოდნელად ძნელი გვარი, საქმე საზეო, მომცემი აღმაფრენათა; ვინცა ეცდების, თმობამცა აქვს მრავალთა წყენათა!“",
      en: "“True love is a wondrous, subtle mystery — a heavenly calling that lifts the soul on wings, though it demands endurance through many trials.”",
    },
    analysis: {
      ka: "შოთა რუსთაველი არ გაჩენილა ცარიელ ადგილზე: მის უკან დგას XII საუკუნის გელათის აკადემიის უმაღლესი ფილოსოფიური კულტურა. პეტრიწის მიერ შექმნილი ქართული ნეოპლატონური ენა — მზის სიმბოლიკა, „ზესთა სიყვარული“, ჰარმონია და სიკეთის გამარჯვება — რუსთაველთან გადაიქცა ცოცხალ, ადამიანურ, პოეტურ ფილოსოფიად, რომელიც აღმოსავლეთისა და დასავლეთის ცივილიზაციებს აერთიანებს.",
      en: "Rustaveli did not emerge in a vacuum; behind him stands the towering philosophical culture of 12th-century Gelati Academy. The Neoplatonic imagery forged in Georgian by Petritsi — solar radiance, elevating love, cosmic harmony, and the triumph of the good — blossoms in Rustaveli into vivid human drama bridging East and West.",
    },
    textualWitness: {
      ka: "იოანე პეტრიწი, განმარტებაჲ · შოთა რუსთაველი, ვეფხისტყაოსანი (პროლოგი, სტრ. 20–24).",
      en: "Ioane Petritsi, Commentary on Proclus · Shota Rustaveli, Prologue of Vepkhistqaosani.",
    },
  },

  "aquinas->dante": {
    bridgeTerm: "Paradiso X–XIV · თეოლოგია როგორც პოეტური არქიტექტურა",
    ideas: {
      ka: ["მზის სფეროს სიბრძნის წრე", "სიყვარული რომელიც მზეს ამოძრავებს", "სქოლასტიკა და პოეზია"],
      en: ["Circle of Wisdom in the Sun", "Love That Moves the Stars", "Scholasticism in Verse"],
    },
    sourceQuote: {
      ref: "თომა აქვინელი, Summa Contra Gentiles IV",
      original: "Amor est prima radix omnium affectionum... et movet ad finem ultimum",
      ka: "„სიყვარული ყველა მოძრაობის პირველი ფესვია და ყოველ ქმნილებას მისი საბოლოო სრულყოფილებისკენ მიმართავს.“",
      en: "“Love is the first root of every movement, drawing every creature toward its ultimate fulfillment.”",
    },
    targetQuote: {
      ref: "დანტე ალიგიერი, ღვთაებრივი კომედია, სამოთხე XXXIII.145",
      original: "L'amor che move il sole e l'altre stelle",
      ka: "„ჩემი ნება და სურვილი თანაბრად ტრიალებდა, ვითარცა ბორბალი — იმ სიყვარულით, რომელიც მზესა და სხვა ვარსკვლავებს ამოძრავებს.“",
      en: "“My will and desire were turned evenly, like a wheel, by the Love that moves the sun and the other stars.”",
    },
    analysis: {
      ka: "„სამოთხის“ მე-10 ქებაში დანტე მზის სფეროში 12 ბრძენი სულის გვირგვინს ხვდება, რომელსაც სწორედ თომა აქვინელი წარუძღვება — და საოცარი ინტელექტუალური კეთილშობილებით, აქვინელი იქ აქებს თავის მთავარ მოწინააღმდეგე სიგერ ბრაბანტელსაც! დანტემ აქვინელის Summa-ს მკაცრი არქიტექტურა გადააქცია ევროპული პოეზიის უმაღლეს სიმფონიად.",
      en: "In Paradiso X, Dante places Thomas Aquinas at the head of the radiant crown of twelve wise spirits in the Sphere of the Sun — where Aquinas generously praises even his former philosophical rival Siger of Brabant. Dante translated the cathedral-like precision of Aquinas's Summa into Europe's supreme poetic symphony.",
    },
    textualWitness: {
      ka: "Thomas Aquinas, Summa Theologiae · Dante Alighieri, Divina Commedia, Paradiso X–XIII & XXXIII.",
      en: "Thomas Aquinas, Summa Theologiae · Dante Alighieri, Paradiso X–XIII & XXXIII.",
    },
  },

  "pascal->kierkegaard": {
    bridgeTerm: "Les raisons du cœur · გულის ლოგიკა → რწმენის ნახტომი",
    ideas: {
      ka: ["გეომეტრიული გონება vs გულის სიბრძნე", "ეგზისტენციალური არჩევანი", "უნიკალური ინდივიდი"],
      en: ["Geometric Mind vs Heart", "Existential Choice", "The Single Individual"],
    },
    sourceQuote: {
      ref: "ბლეზ პასკალი, აზრები / Pensées §277 (Brunschvicg)",
      original: "Le cœur a ses raisons que la raison ne connaît point",
      ka: "„გულს აქვს თავისი არგუმენტები, რომელთა შესახებ გონებამ არაფერი იცის.“",
      en: "“The heart has its reasons of which reason knows nothing.”",
    },
    targetQuote: {
      ref: "ს. კირკეგორი, დასკვნითი არამეცნიერული მინაწერი (1846)",
      original: "Subjektiviteten er Sandheden",
      ka: "„ჭეშმარიტება სუბიექტურობაა: არსებობის უმთავრეს კითხვებზე პასუხი არ არის ცივი გეომეტრიული დამტკიცება, არამედ მთელი არსებით მიღებული გადაწყვეტილება.“",
      en: "“Truth is subjectivity: life's decisive questions are answered not by detached geometric proofs, but by passionate, lived commitment.”",
    },
    analysis: {
      ka: "პასკალი (XVII ს.) მათემატიკური გენიოსი იყო, რომელმაც ზუსტად დაინახა რაციონალიზმის საზღვარი — დეკარტის „ფილოსოფოსთა ღმერთი“ ადამიანურ გულს არ პასუხობს. ორი საუკუნის შემდეგ კირკეგორმა პასკალის ფრაგმენტებიდან გამოზარდა ეგზისტენციალიზმი: რწმენა და სიყვარული იწყება იქ, სადაც უსაფრთხო კალკულაცია მთავრდება.",
      en: "Pascal was a mathematical prodigy who saw the exact boundary of pure rationalism — Descartes's abstract 'God of the philosophers' cannot answer the human heart. Two centuries later, Kierkegaard unfolded Pascal's fragments into existentialism: genuine faith and love begin where detached calculation ends.",
    },
    textualWitness: {
      ka: "Blaise Pascal, Pensées (1670) · Søren Kierkegaard, Concluding Unscientific Postscript (1846).",
      en: "Blaise Pascal, Pensées (1670) · Søren Kierkegaard, Concluding Unscientific Postscript (1846).",
    },
  },

  "kierkegaard->dostoevsky": {
    bridgeTerm: "Angst & Свобода · ეგზისტენციალიზმის ორი აკვანი",
    ideas: {
      ka: ["თავისუფლების თავბრუსხვევა", "იატაკქვეშეთი და სასოწარკვეთა", "სინდისის პრიმატი"],
      en: ["Dizziness of Freedom", "Underground & Despair", "Primacy of Conscience"],
    },
    sourceQuote: {
      ref: "ს. კირკეგორი, შიშის ცნება / The Concept of Anxiety (1844)",
      original: "Angest er Frihedens Svimmelhed",
      ka: "„შფოთვა არის თავისუფლების თავბრუსხვევა — როცა სული საკუთარი შესაძლებლობის უფსკრულში იხედება.“",
      en: "“Anxiety is the dizziness of freedom — when spirit looks down into its own infinite possibility.”",
    },
    targetQuote: {
      ref: "ფ. დოსტოევსკი, ჩანაწერები იატაკქვეშეთიდან (1864)",
      original: "Дважды два четыре — вещь превосходная; но и дважды два пять — премилая иногда вещица",
      ka: "„ორჯერ ორი ოთხია — მშვენიერი რამაა, მაგრამ ადამიანი ფორტეპიანოს კლავიში არ არის: თავისი თავისუფლების დასამტკიცებლად იგი ბროლის სასახლესაც დაამსხვრევს.“",
      en: "“Twice two makes four is an admirable thing, yet man is not a piano key: to prove his freedom, he will smash even the rational Crystal Palace.”",
    },
    analysis: {
      ka: "კირკეგორი კოპენჰაგენში და დოსტოევსკი პეტერბურგში ერთმანეთს არ იცნობდნენ, მაგრამ XIX საუკუნის შუა წლებში ორივემ ერთდროულად იწინასწარმეტყველა XX საუკუნის ტოტალიტარიზმი და გაუცხოება. ორივე ამტკიცებდა, რომ ადამიანის სული არ ეტევა უტილიტარულ ფორმულებში („ორჯერ ორი ოთხია“) და რომ პიროვნული თავისუფლება, მთელი თავისი ტრაგიკული რისკით, ადამიანის უმაღლესი ღირსებაა.",
      en: "Working independently in Copenhagen and St. Petersburg, Kierkegaard and Dostoevsky never read one another, yet both foresaw the alienation and totalitarianism of the 20th century. Both insisted that the human person cannot be reduced to utilitarian equations, and that tragic, uncoerced freedom is the irreducible core of human dignity.",
    },
    textualWitness: {
      ka: "Kierkegaard, The Sickness Unto Death (1849) · Dostoevsky, Notes from Underground (1864).",
      en: "Kierkegaard, The Sickness Unto Death (1849) · Dostoevsky, Notes from Underground (1864).",
    },
  },

  "bach->tarkovsky": {
    bridgeTerm: "Contrapunctus · დროში ქანდაკება და საკრალური რიტმი",
    ideas: {
      ka: ["მუსიკა როგორც ლოცვა", "სარკე, სოლარისი, მსხვერპლშეწირვა", "დროის ტრანსფორმაცია"],
      en: ["Music as Prayer", "Solaris, Mirror, The Sacrifice", "Transfigured Time"],
    },
    sourceQuote: {
      ref: "ი. ს. ბახი, მათეს ვნებანი (BWV 244) · Erbarme dich",
      original: "Soli Deo Gloria — Erbarme dich, mein Gott, um meiner Zähren willen",
      ka: "„შემიწყალე, ღმერთო ჩემო, ჩემი ცრემლების გამო...“ (ხელნაწერების ბოლო მინაწერი: Soli Deo Gloria).",
      en: "“Have mercy, my God, for the sake of my tears...” (Inscribed on his manuscripts: Soli Deo Gloria).",
    },
    targetQuote: {
      ref: "ანდრეი ტარკოვსკი, დროში დაბეჭდილი (1985) / Sculpting in Time",
      original: "Бах — это не просто музыка, это образ самой гармонии бытия",
      ka: "„ბახის მუსიკა არ ასრულებს ფილმში უბრალო ფონის როლს — იგი არის მარადისობის არქიტექტურა, რომელიც ადამიანის გახლეჩილ დროს ამთლიანებს.“",
      en: "“Bach's music is never mere background in cinema — it is an architecture of eternity that heals fractured human time.”",
    },
    analysis: {
      ka: "„სოლარისში“ (ფა-მინორის ქორალის პრელუდია BWV 639), „სარკესა“ და „მსხვერპლშეწირვაში“ (Erbarme dich) ბახის კონტრაპუნქტი ტარკოვსკისთვის არის ვიზუალური და სულიერი ღერძი. ბახის პოლიფონია, სადაც რამდენიმე დამოუკიდებელი ხმა ერთ საერთო ჰარმონიაში ერთიანდება, ტარკოვსკის კინოში გარდაიქმნება ხანგრძლივ, მედიტაციურ კადრებად — ბუნების, მეხსიერებისა და სინდისის დიალოგად.",
      en: "Across Solaris (BWV 639), Mirror, and The Sacrifice (Erbarme dich), Bach's counterpoint serves as Tarkovsky's spiritual axis. Bach's polyphony — distinct voices weaving into a single radiant order — translates into Tarkovsky's long, contemplative takes, uniting memory, nature, and conscience.",
    },
    textualWitness: {
      ka: "J. S. Bach, BWV 639 & BWV 244 · A. Tarkovsky, Sculpting in Time (1985).",
      en: "J. S. Bach, BWV 639 & BWV 244 · A. Tarkovsky, Sculpting in Time (1985).",
    },
  },

  "grigol-khandzteli->giorgi-mtatsmindeli": {
    bridgeTerm: "ტაო-კლარჯეთი → ათონის ივერთა მონასტერი",
    ideas: {
      ka: ["სამონასტრო აკადემიების ესტაფეტა", "ხელნაწერთა კულტურა", "ენა როგორც ქვეყნის საზღვარი"],
      en: ["Monastic Academy Relay", "Manuscript Culture", "Language as Cultural Horizon"],
    },
    sourceQuote: {
      ref: "გიორგი მერჩულე, გრიგოლ ხანძთელის ცხოვრება (951 წ.)",
      original: "ქართლად ფრიადი ქუეყანაჲ აღირაცხების, რომელსაცა შინა ქართულითა ენითა ჟამი შეიწირვის",
      ka: "„ქართლად ფრიადი ქუეყანაჲ აღირაცხების, რომელსაცა შინა ქართულითა ენითა ჟამი შეიწირვის და ლოცვაჲ ყოველი აღესრულების.“",
      en: "“Georgia is reckoned to be that vast land in which the liturgy is celebrated and all prayers are offered in the Georgian tongue.”",
    },
    targetQuote: {
      ref: "გიორგი მცირე, გიორგი მთაწმინდელის ცხოვრება (XI ს.)",
      original: "განანათლა ყოველი ნათესავი ჩუენი თარგმანებითა წმიდათა წერილთაჲთა",
      ka: "„ათონის მთაზე გიორგი მთაწმინდელმა ქართული ბიბლია და ლიტურგიკა ბერძნულ დედანს შეუჯერა და მსოფლიო ქრისტიანული მწერლობის თანასწორ სიმაღლეზე აიყვანა.“",
      en: "“On Mount Athos, Giorgi Mtatsmindeli collated Georgian scripture against Greek originals, elevating Georgian letters to equal rank within universal Christian scholarship.”",
    },
    analysis: {
      ka: "IX საუკუნეში გრიგოლ ხანძთელმა ტაო-კლარჯეთის უდაბნოებში (ხანძთა, შატბერდი, ოპიზა) შექმნა ქართული სამონასტრო განათლებისა და კალიგრაფიის ქსელი, რომელმაც ჩამოაყალიბა კულტურული ერთობის კონცეფცია — ქვეყანა იქ არის, სადაც ქართული წიგნი და ლოცვა ცოცხლობს. სწორედ ამ სკოლებიდან გამოსულმა ბერებმა დააარსეს X–XI საუკუნეებში ათონის ივერთა მონასტერი, სადაც გიორგი მთაწმინდელმა ქართული კანონიკური ტექსტების ოქროს სტანდარტი შექმნა.",
      en: "In the 9th century, Grigol of Khandzta built a network of scriptoria across Tao-Klarjeti (Khandzta, Shatberdi, Opiza), defining Georgia not merely by borders but by shared language and liturgy. Monks formed in those very scriptoria founded Mount Athos's Iviron Monastery, where Giorgi Mtatsmindeli established the enduring gold standard of Georgian biblical and patristic translation.",
    },
    textualWitness: {
      ka: "გიორგი მერჩულე, შრომაჲ და მოღუაწებაჲ გრიგოლ ხანძთელისაჲ (951) · ათონის ოთხთავი (XI ს.).",
      en: "Giorgi Merchule, Life of St. Grigol of Khandzta (951 AD) · Athonite Recension (11th c.).",
    },
  },

  "ephrem-mtsire->arsen-ikaltoeli": {
    bridgeTerm: "შავი მთა → იყალთოს აკადემია · დოგმატიკონი",
    ideas: {
      ka: ["ელინოფილური მთარგმნელობითი სკოლა", "მეცნიერული აპარატი და სქოლიოები", "არისტოტელურ-დამასკური ენციკლოპედია"],
      en: ["Hellenophile Translation School", "Critical Apparatus & Scholia", "Aristotelian-Damascene Encyclopedia"],
    },
    sourceQuote: {
      ref: "ეფრემ მცირე, ანდერძი და მთარგმნელობითი პრინციპი (XI ს.)",
      original: "სიტყუაჲ სიტყჳსა წილ, უკლებელად და შეუმატებელად",
      ka: "„თარგმანი უნდა მისდევდეს ბერძნულ დედანს ფილოლოგიური სიზუსტით, წყაროების მითითებითა და მარგინალური განმარტებებით.“",
      en: "“Translation must mirror the Greek original with philological rigor, explicit citations, and marginal scholia.”",
    },
    targetQuote: {
      ref: "არსენ იყალთოელი, დოგმატიკონი (XII ს., ხელნაწერი S-1463)",
      original: "შეკრებილი ფილოსოფიურთა და საღმრთისმეტყუელოთა წიგნთაგან",
      ka: "„დოგმატიკონმა ერთ ტომში გააერთიანა იოანე დამასკელის დიალექტიკა, ანასტასი სინელის გზამკვლევი და თეოდორე აბუკურას პოლემიკური ტრაქტატები — იყალთოსა და გელათის სტუდენტებისთვის.“",
      en: "“The Dogmatikon gathered John of Damascus's Dialectica, Anastasius of Sinai's Viae Dux, and Theodore Abu Qurrah's philosophical treatises into a unified curriculum for Ikalto and Gelati.”",
    },
    analysis: {
      ka: "ანტიოქიის მახლობლად, შავი მთის ქართულ მონასტრებში ეფრემ მცირემ შექმნა თანამედროვე ფილოლოგიური მეთოდი — სქოლიოებით, ტერმინოლოგიური სიზუსტითა და აკადემიური აპარატით. მისმა მოწაფემ, არსენ იყალთოელმა, ეს ცოდნა საქართველოში დააბრუნა, დააარსა იყალთოს აკადემია და შექმნა „დოგმატიკონი“, რითაც დავით აღმაშენებლის რენესანსს მყარი ფილოსოფიურ-ლოგიკური ხერხემალი მისცა.",
      en: "At the Georgian monasteries of the Black Mountain near Antioch, Ephrem Mtsire pioneered a critical philological method complete with marginal scholia and terminological precision. His pupil Arsen of Ikalto brought that scholarship home, founding Ikalto Academy and compiling the monumental Dogmatikon — supplying the Aristotelian-Damascene backbone of Georgia's 12th-century Renaissance.",
    },
    textualWitness: {
      ka: "ეფრემ მცირის ხელნაწერები (A-24, A-110) · არსენ იყალთოელის დოგმატიკონი S-1463 (XII ს.).",
      en: "Ephrem Mtsire MSS (A-24, A-110) · Arsen of Ikalto's Dogmatikon MS S-1463 (12th c.).",
    },
  },

  "john-damascus->baudrillard": {
    bridgeTerm: "Εἰκών ↔ Simulacrum · ხატი vs ჰიპერრეალობა",
    ideas: {
      ka: ["ბიზანტიური ხატმებრძოლეობა", "პირველსახე და ასლი", "ციფრული ეკრანები და სიმულაცია"],
      en: ["Byzantine Iconoclasm", "Prototype vs Copy", "Digital Screens & Simulation"],
    },
    sourceQuote: {
      ref: "იოანე დამასკელი, წმინდა ხატთა დასაცავად I.16 (≈730 წ.)",
      original: "Ἡ τῆς εἰκόνος τιμὴ ἐπὶ τὸ πρωτότυπον διαβαίνει",
      ka: "„ხატის პატივი გადადის პირველსახეზე: მე თაყვანს არ ვცემ მატერიას, არამედ მატერიის შემოქმედს, რომელიც ჩემ გამო მატერიად იქცა.“",
      en: "“The honor paid to the image passes over to the prototype: I do not worship matter, I worship the Creator of matter, who became matter for my sake.”",
    },
    targetQuote: {
      ref: "ჟან ბოდრიარი, სიმულაკრები და სიმულაცია (1981) — „ხატმებრძოლეთა ღვთიური რეფერენციალობა“",
      original: "Mais qu'en est-il si Dieu lui-même peut être simulé... L'icône cachait qu'il n'y avait rien derrière",
      ka: "„ხატმებრძოლეებს ეშინოდათ არა ხატის სისუსტის, არამედ მისი ყოვლისშემძლეობის — რომ სიმულაკრი თავად ჩაანაცვლებდა რეალობას. დღეს რუკა წინ უსწრებს ტერიტორიას.“",
      en: "“The iconoclasts feared not the weakness of images, but their omnipotence — that the simulacrum would replace reality itself. Today, the map precedes the territory.”",
    },
    analysis: {
      ka: "ბოდრიარი თავის ეპოქალურ წიგნში პირდაპირ უბრუნდება VIII საუკუნის ბიზანტიურ კამათს ხატებზე — და მას XXI საუკუნის ციფრული მედიის გასაღებად აქცევს. იოანე დამასკელმა დაადგინა მკაცრი ზღვარი: ნამდვილი **ხატი (Eikon)** გამჭვირვალე ფანჯარაა, რომელიც შენს მიღმა მდგომ რეალურ პიროვნებასთან გაკავშირებს. ბოდრიარი კი აჩვენებს რა ხდება, როცა გამოსახულება კარგავს პირველსახეს: იბადება **სიმულაკრი** — ეკრანისა და ალგორითმების ჰიპერრეალობა, სადაც ასლი უფრო „რეალური“ გვეჩვენება, ვიდრე ცოცხალი სამყარო.",
      en: "In his landmark 1981 treatise, Baudrillard explicitly returns to 8th-century Byzantine Iconoclasm as the key to understanding modern media. John of Damascus drew a razor-sharp boundary: a true Icon (Eikon) is a transparent window pointing beyond itself to a living Prototype. Baudrillard diagnoses what happens when images sever that tether: the birth of the Simulacrum — a digital hyperreality of screens where copies eclipse lived reality.",
    },
    textualWitness: {
      ka: "John of Damascus, Three Treatises on the Divine Images (PG 94) · Jean Baudrillard, Simulacres et Simulation (1981), ch. 1.",
      en: "John of Damascus, On the Divine Images (PG 94) · Jean Baudrillard, Simulacra and Simulation (1981), ch. 1.",
    },
  },

  "evagrius->mamardashvili": {
    bridgeTerm: "Νῆψις ↔ Усилие мысли · სიფხიზლე და ცნობიერების ძალისხმევა",
    ideas: {
      ka: ["ცნობიერების გაღვიძება", "ავტომატიზმის წინააღმდეგ", "შინაგანი ყურადღების ტოპოლოგია"],
      en: ["Awakening Consciousness", "Against Mental Automatism", "Topology of Inner Attention"],
    },
    sourceQuote: {
      ref: "ევაგრე პონტოელი, პრაქტიკოსი / Praktikos (IV ს.)",
      original: "Νῆφε καὶ φύλαττε τὸν νοῦν σου",
      ka: "„იფხიზლე და დაიცავი შენი გონება — რადგან უყურადღებობა სულის ძილია, სადაც ადამიანი საკუთარ აზრთა ტყვე ხდება.“",
      en: "“Stay watchful and guard your mind — for inattention is the sleep of the soul, where one becomes captive to mechanical thoughts.”",
    },
    targetQuote: {
      ref: "მერაბ მამარდაშვილი, თბილისის ლექციები / კარტეზიანული განსჯანი (1981–1989)",
      original: "Человек — это усилие во времени; мысль существует лишь пока ты её держишь усилием",
      ka: "„ადამიანი ბუნებრივად არსებული მოცემულობა კი არა, დროში გაგრძელებული ძალისხმევაა. თუ შეწყვეტ ფხიზელ ძალისხმევას, აზრი მაშინვე კვდება და ინერციულ ქაოსში ვარდები.“",
      en: "“A human being is not a finished natural fact, but an ongoing effort in time. The moment you drop wakeful effort, living thought dies and collapses into mechanical inertia.”",
    },
    analysis: {
      ka: "თითქმის 1,600 წლის დაშორებით, ეგვიპტის უდაბნოს მამა ევაგრე და XX საუკუნის ქართველი ფილოსოფოსი მერაბ მამარდაშვილი ერთსა და იმავე ადამიანურ კანონს აღწერენ: ჩვენი ბუნებრივი მდგომარეობა არის ინერციული „ძილი“ (მზა შტამპებით, ემოციური რეაქციებითა და ბრბოს აზრებით ცხოვრება). ნამდვილი პიროვნული არსებობა იწყება მხოლოდ აქტიური სიფხიზლის (ნეფსისი / აზრის ძალისხმევა) წამში.",
      en: "Separated by 1,600 years, the Egyptian desert ascetic Evagrius and 20th-century Georgian philosopher Merab Mamardashvili describe the exact same law of human consciousness: our default state is mechanical sleep — living on borrowed clichés and passive impulses. Authentic personhood exists only in the active moment of wakeful attention (Nepsis / effort of thought).",
    },
    textualWitness: {
      ka: "Evagrius Ponticus, Praktikos · მერაბ მამარდაშვილი, „საუბრები ფილოსოფიაზე“ (თბილისი).",
      en: "Evagrius Ponticus, Praktikos · Merab Mamardashvili, Cartesian Meditations & Tbilisi Lectures.",
    },
  },

  "petritsi->mamardashvili": {
    bridgeTerm: "გელათი (XII ს.) → თბილისი (XX ს.) · ქართული აზროვნების რკალი",
    ideas: {
      ka: ["ქართული ფილოსოფიური ენა", "უნივერსალურობა და იდენტობა", "აზროვნების თავისუფლება"],
      en: ["Georgian Philosophical Voice", "Universality & Identity", "Freedom of Thought"],
    },
    sourceQuote: {
      ref: "იოანე პეტრიწი, განმარტებაჲ პროკლესთჳს (XII ს.)",
      original: "გონებაჲ უბრუნდების თავსა თჳსსა",
      ka: "„გონება მაშინ არის ცოცხალი და სრული, როდესაც იგი საკუთარ თავს უბრუნდება და პირველმიზეზს თავისუფლად ეძიებს.“",
      en: "“The mind is truly alive and whole when it turns back upon itself and freely seeks the First Cause.”",
    },
    targetQuote: {
      ref: "მერაბ მამარდაშვილი, ლექციები თბილისში (1988–1990)",
      original: "ქართული კულტურა მაშინ არის ნამდვილი, როცა უნივერსალურ ჭეშმარიტებას ესაუბრება",
      ka: "„არ არსებობს პროვინციული ფილოსოფია: აზრი ან უნივერსალურია, ან საერთოდ არ არის აზრი. თავისუფალი ადამიანი საკუთარი კულტურის სიღრმიდან მთელ კაცობრიობას ელაპარაკება.“",
      en: "“There is no such thing as provincial philosophy: thought is either universal or it is not thought at all. A free thinker speaks from the depth of their culture to all humanity.”",
    },
    analysis: {
      ka: "XII საუკუნის გელათში იოანე პეტრიწმა დაამტკიცა, რომ ქართულ კულტურას შეუძლია თანასწორად ეპაექროს ათენსა და ბიზანტიას. 800 წლის შემდეგ, საბჭოთა იდეოლოგიური ჩაკეტილობის პირობებში, მერაბ მამარდაშვილმა იგივე საქმე გააკეთა: მან ქართული აზროვნება ჩართო დეკარტის, კანტის, პრუსტისა და ევროპული ფენომენოლოგიის დიდ დიალოგში — პროვინციული ნაციონალიზმისა და ტოტალიტარიზმის ჯინაზე.",
      en: "In 12th-century Gelati, Ioane Petritsi proved Georgian philosophy could converse as an equal with Athens and Byzantium. Eight centuries later, inside Soviet isolation, Merab Mamardashvili repeated that feat: placing Georgian thought at the center of global dialogue with Descartes, Kant, Proust, and European phenomenology.",
    },
    textualWitness: {
      ka: "იოანე პეტრიწი, განმარტებაჲ (გელათი) · მერაბ მამარდაშვილი, „ცნობიერების ტოპოლოგია“.",
      en: "Ioane Petritsi, Commentary on Proclus · Merab Mamardashvili, Topology of Consciousness.",
    },
  },

  "socrates->mamardashvili": {
    bridgeTerm: "Ἀλήθεια > Πόλις · „სიმართლე სამშობლოზე მაღლა დგას“",
    ideas: {
      ka: ["სოკრატული სინდისი", "ინდივიდი vs ბრბო", "მოქალაქეობრივი სიმამაცე"],
      en: ["Socratic Conscience", "Individual vs Crowd", "Civic Courage"],
    },
    sourceQuote: {
      ref: "პლატონი, სოკრატეს აპოლოგია / Apology 38a",
      original: "Ὁ δὲ ἀνεξέταστος βίος οὐ βιωτὸς ἀνθρώπῳ",
      ka: "„გამოუკვლეველი ცხოვრება ადამიანისთვის საცხოვრებლად არ ღირს — მე არ შემიძლია უსამართლობას დავეთანხმო თუნდაც უმრავლესობის შიშით.“",
      en: "“The unexamined life is not worth living — I cannot consent to injustice even out of fear of the majority.”",
    },
    targetQuote: {
      ref: "მერაბ მამარდაშვილი (1989–1990)",
      original: "ჭეშმარიტება სამშობლოზე მაღლა დგას",
      ka: "„თუ ჩემი ხალხი შეცდომას უშვებს, ჩემი მოვალეობაა მას სიმართლე ვუთხრა — რადგან ჭეშმარიტება სამშობლოზე მაღლა დგას; სიმართლის გარეშე სამშობლოც კვდება.“",
      en: "“If my own people choose illusion, my duty is to tell them the truth — for truth stands higher than homeland; without truth, even the homeland perishes.”",
    },
    analysis: {
      ka: "მამარდაშვილის ეს ცნობილი ფრაზა, რომლის გამოც მას სიცოცხლის ბოლო წელს მწვავედ უტევდნენ, სოკრატეს ათენური სასამართლოსა და ძველი აღთქმის წინასწარმეტყველების (ამოსი, იერემია) ზუსტი გაგრძელებაა. ჭეშმარიტი პატრიოტიზმი არ არის ბრმა ლოიალობა — ის არის სოკრატული სიმამაცე, გაუძლო უმრავლესობის ზეწოლას საკუთარი სინდისისა და ხალხის მომავლის სახელით.",
      en: "Mamardashvili's famous stand — attacked fiercely in the final year of his life — directly continues Socrates's trial in Athens and the Hebrew prophets. True love for one's country is never blind conformity; it is the Socratic courage to resist collective illusion for the sake of conscience and truth.",
    },
    textualWitness: {
      ka: "Plato, Apology 29d–38a · მერაბ მამარდაშვილის საჯარო გამოსვლები და ინტერვიუები (1989–1990).",
      en: "Plato, Apology 29d–38a · Merab Mamardashvili, Public Interviews (Tbilisi, 1989–1990).",
    },
  },

  "heraclitus->heidegger": {
    bridgeTerm: "Λόγος · Λέγειν · ყოფიერების შეკრება",
    ideas: {
      ka: ["ყოფიერების დავიწყება", "ლოგოსი როგორც მოსმენა და შეკრება", "ენა როგორც ყოფიერების სახლი"],
      en: ["Forgetfulness of Being", "Logos as Gathering & Listening", "Language as House of Being"],
    },
    sourceQuote: {
      ref: "ჰერაკლიტე ეფესელი, ფრაგმენტი B50 / DK 22 B50",
      original: "Οὐκ ἐμοῦ, ἀλλὰ τοῦ λόγου ἀκούσαντας ὁμολογεῖν σοφόν ἐστιν ἓν πάντα εἶναι",
      ka: "„არა ჩემი, არამედ ლოგოსის მოსმენით ბრძნულია აღიარო, რომ ყოველივე ერთია.“",
      en: "“Listening not to me, but to the Logos, it is wise to agree that all things are one.”",
    },
    targetQuote: {
      ref: "მარტინ ჰაიდეგერი, ლოგოსი (ჰერაკლიტე, ფრაგმენტი B50, 1951)",
      original: "Der Λόγος ist die lesende Lege... Die Sprache ist das Haus des Seins",
      ka: "„ლოგოსი თავდაპირველად უბრალო ‘სიტყვა’ ან ‘ლოგიკური სილოგიზმი’ კი არ იყო, არამედ შეკრება (Legen) — ის, რაც არსებულს სინათლეში გამოავლენს და ერთად ინახავს.“",
      en: "“Originally, Logos was not mere ‘word’ or technical logic, but the laying-together and gathering (Legen) that lets beings shine forth in unconcealment (Aletheia).”",
    },
    analysis: {
      ka: "ჰაიდეგერი ამტკიცებდა, რომ ტექნოლოგიურმა ცივილიზაციამ ლოგოსი დაავიწროვა მხოლოდ „ინსტრუმენტულ კალკულაციამდე“. ჰერაკლიტეს ფრაგმენტ B50-ის ახალი წაკითხვით მან გააცოცხლა ლოგოსის პირველადი აზრი: მოსმენა, სიჩუმე და სამყაროს მიმართ მოწიწება — რაც ღრმა ხიდს სდებს XX საუკუნის ფილოსოფიასა და იოანე 1 / მაქსიმეს ლოგოებს შორის.",
      en: "Heidegger argued that technological modernity shrank Logos down to instrumental calculation. Returning to Heraclitus's Fragment B50, he recovered Logos as attentive listening and gathering — opening an unexpected contemporary bridge back to John 1 and Maximus the Confessor.",
    },
    textualWitness: {
      ka: "Diels-Kranz 22 B50 · Martin Heidegger, Vorträge und Aufsätze: 'Logos (Heraklit, Fragment 50)' (1951).",
      en: "Diels-Kranz 22 B50 · Martin Heidegger, Early Greek Thinking: 'Logos' (1951).",
    },
  },

  "dostoevsky->levinas": {
    bridgeTerm: "Visage d'Autrui · ასიმეტრიული პასუხისმგებლობა",
    ideas: {
      ka: ["სხვისი სახის ეპიფანია", "უსასრულო ეთიკური პასუხისმგებლობა", "ეთიკა როგორც პირველი ფილოსოფია"],
      en: ["Epiphany of the Face", "Infinite Ethical Responsibility", "Ethics as First Philosophy"],
    },
    sourceQuote: {
      ref: "თ. დოსტოევსკი, ძმები კარამაზოვები (სტარეც ზოსიმა, 1880)",
      original: "Всякий пред всеми за всех и за всё виноват, а я более всех",
      ka: "„ყოველი ჩვენგანი ყველას წინაშეა პასუხისმგებელი ყველაფრისთვის — მე კი ყველაზე მეტად.“",
      en: "“Each of us is responsible before everyone for everything — and I more than all the others.”",
    },
    targetQuote: {
      ref: "ემანუელ ლევინასი, ეთიკა და უსასრულობა (1982)",
      original: "Le visage me parle et par là m'invite à une relation... Je suis responsable d'Autrui sans attendre la réciproque",
      ka: "„სხვისი სახე მეუბნება: ‘არა კაც-კლა!’. მე პასუხისმგებელი ვარ სხვაზე ყოველგვარი სამაგიეროს მოლოდინის გარეშე — დოსტოევსკის ფრაზა ჩემი მთელი ფილოსოფიის ფორმულაა.“",
      en: "“The Face speaks to me and summons me... I am responsible for the Other without waiting for reciprocity — Dostoevsky's line is the exact formula of my entire philosophy.”",
    },
    analysis: {
      ka: "ჰოლოკოსტგამოვლილმა ებრაელ-ფრანგმა ფილოსოფოსმა ემანუელ ლევინასმა თავის თითქმის ყველა ინტერვიუსა და გვიანდელ ტექსტში ციტირებდა სტარეც ზოსიმას სიტყვებს „ძმები კარამაზოვებიდან“. ლევინასისთვის ეთიკა არ არის „სიმეტრიული გარიგება“ („მე შენ დაგეხმარები, თუ შენც დამეხმარები“) — ნამდვილი ადამიანობა იწყება მაშინ, როცა სხვისი დაუცველი სახე ჩემს ეგოიზმს არღვევს და უპირობო პასუხისმგებლობისკენ მიხმობს.",
      en: "A Holocaust survivor and student of Husserl and Heidegger, Emmanuel Levinas quoted Elder Zosima's sentence from The Brothers Karamazov in nearly every late work. For Levinas, ethics is never a symmetrical contract ('I'll respect you if you respect me'); true humanity begins when the vulnerable Face of the Other interrupts my ego and calls me into unconditional care.",
    },
    textualWitness: {
      ka: "F. Dostoevsky, The Brothers Karamazov, Book VI · Emmanuel Levinas, Éthique et Infini (1982), ch. 8.",
      en: "F. Dostoevsky, The Brothers Karamazov, Book VI · Emmanuel Levinas, Ethics and Infinity (1982), ch. 8.",
    },
  },

  "dostoevsky->nietzsche": {
    bridgeTerm: "Нигилизм ↔ Übermensch · თავისუფლება და ნიჰილიზმი",
    ideas: {
      ka: ["ღმერთის სიკვდილი და მორალი", "თანაგრძნობა vs ძალაუფლების ნება", "XIX საუკუნის დუელი"],
      en: ["Death of God & Morality", "Compassion vs Will to Power", "19th-Century Duel"],
    },
    sourceQuote: {
      ref: "თ. დოსტოევსკი, ძმები კარამაზოვები (1880)",
      original: "Если Бога нет, то всё позволено",
      ka: "„თუ უკვდავება და უმაღლესი სიკეთე არ არსებობს, მაშინ ყოველივე ნებადართულია — მაგრამ ნამდვილი გამოსავალი ზეკაცის ძალადობა კი არა, თავისუფალი სიყვარულია.“",
      en: "“Without transcendent good, all becomes permitted — yet the answer is not the domination of the strong, but uncoerced love and mercy.”",
    },
    targetQuote: {
      ref: "ფრიდრიხ ნიცშე, კერპების მწუხრი §45 (1888)",
      original: "Dostojewski, der einzige Psychologe, von dem ich etwas zu lernen hatte",
      ka: "„დოსტოევსკი ერთადერთი ფსიქოლოგია, ვისგანაც რამე მქონდა სასწავლი; იგი ჩემი ცხოვრების ერთ-ერთი უდიდესი იღბალია.“",
      en: "“Dostoevsky is the only psychologist from whom I had anything to learn; discovering him was one of the happiest strokes of fortune in my life.”",
    },
    analysis: {
      ka: "1887 წელს ნიცაში ნიცშე შემთხვევით გადააწყდა დოსტოევსკის „ჩანაწერებს იატაკქვეშეთიდან“ და შეძრა მისი ფსიქოლოგიური სიზუსტე. ორივე მოაზროვნემ ზუსტად დაინახა მოახლოებული XX საუკუნის ნიჰილიზმი, მაგრამ დიამეტრულად საპირისპირო დასკვნა გამოიტანა: ნიცშემ ქრისტიანული თანაგრძნობა სისუსტედ შერაცხა, დოსტოევსკიმ კი („ეშმაკნი“, „ძმები კარამაზოვები“) აჩვენა, რომ „ზეკაცის“ ლოგიკა პირდაპირ რასკოლნიკოვისა და ტოტალიტარიზმის უფსკრულში მიდის.",
      en: "When Nietzsche stumbled upon Dostoevsky's Notes from Underground in a Nice bookshop in 1887, he was electrified. Both foresaw the coming abyss of 20th-century nihilism, yet drew opposite conclusions: Nietzsche indicted compassion as weakness, while Dostoevsky warned that self-deifying 'superman' logic leads straight into Raskolnikov's axe and totalitarian terror.",
    },
    textualWitness: {
      ka: "F. Dostoevsky, Notes from Underground (1864) · F. Nietzsche, Twilight of the Idols §45 (1888).",
      en: "F. Dostoevsky, Notes from Underground (1864) · F. Nietzsche, Twilight of the Idols §45 (1888).",
    },
  },

  "augustine->arendt": {
    bridgeTerm: "Initium ut esset, creatus est homo · ახალი დასაწყისი (Natality)",
    ideas: {
      ka: ["პოლიტიკური თავისუფლება", "პატიება როგორც ახალი საწყისი", "ბოროტების ბანალურობა"],
      en: ["Political Freedom", "Forgiveness as New Beginning", "Banality of Evil"],
    },
    sourceQuote: {
      ref: "წმ. ავგუსტინე, ღვთის ქალაქი XII.20 / De Civitate Dei",
      original: "Initium ut esset, creatus est homo, ante quem nullus fuit",
      ka: "„იმისათვის, რომ არსებულიყო დასაწყისი, შეიქმნა ადამიანი — რომლის წინაც არავინ ყოფილა.“",
      en: "“That a beginning be made, man was created, before whom there was nobody.”",
    },
    targetQuote: {
      ref: "ჰანა არენდტი, ადამიანური მდგომარეობა (1958)",
      original: "With each birth something uniquely new comes into the world",
      ka: "„ჰაიდეგერი ადამიანს ‘სიკვდილისკენ მყოფად’ აღწერდა; ავგუსტინე კი გვახსენებს, რომ ადამიანები სიკვდილისთვის კი არა, ახალი დასაწყისისთვის (Natality) იბადებიან.“",
      en: "“Whereas Heidegger defined humans as beings-toward-death, Augustine reminds us that humans are born not to die, but in order to begin something new (Natality).”",
    },
    analysis: {
      ka: "ჰანა არენდტმა 22 წლის ასაკში სადოქტორო დაწერა წმ. ავგუსტინეს სიყვარულის ფილოსოფიაზე და სიცოცხლის ბოლომდე ატარებდა ავგუსტინეს ფრაზას „ღვთის ქალაქიდან“. ტოტალიტარიზმის კატასტროფის შემდეგ სწორედ ავგუსტინეს „ახალი დასაწყისის“ იდეამ და სახარებისეულმა პატიებამ მისცა არენდტს პასუხი: ადამიანი არ არის ისტორიული დეტერმინიზმის მსხვერპლი — ყოველ ადამიანს შეუძლია შეწყვიტოს ბოროტების ჯაჭვი და დაიწყოს ახალი ქმედება.",
      en: "At age 22, Hannah Arendt wrote her doctoral thesis on St. Augustine's concept of love, and carried Augustine's line from City of God throughout her career. After witnessing totalitarian catastrophe, Augustine's idea of Natality and the Gospel's discovery of forgiveness became her anchor of hope: humans are never trapped by historical inevitability — each person can interrupt cycles of violence and initiate something genuinely new.",
    },
    textualWitness: {
      ka: "Augustine, De Civitate Dei XII.20 · Hannah Arendt, Love and Saint Augustine (1929); The Human Condition (1958).",
      en: "Augustine, City of God XII.20 · Hannah Arendt, Love and Saint Augustine (1929); The Human Condition (1958).",
    },
  },

  "pascal->turing": {
    bridgeTerm: "Esprit de géométrie ↔ Imitation Game · გამოთვლა vs ცნობიერება",
    ideas: {
      ka: ["პირველი გამომთვლელი მანქანა (1642)", "ტვინი თუ გული", "ხელოვნური ინტელექტის საზღვარი"],
      en: ["First Mechanical Calculator (1642)", "Calculation vs Heart", "Boundary of Artificial Intelligence"],
    },
    sourceQuote: {
      ref: "ბლეზ პასკალი, აზრები §340 / Pensées (1670)",
      original: "La machine d'arithmétique fait des effets qui approchent plus de la pensée que tout ce que font les animaux; mais elle ne fait rien qui puisse faire dire qu'elle a de la volonté",
      ka: "„არითმეტიკული მანქანა აკეთებს ისეთ რამეს, რაც აზროვნებას უახლოვდება — მაგრამ იგი ვერასოდეს აკეთებს იმას, რაც გვათქმევინებდა, რომ მას ნება და გული აქვს.“",
      en: "“The calculating machine produces effects closer to thought than anything animals do; yet it does nothing that would allow us to say it possesses will or heart.”",
    },
    targetQuote: {
      ref: "ალან ტიურინგი, Computing Machinery and Intelligence (Mind, 1950)",
      original: "I propose to consider the question, 'Can machines think?'",
      ka: "„ვთავაზობ, კითხვა ‘შეუძლია თუ არა მანქანას აზროვნება?’ შევცვალოთ იმიტაციის თამაშით — შეუძლია თუ არა მანქანას დიალოგში ადამიანივით პასუხის გაცემა?“",
      en: "“I propose to consider the question, ‘Can machines think?’ — replaced by the Imitation Game.”",
    },
    analysis: {
      ka: "1642 წელს 19 წლის ბლეზ პასკალმა გამოიგონა „პასკალინა“ — კაცობრიობის ერთ-ერთი პირველი მექანიკური გამომთვლელი მანქანა — და მაშინვე დასვა AI-ს ფილოსოფიის უმთავრესი კითხვა: გამოთვლა ჯერ კიდევ არ არის ნება, სინდისი და სიყვარული. 308 წლის შემდეგ ალან ტიურინგმა ჩამოაყალიბა კომპიუტერული ინტელექტის ტესტი, რითაც პასკალის XVII საუკუნის შენიშვნა XXI საუკუნის უმთავრეს ეგზისტენციალურ დებატად აქცია.",
      en: "In 1642, 19-year-old Blaise Pascal built the Pascaline — one of history's first mechanical calculators — and immediately articulated the core question of AI philosophy: computation is not yet will, conscience, or love. Three centuries later, Alan Turing proposed the Imitation Game, turning Pascal's 17th-century observation into the defining anthropological debate of the 21st century.",
    },
    textualWitness: {
      ka: "Blaise Pascal, Pensées §340 (1670) · Alan Turing, 'Computing Machinery and Intelligence', Mind 59 (1950).",
      en: "Blaise Pascal, Pensées §340 (1670) · Alan Turing, Mind 59 (1950).",
    },
  },

  "job->ricoeur": {
    bridgeTerm: "Le symbole donne à penser · ბოროტების სიმბოლიკა",
    ideas: {
      ka: ["მეორე გულუბრყვილობა", "ტრაგიკული სიბრძნე", "ნარატიული ჰერმენევტიკა"],
      en: ["Second Naïveté", "Tragic Wisdom", "Narrative Hermeneutics"],
    },
    sourceQuote: {
      ref: "იობი / Job 38:4",
      original: "אֵיפֹה הָיִיתָ בְּיָסְדִי־אָרֶץ",
      ka: "„სად იყავი, როცა დედამიწას საფუძველს ვუყრიდი? მითხარი, თუ გაგაჩნია გაგება.“",
      en: "“Where were you when I laid the earth's foundation? Tell me, if you understand.”",
    },
    targetQuote: {
      ref: "პოლ რიკიორი, ბოროტების სიმბოლიკა (1960)",
      original: "Le symbole donne à penser... au-delà de la critique, la seconde naïveté",
      ka: "„სიმბოლო გვაძლევს სააზროვნოს: იობის წიგნი ანგრევს მორალური ანგარიშსწორების მარტივ სქემას და გვასწავლის ‘მეორე გულუბრყვილობას’ — კრიტიკული გონების გავლით მოპოვებულ სიღრმეს.“",
      en: "“The symbol gives rise to thought: the Book of Job shatters shallow moral bookkeeping and invites a ‘Second Naïveté’ — depth recovered on the far side of critical reason.”",
    },
    analysis: {
      ka: "პოლ რიკიორმა თანამედროვე ფილოსოფიას დაუბრუნა ბიბლიური სიმბოლოებისა და ნარატივის სერიოზულობა. მისთვის იობის წიგნი არის ის კრიტიკული წერტილი, სადაც ბავშვური რელიგიური სქემა („კარგს კარგი ემართება, ცუდს — ცუდი“) ინგრევა, რათა დაიბადოს ზრდასრული, უანგარო სიბრძნე.",
      en: "Paul Ricoeur restored the philosophical dignity of biblical symbol and narrative for modern readers. In his reading, Job is the crucible where infantile moral bookkeeping breaks down so that a mature, uncalculating wisdom can be born.",
    },
    textualWitness: {
      ka: "Job 38–42 · Paul Ricoeur, The Symbolism of Evil (1960), Part II.",
      en: "Job 38–42 · Paul Ricoeur, The Symbolism of Evil (1960).",
    },
  },
};
